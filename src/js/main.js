(() => {
  'use strict';

  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const subLinks = Array.from(document.querySelectorAll('.nav-sublink'));
  const allLinks = [...navLinks, ...subLinks];
  const sections = Array.from(document.querySelectorAll('main .resume-section[id]'));

  // Mobile navigation toggle
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const open = navMenu.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });

    allLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ScrollSpy active nav state (supports top-level + company sub-sections)
  function updateActiveNav() {
    const scrollPos = window.scrollY + window.innerHeight * 0.35;
    let activeSection = sections[0];
    for (const section of sections) {
      if (section.offsetTop <= scrollPos) {
        activeSection = section;
      }
    }
    if (!activeSection) return;

    const activeId = activeSection.id;
    const activeGroup = activeSection.getAttribute('data-nav-group');

    navLinks.forEach((link) => {
      const group = link.getAttribute('data-group');
      const isMatch =
        link.getAttribute('href') === `#${activeId}` ||
        (group && activeGroup && group === activeGroup);
      link.classList.toggle('active', Boolean(isMatch));
    });

    subLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  // Subtle one-click copy toast
  let toastTimer = null;
  function showToast(text) {
    let el = document.getElementById('copyToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'copyToast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.textContent = text;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2000);
  }

  function copyValue(value, label) {
    if (!value) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(
        () => showToast(`已复制${label}：${value}`),
        () => fallbackCopy(value, label)
      );
    } else {
      fallbackCopy(value, label);
    }
  }

  function fallbackCopy(value, label) {
    const input = document.createElement('textarea');
    input.value = value;
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.appendChild(input);
    input.select();
    try {
      document.execCommand('copy');
      showToast(`已复制${label}：${value}`);
    } catch (e) {
      showToast(`${label}：${value}`);
    }
    document.body.removeChild(input);
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      copyValue(btn.getAttribute('data-copy'), btn.getAttribute('data-label') || '');
    });
  });
})();
