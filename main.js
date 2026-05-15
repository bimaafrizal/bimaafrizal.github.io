// Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href').substring(1);
        const target = document.getElementById(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
          // Close mobile menu if open
          document.getElementById('mobile-menu').style.display = 'none';
        }
      });
    });

    // Intersection Observer for animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.fade-in, .slide-in-right').forEach(el => observer.observe(el));

    // Typing effect
    const text = '"Jika ingin berkembang, tantang dirimu sendiri!"';
    const typingEl = document.getElementById('typing-text');
    let idx = 0;
    function type() {
      if (idx < text.length) {
        typingEl.textContent += text.charAt(idx);
        idx++;
        setTimeout(type, 50);
      }
    }
    window.addEventListener('DOMContentLoaded', type);

    // Mobile menu toggle
    const hamburger = document.getElementById('hamburger-icon');
    const mobileMenu = document.getElementById('mobile-menu');
    let menuOpen = false;

    hamburger.addEventListener('click', () => {
      menuOpen = !menuOpen;
      mobileMenu.style.display = menuOpen ? 'flex' : 'none';
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 768) {
        mobileMenu.style.display = 'none';
        menuOpen = false;
      }
    });