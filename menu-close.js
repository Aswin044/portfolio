(function () {
  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    // 1. Sticky header subtle elevation on scroll
    var header = document.querySelector('.site-header');
    if (header) {
      var onScroll = function () {
        if (window.scrollY > 12) header.classList.add('scrolled');
        else header.classList.remove('scrolled');
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    // 2. Mobile menu drawer toggle
    var toggle = document.querySelector('.menu-toggle');
    var drawer = document.querySelector('.mobile-drawer');
    if (toggle && drawer) {
      var setMenuState = function (open) {
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        drawer.classList.toggle('is-open', open);
        drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
        document.body.style.overflow = open ? 'hidden' : '';
      };

      toggle.addEventListener('click', function () {
        var isOpen = toggle.getAttribute('aria-expanded') === 'true';
        setMenuState(!isOpen);
      });

      drawer.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          setMenuState(false);
        });
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
          setMenuState(false);
        }
      });
    }

    // 3. Scroll reveal for cards and sections
    var revealEls = document.querySelectorAll('.reveal');
    if (revealEls.length) {
      if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
        );
        revealEls.forEach(function (el) {
          observer.observe(el);
        });
      } else {
        revealEls.forEach(function (el) {
          el.classList.add('is-visible');
        });
      }
    }

    // 4. Copy-to-clipboard buttons (Contact page)
    document.querySelectorAll('[data-copy]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var text = btn.getAttribute('data-copy');
        if (!text) return;
        var original = btn.textContent;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            btn.textContent = 'Copied';
            setTimeout(function () {
              btn.textContent = original;
            }, 1800);
          });
        }
      });
    });

    // 5. Contact mailto composer form
    var mailForm = document.getElementById('contact-mailto-form');
    if (mailForm) {
      mailForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = (document.getElementById('sender-name') || {}).value || '';
        var subject = (document.getElementById('sender-subject') || {}).value || 'Portfolio Inquiry';
        var message = (document.getElementById('sender-message') || {}).value || '';
        var feedback = document.getElementById('contact-form-feedback');

        var bodyText = (name ? 'Hi Venkat,\n\nMy name is ' + name + '.\n\n' : '') + message;
        var mailtoUrl =
          'mailto:aswin.edara@gmail.com?subject=' +
          encodeURIComponent(subject) +
          '&body=' +
          encodeURIComponent(bodyText);

        if (feedback) {
          feedback.textContent = 'Opening your email client to send directly to aswin.edara@gmail.com…';
        }
        window.location.href = mailtoUrl;
      });
    }

    // 6. Dynamic footer year
    document.querySelectorAll('[data-current-year]').forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  });
})();
