// ========== MOBILE MENU ==========
const hamburger = document.getElementById('hamburger');
const navLinksEl = document.getElementById('navLinks');

if (hamburger && navLinksEl) {
    hamburger.addEventListener('click', () => {
        navLinksEl.classList.toggle('active');
        hamburger.setAttribute('aria-expanded', navLinksEl.classList.contains('active'));
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinksEl.classList.remove('active');
        });
    });
}

// ========== NAVBAR SCROLL EFFECT ==========
const navbar = document.getElementById('navbar');
if (navbar) {
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });
}

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (!targetId || targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ========== ACTIVE NAV LINK ==========
(function setActiveNavLink() {
    const currentPath = window.location.pathname;
    document.querySelectorAll('.nav-links li:not(:last-child) a').forEach(link => {
        const href = link.getAttribute('href');
        const linkFile = href.split('/').pop().split('#')[0];
        const currentFile = currentPath.split('/').pop() || 'index.html';

        if (
            linkFile === currentFile ||
            (currentFile === '' && linkFile === 'index.html') ||
            href === currentPath
        ) {
            link.classList.add('active');
        }
    });
})();

// ========== SCROLL REVEAL ==========
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ========== PROJECT DATA ==========
const projects = {
    tokyobay: {
        id: 'tokyobay',
        title: 'Tokyo Bay Malang Academy',
        category: 'Multi-language Landing Page / Education',
        description: 'Multi-language (ID/EN/JP) landing page for Japanese language course institution. Features JLPT programs N5-N3, SMK special program, social proof stats, inquiry form, and WhatsApp integration.',
        tech: ['HTML5', 'CSS3', 'JavaScript', 'i18n', 'Custom SVG'],
        demo: 'https://tokyobay-malang.jp/',
        image: 'assets/images/mocktb.png'
    },
    b3trans: {
        id: 'b3trans',
        title: 'B3TRANS',
        category: 'Business Website / Transportation',
        description: 'Car rental with driver service website based in Batu, Malang. Features core services, professional drivers, well-maintained fleets, and a destinations page showcasing popular tourist spots in Malang Raya to simplify travel planning.',
        tech: ['Laravel', 'Next JS', 'PHP', 'Responsive Design'],
        demo: 'https://b3trans.com/',
        image: 'assets/images/mockb3.png'
    },
    campgear: {
        id: 'campgear',
        title: 'CampGear',
        category: 'E-commerce / Rental Platform',
        description: 'Full-stack camping equipment rental platform with real-time booking, Midtrans payment gateway, admin dashboard, and responsive UI.',
        tech: ['Laravel 11', 'React', 'Vite', 'Tailwind CSS', 'Midtrans API', 'MySQL'],
        demo: 'https://campgear-frontend.vercel.app/',
        image: 'assets/images/campmock.png',
        testCredentials: [
            { label: 'Admin', value: 'admin@campgear.com / password' },
        ],
        sandboxCard: '4811 1111 1111 1114'
    },
    legitama: {
        id: 'legitama',
        title: 'Legitama Law Firm',
        category: 'Law Firm Website',
        description: 'Professional legal website with modern design, seamless user experience, and WhatsApp consultation integration for client acquisition.',
        tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive', 'SEO Ready'],
        demo: 'https://legitamalaw.vercel.app/',
        image: 'assets/images/mocklaw.png'
    },
    cilok: {
        id: 'cilok',
        title: 'Cilok Sam Tejo',
        category: 'UMKM Food Business',
        description: 'Interactive landing page for a local food business with WhatsApp ordering integration, delivery radius checker, and order tracking via Google Sheets.',
        tech: ['HTML5', 'CSS3', 'JavaScript', 'WhatsApp API', 'SheetDB'],
        demo: 'https://cilok-sam-tejo.vercel.app',
        image: 'assets/images/mockcil.png'
    },
    alchemist: {
        id: 'alchemist',
        title: 'The Alchemist',
        category: 'Landing Page / Hospitality',
        description: 'Elegant landing page for an exclusive bar and lounge. Features a sophisticated brand identity with premium cocktail experiences, intimate atmosphere, and location information.',
        tech: ['HTML5', 'CSS3', 'JavaScript'],
        demo: 'https://alchemist-inky.vercel.app/',
        image: 'assets/images/mockalc.png'
    },
    project5: {
        id: 'project5',
        title: 'Project Name 5',
        category: 'Category',
        description: 'Project description goes here. Add your project details.',
        tech: ['Tech 1', 'Tech 2', 'Tech 3'],
        demo: '#',
        image: 'assets/images/placeholder.png'
    },
    project6: {
        id: 'project6',
        title: 'Project Name 6',
        category: 'Category',
        description: 'Project description goes here. Add your project details.',
        tech: ['Tech 1', 'Tech 2', 'Tech 3'],
        demo: '#',
        image: 'assets/images/placeholder.png'
    },
};

// ========== RENDER WORK GRID ==========
const workGrid = document.getElementById('workGrid');

if (workGrid) {
    let html = '';
    Object.values(projects).forEach(project => {
        html += `
            <div class="work-card" data-project="${project.id}">
                <div class="work-thumbnail">
                    <img src="${project.image}" alt="${project.title}" loading="lazy">
                    <div class="work-overlay">
                        <span>View Project →</span>
                    </div>
                </div>
                <h4>${project.title}</h4>
                <p>${project.category}</p>
            </div>
        `;
    });
    workGrid.innerHTML = html;
}

// ========== MODAL ==========
const modal = document.getElementById('projectModal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');
const modalOverlay = document.querySelector('.modal-overlay');

function openModal(projectId) {
    const project = projects[projectId];
    if (!project) return;

    // Generate test credentials 
    let testCredentialsHTML = '';
    if (project.testCredentials && project.testCredentials.length > 0) {
        testCredentialsHTML = `
            <div class="test-credentials">
                <p class="test-credentials-label">
                    <i class="fas fa-key" aria-hidden="true"></i> Test Credentials
                </p>
                ${project.testCredentials.map(cred => `
                    <p class="test-credentials-item">
                        <strong>${cred.label}:</strong> ${cred.value}
                    </p>
                `).join('')}
                ${project.sandboxCard ? `<p class="test-credentials-sandbox">💳 Sandbox Card: ${project.sandboxCard}</p>` : ''}
            </div>
        `;
    }

    modalBody.innerHTML = `
        <img src="${project.image}" alt="${project.title}">
        <span class="work-category">${project.category}</span>
        <h3>${project.title}</h3>
        <p class="modal-description">${project.description}</p>
        ${testCredentialsHTML}
        <div class="work-tech">
            ${project.tech.map(t => `<span>${t}</span>`).join('')}
        </div>
        <div class="modal-links">
            <a href="${project.demo}" class="btn-primary" target="_blank" rel="noopener">
                Live Demo <i class="fas fa-arrow-right" aria-hidden="true"></i>
            </a>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Event listeners for modal
if (modal) {
    // Click on work cards
    document.querySelectorAll('.work-card').forEach(card => {
        card.addEventListener('click', () => {
            const projectId = card.dataset.project;
            openModal(projectId);
        });
    });

    // Close button
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    // Overlay click
    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeModal);
    }

    // Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // Close on click outside modal content
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
}

// ========== CONTACT FORM (EMAILJS) ==========
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById('name')?.value?.trim();
        const email = document.getElementById('email')?.value?.trim();
        const interest = document.getElementById('interest')?.value;
        const message = document.getElementById('message')?.value?.trim();
        const statusDiv = document.getElementById('formStatus');
        const submitBtn = contactForm.querySelector('button[type="submit"]');

        // Validasi
        if (!name || !email || !interest || !message) {
            statusDiv.innerHTML = '<span style="color:#E53935;">Please fill in all fields.</span>';
            return;
        }

        // Validasi email sederhana
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            statusDiv.innerHTML = '<span style="color:#E53935;">Please enter a valid email address.</span>';
            return;
        }

        // Siapkan data untuk EmailJS
        const templateParams = {
            from_name: name,
            from_email: email,
            interest: interest,
            message: message,
            to_email: 'grafintstudio@gmail.com'
        };

        const originalHTML = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;

        try {
            // ===== KONFIGURASI EMAILJS =====
            // GANTI dengan data dari akun EmailJS kamu:
            const serviceID = 'service_c8kdflm';     
            const templateID = 'template_v8n5ccq';   
            // =================================

            const response = await emailjs.send(serviceID, templateID, templateParams);
            
            if (response.status === 200) {
                statusDiv.innerHTML = '<span style="color:#4A6FA5;">✓ Message sent! I\'ll get back to you soon.</span>';
                contactForm.reset();
            } else {
                throw new Error('Failed to send');
            }

        } catch (error) {
            console.error('EmailJS Error:', error);
            statusDiv.innerHTML = '<span style="color:#E53935;">❌ Something went wrong. Please try again or contact us directly via WhatsApp.</span>';
        }

        submitBtn.innerHTML = originalHTML;
        submitBtn.disabled = false;

        setTimeout(() => { 
            if (statusDiv.innerHTML.includes('✓')) {
                statusDiv.innerHTML = ''; 
            }
        }, 8000);
    });
}

console.log('Grafint — loaded.');