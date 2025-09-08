// EmailJS Initialization
emailjs.init("your-emailjs-user-id"); // Replace with your EmailJS user ID

// Global Variables
let currentUser = null;
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let products = [];
let currentLanguage = localStorage.getItem('language') || 'en';
let currentTheme = localStorage.getItem('theme') || 'light';

// Sample Products Data
const sampleProducts = [
    {
        id: 1,
        title: "Premium Cotton Shirt",
        titleUr: "پریمیم کاٹن شرٹ",
        category: "shirts",
        categoryUr: "قمیص",
        price: 2500,
        originalPrice: 3000,
        discount: 17,
        stock: 15,
        rating: 4.8,
        description: "High-quality cotton shirt perfect for any occasion. Comfortable fit and premium fabric.",
        descriptionUr: "ہر موقع کے لیے موزوں اعلیٰ معیار کی کاٹن شرٹ۔ آرام دہ فٹ اور پریمیم کپڑا۔",
        images: [
            "https://images.pexels.com/photos/1667071/pexels-photo-1667071.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
            "https://images.pexels.com/photos/769733/pexels-photo-769733.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
            "https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
            "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
            "https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=400&h=400"
        ],
        sizes: ["S", "M", "L", "XL"],
        colors: ["#ffffff", "#000000", "#3B82F6", "#EF4444"]
    },
    {
        id: 2,
        title: "Elegant Summer Dress",
        titleUr: "خوبصورت گرمائی لباس",
        category: "dresses",
        categoryUr: "لباس",
        price: 3500,
        originalPrice: 4500,
        discount: 22,
        stock: 8,
        rating: 4.9,
        description: "Beautiful summer dress made with breathable fabric. Perfect for hot weather.",
        descriptionUr: "سانس لینے والے کپڑے سے بنا خوبصورت گرمائی لباس۔ گرم موسم کے لیے مثالی۔",
        images: [
            "https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
            "https://images.pexels.com/photos/1462637/pexels-photo-1462637.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
            "https://images.pexels.com/photos/1261427/pexels-photo-1261427.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
            "https://images.pexels.com/photos/974911/pexels-photo-974911.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
            "https://images.pexels.com/photos/1457983/pexels-photo-1457983.jpeg?auto=compress&cs=tinysrgb&w=400&h=400"
        ],
        sizes: ["XS", "S", "M", "L"],
        colors: ["#FF6B9D", "#4ECDC4", "#45B7D1", "#96CEB4"]
    },
    {
        id: 3,
        title: "Casual Denim Jeans",
        titleUr: "کیژوئل ڈینم جینز",
        category: "pants",
        categoryUr: "پینٹ",
        price: 4000,
        originalPrice: 5000,
        discount: 20,
        stock: 0,
        rating: 4.7,
        description: "Comfortable denim jeans with modern cut. Durable and stylish.",
        descriptionUr: "جدید کٹ کے ساتھ آرام دہ ڈینم جینز۔ پائیدار اور سٹائلش۔",
        images: [
            "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
            "https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
            "https://images.pexels.com/photos/1598506/pexels-photo-1598506.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
            "https://images.pexels.com/photos/1598508/pexels-photo-1598508.jpeg?auto=compress&cs=tinysrgb&w=400&h=400"
        ],
        sizes: ["28", "30", "32", "34", "36"],
        colors: ["#1E3A8A", "#1F2937", "#374151"]
    },
    {
        id: 4,
        title: "Stylish Leather Jacket",
        titleUr: "سٹائلش لیدر جیکٹ",
        category: "jackets",
        categoryUr: "جیکٹ",
        price: 8500,
        originalPrice: 10000,
        discount: 15,
        stock: 5,
        rating: 4.9,
        description: "Premium leather jacket with modern design. Perfect for winter season.",
        descriptionUr: "جدید ڈیزائن کے ساتھ پریمیم لیدر جیکٹ۔ سردی کے موسم کے لیے مثالی۔",
        images: [
            "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
            "https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
            "https://images.pexels.com/photos/769733/pexels-photo-769733.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
            "https://images.pexels.com/photos/1667071/pexels-photo-1667071.jpeg?auto=compress&cs=tinysrgb&w=400&h=400"
        ],
        sizes: ["S", "M", "L", "XL"],
        colors: ["#000000", "#8B4513", "#2F4F4F"]
    },
    {
        id: 5,
        title: "Designer Handbag",
        titleUr: "ڈیزائنر ہینڈ بیگ",
        category: "accessories",
        categoryUr: "لوازمات",
        price: 6000,
        originalPrice: 7500,
        discount: 20,
        stock: 12,
        rating: 4.6,
        description: "Elegant designer handbag perfect for any occasion. Multiple compartments.",
        descriptionUr: "ہر موقع کے لیے موزوں خوبصورت ڈیزائنر ہینڈ بیگ۔ متعدد کمپارٹمنٹس۔",
        images: [
            "https://images.pexels.com/photos/1127000/pexels-photo-1127000.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
            "https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
            "https://images.pexels.com/photos/974911/pexels-photo-974911.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
            "https://images.pexels.com/photos/1261427/pexels-photo-1261427.jpeg?auto=compress&cs=tinysrgb&w=400&h=400"
        ],
        sizes: ["One Size"],
        colors: ["#000000", "#8B4513", "#DC143C", "#4169E1"]
    },
    {
        id: 6,
        title: "Sports T-Shirt",
        titleUr: "کھیلوں کی ٹی شرٹ",
        category: "shirts",
        categoryUr: "قمیص",
        price: 1800,
        originalPrice: 2200,
        discount: 18,
        stock: 20,
        rating: 4.5,
        description: "Breathable sports t-shirt perfect for workouts. Moisture-wicking fabric.",
        descriptionUr: "ورکآؤٹ کے لیے موزوں سانس لینے والی کھیلوں کی ٹی شرٹ۔ نمی جذب کرنے والا کپڑا۔",
        images: [
            "https://images.pexels.com/photos/769733/pexels-photo-769733.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
            "https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
            "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
            "https://images.pexels.com/photos/1667071/pexels-photo-1667071.jpeg?auto=compress&cs=tinysrgb&w=400&h=400"
        ],
        sizes: ["S", "M", "L", "XL", "XXL"],
        colors: ["#FF0000", "#00FF00", "#0000FF", "#FFFF00"]
    }
];

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Set theme and language
    setTheme(currentTheme);
    setLanguage(currentLanguage);
    
    // Initialize products
    products = sampleProducts;
    
    // Load cart count
    updateCartCount();
    
    // Setup event listeners
    setupEventListeners();
    
    // Show entrance animation
    showEntranceAnimation();
    
    // Load home page content
    loadFeaturedProducts();
}

function showEntranceAnimation() {
    const door = document.getElementById('entrance-door');
    
    setTimeout(() => {
        door.classList.add('door-opening');
        setTimeout(() => {
            door.style.display = 'none';
        }, 1500);
    }, 2000);
}

function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', handleNavigation);
    });
    
    document.querySelectorAll('.bottom-nav-item').forEach(item => {
        item.addEventListener('click', handleBottomNavigation);
    });
    
    // Mobile menu toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMobile = document.querySelector('.nav-mobile');
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        navMobile.classList.toggle('hidden');
    });
    
    // Search functionality
    const searchToggleBtn = document.querySelector('.search-toggle-btn');
    const searchBar = document.querySelector('.search-bar');
    const searchClose = document.querySelector('.search-close');
    const searchInput = document.querySelector('.search-input');
    const searchBtn = document.querySelector('.search-btn');
    
    searchToggleBtn.addEventListener('click', () => {
        searchBar.classList.toggle('hidden');
        if (!searchBar.classList.contains('hidden')) {
            searchInput.focus();
        }
    });
    
    searchClose.addEventListener('click', () => {
        searchBar.classList.add('hidden');
        searchInput.value = '';
    });
    
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });
    
    // Settings panel
    const settingsBtn = document.querySelector('.settings-btn');
    const settingsPanel = document.querySelector('.settings-panel');
    const settingsClose = document.querySelector('.settings-close');
    
    settingsBtn.addEventListener('click', () => {
        settingsPanel.classList.remove('hidden');
    });
    
    settingsClose.addEventListener('click', () => {
        settingsPanel.classList.add('hidden');
    });
    
    // Theme toggle
    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const theme = btn.dataset.theme;
            setTheme(theme);
            document.querySelectorAll('.theme-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
    
    // Language toggle
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.dataset.lang;
            setLanguage(lang);
            document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
    
    // Hero slider
    setupHeroSlider();
    
    // Product filters
    const categoryFilter = document.querySelector('.category-filter');
    const priceFilter = document.querySelector('.price-filter');
    
    categoryFilter?.addEventListener('change', filterProducts);
    priceFilter?.addEventListener('change', filterProducts);
    
    // Cart functionality
    const cartBtn = document.querySelector('.cart-btn');
    cartBtn.addEventListener('click', () => {
        showPage('cart-page');
        loadCartItems();
    });
    
    // Auth modals
    setupAuthModals();
    
    // Contact form
    const contactForm = document.getElementById('contact-form');
    contactForm?.addEventListener('submit', handleContactForm);
    
    // Checkout
    const checkoutBtn = document.querySelector('.checkout-btn');
    checkoutBtn?.addEventListener('click', showCheckout);
    
    // Profile photo upload
    const profilePhotoInput = document.getElementById('profile-photo');
    profilePhotoInput?.addEventListener('change', handleProfilePhotoUpload);
    
    // Modal close functionality
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.target.closest('.modal').classList.add('hidden');
        });
    });
    
    // Close modals on background click
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.add('hidden');
            }
        });
    });
}

function handleNavigation(e) {
    e.preventDefault();
    const targetPage = e.target.dataset.page;
    
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    e.target.classList.add('active');
    
    // Close mobile menu if open
    document.querySelector('.nav-mobile').classList.add('hidden');
    document.querySelector('.mobile-menu-toggle').classList.remove('active');
    
    showPage(targetPage + '-page');
    
    // Load page specific content
    if (targetPage === 'products') {
        loadAllProducts();
    }
}

function handleBottomNavigation(e) {
    e.preventDefault();
    const targetPage = e.target.closest('.bottom-nav-item').dataset.page;
    
    // Update active bottom nav item
    document.querySelectorAll('.bottom-nav-item').forEach(item => item.classList.remove('active'));
    e.target.closest('.bottom-nav-item').classList.add('active');
    
    if (targetPage === 'profile') {
        if (currentUser) {
            showPage('profile-page');
            loadUserProfile();
        } else {
            document.getElementById('login-modal').classList.remove('hidden');
        }
    } else if (e.target.closest('.cart-nav')) {
        showPage('cart-page');
        loadCartItems();
    } else {
        showPage(targetPage + '-page');
        if (targetPage === 'products') {
            loadAllProducts();
        }
    }
}

function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show target page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }
}

function setTheme(theme) {
    currentTheme = theme;
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    
    // Update theme buttons
    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.theme === theme);
    });
}

function setLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    
    // Update all text elements
    document.querySelectorAll('[data-en][data-ur]').forEach(element => {
        const text = element.getAttribute(`data-${lang}`);
        if (text) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = text;
            } else {
                element.textContent = text;
            }
        }
    });
    
    // Update language buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });
    
    // Update document direction for Urdu
    document.documentElement.setAttribute('dir', lang === 'ur' ? 'rtl' : 'ltr');
}

function setupHeroSlider() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');
    let currentSlide = 0;
    
    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }
    
    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    }
    
    // Auto-play slider
    setInterval(nextSlide, 5000);
    
    // Manual controls
    nextBtn?.addEventListener('click', nextSlide);
    prevBtn?.addEventListener('click', prevSlide);
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => showSlide(index));
    });
}

function loadFeaturedProducts() {
    const featuredGrid = document.getElementById('featured-products-grid');
    if (!featuredGrid) return;
    
    // Show first 6 products as featured
    const featuredProducts = products.slice(0, 6);
    featuredGrid.innerHTML = featuredProducts.map(product => createProductCard(product)).join('');
    
    // Add click listeners to product cards
    featuredGrid.querySelectorAll('.product-card').forEach((card, index) => {
        card.addEventListener('click', () => showProductModal(featuredProducts[index]));
    });
}

function loadAllProducts() {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;
    
    productsGrid.innerHTML = products.map(product => createProductCard(product)).join('');
    
    // Add click listeners to product cards
    productsGrid.querySelectorAll('.product-card').forEach((card, index) => {
        card.addEventListener('click', () => showProductModal(products[index]));
    });
}

function createProductCard(product) {
    const outOfStock = product.stock === 0;
    const title = currentLanguage === 'ur' ? (product.titleUr || product.title) : product.title;
    const category = currentLanguage === 'ur' ? (product.categoryUr || product.category) : product.category;
    
    return `
        <div class="product-card ${outOfStock ? 'out-of-stock' : ''}" data-id="${product.id}">
            <div class="product-image">
                <img src="${product.images[0]}" alt="${title}">
                <div class="product-badges">
                    ${product.discount > 0 ? `<span class="badge badge-sale">${product.discount}% OFF</span>` : ''}
                    ${outOfStock ? `<span class="badge badge-out-of-stock" data-en="Out of Stock" data-ur="ختم">Out of Stock</span>` : ''}
                    ${product.id <= 2 ? `<span class="badge badge-new" data-en="New" data-ur="نیا">New</span>` : ''}
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-title">${title}</h3>
                <p class="product-category">${category}</p>
                <div class="product-price">
                    <span class="current-price">Rs. ${product.price.toLocaleString()}</span>
                    ${product.originalPrice > product.price ? `<span class="original-price">Rs. ${product.originalPrice.toLocaleString()}</span>` : ''}
                    ${product.discount > 0 ? `<span class="discount">${product.discount}% OFF</span>` : ''}
                </div>
                <div class="product-stock">
                    <span class="stock-status ${outOfStock ? 'out-of-stock' : 'in-stock'}" data-en="${outOfStock ? 'Out of Stock' : 'In Stock'}" data-ur="${outOfStock ? 'ختم' : 'دستیاب'}">${outOfStock ? 'Out of Stock' : 'In Stock'}</span>
                </div>
                <div class="product-actions">
                    <button class="add-to-cart-btn" ${outOfStock ? 'disabled' : ''} data-en="Add to Cart" data-ur="کارٹ میں شامل کریں">Add to Cart</button>
                    <button class="buy-now-btn" ${outOfStock ? 'disabled' : ''} data-en="Buy Now" data-ur="ابھی خریدیں">Buy Now</button>
                </div>
            </div>
        </div>
    `;
}

function showProductModal(product) {
    const modal = document.getElementById('product-modal');
    const title = currentLanguage === 'ur' ? (product.titleUr || product.title) : product.title;
    const description = currentLanguage === 'ur' ? (product.descriptionUr || product.description) : product.description;
    const outOfStock = product.stock === 0;
    
    // Update modal content
    modal.querySelector('.product-title').textContent = title;
    modal.querySelector('.current-price').textContent = `Rs. ${product.price.toLocaleString()}`;
    modal.querySelector('.original-price').textContent = `Rs. ${product.originalPrice.toLocaleString()}`;
    modal.querySelector('.discount').textContent = `${product.discount}% OFF`;
    modal.querySelector('.product-description').innerHTML = `<p>${description}</p>`;
    
    // Update main image
    const mainImage = document.getElementById('main-product-image');
    mainImage.src = product.images[0];
    mainImage.alt = title;
    
    // Update thumbnail images
    const thumbnailContainer = modal.querySelector('.thumbnail-images');
    thumbnailContainer.innerHTML = product.images.map((img, index) => 
        `<img src="${img}" alt="${title}" class="${index === 0 ? 'active' : ''}" data-index="${index}">`
    ).join('');
    
    // Add thumbnail click listeners
    thumbnailContainer.querySelectorAll('img').forEach((thumb, index) => {
        thumb.addEventListener('click', () => {
            thumbnailContainer.querySelectorAll('img').forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
            mainImage.src = product.images[index];
        });
    });
    
    // Update size options
    const sizeOptions = modal.querySelector('.size-options');
    sizeOptions.innerHTML = product.sizes.map(size => 
        `<button class="size-option" data-size="${size}">${size}</button>`
    ).join('');
    
    // Update color options
    const colorOptions = modal.querySelector('.color-options');
    colorOptions.innerHTML = product.colors.map(color => 
        `<button class="color-option" style="background-color: ${color}" data-color="${color}"></button>`
    ).join('');
    
    // Add option selection listeners
    modal.querySelectorAll('.size-option, .color-option').forEach(option => {
        option.addEventListener('click', () => {
            option.parentElement.querySelectorAll('.size-option, .color-option').forEach(opt => opt.classList.remove('active'));
            option.classList.add('active');
        });
    });
    
    // Update stock status
    const stockStatus = modal.querySelector('.stock-status');
    stockStatus.textContent = outOfStock ? 'Out of Stock' : 'In Stock';
    stockStatus.className = `stock-status ${outOfStock ? 'out-of-stock' : 'in-stock'}`;
    
    // Update action buttons
    const addToCartBtn = modal.querySelector('.add-to-cart-btn');
    const buyNowBtn = modal.querySelector('.buy-now-btn');
    
    addToCartBtn.disabled = outOfStock;
    buyNowBtn.disabled = outOfStock;
    
    // Add button click listeners
    addToCartBtn.onclick = () => addToCart(product);
    buyNowBtn.onclick = () => {
        addToCart(product);
        modal.classList.add('hidden');
        showPage('cart-page');
        loadCartItems();
    };
    
    // Setup image zoom
    setupImageZoom(mainImage);
    
    modal.classList.remove('hidden');
}

function setupImageZoom(img) {
    const lens = document.querySelector('.zoom-lens');
    const result = document.querySelector('.zoom-result');
    const container = img.parentElement;
    
    let cx = result.offsetWidth / lens.offsetWidth;
    let cy = result.offsetHeight / lens.offsetHeight;
    
    result.style.backgroundImage = `url(${img.src})`;
    result.style.backgroundSize = `${img.width * cx}px ${img.height * cy}px`;
    
    function moveLens(e) {
        e.preventDefault();
        const pos = getCursorPos(e);
        let x = pos.x - (lens.offsetWidth / 2);
        let y = pos.y - (lens.offsetHeight / 2);
        
        if (x > img.width - lens.offsetWidth) x = img.width - lens.offsetWidth;
        if (x < 0) x = 0;
        if (y > img.height - lens.offsetHeight) y = img.height - lens.offsetHeight;
        if (y < 0) y = 0;
        
        lens.style.left = x + "px";
        lens.style.top = y + "px";
        result.style.backgroundPosition = `-${x * cx}px -${y * cy}px`;
    }
    
    function getCursorPos(e) {
        const rect = img.getBoundingClientRect();
        return {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        };
    }
    
    img.addEventListener('mouseenter', () => {
        lens.classList.remove('hidden');
        result.classList.remove('hidden');
    });
    
    img.addEventListener('mouseleave', () => {
        lens.classList.add('hidden');
        result.classList.add('hidden');
    });
    
    img.addEventListener('mousemove', moveLens);
    lens.addEventListener('mousemove', moveLens);
}

function addToCart(product, selectedSize = null, selectedColor = null) {
    const existingItem = cart.find(item => 
        item.id === product.id && 
        item.selectedSize === selectedSize && 
        item.selectedColor === selectedColor
    );
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            titleUr: product.titleUr,
            image: product.images[0],
            price: product.price,
            quantity: 1,
            selectedSize: selectedSize || product.sizes[0],
            selectedColor: selectedColor || product.colors[0]
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    // Show success message
    showToast('Product added to cart!', 'success');
}

function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.querySelector('.cart-count').textContent = count;
    document.querySelector('.cart-badge').textContent = count;
}

function loadCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    const subtotalElement = document.querySelector('.subtotal');
    const totalElement = document.querySelector('.total-amount');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div style="text-align: center; padding: 2rem;">
                <i class="fas fa-shopping-cart" style="font-size: 3rem; color: var(--text-secondary); margin-bottom: 1rem;"></i>
                <h3 data-en="Your cart is empty" data-ur="آپ کا کارٹ خالی ہے">Your cart is empty</h3>
                <p data-en="Add some products to get started" data-ur="شروعات کے لیے کچھ پروڈکٹس شامل کریں">Add some products to get started</p>
            </div>
        `;
        subtotalElement.textContent = 'Rs. 0';
        totalElement.textContent = 'Rs. 200';
        return;
    }
    
    cartItemsContainer.innerHTML = cart.map((item, index) => {
        const title = currentLanguage === 'ur' ? (item.titleUr || item.title) : item.title;
        return `
            <div class="cart-item">
                <img src="${item.image}" alt="${title}" class="cart-item-image">
                <div class="cart-item-info">
                    <h4 class="cart-item-title">${title}</h4>
                    <p class="cart-item-details">Size: ${item.selectedSize} | Color: ${item.selectedColor}</p>
                    <p class="cart-item-price">Rs. ${item.price.toLocaleString()}</p>
                </div>
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${index}, -1)">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span class="quantity-value">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${index}, 1)">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
                <button class="remove-item-btn" onclick="removeFromCart(${index})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    }).join('');
    
    // Update totals
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const deliveryCharges = 200;
    const total = subtotal + deliveryCharges;
    
    subtotalElement.textContent = `Rs. ${subtotal.toLocaleString()}`;
    totalElement.textContent = `Rs. ${total.toLocaleString()}`;
}

function updateQuantity(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    loadCartItems();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    loadCartItems();
}

function showCheckout() {
    if (cart.length === 0) {
        showToast('Your cart is empty!', 'error');
        return;
    }
    
    const modal = document.getElementById('checkout-modal');
    const checkoutItems = document.getElementById('checkout-items');
    const checkoutTotal = document.querySelector('.checkout-total');
    
    // Load checkout items
    checkoutItems.innerHTML = cart.map(item => {
        const title = currentLanguage === 'ur' ? (item.titleUr || item.title) : item.title;
        return `
            <div class="checkout-item">
                <span>${title} (x${item.quantity})</span>
                <span>Rs. ${(item.price * item.quantity).toLocaleString()}</span>
            </div>
        `;
    }).join('');
    
    // Update total
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const total = subtotal + 200;
    checkoutTotal.textContent = `Rs. ${total.toLocaleString()}`;
    
    modal.classList.remove('hidden');
    
    // Setup form submission
    const checkoutForm = document.getElementById('checkout-form');
    checkoutForm.onsubmit = handleCheckoutForm;
}

function handleCheckoutForm(e) {
    e.preventDefault();
    showLoading(true);
    
    const formData = new FormData(e.target);
    const orderData = {
        customerInfo: {
            name: formData.get('fullName'),
            phone: formData.get('phone'),
            email: formData.get('email'),
            city: formData.get('city'),
            address: formData.get('address')
        },
        paymentMethod: formData.get('payment'),
        items: cart,
        subtotal: cart.reduce((total, item) => total + (item.price * item.quantity), 0),
        deliveryCharges: 200,
        total: cart.reduce((total, item) => total + (item.price * item.quantity), 0) + 200,
        orderDate: new Date().toLocaleDateString(),
        orderId: 'ZN' + Date.now()
    };
    
    // Send email using EmailJS
    const emailParams = {
        to_email: 'your-email@example.com', // Replace with your email
        customer_name: orderData.customerInfo.name,
        customer_phone: orderData.customerInfo.phone,
        customer_email: orderData.customerInfo.email,
        customer_city: orderData.customerInfo.city,
        customer_address: orderData.customerInfo.address,
        payment_method: orderData.paymentMethod,
        order_id: orderData.orderId,
        order_items: cart.map(item => `${item.title} (Qty: ${item.quantity}) - Rs. ${item.price * item.quantity}`).join('\n'),
        subtotal: orderData.subtotal,
        delivery_charges: orderData.deliveryCharges,
        total_amount: orderData.total
    };
    
    emailjs.send('your-service-id', 'your-template-id', emailParams) // Replace with your EmailJS service and template IDs
        .then(() => {
            showLoading(false);
            showToast('Order placed successfully!', 'success');
            
            // Save order to user profile if logged in
            if (currentUser) {
                saveOrderToProfile(orderData);
            }
            
            // Clear cart
            cart = [];
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();
            
            // Close modal and redirect
            document.getElementById('checkout-modal').classList.add('hidden');
            showPage('home-page');
        })
        .catch(() => {
            showLoading(false);
            showToast('Failed to place order. Please try again.', 'error');
        });
}

function filterProducts() {
    const categoryFilter = document.querySelector('.category-filter').value;
    const priceFilter = document.querySelector('.price-filter').value;
    
    let filteredProducts = products;
    
    // Filter by category
    if (categoryFilter !== 'all') {
        filteredProducts = filteredProducts.filter(product => product.category === categoryFilter);
    }
    
    // Sort by price
    if (priceFilter === 'low-high') {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (priceFilter === 'high-low') {
        filteredProducts.sort((a, b) => b.price - a.price);
    }
    
    // Update display
    const productsGrid = document.getElementById('products-grid');
    productsGrid.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
    
    // Add click listeners
    productsGrid.querySelectorAll('.product-card').forEach((card, index) => {
        card.addEventListener('click', () => showProductModal(filteredProducts[index]));
    });
}

function handleSearch() {
    const searchTerm = document.querySelector('.search-input').value.toLowerCase();
    if (!searchTerm) return;
    
    const filteredProducts = products.filter(product => 
        product.title.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm) ||
        (product.titleUr && product.titleUr.includes(searchTerm)) ||
        (product.categoryUr && product.categoryUr.includes(searchTerm))
    );
    
    // Show products page with filtered results
    showPage('products-page');
    const productsGrid = document.getElementById('products-grid');
    productsGrid.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
    
    // Add click listeners
    productsGrid.querySelectorAll('.product-card').forEach((card, index) => {
        card.addEventListener('click', () => showProductModal(filteredProducts[index]));
    });
    
    // Close search bar
    document.querySelector('.search-bar').classList.add('hidden');
    document.querySelector('.search-input').value = '';
}

function setupAuthModals() {
    const loginBtn = document.querySelector('.login-btn');
    const signupBtn = document.querySelector('.signup-btn');
    const loginModal = document.getElementById('login-modal');
    const signupModal = document.getElementById('signup-modal');
    const switchToSignup = document.querySelector('.switch-to-signup');
    const switchToLogin = document.querySelector('.switch-to-login');
    
    loginBtn?.addEventListener('click', () => {
        loginModal.classList.remove('hidden');
    });
    
    signupBtn?.addEventListener('click', () => {
        signupModal.classList.remove('hidden');
    });
    
    switchToSignup?.addEventListener('click', (e) => {
        e.preventDefault();
        loginModal.classList.add('hidden');
        signupModal.classList.remove('hidden');
    });
    
    switchToLogin?.addEventListener('click', (e) => {
        e.preventDefault();
        signupModal.classList.add('hidden');
        loginModal.classList.remove('hidden');
    });
    
    // Form submissions
    document.getElementById('login-form')?.addEventListener('submit', handleLogin);
    document.getElementById('signup-form')?.addEventListener('submit', handleSignup);
    
    // Google signin buttons
    document.querySelectorAll('.google-signin-btn').forEach(btn => {
        btn.addEventListener('click', handleGoogleSignIn);
    });
}

function handleProfilePhotoUpload(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            document.getElementById('profile-preview').src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
}

function handleLogin(e) {
    e.preventDefault();
    showLoading(true);
    
    const formData = new FormData(e.target);
    const email = formData.get('email');
    const password = formData.get('password');
    
    // Simple demo login - replace with real authentication
    setTimeout(() => {
        showLoading(false);
        currentUser = {
            name: 'Demo User',
            email: email,
            avatar: 'https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg?auto=compress&cs=tinysrgb&w=100&h=100'
        };
        
        updateUserInterface();
        document.getElementById('login-modal').classList.add('hidden');
        showToast('Logged in successfully!', 'success');
    }, 1000);
}

function handleSignup(e) {
    e.preventDefault();
    showLoading(true);
    
    const formData = new FormData(e.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const password = formData.get('password');
    const photo = document.getElementById('profile-preview').src;
    
    // Simple demo signup - replace with real authentication
    setTimeout(() => {
        showLoading(false);
        currentUser = {
            name: name,
            email: email,
            avatar: photo
        };
        
        updateUserInterface();
        document.getElementById('signup-modal').classList.add('hidden');
        showToast('Account created successfully!', 'success');
    }, 1000);
}

function handleGoogleSignIn() {
    showLoading(true);
    
    // Demo Google signin - replace with real Google authentication
    setTimeout(() => {
        showLoading(false);
        currentUser = {
            name: 'Google User',
            email: 'user@gmail.com',
            avatar: 'https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg?auto=compress&cs=tinysrgb&w=100&h=100'
        };
        
        updateUserInterface();
        document.querySelectorAll('.modal').forEach(modal => modal.classList.add('hidden'));
        showToast('Logged in with Google!', 'success');
    }, 1000);
}

function updateUserInterface() {
    if (currentUser) {
        // Hide auth buttons, show user profile
        document.querySelector('.auth-buttons').classList.add('hidden');
        document.querySelector('.user-profile').classList.remove('hidden');
        
        // Update profile info
        document.querySelector('.profile-img').src = currentUser.avatar;
        document.querySelector('.profile-name').textContent = currentUser.name;
    } else {
        // Show auth buttons, hide user profile
        document.querySelector('.auth-buttons').classList.remove('hidden');
        document.querySelector('.user-profile').classList.add('hidden');
    }
}

function loadUserProfile() {
    if (!currentUser) return;
    
    // Update profile page
    document.querySelector('.profile-name-display').textContent = currentUser.name;
    document.querySelector('.profile-email-display').textContent = currentUser.email;
    document.getElementById('profile-avatar').src = currentUser.avatar;
    
    // Load orders (demo data)
    const ordersList = document.getElementById('orders-list');
    ordersList.innerHTML = `
        <div class="order-item">
            <div class="order-info">
                <div class="order-id">Order #ZN1234567</div>
                <div class="order-date">2024-01-15</div>
            </div>
            <div class="order-status completed">Completed</div>
        </div>
        <div class="order-item">
            <div class="order-info">
                <div class="order-id">Order #ZN1234568</div>
                <div class="order-date">2024-01-20</div>
            </div>
            <div class="order-status pending">Pending</div>
        </div>
    `;
    
    // Setup profile edit functionality
    const editProfileBtn = document.querySelector('.edit-profile-btn');
    const profileForm = document.getElementById('profile-form');
    const cancelEditBtn = document.querySelector('.cancel-edit-btn');
    
    editProfileBtn.addEventListener('click', () => {
        profileForm.classList.remove('hidden');
        profileForm.name.value = currentUser.name;
        profileForm.email.value = currentUser.email;
    });
    
    cancelEditBtn.addEventListener('click', () => {
        profileForm.classList.add('hidden');
    });
    
    profileForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showLoading(true);
        
        setTimeout(() => {
            currentUser.name = profileForm.name.value;
            currentUser.email = profileForm.email.value;
            
            updateUserInterface();
            loadUserProfile();
            profileForm.classList.add('hidden');
            showLoading(false);
            showToast('Profile updated successfully!', 'success');
        }, 1000);
    });
}

function saveOrderToProfile(orderData) {
    // In a real application, this would save to a database
    console.log('Order saved to user profile:', orderData);
}

function handleContactForm(e) {
    e.preventDefault();
    showLoading(true);
    
    const formData = new FormData(e.target);
    
    // Send email using EmailJS
    const emailParams = {
        from_name: formData.get('name'),
        from_email: formData.get('email'),
        phone: formData.get('phone'),
        subject: formData.get('subject'),
        message: formData.get('message'),
        to_email: 'your-email@example.com' // Replace with your email
    };
    
    emailjs.send('your-service-id', 'your-contact-template-id', emailParams) // Replace with your EmailJS IDs
        .then(() => {
            showLoading(false);
            showToast('Message sent successfully!', 'success');
            e.target.reset();
        })
        .catch(() => {
            showLoading(false);
            showToast('Failed to send message. Please try again.', 'error');
        });
}

function showToast(message, type = 'info') {
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'var(--success-color)' : type === 'error' ? 'var(--error-color)' : 'var(--primary-color)'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: var(--shadow-medium);
        z-index: 5000;
        animation: slideInRight 0.3s ease;
        max-width: 300px;
    `;
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}

function showLoading(show) {
    const spinner = document.querySelector('.loading-spinner');
    if (show) {
        spinner.classList.remove('hidden');
    } else {
        spinner.classList.add('hidden');
    }
}

// CSS animations for toast
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);