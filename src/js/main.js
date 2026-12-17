(() => {
  'use strict';

  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const subLinks = Array.from(document.querySelectorAll('.nav-sublink'));
  const allLinks = [...navLinks, ...subLinks];
  const sections = Array.from(document.querySelectorAll('main .resume-section[id]'));

  const navGroups = Array.from(document.querySelectorAll('.nav-group'));
  const groupToggles = Array.from(document.querySelectorAll('[data-toggle-group]'));

  // Click parent nav item to expand/collapse its sub-items
  groupToggles.forEach((toggle) => {
    toggle.addEventListener('click', (e) => {
      const groupEl = toggle.closest('.nav-group');
      if (!groupEl) return;
      const willOpen = !groupEl.classList.contains('is-open');
      navGroups.forEach((g) => {
        if (g !== groupEl) {
          g.classList.remove('is-open');
          const t = g.querySelector('[data-toggle-group]');
          if (t) t.setAttribute('aria-expanded', 'false');
        }
      });
      groupEl.classList.toggle('is-open', willOpen);
      toggle.setAttribute('aria-expanded', String(willOpen));
      // When collapsing while already viewing the group, stay in place instead of jumping
      if (!willOpen) {
        e.preventDefault();
      }
    });
  });

  // Mobile navigation toggle
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const open = navMenu.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });

    allLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (link.hasAttribute('data-toggle-group')) return;
        navMenu.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ScrollSpy active nav state (supports top-level + company/workflow sub-items)
  const spyTargets = Array.from(
    document.querySelectorAll('main .resume-section[id], main .wf-card[id]')
  );

  function updateActiveNav() {
    const scrollPos = window.scrollY + window.innerHeight * 0.32;
    let activeSection = sections[0];
    for (const section of sections) {
      if (section.offsetTop <= scrollPos) {
        activeSection = section;
      }
    }
    if (!activeSection) return;

    const activeSectionId = activeSection.id;
    const activeGroup = activeSection.getAttribute('data-nav-group');

    let activeSubId = activeSectionId;
    for (const target of spyTargets) {
      const top = target.getBoundingClientRect().top + window.scrollY;
      if (top <= scrollPos) {
        activeSubId = target.id;
      }
    }

    navLinks.forEach((link) => {
      const group = link.getAttribute('data-group');
      const isMatch =
        link.getAttribute('href') === `#${activeSectionId}` ||
        (group && activeGroup && group === activeGroup);
      link.classList.toggle('active', Boolean(isMatch));
    });

    subLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${activeSubId}`);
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
