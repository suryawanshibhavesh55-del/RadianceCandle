// Static collection image lists generated from local assets folder
// These arrays are intentionally global so individual pages can use them without an API.
window.COLLECTION_IMAGES = {
    'scented': [
        "2.jpeg",
        "WhatsApp Image 2026-07-07 at 1.22.41 PM (1).jpeg",
        "WhatsApp Image 2026-07-07 at 1.22.47 PM.jpeg",
        "WhatsApp Image 2026-07-07 at 1.22.49 PM.jpeg",
        "WhatsApp Image 2026-07-07 at 1.22.50 PM.jpeg",
        "WhatsApp Image 2026-07-07 at 1.22.51 PM (1).jpeg",
        "WhatsApp Image 2026-07-07 at 1.22.51 PM.jpeg",
        "WhatsApp Image 2026-07-07 at 1.22.53 PM (1).jpeg",
        "WhatsApp Image 2026-07-07 at 1.22.53 PM (2).jpeg",
        "WhatsApp Image 2026-07-07 at 1.22.53 PM.jpeg",
        "WhatsApp Image 2026-07-07 at 1.22.54 PM.jpeg",
        "WhatsApp Image 2026-07-07 at 1.22.55 PM (1).jpeg",
        "WhatsApp Image 2026-07-07 at 1.22.55 PM.jpeg",
        "WhatsApp Image 2026-07-07 at 1.22.56 PM (1).jpeg",
        "WhatsApp Image 2026-07-07 at 1.22.56 PM.jpeg",
        "WhatsApp Image 2026-07-07 at 1.22.57 PM (1).jpeg",
        "WhatsApp Image 2026-07-07 at 1.22.57 PM (2).jpeg",
        "WhatsApp Image 2026-07-07 at 1.22.57 PM.jpeg",
        "WhatsApp Image 2026-07-07 at 1.22.58 PM.jpeg",
        "WhatsApp Image 2026-07-07 at 1.22.59 PM.jpeg",
        "WhatsApp Image 2026-07-07 at 1.23.07 PM.jpeg",
        "WhatsApp Image 2026-07-07 at 1.23.09 PM (1).jpeg",
        "WhatsApp Image 2026-07-07 at 1.23.09 PM.jpeg",
        "WhatsApp Image 2026-07-07 at 1.23.10 PM.jpeg"
    ],
    'gift-hampers': [
        "WhatsApp Image 2026-07-07 at 3.50.32 PM.jpeg",
        "WhatsApp Image 2026-07-07 at 3.50.33 PM.jpeg",
        "WhatsApp Image 2026-07-07 at 3.50.39 PM.jpeg"
    ],
    'home-decor': [
        "WhatsApp Image 2026-07-07 at 3.51.28 PM (1).jpeg",
        "WhatsApp Image 2026-07-07 at 3.51.28 PM.jpeg",
        "WhatsApp Image 2026-07-07 at 3.51.29 PM (1).jpeg",
        "WhatsApp Image 2026-07-07 at 3.51.29 PM.jpeg",
        "WhatsApp Image 2026-07-07 at 3.51.30 PM (1).jpeg",
        "WhatsApp Image 2026-07-07 at 3.51.30 PM (2).jpeg",
        "WhatsApp Image 2026-07-07 at 3.51.30 PM.jpeg",
        "WhatsApp Image 2026-07-07 at 3.51.31 PM (1).jpeg",
        "WhatsApp Image 2026-07-07 at 3.51.31 PM.jpeg",
        "WhatsApp Image 2026-07-07 at 3.51.32 PM (1).jpeg",
        "WhatsApp Image 2026-07-07 at 3.51.32 PM.jpeg",
        "WhatsApp Image 2026-07-07 at 3.51.34 PM.jpeg",
        "WhatsApp Image 2026-07-07 at 3.51.35 PM.jpeg",
        "WhatsApp Image 2026-07-07 at 3.51.37 PM.jpeg",
        "WhatsApp Image 2026-07-07 at 3.51.38 PM.jpeg"
    ],
    'festival': [
        "WhatsApp Image 2026-07-07 at 3.51.03 PM (1).jpeg",
        "WhatsApp Image 2026-07-07 at 3.51.03 PM.jpeg",
        "WhatsApp Image 2026-07-07 at 3.51.04 PM.jpeg"
    ]
};

document.addEventListener('DOMContentLoaded', () => {
    // Sticky Header Scroll Effect
    const header = document.getElementById('site-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Navigation Drawer Toggle
    const hamburger = document.getElementById('hamburger-menu');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const drawerOverlay = document.getElementById('drawer-overlay');
    const mobileLinks = mobileDrawer.querySelectorAll('a');

    function toggleMenu() {
        hamburger.classList.toggle('open');
        mobileDrawer.classList.toggle('open');
        drawerOverlay.classList.toggle('active');
        document.body.style.overflow = mobileDrawer.classList.contains('open') ? 'hidden' : '';
    }

    function closeMenu() {
        hamburger.classList.remove('open');
        mobileDrawer.classList.remove('open');
        drawerOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', toggleMenu);
    drawerOverlay.addEventListener('click', closeMenu);
    mobileLinks.forEach(link => link.addEventListener('click', closeMenu));

    // Cart Button Click Handler
    const cartBtn = document.getElementById('cart-btn');
    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            alert('Your shopping cart is currently empty. Shop our bestsellers to add candles!');
        });
    }

    // Active Navigation Link on Scroll (Desktop & Mobile)
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links li');
    const mobileNavItems = document.querySelectorAll('.mobile-nav-links li');

    window.addEventListener('scroll', () => {
        let current = 'home';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 120)) {
                current = section.getAttribute('id') || 'home';
            }
        });

        // Update Desktop Menu
        navItems.forEach(li => {
            li.classList.remove('active');
            const link = li.querySelector('a');
            if (link) {
                const linkHref = link.getAttribute('href');
                if (linkHref === `#${current}` || linkHref.endsWith(`#${current}`)) {
                    li.classList.add('active');
                }
            }
        });

        // Update Mobile Menu
        mobileNavItems.forEach(li => {
            li.classList.remove('active');
            const link = li.querySelector('a');
            if (link) {
                const linkHref = link.getAttribute('href');
                if (linkHref === `#${current}` || linkHref.endsWith(`#${current}`)) {
                    li.classList.add('active');
                }
            }
        });
    });

    // Image Lightbox Modal Zoom Logic
    const modal = document.getElementById('product-modal');
    const modalImg = document.getElementById('modal-img');
    const modalCaption = document.getElementById('modal-caption');
    const modalClose = document.querySelector('.modal-close');
    const modalPrev = document.getElementById('modal-prev');
    const modalNext = document.getElementById('modal-next');
    let currentModalImages = [];
    let currentModalIndex = -1;

    function updateModalContent() {
        if (currentModalIndex < 0 || currentModalIndex >= currentModalImages.length) return;
        const currentWrapper = currentModalImages[currentModalIndex];
        const img = currentWrapper.querySelector('img');
        if (!img) return;
        
        let title = "Radiance Candle Product";
        const card = currentWrapper.closest('.product-card');
        const colCard = currentWrapper.closest('.collection-container-card');
        
        if (card) {
            const titleEl = card.querySelector('.product-title');
            if (titleEl) title = titleEl.innerText;
        } else if (colCard) {
            const titleEl = colCard.querySelector('h3');
            if (titleEl) title = titleEl.innerText;
        }
        
        modalImg.src = img.src;
        modalImg.alt = img.alt || title;
        modalCaption.innerText = title;
        
        // Navigation arrows visibility control
        if (currentModalImages.length <= 1) {
            if (modalPrev) modalPrev.style.display = 'none';
            if (modalNext) modalNext.style.display = 'none';
        } else {
            if (modalPrev) modalPrev.style.display = 'flex';
            if (modalNext) modalNext.style.display = 'flex';
        }
    }

    // Modal click trigger via event delegation
    document.addEventListener('click', (e) => {
        const wrapper = e.target.closest('.product-image-wrapper, .gallery-item');
        if (!wrapper) return;
        
        const img = wrapper.querySelector('img');
        if (!img) return; // ignore placeholders
        
        // Find siblings in scope
        const container = wrapper.closest('.bestsellers, .home-collection-gallery, .corporate-premium, .all-products-section');
        if (container) {
            const siblings = Array.from(container.querySelectorAll('.product-image-wrapper, .gallery-item'));
            currentModalImages = siblings.filter(w => w.querySelector('img'));
            currentModalIndex = currentModalImages.indexOf(wrapper);
        } else {
            currentModalImages = [wrapper];
            currentModalIndex = 0;
        }
        
        updateModalContent();
        
        if (modal) {
            modal.style.display = 'block';
            modal.setAttribute('aria-hidden', 'false');
            setTimeout(() => modal.classList.add('show'), 10);
            document.body.style.overflow = 'hidden';
        }
    });

    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal || e.target.classList.contains('modal-content-wrapper') || e.target.classList.contains('modal-nav')) {
                if (!e.target.classList.contains('modal-nav')) {
                    closeModal();
                }
            }
        });
    }

    if (modalPrev && modalNext) {
        modalPrev.addEventListener('click', (e) => {
            e.stopPropagation();
            if (currentModalImages.length > 1) {
                currentModalIndex = (currentModalIndex - 1 + currentModalImages.length) % currentModalImages.length;
                updateModalContent();
            }
        });
        
        modalNext.addEventListener('click', (e) => {
            e.stopPropagation();
            if (currentModalImages.length > 1) {
                currentModalIndex = (currentModalIndex + 1) % currentModalImages.length;
                updateModalContent();
            }
        });
    }

    function closeModal() {
        if (modal) {
            modal.classList.remove('show');
            modal.setAttribute('aria-hidden', 'true');
            setTimeout(() => {
                modal.style.display = 'none';
            }, 400);
            document.body.style.overflow = '';
        }
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && modal.classList.contains('show')) {
            closeModal();
        }
    });

    // Bestsellers slider scroll handler for mobile arrows
    const bestScroll = document.getElementById('bestsellers-scroll-wrapper');
    const bestPrev = document.getElementById('best-prev');
    const bestNext = document.getElementById('best-next');
    if (bestScroll && bestPrev && bestNext) {
        bestPrev.addEventListener('click', (e) => {
            e.stopPropagation();
            const scrollAmount = bestScroll.clientWidth * 0.7;
            bestScroll.scrollBy({
                left: -scrollAmount,
                behavior: 'smooth'
            });
        });
        bestNext.addEventListener('click', (e) => {
            e.stopPropagation();
            const scrollAmount = bestScroll.clientWidth * 0.7;
            bestScroll.scrollBy({
                left: scrollAmount,
                behavior: 'smooth'
            });
        });
    }

    // Smooth scrolling for navigation anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || !targetId.startsWith('#')) return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const headerOffset = 90;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Contact Form validation and WhatsApp redirection
    const inquiryForm = document.getElementById('inquiry-form');
    if (inquiryForm) {
        const formName = document.getElementById('form-name');
        const formPhone = document.getElementById('form-phone');
        const formEmail = document.getElementById('form-email');
        const formPurpose = document.getElementById('form-purpose');
        const formMessage = document.getElementById('form-message');

        const errorName = document.getElementById('error-name');
        const errorPhone = document.getElementById('error-phone');
        const errorMessage = document.getElementById('error-message');

        inquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            // Validate Name
            if (!formName.value.trim()) {
                formName.classList.add('is-invalid');
                if (errorName) errorName.style.display = 'block';
                isValid = false;
            } else {
                formName.classList.remove('is-invalid');
                if (errorName) errorName.style.display = 'none';
            }

            // Validate Phone
            if (!formPhone.value.trim()) {
                formPhone.classList.add('is-invalid');
                if (errorPhone) errorPhone.style.display = 'block';
                isValid = false;
            } else {
                formPhone.classList.remove('is-invalid');
                if (errorPhone) errorPhone.style.display = 'none';
            }

            // Validate Message
            if (!formMessage.value.trim()) {
                formMessage.classList.add('is-invalid');
                if (errorMessage) errorMessage.style.display = 'block';
                isValid = false;
            } else {
                formMessage.classList.remove('is-invalid');
                if (errorMessage) errorMessage.style.display = 'none';
            }

            if (isValid) {
                const name = formName.value.trim();
                const phone = formPhone.value.trim();
                const email = formEmail.value.trim() || 'Not Provided';
                const purpose = formPurpose.value;
                const messageText = formMessage.value.trim();

                const text = `Hello Radiance Candle!\n\nI would like to send an inquiry:\n` +
                             `• *Name:* ${name}\n` +
                             `• *Phone:* ${phone}\n` +
                             `• *Email:* ${email}\n` +
                             `• *Purpose:* ${purpose}\n\n` +
                             `*Detailed Message:*\n${messageText}`;

                const whatsappNumber = '919892201185';
                const encodedText = encodeURIComponent(text);
                const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedText}`;

                window.open(whatsappUrl, '_blank');
            }
        });

        // Real-time input error clearing
        formName.addEventListener('input', () => {
            if (formName.value.trim()) {
                formName.classList.remove('is-invalid');
                if (errorName) errorName.style.display = 'none';
            }
        });

        formPhone.addEventListener('input', () => {
            if (formPhone.value.trim()) {
                formPhone.classList.remove('is-invalid');
                if (errorPhone) errorPhone.style.display = 'none';
            }
        });

        formMessage.addEventListener('input', () => {
            if (formMessage.value.trim()) {
                formMessage.classList.remove('is-invalid');
                if (errorMessage) errorMessage.style.display = 'none';
            }
        });
    }

    // Dynamic Collections Loader for Homepage Preview
    const collections = ['scented', 'gift-hampers', 'home-decor', 'festival'];
    collections.forEach(col => {
        const queryClass = `.${col === 'gift-hampers' ? 'hampers' : col === 'home-decor' ? 'decor' : col}-home-gallery`;
        const gallery = document.querySelector(queryClass);
        if (!gallery) return;

        // Use the static collection lists embedded in window.COLLECTION_IMAGES
        const images = (window.COLLECTION_IMAGES && window.COLLECTION_IMAGES[col]) || [];
        if (images.length > 0) {
            gallery.innerHTML = '';
            const imagesToLoad = images.slice(0, 3);
            imagesToLoad.forEach(imgSrc => {
                const item = document.createElement('div');
                item.className = 'gallery-item';
                item.style.cursor = 'zoom-in';

                let displayName = col.replace('-', ' ') + ' Candle';

                const img = document.createElement('img');
                const subFolder = col === 'gift-hampers' ? 'gift hampers' : col === 'home-decor' ? 'home decor' : col;
                img.src = `assets/${subFolder}/${imgSrc}`;
                img.alt = displayName;
                img.loading = 'lazy';
                img.decoding = 'async';

                item.appendChild(img);
                gallery.appendChild(item);
            });
        } else {
            gallery.innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: var(--text-light); font-size: 0.85rem; padding: 20px;">No images found in folder.</div>';
        }
    });
});
