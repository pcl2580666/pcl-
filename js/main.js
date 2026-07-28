/**
 * 潘长林个人介绍页 - 交互脚本
 * 动效: 打字机 / 数字增长 / 滚动渐入 / 导航栏 / 平滑滚动
 */

document.addEventListener('DOMContentLoaded', () => {
    // ==================== 导航栏滚动效果 ====================
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    function handleNavScroll() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    }

    window.addEventListener('scroll', handleNavScroll, { passive: true });
    handleNavScroll();

    // ==================== 移动端菜单 ====================
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger?.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // ==================== 打字机效果 ====================
    const typewriterEl = document.getElementById('typewriter');
    const phrases = [
        '用产品思维，驱动企业数字化转型',
        '从需求调研到产品交付的全链路实践',
        '累计落地 28+ 业务系统的产品经理'
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 80;

    function typeWriter() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            typewriterEl.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 40;
        } else {
            typewriterEl.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 80;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            typeSpeed = 2000; // 停顿
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typeSpeed = 500;
        }

        setTimeout(typeWriter, typeSpeed);
    }

    if (typewriterEl) {
        setTimeout(typeWriter, 1000);
    }

    // ==================== 数字增长动画 ====================
    const statNumbers = document.querySelectorAll('.stat-number');
    let statsAnimated = false;

    function animateStats() {
        if (statsAnimated) return;
        
        const heroSection = document.querySelector('.hero');
        const rect = heroSection.getBoundingClientRect();
        
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            statsAnimated = true;
            
            statNumbers.forEach(num => {
                const target = parseInt(num.dataset.target);
                const duration = 2000;
                const startTime = performance.now();
                
                function updateNumber(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    
                    // easeOutQuart 缓动
                    const easeProgress = 1 - Math.pow(1 - progress, 4);
                    const current = Math.floor(easeProgress * target);
                    
                    num.textContent = current;
                    
                    if (progress < 1) {
                        requestAnimationFrame(updateNumber);
                    } else {
                        num.textContent = target;
                    }
                }
                
                requestAnimationFrame(updateNumber);
            });
        }
    }

    window.addEventListener('scroll', animateStats, { passive: true });
    animateStats();

    // ==================== 滚动渐入动画 (Intersection Observer) ====================
    const revealElements = document.querySelectorAll(
        '.section-header, .about-card, .about-summary, .skill-category, ' +
        '.timeline-item, .education-card, .project-card, .portfolio-item, .contact-card'
    );

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal', 'active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach((el, index) => {
        el.classList.add('reveal');
        // 为同组元素添加阶梯延迟
        const parent = el.parentElement;
        const siblings = Array.from(parent.children);
        const delayClass = `reveal-delay-${(index % 3) + 1}`;
        el.classList.add(delayClass);
        revealObserver.observe(el);
    });

    // ==================== 平滑滚动 ====================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navHeight = navbar.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ==================== 卡片鼠标跟随光效 ====================
    const cards = document.querySelectorAll('.project-card, .about-card, .skill-category');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // ==================== 技能标签呼吸动画 ====================
    const skillTags = document.querySelectorAll('.skill-tags .tag');
    
    function breatheTags() {
        skillTags.forEach((tag, index) => {
            setTimeout(() => {
                tag.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    tag.style.transform = 'scale(1)';
                }, 200);
            }, index * 100);
        });
    }

    // 每 5 秒触发一次呼吸效果
    setInterval(breatheTags, 5000);

    // ==================== 页面加载完成动画 ====================
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    requestAnimationFrame(() => {
        document.body.style.opacity = '1';
    });

    // ==================== 滚动进度指示器 ====================
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #6366f1, #d946ef);
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollTop / docHeight) * 100;
        progressBar.style.width = `${progress}%`;
    }, { passive: true });

    console.log('🎉 潘长林个人介绍页已加载完成');
});
