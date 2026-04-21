# 🖥️ DevBoard

A minimal, terminal-inspired developer dashboard built with **pure HTML, CSS, and JavaScript** — zero frameworks, zero dependencies (except two Google Fonts).

![DevBoard Preview](assets/preview.png)
> *(Take a screenshot and save it as `assets/preview.png` to show here)*

---

## ✨ Features

| Widget | What it does |
|---|---|
| ⏱ **Live Clock** | Shows local time, date, and timezone |
| 🐙 **GitHub Stats** | Fetches your public profile + top repos via GitHub's free API |
| 🍅 **Pomodoro Timer** | 25/5 work-break cycle with animated SVG ring |
| 🔗 **Quick Links** | Customisable launcher for your most-visited dev sites |
| 📝 **Scratchpad** | Persistent notes saved to `localStorage` |
| 🔥 **Activity Heatmap** | 90-day activity grid (demo data — extendable) |

---

## 🚀 Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/devboard.git
cd devboard
```

### 2. Personalise `config.json`
```json
{
  "name": "Your Name",
  "github_username": "yourusername",
  "title": "Software Engineer",
  "theme": "dark",
  "quicklinks": [
    { "label": "LeetCode",  "url": "https://leetcode.com",  "icon": "⚡" },
    { "label": "GitHub",    "url": "https://github.com",    "icon": "🐙" }
  ],
  "pomodoro": {
    "work_minutes": 25,
    "break_minutes": 5
  }
}
```

### 3. Open in browser
Just open `index.html` directly in your browser — no build step, no server needed.

Or run a quick local server:
```bash
# Python
python3 -m http.server 3000

# Node
npx serve .
```

---

## 🌐 Deploy (free)

**GitHub Pages** (recommended):
1. Push this repo to GitHub
2. Go to **Settings → Pages → Source → main branch**
3. Your dashboard is live at `https://yourusername.github.io/devboard`

The URL `?theme=dark&user=yourusername` can be used to share personalised versions.

---

## 🛠 Tech Stack

- **HTML5** — semantic structure
- **CSS3** — CSS Grid, custom properties (variables), keyframe animations
- **Vanilla JavaScript** — `fetch` API, `localStorage`, `setInterval`, DOM manipulation
- **GitHub REST API** — public, no authentication required
- **JetBrains Mono + Syne** — Google Fonts

---

## 💡 Why I built this

I wanted a single tab I could open every morning that shows my GitHub activity, lets me start a Pomodoro, and quick-launches my most-used tools — without any bloated app or browser extension. Building it in vanilla JS also let me practise DOM APIs and the Fetch API without a framework hiding the details.

---

## 📁 Project Structure

```
devboard/
├── index.html      # Structure / layout
├── style.css       # All styling (CSS variables for theming)
├── script.js       # All logic (clock, GitHub, Pomodoro, etc.)
├── config.json     # User-editable settings
└── assets/
    └── preview.png # Screenshot for README
```

---

## 📄 License

MIT — free to use and modify.