/* =====================================================
   بريكولي Bricouli - ملف JavaScript
   ===================================================== */

document.addEventListener('DOMContentLoaded', function () {

    // ========== نموذج النشرة البريدية ==========
    const newsletterForm = document.getElementById('newsletterForm');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function (e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (emailRegex.test(email)) {
                alert('✅ شكراً لك! تم استلام بريدك وسنتواصل معك قريباً.');
                emailInput.value = '';
            } else {
                alert('⚠️ الرجاء إدخال بريد إلكتروني صحيح.');
            }
        });
    }

    // ========== تمرير سلس للروابط الداخلية ==========
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ========== تأثير ظل شريط التنقل عند التمرير ==========
    const navbar = document.querySelector('.navbar');
    
    if (navbar) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 50) {
                navbar.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -4px rgba(0, 0, 0, 0.05)';
            } else {
                navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -2px rgba(0, 0, 0, 0.05)';
            }
        });
    }

    // ========== تأثير ظهور العناصر عند التمرير ==========
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // تطبيق التأثير على البطاقات
    const cards = document.querySelectorAll('.service-card, .step-card, .testimonial-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.05}s, transform 0.6s ease ${index * 0.05}s`;
        observer.observe(card);
    });

    // ========== زر تحميل التطبيق ==========
    const storeBtn = document.querySelector('.store-btn');
    
    if (storeBtn) {
        storeBtn.addEventListener('click', function (e) {
            e.preventDefault();
            // استبدل هذا الرابط برابط التطبيق الفعلي على Google Play
            const playStoreUrl = 'https://github.com/samisami-bot/Bricouli.app/releases/latest/download/Bricouli.apk';
            
            // فتح الرابط في نافذة جديدة
            window.open(playStoreUrl, '_blank');
        });
    }

    // ========== إدارة التبويبات في مركز المساعدة ==========
    const tabBtns = document.querySelectorAll('.help-tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            const targetTab = this.getAttribute('data-tab');

            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));

            this.classList.add('active');
            const activePane = document.getElementById(targetTab);
            if (activePane) {
                activePane.classList.add('active');
            }
        });
    });

    // ========== أكورديون الأسئلة الشائعة ==========
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', function () {
            const accordionItem = this.parentElement;
            const isActive = accordionItem.classList.contains('active');

            // إغلاق باقي الأكورديونات المفتوحة
            document.querySelectorAll('.accordion-item').forEach(item => {
                item.classList.remove('active');
            });

            if (!isActive) {
                accordionItem.classList.add('active');
            }
        });
    });

    // ========== بحث سريع في مركز المساعدة ==========
    const helpSearchInput = document.getElementById('helpSearchInput');
    if (helpSearchInput) {
        helpSearchInput.addEventListener('input', function () {
            const query = this.value.toLowerCase().trim();
            const faqItems = document.querySelectorAll('.accordion-item');

            faqItems.forEach(item => {
                const text = item.textContent.toLowerCase();
                if (text.includes(query)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    }

    // ========== فتح التبويب المطابق للهاش (#faq, #privacy, #terms) ==========
    const helpTabBtns = document.querySelectorAll('.help-tab-btn');
    const helpTabPanes = document.querySelectorAll('.tab-pane');

    function activateHelpTab(tabId, scrollToSection = false) {
        if (!tabId || !helpTabBtns.length || !helpTabPanes.length) return;

        const targetBtn = document.querySelector(`.help-tab-btn[data-tab="${tabId}"]`);
        const targetPane = document.getElementById(tabId);

        if (!targetBtn || !targetPane) return;

        helpTabBtns.forEach(btn => btn.classList.remove('active'));
        helpTabPanes.forEach(pane => pane.classList.remove('active'));

        targetBtn.classList.add('active');
        targetPane.classList.add('active');

        if (scrollToSection) {
            const tabsWrapper = document.querySelector('.help-tabs');
            if (tabsWrapper) {
                tabsWrapper.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    }

    // عند النقر على أزرار التبويب وتحديث الهاش في الرابط
    helpTabBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            const tabId = this.getAttribute('data-tab');
            activateHelpTab(tabId, false);
            history.replaceState(null, '', `#${tabId}`);
        });
    });

    // عند تحميل الصفحة من رابط مباشر مثل help.html#privacy أو help.html#terms
    const initialHash = window.location.hash.replace('#', '');
    if (initialHash) {
        activateHelpTab(initialHash, true);
    }

    // عند تغير الهاش أثناء التصفح
    window.addEventListener('hashchange', function () {
        const currentHash = window.location.hash.replace('#', '');
        if (currentHash) {
            activateHelpTab(currentHash, true);
        }
    });

});
