# Farhat Febrianto — Data Engineer & Analyst Portfolio

A modern, responsive personal portfolio website built with pure HTML, CSS, and JavaScript.

---

## 📁 Folder Structure

```
portfolio/
├── index.html          ← Main HTML file
├── css/
│   └── style.css       ← All styles (dark/light mode, responsive)
├── js/
│   └── main.js         ← Interactivity (scroll, theme toggle, form)
└── README.md
```

---

## ✨ Features

- **Dark / Light mode** with localStorage persistence
- **Smooth scroll** navigation with active link highlighting
- **Reveal animations** on scroll (staggered per section)
- **Typing effect** in hero title
- **Hover animations** on project cards and tool chips
- **Cursor glow** ambient effect
- **Parallax** grid background on mouse move
- **Contact form** with simulated async feedback
- **Fully responsive** — mobile, tablet, desktop
- **No frameworks** — pure HTML, CSS, JavaScript
- **GitHub Pages compatible**

---

## 🚀 Deploy to GitHub Pages

### Step 1 — Create a GitHub Repository

1. Go to [github.com](https://github.com) and click **New repository**
2. Name it: `your-username.github.io` *(for a user site)* **OR** any name *(for a project site)*
3. Set it to **Public**
4. Click **Create repository**

---

### Step 2 — Upload Files

**Option A — GitHub Web UI (easiest):**
1. Open your new repository
2. Click **Add file → Upload files**
3. Drag in the entire `portfolio/` folder contents (index.html, css/, js/, README.md)
4. Commit changes

**Option B — Git CLI:**
```bash
cd portfolio/
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

---

### Step 3 — Enable GitHub Pages

1. Go to your repository → **Settings**
2. Scroll to **Pages** in the left sidebar
3. Under **Source**, select:
   - Branch: `main`
   - Folder: `/ (root)`
4. Click **Save**

GitHub will show: *"Your site is published at https://your-username.github.io/repo-name/"*

> ⏱ Wait 1–2 minutes for the first deployment. Subsequent pushes deploy in ~30 seconds.

---

## 🎨 Customization Guide

### 1. Update Personal Info
Edit `index.html`:
- **Name** → Search for "Alex Rivera" and replace with your name
- **Title** → Update `.hero__title` and typing effect words in `js/main.js`
- **Intro text** → Update `.hero__intro` paragraph
- **Stats** → Update the 3 stat numbers in `.hero__stats`
- **Links** → Replace `https://github.com` and `https://linkedin.com` URLs
- **Email** → Update `href="mailto:alex@example.com"`
- **Location** → Update in contact section

### 2. Update Work Experience
In `index.html`, find `<!-- WORK EXPERIENCE -->` and edit each `.timeline__item`:
- Date range
- Job title and company
- Description paragraph
- Technology tags

### 3. Update Projects
Find `<!-- PROJECTS -->` and edit each `.project__card`:
- Project title and description
- GitHub link (`href` on `.project__link`)
- Tech stack tags

### 4. Change Colors
Edit `css/style.css` CSS variables at the top:
```css
:root {
  --accent:  #f5a623;  /* ← amber gold, change to any color */
  --accent2: #3d7af5;  /* ← blue, change to any color */
}
```

### 5. Add a Real Photo
Replace the initials avatar with an `<img>` tag:
```html
<!-- In index.html, replace: -->
<div class="avatar__img">AR</div>
<!-- With: -->
<img class="avatar__img" src="assets/photo.jpg" alt="Your Name" style="object-fit:cover;" />
```
Then add `assets/photo.jpg` to your repo.

### 6. Connect Contact Form
The form currently simulates a send. To make it real:

**Option A — Formspree (free, easy):**
1. Sign up at [formspree.io](https://formspree.io)
2. Create a form and get your endpoint URL
3. In `js/main.js`, replace the setTimeout simulation with:
```javascript
const res = await fetch('https://formspree.io/f/YOUR_ID', {
  method: 'POST',
  body: new FormData(form),
  headers: { Accept: 'application/json' }
});
```

**Option B — EmailJS:**
1. Sign up at [emailjs.com](https://emailjs.com) and set up a service
2. Add the EmailJS SDK and call `emailjs.sendForm()`

---

## 🛠 Local Development

No build tools needed. Just open `index.html` in your browser:

```bash
# Option A — open directly
open index.html

# Option B — local server with Python
python3 -m http.server 3000
# Then visit: http://localhost:3000

# Option C — VS Code Live Server extension
# Right-click index.html → "Open with Live Server"
```

---

## 📱 Browser Support

| Browser | Support |
|---------|---------|
| Chrome 90+ | ✅ Full |
| Firefox 88+ | ✅ Full |
| Safari 14+ | ✅ Full |
| Edge 90+ | ✅ Full |
| Mobile Chrome/Safari | ✅ Full |

---

## 📄 License

MIT — free to use and modify for personal use.
