/* ============================================
   SLY GYM - VANILLA JAVASCRIPT
   All Interactive Features
   ============================================ */

// ============================================
// NAVIGATION & HAMBURGER MENU
// ============================================

const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ============================================
// BOOKING MODAL
// ============================================

const bookingModal = document.getElementById('bookingModal');
const joinBtn = document.getElementById('joinBtn');
const bookBtn = document.getElementById('bookBtn');

function openBooking() {
    bookingModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeBooking() {
    bookingModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    document.querySelector('.booking-form').reset();
}

joinBtn.addEventListener('click', openBooking);
bookBtn.addEventListener('click', openBooking);

// Close modal when clicking outside
bookingModal.addEventListener('click', (e) => {
    if (e.target === bookingModal) {
        closeBooking();
    }
});

// ============================================
// BOOKING FORM HANDLING
// ============================================

function handleBooking(event) {
    event.preventDefault();

    const fullName = document.getElementById('fullName').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    const service = document.getElementById('service').value;
    const trainer = document.getElementById('trainer').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;

    // Validation
    if (!fullName || !phone || !email || !service || !trainer || !date || !time) {
        showMessage('Please fill in all fields', 'error');
        return;
    }

    // Create booking object
    const booking = {
        id: Date.now(),
        fullName,
        phone,
        email,
        service,
        trainer,
        date,
        time,
        bookedAt: new Date().toLocaleString()
    };

    // Check for duplicate bookings
    const bookings = getBookings();
    const isDuplicate = bookings.some(b => 
        b.date === date && b.time === time && b.trainer === trainer
    );

    if (isDuplicate) {
        showMessage('This time slot is already booked. Please choose another time.', 'error');
        return;
    }

    // Save booking to LocalStorage
    bookings.push(booking);
    localStorage.setItem('slyGymBookings', JSON.stringify(bookings));

    // Show success message
    showMessage(`Booking confirmed! ${fullName}, we'll contact you at ${phone} to confirm your ${service} session with ${trainer} on ${date} at ${time}.`);

    // Close modal and reset form
    closeBooking();
}

// ============================================
// BOOKING MANAGEMENT
// ============================================

function getBookings() {
    const bookings = localStorage.getItem('slyGymBookings');
    return bookings ? JSON.parse(bookings) : [];
}

function isTimeSlotBooked(date, time, trainer) {
    const bookings = getBookings();
    return bookings.some(b => b.date === date && b.time === time && b.trainer === trainer);
}

// ============================================
// BMI CALCULATOR
// ============================================

function calculateBMI() {
    const height = parseFloat(document.getElementById('height').value);
    const weight = parseFloat(document.getElementById('weight').value);
    const resultDiv = document.getElementById('bmiResult');

    if (!height || !weight || height <= 0 || weight <= 0) {
        resultDiv.innerHTML = '<span style="color: #ff4444;">Please enter valid height and weight</span>';
        return;
    }

    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    const bmiRounded = bmi.toFixed(1);

    let category = '';
    let color = '';

    if (bmi < 18.5) {
        category = 'Underweight';
        color = '#3498db';
    } else if (bmi < 25) {
        category = 'Normal Weight';
        color = '#2ecc71';
    } else if (bmi < 30) {
        category = 'Overweight';
        color = '#f39c12';
    } else {
        category = 'Obese';
        color = '#e74c3c';
    }

    resultDiv.innerHTML = `
        <div style="color: ${color}; font-size: 1.2rem;">
            <strong>BMI: ${bmiRounded}</strong><br>
            <span style="font-size: 1rem;">${category}</span>
        </div>
    `;

    // Save BMI to LocalStorage
    saveBMIHistory(height, weight, bmiRounded, category);
}

function saveBMIHistory(height, weight, bmi, category) {
    const history = JSON.parse(localStorage.getItem('bmiHistory') || '[]');
    history.push({
        height,
        weight,
        bmi,
        category,
        date: new Date().toLocaleString()
    });
    // Keep only last 10 entries
    if (history.length > 10) {
        history.shift();
    }
    localStorage.setItem('bmiHistory', JSON.stringify(history));
}

document.getElementById('calculateBmi').addEventListener('click', calculateBMI);

// Allow Enter key to calculate
document.getElementById('weight').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') calculateBMI();
});

// ============================================
// FAQ ACCORDION
// ============================================

function toggleFaq(button) {
    const faqItem = button.parentElement;
    const isActive = faqItem.classList.contains('active');

    // Close all other FAQs
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });

    // Toggle current FAQ
    if (!isActive) {
        faqItem.classList.add('active');
    }
}

// ============================================
// GALLERY LIGHTBOX
// ============================================

let currentImageIndex = 0;
const galleryImages = document.querySelectorAll('.gallery-item img');

function openLightbox(element) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const img = element.querySelector('img');
    
    lightboxImage.src = img.src;
    lightbox.classList.add('active');
    
    // Find current image index
    currentImageIndex = Array.from(galleryImages).indexOf(img);
    
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    document.getElementById('lightboxImage').src = galleryImages[currentImageIndex].src;
}

function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    document.getElementById('lightboxImage').src = galleryImages[currentImageIndex].src;
}

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox.classList.contains('active')) return;

    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
    if (e.key === 'Escape') closeLightbox();
});

// ============================================
// CONTACT FORM
// ============================================

function handleContactForm(event) {
    event.preventDefault();

    const form = event.target;
    const name = form.querySelector('input[type="text"]').value.trim();
    const email = form.querySelector('input[type="email"]').value.trim();
    const message = form.querySelector('textarea').value.trim();

    if (!name || !email || !message) {
        showMessage('Please fill in all fields', 'error');
        return;
    }

    // Save contact message to LocalStorage
    const messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
    messages.push({
        name,
        email,
        message,
        date: new Date().toLocaleString()
    });
    localStorage.setItem('contactMessages', JSON.stringify(messages));

    showMessage(`Thank you ${name}! We've received your message and will get back to you soon.`);
    form.reset();
}

// ============================================
// SUCCESS MESSAGE
// ============================================

function showMessage(text, type = 'success') {
    const messageDiv = document.getElementById('successMessage');
    const messageText = document.getElementById('successText');

    messageText.textContent = text;
    messageDiv.classList.add('show');

    if (type === 'error') {
        messageDiv.style.backgroundColor = '#ff4444';
    } else {
        messageDiv.style.backgroundColor = '#2ecc71';
    }

    setTimeout(() => {
        messageDiv.classList.remove('show');
    }, 4000);
}

// ============================================
// SCROLL ANIMATIONS
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe service cards, pricing cards, testimonials
document.querySelectorAll('.service-card, .pricing-card, .testimonial-card, .feature-item').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// ============================================
// SMOOTH SCROLL
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================

const navbar = document.querySelector('.navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > 100) {
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.8)';
    } else {
        navbar.style.boxShadow = 'var(--shadow)';
    }

    lastScrollTop = scrollTop;
});

// ============================================
// BUTTON ANIMATIONS
// ============================================

document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mousedown', function() {
        this.style.transform = 'scale(0.98)';
    });

    btn.addEventListener('mouseup', function() {
        this.style.transform = '';
    });

    btn.addEventListener('mouseleave', function() {
        this.style.transform = '';
    });
});

// ============================================
// COUNTER ANIMATION (Optional)
// ============================================

function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// ============================================
// FORM VALIDATION
// ============================================

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\d\s\-\+\(\)]{10,}$/;
    return re.test(phone);
}

// ============================================
// LOCAL STORAGE HELPERS
// ============================================

function clearAllData() {
    if (confirm('Are you sure you want to clear all saved data?')) {
        localStorage.removeItem('slyGymBookings');
        localStorage.removeItem('bmiHistory');
        localStorage.removeItem('contactMessages');
        showMessage('All data cleared');
    }
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Set minimum date to today
    const dateInput = document.getElementById('date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);

    // Initialize animations
    console.log('Sly Gym Website Loaded Successfully!');
});

// ============================================
// UTILITY FUNCTIONS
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

// Throttle function
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ============================================
// ERROR HANDLING
// ============================================

window.addEventListener('error', (event) => {
    console.error('Error:', event.error);
});

// ============================================
// PERFORMANCE MONITORING
// ============================================

if (window.performance && window.performance.timing) {
    window.addEventListener('load', () => {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log('Page Load Time: ' + pageLoadTime + 'ms');
    });
}
