// ===== WEAPON DATA WITH EMBEDDED SVG IMAGES =====
const weaponsData = [
    // PISTOLS
    { id: 1, name: "Glock 19", category: "Pistol", caliber: "9mm", price: "₹45,000", 
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='400'%3E%3Crect fill='%232d2d2d' width='500' height='400'/%3E%3Ctext x='50%25' y='40%25' font-size='40' fill='%23ff6b35' text-anchor='middle' font-family='Arial' font-weight='bold'%3EGlock 19%3C/text%3E%3Ctext x='50%25' y='52%25' font-size='28' fill='%23b0b0b0' text-anchor='middle' font-family='Arial'%3EPistol%3C/text%3E%3Ctext x='50%25' y='62%25' font-size='22' fill='%23888' text-anchor='middle' font-family='Arial'%3E9mm%3C/text%3E%3C/svg%3E",
      description: "A reliable and widely-used semi-automatic pistol. Known for its durability and accuracy.", 
      specs: { "Weight": "595g", "Length": "174mm", "Barrel Length": "102mm", "Magazine Capacity": "15 rounds", "Action": "Semi-automatic" } },
    
    { id: 2, name: "Beretta 92FS", category: "Pistol", caliber: "9mm", price: "₹52,000", 
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='400'%3E%3Crect fill='%232d2d2d' width='500' height='400'/%3E%3Ctext x='50%25' y='40%25' font-size='38' fill='%23ff6b35' text-anchor='middle' font-family='Arial' font-weight='bold'%3EBeretta 92FS%3C/text%3E%3Ctext x='50%25' y='52%25' font-size='28' fill='%23b0b0b0' text-anchor='middle' font-family='Arial'%3EPistol%3C/text%3E%3Ctext x='50%25' y='62%25' font-size='22' fill='%23888' text-anchor='middle' font-family='Arial'%3E9mm%3C/text%3E%3C/svg%3E",
      description: "Italian-made semi-automatic pistol with exceptional reliability and accuracy.", 
      specs: { "Weight": "950g", "Length": "217mm", "Barrel Length": "125mm", "Magazine Capacity": "15 rounds", "Action": "Semi-automatic" } },
    
    { id: 3, name: "Desert Eagle", category: "Pistol", caliber: ".50 AE", price: "₹1,85,000", 
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='400'%3E%3Crect fill='%232d2d2d' width='500' height='400'/%3E%3Ctext x='50%25' y='40%25' font-size='38' fill='%23ff6b35' text-anchor='middle' font-family='Arial' font-weight='bold'%3EDesert Eagle%3C/text%3E%3Ctext x='50%25' y='52%25' font-size='28' fill='%23b0b0b0' text-anchor='middle' font-family='Arial'%3EPistol%3C/text%3E%3Ctext x='50%25' y='62%25' font-size='22' fill='%23888' text-anchor='middle' font-family='Arial'%3E.50 AE%3C/text%3E%3C/svg%3E",
      description: "A powerful semi-automatic pistol known for its distinctive appearance and stopping power.", 
      specs: { "Weight": "1,995g", "Length": "269mm", "Barrel Length": "152mm", "Magazine Capacity": "7 rounds", "Action": "Semi-automatic" } },
    
    { id: 4, name: "Colt 1911", category: "Pistol", caliber: ".45 ACP", price: "₹68,000", 
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='400'%3E%3Crect fill='%232d2d2d' width='500' height='400'/%3E%3Ctext x='50%25' y='40%25' font-size='40' fill='%23ff6b35' text-anchor='middle' font-family='Arial' font-weight='bold'%3EColt 1911%3C/text%3E%3Ctext x='50%25' y='52%25' font-size='28' fill='%23b0b0b0' text-anchor='middle' font-family='Arial'%3EPistol%3C/text%3E%3Ctext x='50%25' y='62%25' font-size='22' fill='%23888' text-anchor='middle' font-family='Arial'%3E.45 ACP%3C/text%3E%3C/svg%3E",
      description: "Classic American pistol with over 100 years of proven service.", 
      specs: { "Weight": "1,105g", "Length": "219mm", "Barrel Length": "127mm", "Magazine Capacity": "7 rounds", "Action": "Semi-automatic" } },
    
    { id: 5, name: "SIG Sauer P226", category: "Pistol", caliber: "9mm", price: "₹78,000", 
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='400'%3E%3Crect fill='%232d2d2d' width='500' height='400'/%3E%3Ctext x='50%25' y='40%25' font-size='36' fill='%23ff6b35' text-anchor='middle' font-family='Arial' font-weight='bold'%3ESIG Sauer P226%3C/text%3E%3Ctext x='50%25' y='52%25' font-size='28' fill='%23b0b0b0' text-anchor='middle' font-family='Arial'%3EPistol%3C/text%3E%3Ctext x='50%25' y='62%25' font-size='22' fill='%23888' text-anchor='middle' font-family='Arial'%3E9mm%3C/text%3E%3C/svg%3E",
      description: "Swiss-German pistol used by military and law enforcement worldwide.", 
      specs: { "Weight": "964g", "Length": "196mm", "Barrel Length": "112mm", "Magazine Capacity": "15 rounds", "Action": "Semi-automatic" } },
    
    { id: 6, name: "Smith & Wesson M&P", category: "Pistol", caliber: "9mm", price: "₹42,000", 
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='400'%3E%3Crect fill='%232d2d2d' width='500' height='400'/%3E%3Ctext x='50%25' y='38%25' font-size='32' fill='%23ff6b35' text-anchor='middle' font-family='Arial' font-weight='bold'%3ESmith %26 Wesson%3C/text%3E%3Ctext x='50%25' y='48%25' font-size='32' fill='%23ff6b35' text-anchor='middle' font-family='Arial' font-weight='bold'%3EM%26P%3C/text%3E%3Ctext x='50%25' y='58%25' font-size='26' fill='%23b0b0b0' text-anchor='middle' font-family='Arial'%3EPistol%3C/text%3E%3C/svg%3E",
      description: "Modern polymer-framed pistol with excellent ergonomics.", 
      specs: { "Weight": "680g", "Length": "190mm", "Barrel Length": "108mm", "Magazine Capacity": "17 rounds", "Action": "Semi-automatic" } },
    
    // RIFLES
    { id: 7, name: "AK-47", category: "Rifle", caliber: "7.62×39mm", price: "₹95,000", 
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='400'%3E%3Crect fill='%232d2d2d' width='500' height='400'/%3E%3Ctext x='50%25' y='40%25' font-size='48' fill='%23ff6b35' text-anchor='middle' font-family='Arial' font-weight='bold'%3EAK-47%3C/text%3E%3Ctext x='50%25' y='52%25' font-size='28' fill='%23b0b0b0' text-anchor='middle' font-family='Arial'%3ERifle%3C/text%3E%3Ctext x='50%25' y='62%25' font-size='20' fill='%23888' text-anchor='middle' font-family='Arial'%3E7.62x39mm%3C/text%3E%3C/svg%3E",
      description: "Legendary assault rifle known for its reliability in harsh conditions.", 
      specs: { "Weight": "3,470g", "Length": "870mm", "Barrel Length": "415mm", "Magazine Capacity": "30 rounds", "Action": "Gas-operated" } },
    
    { id: 8, name: "M4 Carbine", category: "Rifle", caliber: "5.56×45mm NATO", price: "₹1,25,000", 
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='400'%3E%3Crect fill='%232d2d2d' width='500' height='400'/%3E%3Ctext x='50%25' y='40%25' font-size='42' fill='%23ff6b35' text-anchor='middle' font-family='Arial' font-weight='bold'%3EM4 Carbine%3C/text%3E%3Ctext x='50%25' y='52%25' font-size='28' fill='%23b0b0b0' text-anchor='middle' font-family='Arial'%3ERifle%3C/text%3E%3Ctext x='50%25' y='62%25' font-size='20' fill='%23888' text-anchor='middle' font-family='Arial'%3E5.56x45mm%3C/text%3E%3C/svg%3E",
      description: "Modern military carbine with modular design and high accuracy.", 
      specs: { "Weight": "2,880g", "Length": "838mm", "Barrel Length": "368mm", "Magazine Capacity": "30 rounds", "Action": "Gas-operated" } },
    
    { id: 9, name: "Barrett M82", category: "Rifle", caliber: ".50 BMG", price: "₹8,50,000", 
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='400'%3E%3Crect fill='%232d2d2d' width='500' height='400'/%3E%3Ctext x='50%25' y='40%25' font-size='40' fill='%23ff6b35' text-anchor='middle' font-family='Arial' font-weight='bold'%3EBarrett M82%3C/text%3E%3Ctext x='50%25' y='52%25' font-size='28' fill='%23b0b0b0' text-anchor='middle' font-family='Arial'%3ESniper Rifle%3C/text%3E%3Ctext x='50%25' y='62%25' font-size='22' fill='%23888' text-anchor='middle' font-family='Arial'%3E.50 BMG%3C/text%3E%3C/svg%3E",
      description: "Heavy sniper rifle with extreme long-range capabilities.", 
      specs: { "Weight": "12,900g", "Length": "1,448mm", "Barrel Length": "737mm", "Magazine Capacity": "10 rounds", "Action": "Semi-automatic" } },
    
    { id: 10, name: "AR-15", category: "Rifle", caliber: "5.56×45mm NATO", price: "₹1,15,000", 
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='400'%3E%3Crect fill='%232d2d2d' width='500' height='400'/%3E%3Ctext x='50%25' y='40%25' font-size='48' fill='%23ff6b35' text-anchor='middle' font-family='Arial' font-weight='bold'%3EAR-15%3C/text%3E%3Ctext x='50%25' y='52%25' font-size='28' fill='%23b0b0b0' text-anchor='middle' font-family='Arial'%3ERifle%3C/text%3E%3Ctext x='50%25' y='62%25' font-size='20' fill='%23888' text-anchor='middle' font-family='Arial'%3E5.56x45mm%3C/text%3E%3C/svg%3E",
      description: "Popular civilian rifle platform with excellent customization options.", 
      specs: { "Weight": "2,900g", "Length": "840mm", "Barrel Length": "406mm", "Magazine Capacity": "30 rounds", "Action": "Gas-operated" } },
    
    { id: 11, name: "Remington 700", category: "Rifle", caliber: ".308 Winchester", price: "₹85,000", 
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='400'%3E%3Crect fill='%232d2d2d' width='500' height='400'/%3E%3Ctext x='50%25' y='40%25' font-size='36' fill='%23ff6b35' text-anchor='middle' font-family='Arial' font-weight='bold'%3ERemington 700%3C/text%3E%3Ctext x='50%25' y='52%25' font-size='28' fill='%23b0b0b0' text-anchor='middle' font-family='Arial'%3ERifle%3C/text%3E%3Ctext x='50%25' y='62%25' font-size='20' fill='%23888' text-anchor='middle' font-family='Arial'%3E.308 Win%3C/text%3E%3C/svg%3E",
      description: "Bolt-action rifle renowned for accuracy in hunting and tactical applications.", 
      specs: { "Weight": "3,600g", "Length": "1,067mm", "Barrel Length": "610mm", "Magazine Capacity": "4 rounds", "Action": "Bolt-action" } },
    
    { id: 12, name: "FN SCAR", category: "Rifle", caliber: "5.56×45mm NATO", price: "₹2,45,000", 
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='400'%3E%3Crect fill='%232d2d2d' width='500' height='400'/%3E%3Ctext x='50%25' y='40%25' font-size='44' fill='%23ff6b35' text-anchor='middle' font-family='Arial' font-weight='bold'%3EFN SCAR%3C/text%3E%3Ctext x='50%25' y='52%25' font-size='28' fill='%23b0b0b0' text-anchor='middle' font-family='Arial'%3ERifle%3C/text%3E%3Ctext x='50%25' y='62%25' font-size='20' fill='%23888' text-anchor='middle' font-family='Arial'%3E5.56x45mm%3C/text%3E%3C/svg%3E",
      description: "Modern modular rifle used by special forces worldwide.", 
      specs: { "Weight": "3,290g", "Length": "850mm", "Barrel Length": "355mm", "Magazine Capacity": "30 rounds", "Action": "Gas-operated" } },
    
    { id: 13, name: "HK416", category: "Rifle", caliber: "5.56×45mm NATO", price: "₹2,85,000", 
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='400'%3E%3Crect fill='%232d2d2d' width='500' height='400'/%3E%3Ctext x='50%25' y='40%25' font-size='46' fill='%23ff6b35' text-anchor='middle' font-family='Arial' font-weight='bold'%3EHK416%3C/text%3E%3Ctext x='50%25' y='52%25' font-size='28' fill='%23b0b0b0' text-anchor='middle' font-family='Arial'%3ERifle%3C/text%3E%3Ctext x='50%25' y='62%25' font-size='20' fill='%23888' text-anchor='middle' font-family='Arial'%3E5.56x45mm%3C/text%3E%3C/svg%3E",
      description: "German-made assault rifle with superior reliability and accuracy.", 
      specs: { "Weight": "3,600g", "Length": "850mm", "Barrel Length": "368mm", "Magazine Capacity": "30 rounds", "Action": "Gas-operated" } },
    
    { id: 14, name: "Dragunov SVD", category: "Rifle", caliber: "7.62×54mmR", price: "₹3,25,000", 
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='400'%3E%3Crect fill='%232d2d2d' width='500' height='400'/%3E%3Ctext x='50%25' y='40%25' font-size='38' fill='%23ff6b35' text-anchor='middle' font-family='Arial' font-weight='bold'%3EDragunov SVD%3C/text%3E%3Ctext x='50%25' y='52%25' font-size='28' fill='%23b0b0b0' text-anchor='middle' font-family='Arial'%3ESniper Rifle%3C/text%3E%3Ctext x='50%25' y='62%25' font-size='20' fill='%23888' text-anchor='middle' font-family='Arial'%3E7.62x54mmR%3C/text%3E%3C/svg%3E",
      description: "Soviet-designed semi-automatic sniper rifle with long effective range.", 
      specs: { "Weight": "4,300g", "Length": "1,225mm", "Barrel Length": "620mm", "Magazine Capacity": "10 rounds", "Action": "Gas-operated" } },
    
    // SHOTGUNS
    { id: 15, name: "Remington 870", category: "Shotgun", caliber: "12 Gauge", price: "₹38,000", 
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='400'%3E%3Crect fill='%232d2d2d' width='500' height='400'/%3E%3Ctext x='50%25' y='40%25' font-size='36' fill='%23ff6b35' text-anchor='middle' font-family='Arial' font-weight='bold'%3ERemington 870%3C/text%3E%3Ctext x='50%25' y='52%25' font-size='28' fill='%23b0b0b0' text-anchor='middle' font-family='Arial'%3EShotgun%3C/text%3E%3Ctext x='50%25' y='62%25' font-size='22' fill='%23888' text-anchor='middle' font-family='Arial'%3E12 Gauge%3C/text%3E%3C/svg%3E",
      description: "Popular pump-action shotgun for hunting and home defense.", 
      specs: { "Weight": "3,175g", "Length": "1,067mm", "Barrel Length": "508mm", "Magazine Capacity": "4+1 rounds", "Action": "Pump-action" } },
    
    { id: 16, name: "Mossberg 500", category: "Shotgun", caliber: "12 Gauge", price: "₹35,000", 
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='400'%3E%3Crect fill='%232d2d2d' width='500' height='400'/%3E%3Ctext x='50%25' y='40%25' font-size='38' fill='%23ff6b35' text-anchor='middle' font-family='Arial' font-weight='bold'%3EMossberg 500%3C/text%3E%3Ctext x='50%25' y='52%25' font-size='28' fill='%23b0b0b0' text-anchor='middle' font-family='Arial'%3EShotgun%3C/text%3E%3Ctext x='50%25' y='62%25' font-size='22' fill='%23888' text-anchor='middle' font-family='Arial'%3E12 Gauge%3C/text%3E%3C/svg%3E",
      description: "Versatile pump-action shotgun with proven reliability.", 
      specs: { "Weight": "3,290g", "Length": "1,016mm", "Barrel Length": "470mm", "Magazine Capacity": "5+1 rounds", "Action": "Pump-action" } },
    
    { id: 17, name: "Benelli M4", category: "Shotgun", caliber: "12 Gauge", price: "₹1,65,000", 
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='400'%3E%3Crect fill='%232d2d2d' width='500' height='400'/%3E%3Ctext x='50%25' y='40%25' font-size='42' fill='%23ff6b35' text-anchor='middle' font-family='Arial' font-weight='bold'%3EBenelli M4%3C/text%3E%3Ctext x='50%25' y='52%25' font-size='28' fill='%23b0b0b0' text-anchor='middle' font-family='Arial'%3EShotgun%3C/text%3E%3Ctext x='50%25' y='62%25' font-size='22' fill='%23888' text-anchor='middle' font-family='Arial'%3E12 Gauge%3C/text%3E%3C/svg%3E",
      description: "Semi-automatic combat shotgun used by military forces worldwide.", 
      specs: { "Weight": "3,820g", "Length": "1,010mm", "Barrel Length": "470mm", "Magazine Capacity": "5+1 rounds", "Action": "Semi-automatic" } },
    
    { id: 18, name: "Winchester 1897", category: "Shotgun", caliber: "12 Gauge", price: "₹55,000", 
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='400'%3E%3Crect fill='%232d2d2d' width='500' height='400'/%3E%3Ctext x='50%25' y='40%25' font-size='34' fill='%23ff6b35' text-anchor='middle' font-family='Arial' font-weight='bold'%3EWinchester 1897%3C/text%3E%3Ctext x='50%25' y='52%25' font-size='28' fill='%23b0b0b0' text-anchor='middle' font-family='Arial'%3EShotgun%3C/text%3E%3Ctext x='50%25' y='62%25' font-size='22' fill='%23888' text-anchor='middle' font-family='Arial'%3E12 Gauge%3C/text%3E%3C/svg%3E",
      description: "Classic pump-action shotgun with historical significance.", 
      specs: { "Weight": "3,630g", "Length": "1,016mm", "Barrel Length": "508mm", "Magazine Capacity": "5+1 rounds", "Action": "Pump-action" } },
    
    { id: 19, name: "Saiga-12", category: "Shotgun", caliber: "12 Gauge", price: "₹95,000", 
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='400'%3E%3Crect fill='%232d2d2d' width='500' height='400'/%3E%3Ctext x='50%25' y='40%25' font-size='44' fill='%23ff6b35' text-anchor='middle' font-family='Arial' font-weight='bold'%3ESaiga-12%3C/text%3E%3Ctext x='50%25' y='52%25' font-size='28' fill='%23b0b0b0' text-anchor='middle' font-family='Arial'%3EShotgun%3C/text%3E%3Ctext x='50%25' y='62%25' font-size='22' fill='%23888' text-anchor='middle' font-family='Arial'%3E12 Gauge%3C/text%3E%3C/svg%3E",
      description: "Russian semi-automatic shotgun based on AK platform.", 
      specs: { "Weight": "3,600g", "Length": "927mm", "Barrel Length": "430mm", "Magazine Capacity": "5-10 rounds", "Action": "Gas-operated" } },
    
    { id: 20, name: "Browning Auto-5", category: "Shotgun", caliber: "12 Gauge", price: "₹72,000", 
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='400'%3E%3Crect fill='%232d2d2d' width='500' height='400'/%3E%3Ctext x='50%25' y='40%25' font-size='34' fill='%23ff6b35' text-anchor='middle' font-family='Arial' font-weight='bold'%3EBrowning Auto-5%3C/text%3E%3Ctext x='50%25' y='52%25' font-size='28' fill='%23b0b0b0' text-anchor='middle' font-family='Arial'%3EShotgun%3C/text%3E%3Ctext x='50%25' y='62%25' font-size='22' fill='%23888' text-anchor='middle' font-family='Arial'%3E12 Gauge%3C/text%3E%3C/svg%3E",
      description: "Historic semi-automatic shotgun with recoil operation.", 
      specs: { "Weight": "3,855g", "Length": "1,270mm", "Barrel Length": "711mm", "Magazine Capacity": "4+1 rounds", "Action": "Recoil-operated" } },
    
    // SMGs
    { id: 21, name: "MP5", category: "SMG", caliber: "9mm", price: "₹1,85,000", 
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='400'%3E%3Crect fill='%232d2d2d' width='500' height='400'/%3E%3Ctext x='50%25' y='40%25' font-size='50' fill='%23ff6b35' text-anchor='middle' font-family='Arial' font-weight='bold'%3EMP5%3C/text%3E%3Ctext x='50%25' y='52%25' font-size='28' fill='%23b0b0b0' text-anchor='middle' font-family='Arial'%3ESMG%3C/text%3E%3Ctext x='50%25' y='62%25' font-size='22' fill='%23888' text-anchor='middle' font-family='Arial'%3E9mm%3C/text%3E%3C/svg%3E",
      description: "Iconic German submachine gun used by special forces globally.", 
      specs: { "Weight": "2,540g", "Length": "680mm", "Barrel Length": "225mm", "Magazine Capacity": "30 rounds", "Action": "Roller-delayed blowback" } },
    
    { id: 22, name: "UZI", category: "SMG", caliber: "9mm", price: "₹1,25,000", 
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='400'%3E%3Crect fill='%232d2d2d' width='500' height='400'/%3E%3Ctext x='50%25' y='40%25' font-size='52' fill='%23ff6b35' text-anchor='middle' font-family='Arial' font-weight='bold'%3EUZI%3C/text%3E%3Ctext x='50%25' y='52%25' font-size='28' fill='%23b0b0b0' text-anchor='middle' font-family='Arial'%3ESMG%3C/text%3E%3Ctext x='50%25' y='62%25' font-size='22' fill='%23888' text-anchor='middle' font-family='Arial'%3E9mm%3C/text%3E%3C/svg%3E",
      description: "Israeli submachine gun known for compact design and reliability.", 
      specs: { "Weight": "3,500g", "Length": "640mm", "Barrel Length": "260mm", "Magazine Capacity": "25-32 rounds", "Action": "Blowback" } },
    
    { id: 23, name: "P90", category: "SMG", caliber: "5.7×28mm", price: "₹2,15,000", 
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='400'%3E%3Crect fill='%232d2d2d' width='500' height='400'/%3E%3Ctext x='50%25' y='40%25' font-size='50' fill='%23ff6b35' text-anchor='middle' font-family='Arial' font-weight='bold'%3EP90%3C/text%3E%3Ctext x='50%25' y='52%25' font-size='28' fill='%23b0b0b0' text-anchor='middle' font-family='Arial'%3ESMG / PDW%3C/text%3E%3Ctext x='50%25' y='62%25' font-size='20' fill='%23888' text-anchor='middle' font-family='Arial'%3E5.7x28mm%3C/text%3E%3C/svg%3E",
      description: "Belgian bullpup PDW with unique top-loading magazine.", 
      specs: { "Weight": "2,600g", "Length": "500mm", "Barrel Length": "263mm", "Magazine Capacity": "50 rounds", "Action": "Blowback" } },
    
    { id: 24, name: "Thompson M1A1", category: "SMG", caliber: ".45 ACP", price: "₹1,95,000", 
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='400'%3E%3Crect fill='%232d2d2d' width='500' height='400'/%3E%3Ctext x='50%25' y='40%25' font-size='36' fill='%23ff6b35' text-anchor='middle' font-family='Arial' font-weight='bold'%3EThompson M1A1%3C/text%3E%3Ctext x='50%25' y='52%25' font-size='28' fill='%23b0b0b0' text-anchor='middle' font-family='Arial'%3ESMG%3C/text%3E%3Ctext x='50%25' y='62%25' font-size='22' fill='%23888' text-anchor='middle' font-family='Arial'%3E.45 ACP%3C/text%3E%3C/svg%3E",
      description: "Classic American submachine gun from WWII era.", 
      specs: { "Weight": "4,820g", "Length": "813mm", "Barrel Length": "267mm", "Magazine Capacity": "20-30 rounds", "Action": "Blowback" } },
    
    // MACHINE GUNS
    { id: 25, name: "M249 SAW", category: "Machine Gun", caliber: "5.56×45mm NATO", price: "₹4,50,000", 
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='400'%3E%3Crect fill='%232d2d2d' width='500' height='400'/%3E%3Ctext x='50%25' y='40%25' font-size='42' fill='%23ff6b35' text-anchor='middle' font-family='Arial' font-weight='bold'%3EM249 SAW%3C/text%3E%3Ctext x='50%25' y='52%25' font-size='26' fill='%23b0b0b0' text-anchor='middle' font-family='Arial'%3EMachine Gun%3C/text%3E%3Ctext x='50%25' y='62%25' font-size='20' fill='%23888' text-anchor='middle' font-family='Arial'%3E5.56x45mm%3C/text%3E%3C/svg%3E",
      description: "Light machine gun providing squad-level automatic fire.", 
      specs: { "Weight": "7,500g", "Length": "1,040mm", "Barrel Length": "465mm", "Magazine Capacity": "200 rounds (belt)", "Action": "Gas-operated" } },
    
    { id: 26, name: "M60", category: "Machine Gun", caliber: "7.62×51mm NATO", price: "₹5,25,000", 
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='400'%3E%3Crect fill='%232d2d2d' width='500' height='400'/%3E%3Ctext x='50%25' y='40%25' font-size='50' fill='%23ff6b35' text-anchor='middle' font-family='Arial' font-weight='bold'%3EM60%3C/text%3E%3Ctext x='50%25' y='52%25' font-size='26' fill='%23b0b0b0' text-anchor='middle' font-family='Arial'%3EMachine Gun%3C/text%3E%3Ctext x='50%25' y='62%25' font-size='20' fill='%23888' text-anchor='middle' font-family='Arial'%3E7.62x51mm%3C/text%3E%3C/svg%3E",
      description: "General-purpose machine gun with proven combat record.", 
      specs: { "Weight": "10,500g", "Length": "1,105mm", "Barrel Length": "560mm", "Magazine Capacity": "100 rounds (belt)", "Action": "Gas-operated" } },
    
    { id: 27, name: "PKM", category: "Machine Gun", caliber: "7.62×54mmR", price: "₹4,85,000", 
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='400'%3E%3Crect fill='%232d2d2d' width='500' height='400'/%3E%3Ctext x='50%25' y='40%25' font-size='52' fill='%23ff6b35' text-anchor='middle' font-family='Arial' font-weight='bold'%3EPKM%3C/text%3E%3Ctext x='50%25' y='52%25' font-size='26' fill='%23b0b0b0' text-anchor='middle' font-family='Arial'%3EMachine Gun%3C/text%3E%3Ctext x='50%25' y='62%25' font-size='20' fill='%23888' text-anchor='middle' font-family='Arial'%3E7.62x54mmR%3C/text%3E%3C/svg%3E",
      description: "Russian general-purpose machine gun with excellent reliability.", 
      specs: { "Weight": "7,500g", "Length": "1,192mm", "Barrel Length": "658mm", "Magazine Capacity": "100-250 rounds (belt)", "Action": "Gas-operated" } }
];
