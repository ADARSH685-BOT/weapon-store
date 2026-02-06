// ===== LOGIN PAGE FUNCTIONALITY =====
// Check if we're on the login page
const isLoginPage = document.getElementById('loginForm') !== null;

if (isLoginPage) {
    console.log('Login page detected');
    
    const loggedInUser = localStorage.getItem('weaponStoreUser');
    if (loggedInUser) {
        console.log('User already logged in, redirecting...');
        window.location.href = 'home.html';
    }

    const loginForm = document.getElementById('loginForm');
    const errorMessage = document.getElementById('errorMessage');

    if (loginForm) {
        console.log('Login form found, attaching event listener');
        
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            console.log('Form submitted');
            
            const fullName = document.getElementById('fullName').value.trim();
            const licenseNumber = document.getElementById('licenseNumber').value.trim();
            
            console.log('Name:', fullName, 'License:', licenseNumber);
            
            const licensePattern = /^GUN-IND-.{4,}$/i;
            
            if (!licensePattern.test(licenseNumber)) {
                showError('Invalid license format! Please use format: GUN-IND-XXXX');
                return;
            }
            
            if (fullName.length < 3) {
                showError('Please enter a valid full name (at least 3 characters)');
                return;
            }
            
            const userData = {
                name: fullName,
                license: licenseNumber,
                loginTime: new Date().toISOString()
            };
            
            console.log('Saving user data:', userData);
            localStorage.setItem('weaponStoreUser', JSON.stringify(userData));
            
            console.log('Redirecting to home.html');
            window.location.href = 'home.html';
        });
    }

    function showError(message) {
        console.log('Error:', message);
        if (errorMessage) {
            errorMessage.textContent = message;
            errorMessage.classList.add('show');
            setTimeout(() => errorMessage.classList.remove('show'), 4000);
        }
    }
}

// ===== HOME PAGE FUNCTIONALITY =====
// Check if we're on the home page
const isHomePage = document.getElementById('weaponGrid') !== null;

if (isHomePage) {
    console.log('Home page detected');
    
    const loggedInUser = localStorage.getItem('weaponStoreUser');
    if (!loggedInUser) {
        console.log('No user logged in, redirecting to login');
        window.location.href = 'index.html';
    } else {
        console.log('User logged in:', JSON.parse(loggedInUser));
    }

    const userData = JSON.parse(loggedInUser);
    const userNameElement = document.getElementById('userName');
    if (userNameElement) userNameElement.textContent = userData.name;

    let cart = JSON.parse(localStorage.getItem('weaponStoreCart')) || [];
    let currentCategory = 'all';
    let currentSearchTerm = '';
    let currentWeapon = null;
    
    function updateCartCount() {
        const cartCount = document.getElementById('cartCount');
        if (cartCount) {
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            cartCount.textContent = totalItems;
        }
    }
    updateCartCount();

    // Logout
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            localStorage.removeItem('weaponStoreUser');
            window.location.href = 'index.html';
        });
    }

    // Mobile menu
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mainNav = document.getElementById('mainNav');
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            mainNav.classList.toggle('active');
        });
    }

    // Display weapons
    function displayWeapons(weapons) {
        const weaponGrid = document.getElementById('weaponGrid');
        weaponGrid.innerHTML = '';

        if (weapons.length === 0) {
            weaponGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-gray);">No weapons found matching your criteria.</p>';
            return;
        }

        weapons.forEach(weapon => {
            const card = document.createElement('div');
            card.className = 'weapon-card';
            card.innerHTML = `
                <div class="weapon-image">
                    <img src="${weapon.image}" alt="${weapon.name}">
                </div>
                <div class="weapon-info">
                    <h3 class="weapon-name">${weapon.name}</h3>
                    <span class="weapon-category">${weapon.category}</span>
                    <p class="weapon-details">Caliber: ${weapon.caliber}</p>
                    <div class="weapon-price">${weapon.price}</div>
                    <button class="btn-view-details" data-id="${weapon.id}">View Details</button>
                </div>
            `;
            weaponGrid.appendChild(card);
        });

        document.querySelectorAll('.btn-view-details').forEach(btn => {
            btn.addEventListener('click', function() {
                const weaponId = parseInt(this.getAttribute('data-id'));
                showWeaponDetails(weaponId);
            });
        });
    }

    // Filter weapons
    function filterWeapons() {
        let filtered = weaponsData;
        if (currentCategory !== 'all') {
            filtered = filtered.filter(weapon => weapon.category === currentCategory);
        }
        if (currentSearchTerm) {
            filtered = filtered.filter(weapon => 
                weapon.name.toLowerCase().includes(currentSearchTerm.toLowerCase())
            );
        }
        displayWeapons(filtered);
    }

    // Category filter
    const navLinks = document.querySelectorAll('.nav-link[data-category]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            currentCategory = this.getAttribute('data-category');
            filterWeapons();
            if (mainNav) mainNav.classList.remove('active');
        });
    });

    // Search
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            currentSearchTerm = searchInput.value.trim();
            filterWeapons();
        });
    }
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                currentSearchTerm = this.value.trim();
                filterWeapons();
            }
        });
    }

    // Modal functionality
    const modal = document.getElementById('weaponModal');
    const closeModal = document.querySelector('.close-modal');

    function showWeaponDetails(weaponId) {
        const weapon = weaponsData.find(w => w.id === weaponId);
        if (!weapon) return;
        currentWeapon = weapon;

        document.getElementById('modalImage').innerHTML = `<img src="${weapon.image}" alt="${weapon.name}">`;
        document.getElementById('modalName').textContent = weapon.name;
        document.getElementById('modalCategory').textContent = weapon.category;
        document.getElementById('modalDescription').textContent = weapon.description;
        document.getElementById('modalPrice').textContent = weapon.price;

        const specsContainer = document.getElementById('modalSpecs');
        specsContainer.innerHTML = '';
        for (const [key, value] of Object.entries(weapon.specs)) {
            const li = document.createElement('li');
            li.innerHTML = `<strong>${key}:</strong> ${value}`;
            specsContainer.appendChild(li);
        }

        modal.classList.add('show');
    }

    if (closeModal) {
        closeModal.addEventListener('click', function() {
            modal.classList.remove('show');
        });
    }

    // Wishlist
    const wishlistBtn = document.querySelector('.btn-wishlist');
    if (wishlistBtn) {
        wishlistBtn.addEventListener('click', function() {
            alert('Added to wishlist! (Demo feature only)');
        });
    }
    
    // Add to Cart
    const addToCartBtn = document.getElementById('addToCartBtn');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', function() {
            if (!currentWeapon) return;
            
            const existingItem = cart.find(item => item.id === currentWeapon.id);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    id: currentWeapon.id,
                    name: currentWeapon.name,
                    category: currentWeapon.category,
                    price: currentWeapon.price,
                    priceValue: parsePrice(currentWeapon.price),
                    image: currentWeapon.image,
                    quantity: 1
                });
            }
            
            localStorage.setItem('weaponStoreCart', JSON.stringify(cart));
            updateCartCount();
            alert(`${currentWeapon.name} added to cart!`);
            modal.classList.remove('show');
        });
    }
    
    // Request to Buy
    const requestBuyBtn = document.getElementById('requestBuyBtn');
    if (requestBuyBtn) {
        requestBuyBtn.addEventListener('click', function() {
            if (!currentWeapon) return;
            showBuyRequestForm(currentWeapon);
        });
    }
    
    function parsePrice(priceStr) {
        return parseInt(priceStr.replace(/[₹,]/g, ''));
    }
    
    function formatPrice(price) {
        return `₹${price.toLocaleString('en-IN')}`;
    }

    displayWeapons(weaponsData);
}

    // ===== SHOPPING CART MODAL =====
    const cartModal = document.getElementById('cartModal');
    const cartBtn = document.getElementById('cartBtn');
    const closeCart = document.getElementById('closeCart');
    
    if (cartBtn) {
        cartBtn.addEventListener('click', function() {
            displayCart();
            cartModal.classList.add('show');
        });
    }
    
    if (closeCart) {
        closeCart.addEventListener('click', function() {
            cartModal.classList.remove('show');
        });
    }
    
    function displayCart() {
        const cartItemsContainer = document.getElementById('cartItems');
        const cartTotalElement = document.getElementById('cartTotal');
        
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="empty-cart">
                    <div class="empty-cart-icon">🛒</div>
                    <p>Your cart is empty</p>
                    <p style="font-size: 0.9rem; margin-top: 10px;">Add some weapons to get started!</p>
                </div>
            `;
            cartTotalElement.textContent = '₹0';
            return;
        }
        
        cartItemsContainer.innerHTML = '';
        let total = 0;
        
        cart.forEach((item, index) => {
            const itemTotal = item.priceValue * item.quantity;
            total += itemTotal;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 8px;">
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-category">${item.category}</div>
                </div>
                <div class="cart-item-price">${item.price}</div>
                <div class="cart-item-quantity">
                    <button class="qty-btn" onclick="updateQuantity(${index}, -1)">-</button>
                    <span class="qty-display">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${index}, 1)">+</button>
                </div>
                <button class="btn-remove" onclick="removeFromCart(${index})">Remove</button>
            `;
            cartItemsContainer.appendChild(cartItem);
        });
        
        cartTotalElement.textContent = formatPrice(total);
    }
    
    window.updateQuantity = function(index, change) {
        if (cart[index]) {
            cart[index].quantity += change;
            if (cart[index].quantity <= 0) {
                cart.splice(index, 1);
            }
            localStorage.setItem('weaponStoreCart', JSON.stringify(cart));
            updateCartCount();
            displayCart();
        }
    };
    
    window.removeFromCart = function(index) {
        cart.splice(index, 1);
        localStorage.setItem('weaponStoreCart', JSON.stringify(cart));
        updateCartCount();
        displayCart();
    };
    
    const clearCartBtn = document.getElementById('clearCartBtn');
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to clear your cart?')) {
                cart = [];
                localStorage.setItem('weaponStoreCart', JSON.stringify(cart));
                updateCartCount();
                displayCart();
            }
        });
    }
    
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.length === 0) {
                alert('Your cart is empty!');
                return;
            }
            
            const total = cart.reduce((sum, item) => sum + (item.priceValue * item.quantity), 0);
            const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
            
            let orderSummary = '🎯 ORDER SUMMARY\n\n';
            cart.forEach(item => {
                orderSummary += `${item.name} x${item.quantity} - ${formatPrice(item.priceValue * item.quantity)}\n`;
            });
            orderSummary += `\n━━━━━━━━━━━━━━━━━━━━\n`;
            orderSummary += `Total Items: ${itemCount}\n`;
            orderSummary += `Total Amount: ${formatPrice(total)}\n\n`;
            orderSummary += `⚠️ DEMO ONLY - No real transaction will occur.\n\n`;
            orderSummary += `Proceed with demo checkout?`;
            
            if (confirm(orderSummary)) {
                alert('✅ Order placed successfully!\n\n(This is a demo - no real purchase was made)\n\nThank you for testing the weapon store demo!');
                cart = [];
                localStorage.setItem('weaponStoreCart', JSON.stringify(cart));
                updateCartCount();
                cartModal.classList.remove('show');
            }
        });
    }

    // ===== REQUEST TO BUY MODAL =====
    const buyRequestModal = document.getElementById('buyRequestModal');
    const closeBuyRequest = document.getElementById('closeBuyRequest');
    
    function showBuyRequestForm(weapon) {
        document.getElementById('buyWeaponName').textContent = weapon.name;
        document.getElementById('buyWeaponPrice').textContent = weapon.price;
        document.getElementById('buyWeaponImage').innerHTML = `<img src="${weapon.image}" alt="${weapon.name}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 10px;">`;
        
        // Pre-fill user data
        const userData = JSON.parse(localStorage.getItem('weaponStoreUser'));
        document.getElementById('buyerName').value = userData.name;
        document.getElementById('buyerLicense').value = userData.license;
        
        buyRequestModal.classList.add('show');
        modal.classList.remove('show');
    }
    
    if (closeBuyRequest) {
        closeBuyRequest.addEventListener('click', function() {
            buyRequestModal.classList.remove('show');
        });
    }
    
    const buyRequestForm = document.getElementById('buyRequestForm');
    if (buyRequestForm) {
        buyRequestForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = {
                weapon: currentWeapon.name,
                price: currentWeapon.price,
                buyerName: document.getElementById('buyerName').value,
                buyerLicense: document.getElementById('buyerLicense').value,
                buyerPhone: document.getElementById('buyerPhone').value,
                buyerEmail: document.getElementById('buyerEmail').value,
                buyerAddress: document.getElementById('buyerAddress').value,
                quantity: document.getElementById('buyQuantity').value,
                purpose: document.getElementById('buyPurpose').value,
                timestamp: new Date().toISOString()
            };
            
            // Save to localStorage (in real app, this would go to a server)
            let requests = JSON.parse(localStorage.getItem('weaponBuyRequests')) || [];
            requests.push(formData);
            localStorage.setItem('weaponBuyRequests', JSON.stringify(requests));
            
            alert(`✅ Purchase Request Submitted!\n\nWeapon: ${formData.weapon}\nQuantity: ${formData.quantity}\n\n⚠️ DEMO ONLY - This is not a real purchase request.\n\nIn a real system, this would be reviewed by authorities and the seller.`);
            
            buyRequestForm.reset();
            buyRequestModal.classList.remove('show');
        });
    }
    
    // Close modals when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === modal) modal.classList.remove('show');
        if (e.target === cartModal) cartModal.classList.remove('show');
        if (e.target === buyRequestModal) buyRequestModal.classList.remove('show');
    });
}
