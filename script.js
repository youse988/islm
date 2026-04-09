const wilayas = [
    "01 - Adrar", "02 - Chlef", "03 - Laghouat", "04 - Oum El Bouaghi", "05 - Batna",
    "06 - Béjaïa", "07 - Biskra", "08 - Béchar", "09 - Blida", "10 - Bouira",
    "11 - Tamanrasset", "12 - Tébessa", "13 - Tlemcen", "14 - Tiaret", "15 - Tizi Ouzou",
    "16 - Alger", "17 - Djelfa", "18 - Jijel", "19 - Sétif", "20 - Saïda",
    "21 - Skikda", "22 - Sidi Bel Abbès", "23 - Annaba", "24 - Guelma", "25 - Constantine",
    "26 - Médéa", "27 - Mostaganem", "28 - M'Sila", "29 - Mascara", "30 - Ouargla",
    "31 - Oran", "32 - El Bayadh", "33 - Illizi", "34 - Bordj Bou Arreridj", "35 - Boumerdès",
    "36 - El Tarf", "37 - Tindouf", "38 - Tissemsilt", "39 - El Oued", "40 - Khenchela",
    "41 - Souk Ahras", "42 - Tipaza", "43 - Mila", "44 - Aïn Defla", "45 - Naâma",
    "46 - Aïn Témouchent", "47 - Ghardaïa", "48 - Relizane", "49 - Timimoun", "50 - Bordj Badji Mokhtar",
    "51 - Ouled Djellal", "52 - Béni Abbès", "53 - In Salah", "54 - In Guezzam", "55 - Touggourt",
    "56 - Djanet", "57 - El M'Ghair", "58 - El Menia"
];

// Initialize Wilayas
const wilayaSelect = document.getElementById('wilaya-select');
if (wilayaSelect) {
    wilayas.forEach(wilaya => {
        const option = document.createElement('option');
        option.value = wilaya;
        option.textContent = wilaya;
        wilayaSelect.appendChild(option);
    });

    // Handle delivery price calculation
    const deliveryPriceSpan = document.getElementById('delivery-price');
    const totalPriceSpan = document.getElementById('total-price');

    wilayaSelect.addEventListener('change', () => {
        if (wilayaSelect.value !== '') {
            deliveryPriceSpan.textContent = '500.00 DZD';
            totalPriceSpan.textContent = '4000.00 DZD';
        } else {
            deliveryPriceSpan.textContent = '---';
            totalPriceSpan.textContent = '3500.00 DZD';
        }
    });
}

// Hamburger Menu Logic
const mobileMenuBtn = document.getElementById('mobile-menu');
const navMenu = document.getElementById('nav-menu');
const menuIcon = mobileMenuBtn ? mobileMenuBtn.querySelector('i') : null;

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        if (navMenu.classList.contains('active')) {
            menuIcon.classList.remove('fa-bars');
            menuIcon.classList.add('fa-times');
        } else {
            menuIcon.classList.remove('fa-times');
            menuIcon.classList.add('fa-bars');
        }
    });

    // Close menu when a link is clicked
    const navLinksItems = document.querySelectorAll('.nav-links a');
    navLinksItems.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuIcon.classList.remove('fa-times');
            menuIcon.classList.add('fa-bars');
        });
    });
}

// Navigation Logic (SPA)
const linkAccueil = document.getElementById('link-accueil');
const linkContact = document.getElementById('link-contact');
const sectionAccueil = document.getElementById('accueil-section');
const sectionContact = document.getElementById('contact-section');

function switchTab(activeLink, inactiveLink, activeSection, inactiveSection) {
    activeLink.classList.add('active');
    inactiveLink.classList.remove('active');
    
    // Fast fade out and in
    inactiveSection.classList.remove('active-section');
    inactiveSection.classList.add('hidden-section');
    
    activeSection.classList.add('active-section');
    activeSection.classList.remove('hidden-section');
}

linkAccueil.addEventListener('click', (e) => {
    e.preventDefault();
    switchTab(linkAccueil, linkContact, sectionAccueil, sectionContact);
});

linkContact.addEventListener('click', (e) => {
    e.preventDefault();
    switchTab(linkContact, linkAccueil, sectionContact, sectionAccueil);
});

// Theme Switching Logic
const body = document.getElementById('app-body');
const mainProductImage = document.getElementById('main-product-image');
const thumbBtns = document.querySelectorAll('.thumb-btn');
const productTitle = document.getElementById('product-title');
const variantSelect = document.getElementById('variant-select');

thumbBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all
        thumbBtns.forEach(b => b.classList.remove('active'));
        // Add to clicked
        btn.classList.add('active');

        // Extract data
        const theme = btn.getAttribute('data-theme');
        const imgSrc = btn.getAttribute('data-img');

        // Apply theme to body
        body.className = `theme-${theme}`;

        // Smooth fade out
        mainProductImage.style.opacity = '0';
        
        setTimeout(() => {
            mainProductImage.src = imgSrc;
            mainProductImage.style.opacity = '1';
        }, 200); // 200ms for quick image swap

        // Update Text
        if (theme === 'crb') {
            productTitle.textContent = 'T-Shirt Premium CRB';
            variantSelect.value = 'CRB';
        } else if (theme === 'mca') {
            productTitle.textContent = 'T-Shirt Premium MCA';
            variantSelect.value = 'MCA';
        }
    });
});

// Setup transition on image for smooth swapping
mainProductImage.style.transition = "opacity 0.3s ease, transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
