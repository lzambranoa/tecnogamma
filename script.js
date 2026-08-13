document.addEventListener('DOMContentLoaded', () => {

    // ── Smooth scroll ──────────────────────────────────────────────
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', e => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (!target) return;
            e.preventDefault();
            const offset = document.querySelector('.navbar').offsetHeight + 16;
            const top = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        });
    });

    // ── Navbar shrink on scroll ────────────────────────────────────
    const navbar = document.querySelector('.navbar');
    const onScroll = () => {
        navbar.classList.toggle('navbar-shrink', window.scrollY > 50);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // ── Active nav-link by visible section ─────────────────────────
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link[href^="#"]');

    const highlightNav = () => {
        const scrollPos = window.scrollY + navbar.offsetHeight + 80;
        let current = '';
        sections.forEach(section => {
            if (scrollPos >= section.offsetTop) current = section.getAttribute('id');
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            link.removeAttribute('aria-current');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
                link.setAttribute('aria-current', 'page');
            }
        });
    };
    window.addEventListener('scroll', highlightNav, { passive: true });
    highlightNav();

    // ── Contact form feedback ──────────────────────────────────────
    const form = document.querySelector('#contacto form');
    if (form) {
        form.addEventListener('submit', e => {
            e.preventDefault();
            const name = form.querySelector('#fullName');
            const email = form.querySelector('#email');
            const message = form.querySelector('#message');
            let valid = true;

            [name, email, message].forEach(f => f.classList.remove('is-invalid'));

            if (!name.value.trim()) { name.classList.add('is-invalid'); valid = false; }
            if (!email.value.trim() || !email.value.includes('@')) { email.classList.add('is-invalid'); valid = false; }
            if (!message.value.trim()) { message.classList.add('is-invalid'); valid = false; }

            if (!valid) return;

            const btn = form.querySelector('button[type="submit"]');
            const original = btn.innerHTML;
            btn.disabled = true;
            btn.innerHTML = '<i class="bi bi-check-circle me-2"></i>¡Enviado con éxito!';
            btn.classList.remove('btn-primary');
            btn.classList.add('btn-success');

            form.reset();

            setTimeout(() => {
                btn.disabled = false;
                btn.innerHTML = original;
                btn.classList.remove('btn-success');
                btn.classList.add('btn-primary');
            }, 3000);
        });
    }

    // ── IoT subscribe button ───────────────────────────────────────
    const iotBtn = document.querySelector('.domotizacion .color-button');
    if (iotBtn) {
        iotBtn.addEventListener('click', () => {
            window.location.href = 'mailto:tecnogammaservice@gmail.com?subject=Suscripción IoT - Tecnogamma';
        });
    }

    // ── Fade-in on scroll (IntersectionObserver) ───────────────────
    const fadeTargets = document.querySelectorAll(
        '.service-card, .nosotros-card, .nosotros-experience, .nosotros-time, .aliados img, .testimonio-card'
    );
    fadeTargets.forEach(el => el.style.opacity = '0');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    fadeTargets.forEach(el => {
        el.style.transform = 'translateY(20px)';
        observer.observe(el);
    });

});
