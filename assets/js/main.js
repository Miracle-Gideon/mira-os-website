/* Mira-OS Official Website — Lightweight Vanilla JS
 * Handles: interactive desktop workspace preview, docs search palette,
 * capability status filter, copy-to-clipboard toasts, mobile drawer,
 * scroll progress, and subtle reveal animations.
 */

(function () {
  'use strict';

  /* ---------------- Toast ---------------- */
  let toastTimer = null;
  function showToast(message) {
    let el = document.getElementById('mira-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'mira-toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2400);
  }

  /* ---------------- Copy buttons ---------------- */
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    const text = btn.getAttribute('data-copy');
    const label = btn.getAttribute('data-copy-label') || 'Copied to clipboard';
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(label),
        () => fallbackCopy(text, label)
      );
    } else {
      fallbackCopy(text, label);
    }
  });

  function fallbackCopy(text, label) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(label);
    } catch (_) {
      showToast('Copy: ' + text);
    }
    document.body.removeChild(ta);
  }

  /* ---------------- Mobile drawer ---------------- */
  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  if (menuBtn && drawer) {
    const setOpen = (open) => {
      drawer.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    };
    menuBtn.addEventListener('click', () => setOpen(!drawer.classList.contains('is-open')));
    drawer.addEventListener('click', (e) => {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) setOpen(false);
    });
  }

  /* ---------------- Scroll progress hairline ---------------- */
  const progressBar = document.getElementById('scroll-progress');
  if (progressBar) {
    const updateProgress = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
      progressBar.style.width = pct.toFixed(1) + '%';
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  /* ---------------- Reveal animations ---------------- */
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
      );
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('is-visible'));
    }
  }

  /* ---------------- Anchor link copy in Docs ---------------- */
  document.querySelectorAll('.anchor-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-anchor');
      if (!id) return;
      const url = window.location.origin + window.location.pathname + '#' + id;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(() => showToast('Section link copied'));
      }
      history.replaceState(null, '', '#' + id);
    });
  });

  /* ---------------- Capability status filter ---------------- */
  const filterBtns = document.querySelectorAll('[data-filter]');
  const capRows = document.querySelectorAll('[data-status]');
  if (filterBtns.length && capRows.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-filter');
        filterBtns.forEach((b) => {
          b.classList.toggle('is-active', b === btn);
          b.setAttribute('aria-pressed', String(b === btn));
        });
        capRows.forEach((row) => {
          const status = row.getAttribute('data-status') || '';
          row.hidden = target !== 'all' && !status.split(' ').includes(target);
        });
      });
    });
  }

  /* ---------------- Interactive Desktop Workspace Preview ---------------- */
  const workspaceTabs = document.querySelectorAll('[data-workspace-target]');
  const workspacePanels = document.querySelectorAll('[data-workspace-panel]');
  const dockBtns = document.querySelectorAll('[data-dock-workspace]');

  function switchWorkspace(id) {
    workspacePanels.forEach((p) => {
      p.hidden = p.getAttribute('data-workspace-panel') !== id;
    });
    workspaceTabs.forEach((t) => {
      const active = t.getAttribute('data-workspace-target') === id;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    dockBtns.forEach((d) => {
      d.classList.toggle('is-active', d.getAttribute('data-dock-workspace') === id);
    });
  }

  workspaceTabs.forEach((tab) => {
    tab.addEventListener('click', () => switchWorkspace(tab.getAttribute('data-workspace-target')));
  });
  dockBtns.forEach((btn) => {
    btn.addEventListener('click', () => switchWorkspace(btn.getAttribute('data-dock-workspace')));
  });

  // Focus border highlight on clicking any OS window
  document.querySelectorAll('.os-window').forEach((win) => {
    win.addEventListener('mousedown', () => {
      document.querySelectorAll('.os-window').forEach((w) => w.classList.remove('is-focused'));
      win.classList.add('is-focused');
    });
  });

  // Subtle live clock inside concept desktop top bar
  const clockEl = document.getElementById('desktop-clock');
  if (clockEl) {
    const tick = () => {
      const now = new Date();
      clockEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
    };
    tick();
    setInterval(tick, 30000);
  }

  // Interactive read-only conceptual terminal
  const termOut = document.getElementById('term-output');
  const termForm = document.getElementById('term-form');
  const termInput = document.getElementById('term-input');

  const COMMANDS = {
    help: [
      'Available demo commands (read-only concept preview):',
      '  status       project stage and release status',
      '  env          conceptual runtime summary',
      '  ls           list conceptual workspace items',
      '  cat README   display project summary',
      '  developer    who builds Mira-OS',
      '  social       verified public handles',
      '  security     PRoot & Android permission boundary',
      '  clear        clear terminal view'
    ].join('\n'),
    status: [
      'project      Mira-OS (Think Beyond Android.)',
      'stage        Under active development',
      'release      No public build or download yet',
      'core source  Private repository',
      'website      Public documentation hub'
    ].join('\n'),
    env: [
      'environment    Linux-inspired workspace',
      'host platform  Android (unchanged kernel)',
      'userspace      PRoot · Debian target (planned)',
      'privileges     Non-root · permission-gated API',
      'auth gate      Biometric / device lock (planned)'
    ].join('\n'),
    ls: [
      'drwxr-xr-x  notes/',
      'drwxr-xr-x  projects/',
      'drwxr-xr-x  scripts/',
      '-rw-r--r--  README.md'
    ].join('\n'),
    'cat readme': [
      'Mira-OS is an independent, Linux-inspired computing',
      'environment being developed for Android by Miracle Gideon.',
      'This interactive panel is a conceptual preview — not a live shell.'
    ].join('\n'),
    'cat readme.md': [
      'Mira-OS is an independent, Linux-inspired computing',
      'environment being developed for Android by Miracle Gideon.',
      'This interactive panel is a conceptual preview — not a live shell.'
    ].join('\n'),
    developer: [
      'Developer    Miracle Gideon',
      'Role         Independent student developer',
      'Interests    Cybersecurity, systems engineering, Linux,',
      '             low-level computing, Android capabilities',
      'GitHub       github.com/Miracle-Gideon'
    ].join('\n'),
    social: [
      'GitHub       github.com/Miracle-Gideon',
      'TikTok       tiktok.com/@miracle.exe2',
      'Instagram    instagram.com/miracle.exe2',
      'Reddit       reddit.com/user/miracle_exe2',
      'Discord      miracle.exe2 (username)',
      'Email        miracle.exe2@gmail.com'
    ].join('\n'),
    security: [
      '1. Android remains the host OS and kernel.',
      '2. PRoot runs in userspace — it does not grant root.',
      '3. Biometric / device-lock auth protects Mira-OS actions;',
      '   it does not bypass Android platform permissions.'
    ].join('\n')
  };

  function runDemoCommand(raw) {
    if (!termOut) return;
    const cmd = raw.trim();
    if (!cmd) return;
    if (cmd.toLowerCase() === 'clear') {
      termOut.textContent = '';
      return;
    }
    const line = document.createElement('div');
    const promptSpan = document.createElement('span');
    promptSpan.className = 't-prompt';
    promptSpan.textContent = 'mira@userspace:~$ ';
    line.appendChild(promptSpan);
    line.appendChild(document.createTextNode(cmd));
    termOut.appendChild(line);

    const out = document.createElement('div');
    const response = COMMANDS[cmd.toLowerCase()];
    if (response) {
      out.textContent = response + '\n';
    } else {
      out.className = 't-dim';
      out.textContent = `concept-preview: '${cmd}' is not available. Type 'help' to see demo commands.\n`;
    }
    termOut.appendChild(out);
    termOut.scrollTop = termOut.scrollHeight;
  }

  if (termForm && termInput) {
    termForm.addEventListener('submit', (e) => {
      e.preventDefault();
      runDemoCommand(termInput.value);
      termInput.value = '';
    });
  }

  document.querySelectorAll('[data-demo-cmd]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const cmd = chip.getAttribute('data-demo-cmd');
      switchWorkspace('ws-1');
      runDemoCommand(cmd);
      if (termInput) termInput.focus({ preventScroll: true });
    });
  });

  /* ---------------- Global Search Palette (⌘K / Ctrl+K / /) ---------------- */
  const siteBase = document.body.getAttribute('data-base') || './';
  const SEARCH_INDEX = [
    { title: 'Home — Mira-OS', desc: 'Think Beyond Android. Interactive concept preview and overview.', href: siteBase },
    { title: 'Developer — Miracle Gideon', desc: 'Who is the developer of Mira-OS? Bio, photo, interests, and profiles.', href: siteBase + 'developer/' },
    { title: 'Documentation Hub', desc: 'Official Mira-OS documentation index and status transparency.', href: siteBase + 'docs/' },
    { title: 'Project Overview', desc: 'Philosophy, goals, and what Mira-OS is (and is not).', href: siteBase + 'docs/overview/' },
    { title: 'Conceptual Architecture', desc: '4-layer system diagram, PRoot non-root boundary, and security model.', href: siteBase + 'docs/architecture/' },
    { title: 'Frequently Asked Questions', desc: 'Answers about Mira-OS, root access, Kali/Arch, source code, and developer.', href: siteBase + 'docs/faq/' },
    { title: 'Roadmap & Changelog', desc: 'Phased development direction and public repository history.', href: siteBase + 'roadmap/' },
    { title: 'Connect & Social Links', desc: 'Direct links to TikTok, Instagram, Reddit, GitHub, Discord, and email.', href: siteBase + 'connect/' },
    { title: 'TikTok — @miracle.exe2', desc: 'Official TikTok profile for Miracle Gideon.', href: 'https://www.tiktok.com/@miracle.exe2', external: true },
    { title: 'Instagram — miracle.exe2', desc: 'Official Instagram profile for Miracle Gideon.', href: 'https://www.instagram.com/miracle.exe2/', external: true },
    { title: 'Reddit — miracle_exe2', desc: 'Official Reddit profile for Miracle Gideon.', href: 'https://www.reddit.com/user/miracle_exe2/', external: true },
    { title: 'GitHub — Miracle-Gideon', desc: 'Official GitHub profile and public website repository.', href: 'https://github.com/Miracle-Gideon', external: true }
  ];

  const modal = document.getElementById('search-modal');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  function renderResults(query) {
    if (!searchResults) return;
    const q = (query || '').trim().toLowerCase();
    const matches = SEARCH_INDEX.filter(
      (item) => !q || item.title.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q)
    );
    searchResults.innerHTML = '';
    if (!matches.length) {
      const li = document.createElement('li');
      li.className = 'search-empty';
      li.textContent = 'No matching pages or links.';
      searchResults.appendChild(li);
      return;
    }
    matches.forEach((item, idx) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = item.href;
      if (item.external) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      if (idx === 0) a.classList.add('is-selected');
      const t = document.createElement('span');
      t.className = 'search-res-title';
      t.textContent = item.title + (item.external ? ' ↗' : '');
      const d = document.createElement('span');
      d.className = 'search-res-desc';
      d.textContent = item.desc;
      a.appendChild(t);
      a.appendChild(d);
      li.appendChild(a);
      searchResults.appendChild(li);
    });
  }

  function openSearch() {
    if (!modal) return;
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    renderResults('');
    setTimeout(() => searchInput && searchInput.focus(), 30);
  }

  function closeSearch() {
    if (!modal) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-search]').forEach((btn) => {
    btn.addEventListener('click', openSearch);
  });

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeSearch();
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => renderResults(searchInput.value));
    searchInput.addEventListener('keydown', (e) => {
      const items = Array.from(searchResults.querySelectorAll('a'));
      if (!items.length) return;
      const cur = items.findIndex((a) => a.classList.contains('is-selected'));
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        items.forEach((a) => a.classList.remove('is-selected'));
        items[(cur + 1) % items.length].classList.add('is-selected');
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        items.forEach((a) => a.classList.remove('is-selected'));
        items[(cur - 1 + items.length) % items.length].classList.add('is-selected');
      } else if (e.key === 'Enter' && cur >= 0) {
        e.preventDefault();
        items[cur].click();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    const inField = ['INPUT', 'TEXTAREA'].includes((e.target && e.target.tagName) || '');
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (modal && modal.classList.contains('is-open')) closeSearch();
      else openSearch();
    } else if (e.key === '/' && !inField && modal && !modal.classList.contains('is-open')) {
      e.preventDefault();
      openSearch();
    } else if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) {
      closeSearch();
    }
  });
})();
