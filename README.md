# 🖥️ DevBoard

A minimal, terminal-inspired developer dashboard built with **pure HTML, CSS, and JavaScript** — zero frameworks, zero dependencies (except two Google Fonts).

---

## ✨ Features

| Widget | What it does |
|---|---|
| ⏱ **Live Clock** | Shows local time, date, and timezone |
| 🐙 **GitHub Stats** | Fetches your public profile + top repos via GitHub's free API |
| 🍅 **Pomodoro Timer** | 25/5 work-break cycle with animated SVG ring |
| 🔗 **Quick Links** | One-click launcher for your most-visited dev sites |
| 📝 **Scratchpad** | Persistent notes saved to `localStorage` |
| 🔥 **LeetCode Heatmap** | Real 90-day submission activity pulled from your LeetCode profile |

---

## 🚀 Getting Started

### Option A — Try it instantly (no setup)
Visit the live site: **[yourusername.github.io/devboard](https://yourusername.github.io/devboard)**

On your first visit, a setup modal will appear asking for:
- Your name
- GitHub username
- LeetCode username
- Role / title (optional)

Fill it in once — the dashboard loads with your real data and remembers you on every future visit. Nothing is sent to any server; everything is saved in your browser's `localStorage`.

### Option B — Run locally
```bash
git clone https://github.com/YOUR_USERNAME/devboard.git
cd devboard

# Open index.html directly in your browser, or use a local server:
python3 -m http.server 3000
```

Then open `http://localhost:3000` and fill in the setup modal.

---

## 🌐 How it works

No config files to edit, no accounts to create, no backend.

1. On **first visit** → a modal asks for your GitHub and LeetCode usernames
2. Answers are saved to **`localStorage`** (browser-side storage, persists across sessions)
3. On **every return visit** → modal is skipped, dashboard loads instantly with your data
4. Use the **"✎ edit profile"** button in the header to update your details anytime

---

## 🛠 Tech Stack

- **HTML5** — semantic structure
- **CSS3** — CSS Grid, custom properties (variables), keyframe animations
- **Vanilla JavaScript** — `fetch`, `localStorage`, `setInterval`, DOM manipulation
- **GitHub REST API** — free public API, no key required
- **LeetCode API** — via [alfa-leetcode-api](https://github.com/alfaarghya/alfa-leetcode-api), a free community proxy
- **JetBrains Mono + Syne** — Google Fonts

---

## 💡 Why I built this

I wanted a single tab I could open every morning that shows my GitHub activity, lets me start a Pomodoro, and quick-launches my most-used tools — without any bloated app or browser extension. Building it in vanilla JS also let me practise DOM APIs, the Fetch API, and browser storage without a framework hiding the details.

---

## 📁 Project Structure

```
devboard/
├── index.html   # Structure and layout
├── style.css    # All styling (CSS variables, Grid, animations)
└── script.js    # All logic (onboarding, clock, GitHub, Pomodoro, heatmap)
```

---

## 📄 License

MIT — free to use and modify.
