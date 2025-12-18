# Kolo Interior Readiness Assessment Quiz

A beautiful, interactive quiz to assess home interior project readiness.

## 🚀 Quick Deploy Options

### Option 1: Vercel (Recommended - 2 minutes)

1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click "New Project" → Import your repo
4. Click "Deploy" - Done!

### Option 2: Netlify (2 minutes)

1. Run `npm install && npm run build`
2. Go to [netlify.com](https://netlify.com)
3. Drag & drop the `build` folder
4. Get your live URL instantly!

### Option 3: GitHub Pages

1. Update `package.json` homepage field:
   ```json
   "homepage": "https://YOUR_USERNAME.github.io/kolo-quiz"
   ```
2. Run:
   ```bash
   npm install
   npm run deploy
   ```

## 💻 Local Development

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

## 📁 Project Structure

```
kolo-quiz-app/
├── public/
│   └── index.html      # HTML template
├── src/
│   ├── App.js          # Main quiz component
│   └── index.js        # Entry point
├── package.json        # Dependencies & scripts
└── README.md          # This file
```

## ✨ Features

- 15 questions across 5 topics
- 7 different question types
- 3-minute timed assessment
- Beautiful dark theme UI
- Instant scoring & results
- Topic-wise performance breakdown
- Mobile responsive

## 🎨 Customization

Edit `src/App.js` to:
- Modify questions in the `questions` array
- Change colors in the `styles` object
- Update branding in the start screen

---

Built with ❤️ for Kolo
