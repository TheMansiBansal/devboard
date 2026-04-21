// ============================================================
//  DEVBOARD — script.js
// ============================================================
// HOW THE PROFILE SYSTEM WORKS:
//   Instead of a config.json file, we ask the user to fill in
//   a form on first visit. We save their answers to localStorage
//   under the key "devboard_profile".
//
//   localStorage is a key-value store built into every browser.
//   Think of it like a tiny database that lives in the browser.
//   Data stays even after closing the tab or restarting the computer.
//
//   localStorage.setItem(key, value)  → save
//   localStorage.getItem(key)         → read (returns null if missing)
//   localStorage.removeItem(key)      → delete
//
//   Values must be strings, so we use JSON.stringify() to convert
//   objects to strings, and JSON.parse() to convert back.
// ============================================================


// ── HARDCODED LINKS (no config.json needed anymore) ─────────
const QUICK_LINKS = [
    { label: "LeetCode",       url: "https://leetcode.com",              icon: "⚡" },
    { label: "GitHub",         url: "https://github.com",                icon: "🐙" },
    { label: "MDN Docs",       url: "https://developer.mozilla.org",     icon: "📖" },
    { label: "Stack Overflow", url: "https://stackoverflow.com",         icon: "🔍" },
    { label: "Excalidraw",     url: "https://excalidraw.com",            icon: "✏️" },
    { label: "Vercel",         url: "https://vercel.com",                icon: "▲" },
  ];
  
  const POMODORO_WORK_MINS  = 25;
  const POMODORO_BREAK_MINS = 5;
  
  
  // ── 1. MODAL (Onboarding) ───────────────────────────────────
  // We check localStorage on page load.
  // If no profile saved → show the modal.
  // If profile exists   → hide modal, load dashboard.
  
  function openModal() {
    // Pre-fill the form with existing saved values (for editing)
    const p = loadProfile();
    if (p) {
      document.getElementById('input-name').value     = p.name     || '';
      document.getElementById('input-github').value   = p.github   || '';
      document.getElementById('input-leetcode').value = p.leetcode || '';
      document.getElementById('input-title').value    = p.title    || '';
    }
    document.getElementById('modal-backdrop').classList.remove('hidden');
  }
  
  function closeModal() {
    document.getElementById('modal-backdrop').classList.add('hidden');
  }
  
  // Called when user clicks "Launch Dashboard →"
  function saveProfile() {
    const name     = document.getElementById('input-name').value.trim();
    const github   = document.getElementById('input-github').value.trim();
    const leetcode = document.getElementById('input-leetcode').value.trim();
    const title    = document.getElementById('input-title').value.trim();
  
    // Basic validation — name and at least github is required
    if (!name || !github) {
      // Simple shake animation on empty fields
      ['input-name', 'input-github'].forEach(id => {
        const el = document.getElementById(id);
        if (!el.value.trim()) {
          el.style.borderColor = 'var(--red)';
          setTimeout(() => el.style.borderColor = '', 1500);
        }
      });
      return;
    }
  
    // Build profile object and save as JSON string to localStorage
    const profile = { name, github, leetcode, title };
    localStorage.setItem('devboard_profile', JSON.stringify(profile));
  
    closeModal();
    applyProfile(profile);   // update dashboard with new values
  }
  
  function loadProfile() {
    // getItem returns null if key doesn't exist
    const raw = localStorage.getItem('devboard_profile');
    return raw ? JSON.parse(raw) : null;
  }
  
  
  // ── 2. BOOT ──────────────────────────────────────────────────
  // This runs as soon as the page loads.
  // It decides whether to show the modal or go straight to dashboard.
  
  function boot() {
    const profile = loadProfile();
  
    if (!profile) {
      // First visit — show the onboarding modal
      document.getElementById('modal-backdrop').classList.remove('hidden');
    } else {
      // Returning user — hide modal and start dashboard
      document.getElementById('modal-backdrop').classList.add('hidden');
      applyProfile(profile);
    }
  }
  
  function applyProfile(profile) {
    // Update header
    document.getElementById('header-name').textContent  = profile.name;
    document.getElementById('header-title').textContent = profile.title || '';
  
    // Start all widgets
    startClock();
    loadGitHub(profile.github);
    initPomodoro(POMODORO_WORK_MINS, POMODORO_BREAK_MINS);
    renderLinks(QUICK_LINKS);
    loadNotes();
    renderActivityGrid(profile.leetcode);
  }
  
  // Allow pressing Enter in any modal field to submit
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.modal-input').forEach(input => {
      input.addEventListener('keydown', e => {
        if (e.key === 'Enter') saveProfile();
      });
    });
    boot();  // start the app
  });
  
  
  // ── 3. CLOCK ─────────────────────────────────────────────────
  // setInterval(fn, ms) — runs fn every ms milliseconds.
  // 1000ms = 1 second. Used to tick the clock every second.
  
  function startClock() {
    function tick() {
      const now = new Date();
      document.getElementById('clock-time').textContent =
        now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      document.getElementById('clock-date').textContent =
        now.toLocaleDateString([], { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
      document.getElementById('clock-timezone').textContent =
        Intl.DateTimeFormat().resolvedOptions().timeZone;
    }
    tick();
    setInterval(tick, 1000);
  }
  
  
  // ── 4. GITHUB ────────────────────────────────────────────────
  // GitHub's free public REST API — no API key needed!
  // Endpoint: https://api.github.com/users/<username>
  // Returns a JSON object with profile data.
  // fetch() returns a Promise — async/await makes it read like sync code.
  
  async function loadGitHub(username) {
    const nameEl      = document.getElementById('gh-name');
    const handleEl    = document.getElementById('gh-handle');
    const avatarEl    = document.getElementById('gh-avatar-wrap');
    const reposEl     = document.getElementById('gh-repos-count');
    const followersEl = document.getElementById('gh-followers');
    const followingEl = document.getElementById('gh-following');
    const starsEl     = document.getElementById('gh-stars');
    const repoListEl  = document.getElementById('gh-repo-list');
  
    try {
      const userRes = await fetch(`https://api.github.com/users/${username}`);
      if (!userRes.ok) throw new Error('GitHub user not found');
      const user = await userRes.json();
  
      nameEl.textContent     = user.name || username;
      handleEl.textContent   = `@${user.login}`;
      reposEl.textContent    = user.public_repos;
      followersEl.textContent = user.followers;
      followingEl.textContent = user.following;
      avatarEl.innerHTML     = `<img class="gh-avatar" src="${user.avatar_url}" alt="avatar"/>`;
  
      // Fetch top repos sorted by star count
      const repoRes = await fetch(
        `https://api.github.com/users/${username}/repos?sort=stars&per_page=5`
      );
      const repos = await repoRes.json();
  
      // Array.reduce() — accumulates a single value from an array
      // Here we sum up stars across all repos
      const totalStars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);
      starsEl.textContent = totalStars;
  
      // Array.map() transforms each repo into an HTML string
      // .join('') glues the array of strings into one
      repoListEl.innerHTML = repos.slice(0, 4).map(r => `
        <div class="gh-repo-item">
          <a class="gh-repo-name" href="${r.html_url}" target="_blank">${r.name}</a>
          <span class="gh-repo-stars">★ ${r.stargazers_count}</span>
        </div>
      `).join('');
  
    } catch (err) {
      nameEl.innerHTML = `<span class="gh-error">⚠ ${err.message}</span>`;
    }
  }
  
  
  // ── 5. POMODORO ──────────────────────────────────────────────
  // State is tracked with module-level variables (not inside functions)
  // so they persist between button clicks.
  //
  // SVG ring math:
  //   The ring has radius 40. Circumference = 2 * π * 40 ≈ 251.2
  //   stroke-dasharray="251.2" means the stroke is 251.2px long.
  //   stroke-dashoffset moves the start point, hiding part of the ring.
  //   offset = circumference * (1 - fraction_remaining)
  
  let pomoInterval  = null;
  let pomoRunning   = false;
  let pomoIsBreak   = false;
  let pomoSeconds   = 0;
  let pomoWorkSecs  = 0;
  let pomoBreakSecs = 0;
  let pomoSessions  = 0;
  const RING_CIRCUM = 251.2;
  
  function initPomodoro(workMin, breakMin) {
    pomoWorkSecs  = workMin  * 60;
    pomoBreakSecs = breakMin * 60;
    pomoSeconds   = pomoWorkSecs;
    updatePomoDisplay();
  }
  
  function pomodoroToggle() {
    if (pomoRunning) {
      clearInterval(pomoInterval);
      pomoRunning = false;
      document.getElementById('pomo-btn').textContent = '▶ resume';
      document.getElementById('pomo-status').textContent = 'paused';
    } else {
      pomoRunning = true;
      document.getElementById('pomo-btn').textContent = '⏸ pause';
      document.getElementById('pomo-status').textContent =
        pomoIsBreak ? '☕ break time!' : '🎯 focus mode';
  
      pomoInterval = setInterval(() => {
        pomoSeconds--;
        updatePomoDisplay();
  
        if (pomoSeconds <= 0) {
          clearInterval(pomoInterval);
          pomoRunning = false;
  
          if (!pomoIsBreak) {
            pomoSessions++;
            document.getElementById('pomo-sessions').textContent = `Sessions today: ${pomoSessions}`;
            pomoIsBreak = true;
            pomoSeconds = pomoBreakSecs;
            document.getElementById('pomo-status').textContent = '✅ session done! break?';
          } else {
            pomoIsBreak = false;
            pomoSeconds = pomoWorkSecs;
            document.getElementById('pomo-status').textContent = '⚡ ready for next session';
          }
  
          document.getElementById('pomo-btn').textContent = '▶ start';
          updatePomoDisplay();
        }
      }, 1000);
    }
  }
  
  function pomodoroReset() {
    clearInterval(pomoInterval);
    pomoRunning = false;
    pomoIsBreak = false;
    pomoSeconds = pomoWorkSecs || 25 * 60;
    document.getElementById('pomo-btn').textContent = '▶ start';
    document.getElementById('pomo-status').textContent = 'ready to focus';
    updatePomoDisplay();
  }
  
  function updatePomoDisplay() {
    const mins = Math.floor(pomoSeconds / 60);
    const secs = pomoSeconds % 60;
    document.getElementById('pomo-display').textContent =
      `${String(mins).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;
  
    const total    = pomoIsBreak ? pomoBreakSecs : pomoWorkSecs;
    const fraction = pomoSeconds / total;
    const offset   = RING_CIRCUM * (1 - fraction);
    const ring     = document.getElementById('pomo-ring');
    ring.style.strokeDashoffset = offset;
    ring.style.stroke = pomoIsBreak ? 'var(--yellow)' : 'var(--accent)';
  }
  
  
  // ── 6. QUICK LINKS ───────────────────────────────────────────
  function renderLinks(links) {
    const grid = document.getElementById('links-grid');
    grid.innerHTML = links.map(link => `
      <a class="link-item" href="${link.url}" target="_blank" rel="noopener">
        <span class="link-icon">${link.icon}</span>
        <span>${link.label}</span>
      </a>
    `).join('');
  }
  
  
  // ── 7. SCRATCHPAD ────────────────────────────────────────────
  // localStorage persists notes between sessions.
  // The key "devboard_notes" is separate from the profile key.
  
  function saveNotes() {
    localStorage.setItem('devboard_notes', document.getElementById('notes').value);
    document.getElementById('notes-hint').textContent = 'auto-saved ✓';
  }
  
  function loadNotes() {
    const saved = localStorage.getItem('devboard_notes');
    if (saved) document.getElementById('notes').value = saved;
  }
  
  
  // ── 8. LEETCODE HEATMAP ──────────────────────────────────────
  // We use a free community proxy: alfa-leetcode-api
  // It returns submissionCalendar: a JSON string like:
  //   '{ "1714521600": 3, "1714608000": 1, ... }'
  // Keys are Unix timestamps (seconds since Jan 1 1970).
  // We convert them to "YYYY-MM-DD" strings for easy date lookup.
  
  async function renderActivityGrid(username) {
    const grid     = document.getElementById('activity-grid');
    const streakEl = document.getElementById('streak-number');
  
    grid.innerHTML = '<span style="color:var(--text-dim);font-size:11px;">loading...</span>';
  
    if (!username) {
      renderFakeGrid();
      return;
    }
  
    try {
      const res = await fetch(`https://alfa-leetcode-api.onrender.com/${username}/calendar`);
      if (!res.ok) throw new Error('LeetCode API error');
      const data = await res.json();
  
      // data.submissionCalendar is a STRING — we parse it into an object
      const raw = JSON.parse(data.submissionCalendar || '{}');
  
      // Convert timestamp keys → "YYYY-MM-DD" keys
      const byDate = {};
      for (const [ts, count] of Object.entries(raw)) {
        const key = new Date(Number(ts) * 1000).toISOString().slice(0, 10);
        byDate[key] = (byDate[key] || 0) + count;
      }
  
      buildGrid(byDate, streakEl, grid);
    } catch (err) {
      console.warn('LeetCode API failed, using demo data:', err);
      renderFakeGrid();
    }
  }
  
  function buildGrid(byDate, streakEl, grid) {
    const today = new Date();
    const DAYS  = 90;
    const dots  = [];
    let streak  = 0;
    let streakBroken = false;
  
    for (let i = DAYS - 1; i >= 0; i--) {
      const d   = new Date(today);
      d.setDate(today.getDate() - i);
      const key   = d.toISOString().slice(0, 10);
      const count = byDate[key] || 0;
  
      // Map count → intensity level 0–4
      let level = 0;
      if (count >= 1)  level = 1;
      if (count >= 3)  level = 2;
      if (count >= 6)  level = 3;
      if (count >= 10) level = 4;
  
      // Track streak from today backwards
      if (!streakBroken) {
        if (count > 0) streak++;
        else if (i < DAYS - 1) streakBroken = true;
      }
  
      dots.push(
        `<div class="activity-dot" data-level="${level}"
          title="${key}: ${count} submission${count !== 1 ? 's' : ''}"></div>`
      );
    }
  
    grid.innerHTML = dots.join('');
    streakEl.textContent = streak;
  }
  
  function renderFakeGrid() {
    const byDate = {};
    const today  = new Date();
    for (let i = 0; i < 90; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      byDate[d.toISOString().slice(0, 10)] = Math.random() > 0.38 ? Math.ceil(Math.random() * 10) : 0;
    }
    buildGrid(byDate, document.getElementById('streak-number'), document.getElementById('activity-grid'));
  }