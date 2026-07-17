document.addEventListener("DOMContentLoaded", () => {

    // ============================================================
    // 1. MOBILE HAMBURGER MENU
    // ============================================================
    const hamburger = document.getElementById('hamburgerBtn');
    const navLinks = document.getElementById('navLinks');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('open');
            
            // Toggle aria-expanded
            const isOpen = navLinks.classList.contains('open');
            hamburger.setAttribute('aria-expanded', isOpen);
        });
    }

    // ============================================================
    // 2. ANIMATED COUNTERS
    // ============================================================
    const counters = document.querySelectorAll('.counter');
    let countersAnimated = false;

    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = Math.ceil(target / 40);
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current >= target) {
                counter.textContent = target + '+';
                return;
            }
            counter.textContent = current + '+';
            setTimeout(updateCounter, 25);
        };
        updateCounter();
    };

    const observerOptions = { threshold: 0.3 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersAnimated) {
                countersAnimated = true;
                counters.forEach(counter => animateCounter(counter));
                observer.disconnect();
            }
        });
    }, observerOptions);

    if (counters.length > 0) {
        observer.observe(counters[0]);
    }

    // ============================================================
    // 3. CAROUSEL
    // ============================================================
    const slides = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');

    if (slides.length > 0) {
        let currentSlide = 0;
        let autoPlayInterval;

        function showSlide(index) {
            if (index < 0) index = slides.length - 1;
            if (index >= slides.length) index = 0;
            currentSlide = index;

            slides.forEach((slide, i) => {
                slide.classList.toggle('active', i === index);
            });

            indicators.forEach((ind, i) => {
                ind.classList.toggle('active', i === index);
            });
        }

        function nextSlide() { showSlide(currentSlide + 1); }
        function prevSlide() { showSlide(currentSlide - 1); }

        function startAutoPlay() {
            if (autoPlayInterval) clearInterval(autoPlayInterval);
            autoPlayInterval = setInterval(nextSlide, 5000);
        }

        function stopAutoPlay() {
            if (autoPlayInterval) {
                clearInterval(autoPlayInterval);
                autoPlayInterval = null;
            }
        }

        if (prevBtn) prevBtn.addEventListener('click', () => { stopAutoPlay(); prevSlide(); startAutoPlay(); });
        if (nextBtn) nextBtn.addEventListener('click', () => { stopAutoPlay(); nextSlide(); startAutoPlay(); });

        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                stopAutoPlay();
                showSlide(index);
                startAutoPlay();
            });
        });

        // Pause on hover
        const carousel = document.querySelector('.carousel-container');
        if (carousel) {
            carousel.addEventListener('mouseenter', stopAutoPlay);
            carousel.addEventListener('mouseleave', startAutoPlay);
        }

        startAutoPlay();
    }

    // ============================================================
    // 4. FORM VALIDATION (Membership Form)
    // ============================================================
    const membershipForm = document.getElementById('membershipForm');
    if (membershipForm) {
        membershipForm.addEventListener('submit', function(e) {
            e.preventDefault();
            let isValid = true;

            // Validate each required field
            const requiredFields = this.querySelectorAll('[required]');
            requiredFields.forEach(field => {
                const errorDiv = field.closest('.input-group')?.querySelector('.error-message');
                if (!field.value.trim()) {
                    field.classList.add('invalid');
                    if (errorDiv) {
                        errorDiv.textContent = 'This field is required';
                        errorDiv.style.display = 'block';
                    }
                    isValid = false;
                } else {
                    field.classList.remove('invalid');
                    field.classList.add('valid');
                    if (errorDiv) {
                        errorDiv.textContent = '';
                        errorDiv.style.display = 'none';
                    }
                }
            });

            // Validate email
            const emailField = document.getElementById('email');
            if (emailField && emailField.value.trim()) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                const errorDiv = emailField.closest('.input-group')?.querySelector('.error-message');
                if (!emailRegex.test(emailField.value.trim())) {
                    emailField.classList.add('invalid');
                    if (errorDiv) {
                        errorDiv.textContent = 'Please enter a valid email address';
                        errorDiv.style.display = 'block';
                    }
                    isValid = false;
                }
            }

            // Validate Student ID
            const studentIdField = document.getElementById('studentId');
            if (studentIdField && studentIdField.value.trim()) {
                const idRegex = /^NP0\d{6}$/i;
                const errorDiv = studentIdField.closest('.input-group')?.querySelector('.error-message');
                if (!idRegex.test(studentIdField.value.trim().toUpperCase())) {
                    studentIdField.classList.add('invalid');
                    if (errorDiv) {
                        errorDiv.textContent = 'Please enter a valid Student ID (Format: NP0XXXXXX)';
                        errorDiv.style.display = 'block';
                    }
                    isValid = false;
                }
            }

            // Validate terms checkbox
            const termsCheck = document.getElementById('terms');
            if (termsCheck && !termsCheck.checked) {
                const errorDiv = document.getElementById('termsError');
                if (errorDiv) {
                    errorDiv.textContent = 'You must agree to the Terms & Conditions';
                    errorDiv.style.display = 'block';
                }
                isValid = false;
            }

            if (isValid) {
                const submitBtn = this.querySelector('.btn-submit');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Submitting...';
                submitBtn.disabled = true;

                setTimeout(() => {
                    window.location.href = 'thank-you.html';
                }, 1500);
            }
        });

        // Real-time validation on blur
        membershipForm.querySelectorAll('input, select').forEach(field => {
            field.addEventListener('blur', function() {
                if (this.value.trim()) {
                    this.classList.remove('invalid');
                    this.classList.add('valid');
                    const errorDiv = this.closest('.input-group')?.querySelector('.error-message');
                    if (errorDiv) {
                        errorDiv.textContent = '';
                        errorDiv.style.display = 'none';
                    }
                }
            });
        });
    }

    // ============================================================
    // 5. CONTACT FORM VALIDATION
    // ============================================================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            let isValid = true;

            const requiredFields = this.querySelectorAll('[required]');
            requiredFields.forEach(field => {
                const errorDiv = field.closest('.input-group')?.querySelector('.error-message');
                if (!field.value.trim()) {
                    field.classList.add('invalid');
                    if (errorDiv) {
                        errorDiv.textContent = 'This field is required';
                        errorDiv.style.display = 'block';
                    }
                    isValid = false;
                } else {
                    field.classList.remove('invalid');
                    field.classList.add('valid');
                    if (errorDiv) {
                        errorDiv.textContent = '';
                        errorDiv.style.display = 'none';
                    }
                }
            });

            if (isValid) {
                alert('✅ Thank you for your message! We\'ll get back to you within 24 hours.');
                this.reset();
            }
        });
    }

    // ============================================================
    // 6. EVENT REGISTRATION FORM
    // ============================================================
    const eventForm = document.getElementById('eventRegistration');
    if (eventForm) {
        eventForm.addEventListener('submit', function(e) {
            e.preventDefault();
            let isValid = true;

            const requiredFields = this.querySelectorAll('[required]');
            requiredFields.forEach(field => {
                const errorDiv = field.closest('.input-group')?.querySelector('.error-message');
                if (!field.value.trim()) {
                    field.classList.add('invalid');
                    if (errorDiv) {
                        errorDiv.textContent = 'This field is required';
                        errorDiv.style.display = 'block';
                    }
                    isValid = false;
                } else {
                    field.classList.remove('invalid');
                    field.classList.add('valid');
                    if (errorDiv) {
                        errorDiv.textContent = '';
                        errorDiv.style.display = 'none';
                    }
                }
            });

            if (isValid) {
                alert('✅ Registration confirmed! You will receive a confirmation email shortly.');
                this.reset();
            }
        });
    }

    // ============================================================
    // 7. FAQ ACCORDION
    // ============================================================
    const faqItems = document.querySelectorAll('.faq-item');
    if (faqItems.length > 0) {
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            if (question) {
                question.addEventListener('click', function() {
                    const isActive = item.classList.contains('active');
                    
                    // Close all items
                    faqItems.forEach(i => i.classList.remove('active'));
                    faqItems.forEach(i => {
                        const btn = i.querySelector('.faq-question');
                        if (btn) btn.setAttribute('aria-expanded', 'false');
                    });
                    
                    // Open clicked item if not already open
                    if (!isActive) {
                        item.classList.add('active');
                        question.setAttribute('aria-expanded', 'true');
                    }
                });
            }
        });
    }

    // ============================================================
    // 8. FAQ SEARCH
    // ============================================================
    const faqSearch = document.getElementById('faqSearch');
    if (faqSearch) {
        faqSearch.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase().trim();
            const items = document.querySelectorAll('.faq-item');
            
            items.forEach(item => {
                const text = item.textContent.toLowerCase();
                if (searchTerm === '' || text.includes(searchTerm)) {
                    item.style.display = 'block';
                    if (searchTerm !== '') item.classList.add('active');
                } else {
                    item.style.display = 'none';
                    item.classList.remove('active');
                }
            });
        });
    }

    // ============================================================
    // 9. FAQ CATEGORY FILTERS
    // ============================================================
    const faqCatBtns = document.querySelectorAll('.faq-cat-btn');
    if (faqCatBtns.length > 0) {
        faqCatBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                faqCatBtns.forEach(b => {
                    b.classList.remove('active');
                    b.setAttribute('aria-pressed', 'false');
                });
                this.classList.add('active');
                this.setAttribute('aria-pressed', 'true');

                const category = this.getAttribute('data-cat');
                const items = document.querySelectorAll('.faq-item');
                
                if (faqSearch) faqSearch.value = '';

                items.forEach(item => {
                    const itemCat = item.getAttribute('data-category');
                    if (category === 'all' || itemCat === category) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                        item.classList.remove('active');
                    }
                });
            });
        });
    }

    // ============================================================
    // 10. GALLERY FILTER
    // ============================================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (filterBtns.length > 0 && galleryItems.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                filterBtns.forEach(b => {
                    b.classList.remove('active');
                    b.setAttribute('aria-pressed', 'false');
                });
                this.classList.add('active');
                this.setAttribute('aria-pressed', 'true');

                const filter = this.getAttribute('data-filter');
                
                galleryItems.forEach(item => {
                    if (filter === 'all' || item.getAttribute('data-category') === filter) {
                        item.style.display = 'block';
                        item.style.animation = 'fadeIn 0.5s ease';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }

    // ============================================================
    // 11. LIGHTBOX GALLERY
    // ============================================================
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.querySelector('.lightbox-image');
    const closeBtn = document.querySelector('.lightbox-close');
    const prevBtnLightbox = document.querySelector('.lightbox-prev');
    const nextBtnLightbox = document.querySelector('.lightbox-next');

    if (lightbox && galleryItems.length > 0) {
        let currentIndex = 0;
        const imageSources = [];

        galleryItems.forEach(item => {
            const img = item.querySelector('img');
            if (img) imageSources.push(img.src);
            item.addEventListener('click', function() {
                const img = this.querySelector('img');
                if (img) {
                    currentIndex = imageSources.indexOf(img.src);
                    openLightbox(img.src);
                }
            });
        });

        function openLightbox(src) {
            lightboxImg.src = src;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
            lightbox.setAttribute('aria-hidden', 'false');
        }

        function closeLightbox() {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
            lightbox.setAttribute('aria-hidden', 'true');
        }

        function showImage(index) {
            if (index < 0) index = imageSources.length - 1;
            if (index >= imageSources.length) index = 0;
            currentIndex = index;
            lightboxImg.src = imageSources[currentIndex];
        }

        if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
        if (prevBtnLightbox) prevBtnLightbox.addEventListener('click', () => showImage(currentIndex - 1));
        if (nextBtnLightbox) nextBtnLightbox.addEventListener('click', () => showImage(currentIndex + 1));

        lightbox.addEventListener('click', function(e) {
            if (e.target === this) closeLightbox();
        });

        document.addEventListener('keydown', function(e) {
            if (!lightbox.classList.contains('active')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
            if (e.key === 'ArrowRight') showImage(currentIndex + 1);
        });
    }

    // ============================================================
    // 12. EVENT FILTERS
    // ============================================================
    const categoryFilter = document.getElementById('categoryFilter');
    const monthFilter = document.getElementById('monthFilter');
    const searchEvents = document.getElementById('searchEvents');
    const eventItems = document.querySelectorAll('.event-item');
    const noResults = document.getElementById('noResults');

    if (eventItems.length > 0) {
        function filterEvents() {
            const category = categoryFilter ? categoryFilter.value : 'all';
            const month = monthFilter ? monthFilter.value : 'all';
            const search = searchEvents ? searchEvents.value.toLowerCase().trim() : '';

            let visible = 0;

            eventItems.forEach(item => {
                const itemCat = item.getAttribute('data-category') || '';
                const itemMonth = item.getAttribute('data-month') || '';
                const itemText = item.textContent.toLowerCase();

                let show = true;
                if (category !== 'all' && itemCat !== category) show = false;
                if (month !== 'all' && itemMonth !== month) show = false;
                if (search && !itemText.includes(search)) show = false;

                item.style.display = show ? '' : 'none';
                if (show) visible++;
            });

            if (noResults) {
                noResults.style.display = visible === 0 ? 'block' : 'none';
            }
        }

        if (categoryFilter) categoryFilter.addEventListener('change', filterEvents);
        if (monthFilter) monthFilter.addEventListener('change', filterEvents);
        if (searchEvents) searchEvents.addEventListener('input', filterEvents);

        // Initial filter
        filterEvents();
    }

    // ============================================================
    // 13. BACK TO TOP BUTTON
    // ============================================================
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                backToTop.style.display = 'block';
                backToTop.style.opacity = '1';
            } else {
                backToTop.style.opacity = '0';
                setTimeout(() => {
                    if (window.scrollY <= 300) backToTop.style.display = 'none';
                }, 300);
            }
        });

        backToTop.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ============================================================
    // 14. ACTIVE NAV LINK HIGHLIGHTING
    // ============================================================
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinksAll = document.querySelectorAll('.nav-links a');
    navLinksAll.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

});
// ============================================================
// 15. LOGIN FORM VALIDATION
// ============================================================
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    // Toggle password visibility
    const toggleBtn = document.querySelector('.toggle-password');
    const passwordInput = document.getElementById('loginPassword');
    
    if (toggleBtn && passwordInput) {
        toggleBtn.addEventListener('click', function() {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            this.querySelector('i').classList.toggle('fa-eye');
            this.querySelector('i').classList.toggle('fa-eye-slash');
        });
    }

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        let isValid = true;

        // Validate email
        const emailField = document.getElementById('loginEmail');
        const emailError = emailField.closest('.input-group')?.querySelector('.error-message');
        if (!emailField.value.trim()) {
            emailField.classList.add('invalid');
            if (emailError) {
                emailError.textContent = 'Email address is required';
                emailError.style.display = 'block';
            }
            isValid = false;
        } else {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailField.value.trim())) {
                emailField.classList.add('invalid');
                if (emailError) {
                    emailError.textContent = 'Please enter a valid email address';
                    emailError.style.display = 'block';
                }
                isValid = false;
            } else {
                emailField.classList.remove('invalid');
                emailField.classList.add('valid');
                if (emailError) {
                    emailError.textContent = '';
                    emailError.style.display = 'none';
                }
            }
        }

        // Validate password
        const passwordField = document.getElementById('loginPassword');
        const passwordError = passwordField.closest('.input-group')?.querySelector('.error-message');
        if (!passwordField.value.trim()) {
            passwordField.classList.add('invalid');
            if (passwordError) {
                passwordError.textContent = 'Password is required';
                passwordError.style.display = 'block';
            }
            isValid = false;
        } else if (passwordField.value.length < 6) {
            passwordField.classList.add('invalid');
            if (passwordError) {
                passwordError.textContent = 'Password must be at least 6 characters';
                passwordError.style.display = 'block';
            }
            isValid = false;
        } else {
            passwordField.classList.remove('invalid');
            passwordField.classList.add('valid');
            if (passwordError) {
                passwordError.textContent = '';
                passwordError.style.display = 'none';
            }
        }

        if (isValid) {
            const submitBtn = this.querySelector('.btn-submit');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = 'Logging in... <i class="fas fa-spinner fa-spin"></i>';
            submitBtn.disabled = true;

            // Simulate login
            setTimeout(() => {
                // Check if credentials match a demo account
                const email = emailField.value.trim();
                const password = passwordField.value.trim();
                
                // Demo credentials: admin@apu.edu.my / admin123
                if (email === 'admin@apu.edu.my' && password === 'admin123') {
                    alert('✅ Login successful! Welcome back to APU Hub.');
                    window.location.href = 'index.html';
                } else {
                    alert('❌ Invalid email or password. Please try again.\n\nDemo credentials:\nEmail: admin@apu.edu.my\nPassword: admin123');
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    passwordField.value = '';
                    passwordField.classList.remove('valid');
                }
            }, 1500);
        }
    });

    // Real-time validation on blur
    loginForm.querySelectorAll('input').forEach(field => {
        field.addEventListener('blur', function() {
            if (this.value.trim()) {
                this.classList.remove('invalid');
                this.classList.add('valid');
                const errorDiv = this.closest('.input-group')?.querySelector('.error-message');
                if (errorDiv) {
                    errorDiv.textContent = '';
                    errorDiv.style.display = 'none';
                }
            }
        });
    });
}
// ============================================================
// DROPDOWN TOGGLE
// ============================================================
function toggleDropdown(id) {
    // Close all dropdowns first
    var allDropdowns = document.querySelectorAll('.dropdown-content');
    allDropdowns.forEach(function(d) {
        if (d.id !== id) {
            d.style.display = 'none';
        }
    });
    
    // Toggle the clicked one
    var dropdown = document.getElementById(id);
    if (dropdown.style.display === 'block') {
        dropdown.style.display = 'none';
    } else {
        dropdown.style.display = 'block';
    }
}

// Close dropdowns when clicking outside
document.addEventListener('click', function(event) {
    var isDropdown = event.target.closest('.dropdown');
    if (!isDropdown) {
        document.querySelectorAll('.dropdown-content').forEach(function(d) {
            d.style.display = 'none';
        });
    }
});

// Close dropdowns when pressing Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        document.querySelectorAll('.dropdown-content').forEach(function(d) {
            d.style.display = 'none';
        });
    }
});