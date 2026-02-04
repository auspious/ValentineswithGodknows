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
    whatsappNumber: 'YOUR_PHONE_NUMBER', // Replace with actual WhatsApp number
    currency: 'USD',
    animationDelay: 100
};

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
function orderProduct(productName, price) {
    const message = `Hi Goddy! 💕\n\nI'd like to order:\n\n🎁 *${productName}*\n💰 Price: $${price} USD\n\nCould you help me complete this order?`;
    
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
    const message = `Hi Goddy! 💕

I'd like to commission a *Golden Box* bespoke gift!

📋 *ORDER DETAILS*

👤 *Recipient:* ${recipientName}
💑 *Relationship:* ${relationship}
💰 *Budget:* ${budget}
🎭 *Mood:* ${moods}

📝 *About Them:*
${personality}

💌 *Gift Card Message:*
"${giftMessage}"

✍️ *From:* ${senderName}

Please help me create something magical! ✨`;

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
        anchor.addEventListener('click', function(e) {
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
        elements.navLinks?.classList.remove('active');
        elements.navToggle?.classList.remove('active');
    }
});

// ============================================
// Console Branding
// ============================================
console.log('%c💕 ValentinesWithGoddy', 'font-size: 24px; font-weight: bold; color: #8B1E3F;');
console.log('%cCommissioning memories, not just gifts.', 'font-size: 14px; color: #C9A855;');
