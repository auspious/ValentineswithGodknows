/**
 * ValentinesWithGoddy - Premium Gift Website
 * Main JavaScript File
 * 
 * Features:
 * - Smooth scroll navigation
 * - Header scroll effect
 * - Floating petals animation
 * - Teddy size selection
 * - Multi-step curate form
 * - Gift preview modal
 * - WhatsApp integration
 * - Reveal animations
 */

// ============================================
// Configuration
// ============================================
const CONFIG = {
    whatsappNumber: '263787909822', // Goddy's WhatsApp number
    currency: 'USD',
    animationDelay: 100
};

// ============================================
// Shopping Cart
// ============================================
let cart = [];

// ============================================
// DOM Elements
// ============================================
const elements = {
    header: document.getElementById('header'),
    navLinks: document.getElementById('navLinks'),
    navToggle: document.getElementById('navToggle'),
    petalsContainer: document.getElementById('petals'),
    teddyShowcase: document.getElementById('teddyShowcase'),
    curateForm: document.getElementById('curateForm'),
    previewModal: document.getElementById('previewModal')
};

// ============================================
// Initialize Application
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initHeaderScroll();
    initFloatingPetals();
    initSizeSelector();
    initCurateForm();
    initRevealAnimations();
    initSmoothScroll();
    initCart();
    updateCartBadge();
});

// ============================================
// Navigation
// ============================================
function initNavigation() {
    const navToggle = elements.navToggle;
    const navLinks = elements.navLinks;

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            navToggle.classList.toggle('active');
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
    }
}

// ============================================
// Header Scroll Effect
// ============================================
function initHeaderScroll() {
    const header = elements.header;

    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
}

// ============================================
// Floating Petals Animation
// ============================================
function initFloatingPetals() {
    const container = elements.petalsContainer;
    if (!container) return;

    const petalCount = 15;

    for (let i = 0; i < petalCount; i++) {
        createPetal(container, i);
    }
}

function createPetal(container, index) {
    const petal = document.createElement('div');
    petal.className = 'petal';

    // Random positioning and timing
    const left = Math.random() * 100;
    const delay = Math.random() * 10;
    const duration = 10 + Math.random() * 10;
    const size = 15 + Math.random() * 25;

    petal.style.cssText = `
        left: ${left}%;
        width: ${size}px;
        height: ${size}px;
        animation-duration: ${duration}s;
        animation-delay: ${delay}s;
    `;

    container.appendChild(petal);
}

// ============================================
// Teddy Size Selector
// ============================================
function initSizeSelector() {
    const sizeOptions = document.querySelectorAll('.size-option');
    const productCards = document.querySelectorAll('.product-card[data-category]');

    sizeOptions.forEach(option => {
        option.addEventListener('click', () => {
            // Remove active class from all options
            sizeOptions.forEach(opt => opt.classList.remove('active'));

            // Add active class to clicked option
            option.classList.add('active');

            // Get selected size
            const selectedSize = option.dataset.size;

            // Filter products (optional - show all but highlight selected)
            filterTeddies(selectedSize, productCards);
        });
    });
}

function filterTeddies(size, cards) {
    cards.forEach(card => {
        const category = card.dataset.category;

        if (size === 'monumental') {
            // Show all with a message for custom order
            card.style.opacity = '0.6';
            card.style.transform = 'scale(0.95)';
        } else if (category === size) {
            card.style.opacity = '1';
            card.style.transform = 'scale(1.02)';
            card.style.boxShadow = '0 30px 80px rgba(139, 30, 63, 0.2)';
        } else {
            card.style.opacity = '0.7';
            card.style.transform = 'scale(1)';
            card.style.boxShadow = '';
        }
    });
}

// ============================================
// Multi-Step Curate Form
// ============================================
let currentStep = 1;
const totalSteps = 3;

function initCurateForm() {
    const nextBtn = document.getElementById('nextStep');
    const prevBtn = document.getElementById('prevStep');
    const submitBtn = document.getElementById('submitCurate');

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (currentStep < totalSteps) {
                goToStep(currentStep + 1);
            }
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentStep > 1) {
                goToStep(currentStep - 1);
            }
        });
    }

    if (submitBtn) {
        submitBtn.addEventListener('click', showGiftPreview);
    }
}

function goToStep(step) {
    // Hide current step
    const currentFormStep = document.querySelector(`.form-step[data-step="${currentStep}"]`);
    if (currentFormStep) {
        currentFormStep.classList.remove('active');
    }

    // Show new step
    const newFormStep = document.querySelector(`.form-step[data-step="${step}"]`);
    if (newFormStep) {
        newFormStep.classList.add('active');
    }

    // Update progress dots
    document.querySelectorAll('.progress-dot').forEach(dot => {
        dot.classList.remove('active');
        if (parseInt(dot.dataset.step) <= step) {
            dot.classList.add('active');
        }
    });

    // Update buttons
    const prevBtn = document.getElementById('prevStep');
    const nextBtn = document.getElementById('nextStep');
    const submitBtn = document.getElementById('submitCurate');

    if (prevBtn) {
        prevBtn.style.display = step > 1 ? 'block' : 'none';
    }

    if (nextBtn) {
        nextBtn.style.display = step < totalSteps ? 'block' : 'none';
    }

    if (submitBtn) {
        submitBtn.style.display = step === totalSteps ? 'flex' : 'none';
    }

    currentStep = step;
}

// ============================================
// Gift Preview Modal
// ============================================
function showGiftPreview() {
    const message = document.getElementById('giftMessage').value || 'Your heartfelt message...';
    const sender = document.getElementById('senderName').value || 'Your Name';

    document.getElementById('previewMessage').textContent = `"${message}"`;
    document.getElementById('previewSender').textContent = sender;

    elements.previewModal.classList.add('active');
}

function closePreview() {
    elements.previewModal.classList.remove('active');
}

// Close modal when clicking overlay
if (elements.previewModal) {
    elements.previewModal.addEventListener('click', (e) => {
        if (e.target === elements.previewModal) {
            closePreview();
        }
    });
}

// ============================================
// WhatsApp Integration
// ============================================
function enquireProduct(productName) {
    const message = `Hi Goddy! \uD83D\uDC95

\uD83C\uDF10 *Enquiry via ValentinesWithGoddy Website*

I'd like to enquire about:

\uD83C\uDF81 *${productName}*

Could you please provide more details and pricing? Thank you! \u2728`;

    openWhatsApp(message);
}

function submitToWhatsApp() {
    // Gather all form data
    const recipientName = document.getElementById('recipientName').value || 'Not specified';
    const relationship = document.getElementById('relationship').value || 'Not specified';
    const budget = document.getElementById('budget').value || 'Not specified';
    const personality = document.getElementById('personality').value || 'Not specified';
    const giftMessage = document.getElementById('giftMessage').value || 'Not specified';
    const senderName = document.getElementById('senderName').value || 'Not specified';

    // Get selected moods
    const selectedMoods = [];
    document.querySelectorAll('.mood-option input:checked').forEach(checkbox => {
        selectedMoods.push(checkbox.value);
    });
    const moods = selectedMoods.length > 0 ? selectedMoods.join(', ') : 'Not specified';

    // Compose WhatsApp message
    const message = `Hi Goddy! \uD83D\uDC95

\uD83C\uDF10 *Enquiry via ValentinesWithGoddy Website*

I'd like to enquire about a *Golden Box* bespoke gift!

\uD83D\uDCCB *ENQUIRY DETAILS*

\uD83D\uDC64 *Recipient:* ${recipientName}
\uD83D\uDC91 *Relationship:* ${relationship}
\uD83D\uDCB0 *Budget:* ${budget}
\uD83C\uADAD *Mood:* ${moods}

\uD83D\uDCDD *About Them:*
${personality}

\uD83D\uDC8C *Gift Card Message:*
"${giftMessage}"

\u270D\uFE0F *From:* ${senderName}

Please help me create something magical! \u2728`;

    openWhatsApp(message);
    closePreview();
}

function openWhatsApp(message) {
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
}

// ============================================
// Reveal Animations on Scroll
// ============================================
function initRevealAnimations() {
    const revealElements = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * CONFIG.animationDelay);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });
}

// ============================================
// Smooth Scroll
// ============================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');

            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const headerHeight = elements.header ? elements.header.offsetHeight : 0;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// Utility Functions
// ============================================

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: CONFIG.currency
    }).format(amount);
}

// ============================================
// Keyboard Navigation
// ============================================
document.addEventListener('keydown', (e) => {
    // Close modal on Escape
    if (e.key === 'Escape') {
        closePreview();
        closeCartModal();
        elements.navLinks?.classList.remove('active');
        elements.navToggle?.classList.remove('active');
    }
});

// ============================================
// Shopping Cart Functions
// ============================================
function initCart() {
    // Load cart from localStorage if available
    const savedCart = localStorage.getItem('valentinesCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartBadge();
    }
}

function addToCart(productName, productImage) {
    // Check if item already exists
    const existingItem = cart.find(item => item.name === productName);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: Date.now(),
            name: productName,
            image: productImage || 'images/golden-box.png',
            quantity: 1
        });
    }

    // Save to localStorage
    localStorage.setItem('valentinesCart', JSON.stringify(cart));

    // Update UI
    updateCartBadge();
    showAddedToCartNotification(productName);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('valentinesCart', JSON.stringify(cart));
    updateCartBadge();
    renderCartItems();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            localStorage.setItem('valentinesCart', JSON.stringify(cart));
            renderCartItems();
        }
    }
}

function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    if (badge) {
        badge.textContent = totalItems;
        badge.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

function showAddedToCartNotification(productName) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
        </svg>
        <span>${productName} added to cart!</span>
    `;
    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => notification.classList.add('show'), 10);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function openCartModal() {
    const modal = document.getElementById('cartModal');
    if (modal) {
        renderCartItems();
        modal.classList.add('active');
    }
}

function closeCartModal() {
    const modal = document.getElementById('cartModal');
    if (modal) {
        modal.classList.remove('active');
    }
}

function renderCartItems() {
    const container = document.getElementById('cartItems');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="cart-empty">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="currentColor" style="opacity: 0.3;">
                    <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
                </svg>
                <p>Your cart is empty</p>
                <a href="#collection" class="btn btn-secondary" onclick="closeCartModal()">Browse Collection</a>
            </div>
        `;
        document.getElementById('checkoutSection').style.display = 'none';
        return;
    }

    let html = '';
    cart.forEach(item => {
        html += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <div class="cart-item-quantity">
                        <button onclick="updateQuantity(${item.id}, -1)" class="qty-btn">−</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, 1)" class="qty-btn">+</button>
                    </div>
                </div>
                <button onclick="removeFromCart(${item.id})" class="cart-item-remove" title="Remove">✕</button>
            </div>
        `;
    });

    container.innerHTML = html;
    document.getElementById('checkoutSection').style.display = 'block';
}

function processCheckout() {
    const customerName = document.getElementById('checkoutName').value || 'Not specified';
    const customerPhone = document.getElementById('checkoutPhone').value || 'Not specified';
    const customRequest = document.getElementById('customRequest').value || 'No special requests';

    // Build cart items list
    let itemsList = cart.map(item => `• ${item.name} (Qty: ${item.quantity})`).join('\n');

    // Compose WhatsApp message
    const message = `Hi Goddy! \uD83D\uDC95

\uD83C\uDF10 *ORDER via ValentinesWithGoddy Website*

\uD83D\uDED2 *CART ITEMS:*
${itemsList}

\uD83D\uDC64 *Customer Details:*
• Name: ${customerName}
• Phone: ${customerPhone}

\u2728 *Special Requests/Customization:*
${customRequest}

Please confirm availability and provide pricing. Thank you! \uD83D\uDC9D`;

    openWhatsApp(message);

    // Clear cart after checkout
    cart = [];
    localStorage.removeItem('valentinesCart');
    updateCartBadge();
    closeCartModal();
}

// Close cart modal when clicking overlay
document.addEventListener('click', (e) => {
    const cartModal = document.getElementById('cartModal');
    const letterModal = document.getElementById('letterModal');
    if (e.target === cartModal) {
        closeCartModal();
    }
    if (e.target === letterModal) {
        closeLetterModal();
    }
});

// ============================================
// Valentine's Letter Functions
// ============================================
function openLetterModal() {
    const modal = document.getElementById('letterModal');
    if (modal) {
        modal.classList.add('active');
    }
}

function closeLetterModal() {
    const modal = document.getElementById('letterModal');
    if (modal) {
        modal.classList.remove('active');
    }
}

function submitLetter() {
    const senderName = document.getElementById('senderNameLetter').value || 'Not specified';
    const recipientName = document.getElementById('recipientNameLetter').value || 'Not specified';
    const letterMessage = document.getElementById('letterMessage').value || 'No message provided';
    const contactNumber = document.getElementById('letterContact').value || 'Not specified';

    // Compose WhatsApp message
    const message = `Hi Goddy! \uD83D\uDC8C

\uD83C\uDF10 *LOVE LETTER ORDER via ValentinesWithGoddy Website*

\uD83D\uDCDD *LETTER DETAILS:*

\u270D\uFE0F *From:* ${senderName}
\uD83D\uDC95 *To:* ${recipientName}

\uD83D\uDC8C *Message to be handwritten:*
"${letterMessage}"

\uD83D\uDCF1 *Contact Number:* ${contactNumber}

Please create a beautiful handwritten Valentine's letter with wax seal! \uD83D\uDC9D`;

    openWhatsApp(message);
    closeLetterModal();

    // Clear form
    document.getElementById('senderNameLetter').value = '';
    document.getElementById('recipientNameLetter').value = '';
    document.getElementById('letterMessage').value = '';
    document.getElementById('letterContact').value = '';
}

// ============================================
// Console Branding
// ============================================
console.log('%c💕 ValentinesWithGoddy', 'font-size: 24px; font-weight: bold; color: #8B1E3F;');
console.log('%cCommissioning memories, not just gifts.', 'font-size: 14px; color: #C9A855;');
