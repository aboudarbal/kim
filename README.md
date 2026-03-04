# DevTools Hub

A fast, offline-first developer toolkit that runs entirely in your browser — no servers, no accounts, no tracking.

![DevTools Hub](https://img.shields.io/badge/DevTools_Hub-v1.0-00e5cc?style=for-the-badge)
![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vanilla JS](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

---

## Features

| Tool | Description |
|---|---|
| 🧩 **JSON Formatter** | Beautify, minify, validate JSON; path query explorer |
| 🔐 **Base64 Encode/Decode** | Text and file encoding, URL-safe mode |
| 🔑 **Password Generator** | Cryptographically secure via Web Crypto API, strength meter, history |
| ✏️ **Text Formatter** | Case conversion, trim, dedupe, sort lines, find & replace, word/char stats |
| 💰 **Budget Tracker** | Income/expense tracking by category, monthly summary, CSV export |

### Key Principles

- **100% client-side** — all processing happens in your browser
- **No internet required** after initial load (offline-ready)
- **Data privacy** — budget data stored only in `localStorage`, never transmitted
- **Dark & Light mode** — toggle in sidebar, preference saved
- **Responsive** — works on mobile, tablet, and desktop

---

## Project Structure

```
devtools-hub/
├── index.html          # App shell, sidebar, layout
├── js/
│   ├── utils.js        # Shared helpers: toast, copy, storage, theme
│   ├── router.js       # SPA client-side router
│   ├── app.js          # Bootstrap / initialization
│   └── pages/
│       ├── home.js     # Dashboard page
│       ├── json.js     # JSON Formatter
│       ├── base64.js   # Base64 Encode/Decode
│       ├── password.js # Password Generator
│       ├── text.js     # Text Formatter
│       └── budget.js   # Budget Tracker
└── README.md
```

---

## Running Locally

### Option 1: Open directly
```bash
open index.html    # macOS
start index.html   # Windows
xdg-open index.html  # Linux
```

> **Note:** File-to-Base64 encoding requires a local server due to browser security for `file://` origins.

### Option 2: Local server
```bash
# Python 3
python3 -m http.server 8080

# Node.js (npx)
npx serve .

# Then open: http://localhost:8080
```

---

## Deploy to GitHub Pages

### Step 1: Create a repository

```bash
git init
git add .
git commit -m "Initial commit: DevTools Hub"
```

Create a new public repository on GitHub (e.g. `devtools-hub`), then:

```bash
git remote add origin https://github.com/YOUR_USERNAME/devtools-hub.git
git branch -M main
git push -u origin main
```

### Step 2: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** → scroll to **Pages** in the left sidebar
3. Under **Build and deployment**, set:
   - Source: **Deploy from a branch**
   - Branch: **main** / **(root)**
4. Click **Save**

### Step 3: Access your site

After ~1 minute, your site will be live at:

```
https://YOUR_USERNAME.github.io/devtools-hub/
```

---

## Data Storage

| Data | Storage | Notes |
|---|---|---|
| Budget transactions | `localStorage` | Persists across sessions |
| Password history | `localStorage` | Last 10 passwords |
| Theme preference | `localStorage` | Dark/light |
| Sidebar state | `localStorage` | Collapsed/expanded |

All data stays in your browser. Clearing browser data will remove it. Use the **Export CSV** button in the Budget Tracker to back up your data.

---

## Browser Support

Works in all modern browsers (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+).

Requires:
- `localStorage` (for data persistence)
- Web Crypto API (`crypto.getRandomValues`) for password generation
- `navigator.clipboard` for copy functionality (with fallback)

---

## License

MIT — free to use, modify, and deploy.
