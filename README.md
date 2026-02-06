# 🎯 Online Weapon Store - Demo Project

## ⚠️ DISCLAIMER
**This is a demo project for educational purposes only. No real weapons are sold. This is NOT a real e-commerce site.**

## 📋 Project Overview
A fully responsive weapon catalog demo built with vanilla HTML, CSS, and JavaScript. This project demonstrates modern web development techniques including responsive design, local storage authentication, filtering, and modal interactions.

## ✨ Features

### 1. Mock Login System
- Full name and gun license validation
- License format: `GUN-IND-XXXX` (case-insensitive)
- Session management using localStorage
- Automatic redirect if already logged in

### 2. Responsive Navigation
- Sticky header with logo and user info
- Category filters (All, Pistols, Rifles, Shotguns)
- About and Contact sections
- Mobile-friendly hamburger menu
- Logout functionality

### 3. Weapon Catalog
- 9 fictional weapons across 3 categories
- Card-based grid layout
- Displays: image, name, category, caliber, price
- Hover effects and animations
- Fully responsive design

### 4. Search & Filter
- Real-time search by weapon name
- Category filtering
- Combined search and filter functionality

### 5. Weapon Details Modal
- Large weapon display
- Full description
- Detailed specifications
- Price information
- "Add to Cart" button
- "Add to Wishlist" demo button

### 6. Shopping Cart System
- Add weapons to cart
- View cart with all items
- Adjust quantities (+/-)
- Remove individual items
- Clear entire cart
- See total price calculation
- Checkout process (demo only)
- Cart persists in localStorage

### 7. Modern UI/UX
- Dark military/tactical theme
- Smooth animations and transitions
- Responsive for mobile, tablet, and desktop
- Clean typography and spacing

## 📁 File Structure
```
weapon-store-demo/
├── index.html      # Login page
├── home.html       # Main catalog page
├── style.css       # All styles
├── script.js       # All JavaScript logic
└── README.md       # This file
```

## 🚀 How to Run

1. **Download all files** to a folder
2. **Open `index.html`** in your web browser
3. **Login** with:
   - Any full name (min 3 characters)
   - License format: `GUN-IND-1234` (or any 4+ characters after GUN-IND-)
4. **Browse** the weapon catalog
5. **Filter** by category or search by name
6. **Click** "View Details" to see full weapon information
7. **Add to Cart** - Click the cart button to add weapons
8. **View Cart** - Click the cart icon (🛒) in header
9. **Checkout** - Review your order and complete demo purchase

## 🔐 Login Examples

Valid license formats:
- `GUN-IND-1234`
- `gun-ind-abcd`
- `GUN-IND-TEST`
- `GUN-IND-9999`

Invalid formats:
- `GUN-IND-123` (too short)
- `GUN-1234` (missing IND)
- `LICENSE-1234` (wrong prefix)

## 🎨 Design Features

- **Color Scheme**: Dark military theme with orange accents
- **Typography**: Clean, modern sans-serif fonts
- **Responsive Breakpoints**: 
  - Desktop: 1200px+
  - Tablet: 768px - 1199px
  - Mobile: < 768px
- **Animations**: Smooth hover effects, card lifts, button transitions

## 💻 Technical Details

### Technologies Used
- HTML5
- CSS3 (Grid, Flexbox, Custom Properties)
- Vanilla JavaScript (ES6+)
- LocalStorage API

### Key JavaScript Features
- Session management
- Shopping cart with localStorage persistence
- Dynamic DOM manipulation
- Event delegation
- Array filtering and searching
- Modal management
- Responsive menu toggle
- Quantity management
- Price calculations

### Browser Compatibility
- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## 📱 Responsive Design

The project is fully responsive with:
- Flexible grid layouts
- Mobile hamburger menu
- Touch-friendly buttons
- Optimized images and spacing
- Readable text on all screen sizes

## 🔧 Customization

### Adding More Weapons
Edit the `weaponsData` array in `script.js`:
```javascript
{
    id: 10,
    name: "Your Weapon",
    category: "Pistol", // or "Rifle" or "Shotgun"
    caliber: "9mm",
    price: "₹50,000",
    image: "🔫",
    description: "Your description",
    specs: {
        "Weight": "500g",
        "Length": "200mm"
    }
}
```

### Changing Colors
Edit CSS variables in `style.css`:
```css
:root {
    --primary-color: #1a1a1a;
    --accent-color: #ff6b35;
    /* ... */
}
```

## 📝 Notes

- No backend or database required
- No real payment processing (demo only)
- All data is stored locally in browser
- Cart persists across sessions
- Clearing browser data will log you out and clear cart
- This is for educational demonstration only
- No real weapons are sold or shipped

## 🎓 Learning Objectives

This project demonstrates:
- Form validation
- Local storage usage
- Responsive CSS design
- JavaScript DOM manipulation
- Event handling
- Modal windows
- Search and filter functionality
- Modern UI/UX patterns

## 📄 License

This is a demo project for educational purposes. Feel free to use and modify for learning.

---

**Remember: This is NOT a real weapon store. It's a demonstration of web development skills only.**
