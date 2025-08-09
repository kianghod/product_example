// Apple-Style Clean JavaScript for MachineCorp

// Machine Data
const machines = [
    {
        id: 1,
        title: "CNC Precision Mill",
        description: "High-precision milling for complex manufacturing operations",
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop&auto=format&q=80",
        category: "manufacturing",
        badge: "Precision",
        model: "MC-5000",
        power: "75 HP",
        capacity: "2000 kg",
        fullDescription: "Our flagship CNC milling machine delivers unmatched precision and reliability for heavy-duty manufacturing operations. Built with hardened steel construction and advanced servo motors for maximum accuracy and longevity.",
        features: ["5-axis machining", "Hardened steel frame", "Advanced control system", "Automatic tool changer"]
    },
    {
        id: 2,
        title: "Industrial Excavator",
        description: "Heavy-duty excavator for demanding construction projects",
        image: "https://images.unsplash.com/photo-1581093458791-9d42e20c5b3e?w=600&h=400&fit=crop&auto=format&q=80",
        category: "construction",
        badge: "Heavy Duty",
        model: "EX-2500",
        power: "285 HP",
        capacity: "25 ton",
        fullDescription: "Built to handle the toughest construction challenges, this excavator combines power, precision, and durability. Features advanced hydraulic systems and reinforced steel construction for maximum productivity.",
        features: ["Hydraulic system", "Reinforced boom", "Climate control cab", "GPS integration"]
    },
    {
        id: 3,
        title: "Smart Packaging Line",
        description: "Automated packaging solution for high-volume production",
        image: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=600&h=400&fit=crop&auto=format&q=80",
        category: "manufacturing",
        badge: "Smart",
        model: "AP-3000",
        power: "45 HP",
        capacity: "500 units/hr",
        fullDescription: "Streamline your production with our state-of-the-art automated packaging system. Integrates seamlessly with existing production lines and delivers consistent, high-quality packaging results.",
        features: ["PLC control", "Vision system", "Modular design", "Remote monitoring"]
    },
    {
        id: 4,
        title: "Precision Harvester",
        description: "Advanced combine harvester for efficient crop processing",
        image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&h=400&fit=crop&auto=format&q=80",
        category: "agriculture",
        badge: "Advanced",
        model: "AH-8000",
        power: "400 HP",
        capacity: "15 ton/hr",
        fullDescription: "Maximize your harvest efficiency with our advanced combine harvester. Features cutting-edge threshing technology and intelligent grain monitoring for optimal crop processing.",
        features: ["Threshing system", "GPS navigation", "Grain monitoring", "Self-leveling"]
    },
    {
        id: 5,
        title: "Industrial Compressor",
        description: "Heavy-duty air compressor for large-scale applications",
        image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&h=400&fit=crop&auto=format&q=80",
        category: "manufacturing",
        badge: "Industrial",
        model: "IC-1500",
        power: "150 HP",
        capacity: "1500 CFM",
        fullDescription: "Reliable compressed air solution for demanding industrial environments. Built with premium components and advanced cooling systems for continuous operation and maximum efficiency.",
        features: ["Variable speed drive", "Heat recovery", "Oil-free design", "Smart controls"]
    },
    {
        id: 6,
        title: "Precision Lathe",
        description: "Computer-controlled lathe for high-precision operations",
        image: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=600&h=400&fit=crop&auto=format&q=80",
        category: "manufacturing",
        badge: "Precision",
        model: "PL-4500",
        power: "60 HP",
        capacity: "500 kg",
        fullDescription: "Achieve unparalleled machining precision with our advanced CNC lathe system. Perfect for complex turning operations requiring tight tolerances and superior surface finishes.",
        features: ["Live tooling", "Sub-spindle", "Bar feeder", "Chip conveyor"]
    }
];

// Global State
let currentFilter = 'all';
let currentMachine = null;

// DOM Elements
const machinesGrid = document.getElementById('machinesGrid');
const modal = document.getElementById('machineModal');
const modalClose = document.getElementById('modalClose');
const navToggle = document.getElementById('navToggle');
const themeToggle = document.getElementById('themeToggle');
const mobileNav = document.getElementById('mobileNav');
const contactForm = document.getElementById('contactForm');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    setupNavigation();
    setupTheme();
    setupMachines();
    setupModal();
    setupForm();
    loadMachines();
    addImageFallbacks();
}

// Navigation
function setupNavigation() {
    // Smooth scrolling for nav items
    document.querySelectorAll('.nav-item, .mobile-nav-item').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const nav = document.querySelector('.nav');
                const navHeight = nav ? nav.offsetHeight : 80;
                const offsetTop = targetElement.offsetTop - navHeight;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Close mobile nav if open
                if (link.classList.contains('mobile-nav-item')) {
                    toggleMobileNav();
                }
            }
        });
    });

    // Mobile navigation toggle
    if (navToggle) {
        navToggle.addEventListener('click', toggleMobileNav);
    }

    // Update active nav link on scroll
    window.addEventListener('scroll', updateActiveNavLink);

    // Navbar background on scroll
    window.addEventListener('scroll', updateNavbarBackground);
}

function toggleMobileNav() {
    if (mobileNav && navToggle) {
        mobileNav.classList.toggle('active');
        navToggle.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        if (mobileNav.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-item');
    
    let currentSectionId = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 80;
        const sectionHeight = section.offsetHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSectionId = section.getAttribute('id');
        }
    });
    
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${currentSectionId}`) {
            item.classList.add('active');
        }
    });
}

function updateNavbarBackground() {
    const nav = document.querySelector('.nav');
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    
    if (window.scrollY > 50) {
        nav.style.background = isDark ? 'rgba(29, 29, 31, 0.85)' : 'rgba(255, 255, 255, 0.85)';
    } else {
        nav.style.background = isDark ? 'rgba(29, 29, 31, 0.72)' : 'rgba(255, 255, 255, 0.72)';
    }
}

// Theme Management
function setupTheme() {
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Load saved theme or default to light
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    updateThemeIcon(newTheme);
    localStorage.setItem('theme', newTheme);
}

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    updateNavbarBackground(); // Update navbar immediately
}

function updateThemeIcon(theme) {
    if (!themeToggle) return;
    
    const lightIcon = themeToggle.querySelector('.theme-icon-light');
    const darkIcon = themeToggle.querySelector('.theme-icon-dark');
    
    if (theme === 'dark') {
        // Show moon icon, hide sun icon
        if (lightIcon) {
            lightIcon.style.opacity = '0';
            lightIcon.style.transform = 'rotate(-180deg)';
        }
        if (darkIcon) {
            darkIcon.style.opacity = '1';
            darkIcon.style.transform = 'rotate(0deg)';
        }
    } else {
        // Show sun icon, hide moon icon
        if (lightIcon) {
            lightIcon.style.opacity = '1';
            lightIcon.style.transform = 'rotate(0deg)';
        }
        if (darkIcon) {
            darkIcon.style.opacity = '0';
            darkIcon.style.transform = 'rotate(180deg)';
        }
    }
}

// Image Fallback Management
function addImageFallbacks() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (!img.hasAttribute('onerror')) {
            img.onerror = function() {
                this.src = createFallbackImage(this.alt || 'Image');
                this.onerror = null;
            };
        }
    });
}

function createFallbackImage(altText) {
    const svg = `
        <svg width="600" height="400" viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="600" height="400" fill="#F5F5F7"/>
            <rect x="250" y="150" width="100" height="100" rx="10" fill="#FF6B00"/>
            <text x="300" y="220" text-anchor="middle" fill="#000" font-size="14" font-family="Arial">${altText}</text>
        </svg>
    `;
    return 'data:image/svg+xml;base64,' + btoa(svg);
}

// Machines
function setupMachines() {
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const filter = e.target.getAttribute('data-filter');
            setActiveFilter(e.target);
            filterMachines(filter);
        });
    });
}

function setActiveFilter(activeButton) {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    activeButton.classList.add('active');
}

function filterMachines(category) {
    currentFilter = category;
    loadMachines();
}

function loadMachines() {
    if (!machinesGrid) return;
    
    machinesGrid.innerHTML = '';
    
    const filteredMachines = currentFilter === 'all' 
        ? machines 
        : machines.filter(machine => machine.category === currentFilter);
    
    filteredMachines.forEach((machine, index) => {
        const machineCard = createMachineCard(machine);
        machineCard.style.animationDelay = `${index * 0.1}s`;
        machinesGrid.appendChild(machineCard);
    });
}

function createMachineCard(machine) {
    const card = document.createElement('div');
    card.className = 'machine-card';
    card.innerHTML = `
        <img src="${machine.image}" 
             alt="${machine.title}" 
             class="machine-image" 
             loading="lazy"
             onerror="this.src='${createFallbackImage(machine.title)}'; this.onerror=null;">
        <div class="machine-content">
            <div class="machine-badge">${machine.badge}</div>
            <h3 class="machine-title">${machine.title}</h3>
            <p class="machine-description">${machine.description}</p>
            <div class="machine-specs">
                <span class="machine-spec">${machine.power}</span>
                <span class="machine-spec">${machine.capacity}</span>
                <span class="machine-spec">${machine.model}</span>
            </div>
        </div>
    `;
    
    card.addEventListener('click', () => openModal(machine));
    
    return card;
}

// Modal
function setupModal() {
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    // Close modal on overlay click
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-overlay')) {
            closeModal();
        }
    });
    
    // Close modal on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && modal.style.display === 'block') {
            closeModal();
        }
    });
}

function openModal(machine) {
    if (!modal) return;
    
    currentMachine = machine;
    
    // Update modal content
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalBadge = document.getElementById('modalBadge');
    const modalModel = document.getElementById('modalModel');
    const modalPower = document.getElementById('modalPower');
    const modalCapacity = document.getElementById('modalCapacity');
    const modalFeatures = document.getElementById('modalFeatures');
    
    if (modalImage) modalImage.src = machine.image;
    if (modalImage) modalImage.alt = machine.title;
    if (modalTitle) modalTitle.textContent = machine.title;
    if (modalDescription) modalDescription.textContent = machine.fullDescription;
    if (modalBadge) modalBadge.textContent = machine.badge;
    if (modalModel) modalModel.textContent = machine.model;
    if (modalPower) modalPower.textContent = machine.power;
    if (modalCapacity) modalCapacity.textContent = machine.capacity;
    
    if (modalFeatures && machine.features) {
        modalFeatures.innerHTML = machine.features
            .map(feature => `<div class="feature">${feature}</div>`)
            .join('');
    }
    
    // Show modal
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Add opening animation
    requestAnimationFrame(() => {
        modal.style.opacity = '1';
    });
}

function closeModal() {
    if (!modal) return;
    
    modal.style.opacity = '0';
    
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        currentMachine = null;
    }, 300);
}

// Form
function setupForm() {
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', handleFormSubmit);
    
    // Add input validation
    const inputs = contactForm.querySelectorAll('.form-input');
    inputs.forEach(input => {
        input.addEventListener('blur', validateInput);
    });
}

function validateInput(e) {
    const input = e.target;
    const value = input.value.trim();
    
    // Simple validation
    if (input.hasAttribute('required') && !value) {
        input.style.borderColor = '#FF6B00';
    } else {
        input.style.borderColor = '';
    }
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const submitButton = contactForm.querySelector('button[type="submit"]');
    
    // Simple form validation
    const requiredInputs = contactForm.querySelectorAll('[required]');
    let isValid = true;
    
    requiredInputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = '#FF6B00';
        }
    });
    
    if (!isValid) {
        showNotification('Please fill in all required fields.', 'error');
        return;
    }
    
    // Simulate form submission
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;
    
    setTimeout(() => {
        showNotification('Message sent successfully!', 'success');
        contactForm.reset();
        submitButton.textContent = 'Send message';
        submitButton.disabled = false;
    }, 1500);
}

// Utility Functions
function requestQuote() {
    const subject = currentMachine 
        ? `Quote Request - ${currentMachine.title}` 
        : 'Quote Request';
    const body = currentMachine 
        ? `I am interested in getting a quote for the ${currentMachine.title} (Model: ${currentMachine.model}). Please provide detailed pricing and availability information.`
        : 'I am interested in getting a quote for your industrial machinery. Please contact me with more information.';
    
    const emailUrl = `mailto:sales@machinecorp.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(emailUrl);
    
    showNotification('Email client opened. Quote request ready to send!', 'success');
}

function contactUs() {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
        const offsetTop = contactSection.offsetTop - 60;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
        closeModal();
    }
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <div style="
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#FF6B00' : '#ff4444'};
            color: white;
            padding: 16px 24px;
            border-radius: 12px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
            z-index: 3000;
            font-size: 17px;
            font-weight: 500;
            opacity: 0;
            transform: translateY(-20px);
            transition: all 0.3s ease;
        ">
            ${message}
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    requestAnimationFrame(() => {
        const notificationEl = notification.firstElementChild;
        notificationEl.style.opacity = '1';
        notificationEl.style.transform = 'translateY(0)';
    });
    
    // Remove after delay
    setTimeout(() => {
        const notificationEl = notification.firstElementChild;
        notificationEl.style.opacity = '0';
        notificationEl.style.transform = 'translateY(-20px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Smooth button interactions
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn')) {
        // Add click animation
        e.target.style.transform = 'scale(0.95)';
        setTimeout(() => {
            e.target.style.transform = '';
        }, 150);
    }
});

// Initialize smooth scroll for hero buttons
document.addEventListener('DOMContentLoaded', () => {
    const heroButtons = document.querySelectorAll('.hero-actions .btn');
    heroButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            if (button.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const targetId = button.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const offsetTop = targetElement.offsetTop - 60;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});

// Performance optimization: Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Animate stats numbers
            if (entry.target.classList.contains('stat-number')) {
                animateNumber(entry.target);
            }
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.stat-number, .machine-card');
    animatedElements.forEach(el => observer.observe(el));
});

function animateNumber(element) {
    const target = parseInt(element.textContent.replace(/\D/g, ''));
    const suffix = element.textContent.replace(/[\d\s]/g, '');
    let current = 0;
    const increment = target / 50;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current) + suffix;
    }, 30);
}