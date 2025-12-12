// Space S Pictures – Animations & Interactions

(function () {
  function onReady(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  }

  onReady(function () {
    document.body.classList.add('is-loaded');

    if (window.gsap) {
      if (window.ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
      }

      gsap.utils.toArray('[data-animate]').forEach(function (el) {
        var type = el.getAttribute('data-animate') || 'fade-up';
        var vars = {
          opacity: 0,
          duration: 0.9,
          ease: 'power2.out',
          y: 40
        };

        if (type === 'fade-right') {
          vars.x = -40;
          vars.y = 0;
        } else if (type === 'fade-left') {
          vars.x = 40;
          vars.y = 0;
        } else if (type === 'fade-in') {
          vars.y = 0;
        }

        if (window.ScrollTrigger) {
          vars.scrollTrigger = {
            trigger: el,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          };
        }

        gsap.from(el, vars);
      });

      gsap.utils.toArray('.floating-shape').forEach(function (shape, index) {
        gsap.to(shape, {
          y: 30,
          x: 15,
          duration: 6 + index,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut'
        });
      });
    }

    var parallaxEls = document.querySelectorAll('[data-parallax]');
    if (parallaxEls.length) {
      window.addEventListener('scroll', function () {
        var scrollY = window.scrollY || window.pageYOffset;
        parallaxEls.forEach(function (el) {
          var speed = parseFloat(el.getAttribute('data-parallax')) || 0.15;
          el.style.transform = 'translate3d(0,' + scrollY * speed * -1 + 'px,0)';
        });
      });
    }

    var buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
    if (window.gsap && buttons.length) {
      buttons.forEach(function (btn) {
        btn.addEventListener('mouseenter', function () {
          gsap.to(btn, { boxShadow: '0 0 32px rgba(229,255,0,0.75)', duration: 0.25, ease: 'power2.out' });
        });
        btn.addEventListener('mouseleave', function () {
          gsap.to(btn, { boxShadow: '0 0 10px rgba(15,23,42,0.8)', duration: 0.35, ease: 'power2.inOut' });
        });
      });
    }

    var path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('[data-nav]').forEach(function (link) {
      var href = link.getAttribute('href');
      if (!href) return;
      var target = href.split('/').pop();
      if (target === path) {
        link.classList.add('text-neon-yellow');
      }
    });

    var toggler = document.querySelector('[data-nav-toggle]');
    var mobileNav = document.querySelector('[data-nav-menu]');
    if (toggler && mobileNav) {
      toggler.addEventListener('click', function () {
        var expanded = toggler.getAttribute('aria-expanded') === 'true';
        toggler.setAttribute('aria-expanded', String(!expanded));
        mobileNav.classList.toggle('hidden');
      });
    }

    var slider = document.querySelector('[data-logo-slider]');
    if (slider) {
      var track = slider.querySelector('.logo-track');
      if (track && window.gsap) {
        var clones = track.innerHTML;
        track.insertAdjacentHTML('beforeend', clones);

        gsap.to(track, {
          x: '-50%',
          ease: 'none',
          duration: 30,
          repeat: -1
        });
      }
    }

    var contactForm = document.querySelector('[data-contact-form]');
    if (contactForm) {
      contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var banner = document.createElement('div');
        banner.textContent = 'Mission request received. We will reach out shortly.';
        banner.className = 'fixed inset-x-4 bottom-6 z-50 rounded-2xl bg-emerald-500/90 text-slate-950 px-4 py-3 text-sm font-medium shadow-lg';
        document.body.appendChild(banner);
        setTimeout(function () {
          banner.remove();
        }, 4000);
        contactForm.reset();
      });
    }
  });
})();
