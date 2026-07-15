# Neon Flip — Premium Memory Matching Game

**Neon Flip** is a high-fidelity, fully responsive, dark-mode neon Memory Card Matching Game. Built with **Next.js (App Router)**, **Tailwind CSS v4**, and raw **React Hooks**, it provides a stunning gaming experience with glassmorphism layouts, soft pastel neon glows, and fluid 3D card flip animations.

This project is optimized for deployment on Vercel and is fully compatible with mobile, tablet, and desktop viewports.

---

## 🚀 Key Features

*   **🎮 4x4 Grid Board**: Compete with 8 randomized pairs of elements.
*   **🦄 Interactive Themes**: Choose between 4 distinct themes at any time (Animals 🦁, Fruits 🍓, Space 🚀, Sports ⚽). Switching themes automatically shuffles and restarts the board.
*   **⏱️ Running Timer & Stats**: Tracks game duration (starts automatically on the very first card flip and stops when matched) alongside a move counter (1 move = 1 pair flipped).
*   **📊 Accuracy / Efficiency Score**: Displays an accuracy percentage calculated based on your moves relative to the perfect matching path (8 moves).
*   **💎 Premium Aesthetics**: Styled in deep dark-mode slate with custom pastel-neon glow accents, 3D card flipping, and celebration overlays.
*   **🧠 Robust Custom Hook Engine**: All game logic is encapsulated within a separate, fully decoupled custom React hook (`useGameState`), handling:
    *   Flipping states (`isFlipped`, `isSolved`, `isMatchAnimating`).
    *   Click lock mechanisms (blocks interactions during matching check intervals to prevent rapid clicking glitches).
    *   Double-flip avoidance.
*   **♿ Accessible Controls**: Built with ARIA roles and keyboard listeners—players can navigate cards via tab and trigger flips using `Space` or `Enter`.

---

## 📂 File Structure

```text
src/
├── app/
│   ├── globals.css      # Core Tailwind directives & 3D CSS utilities
│   ├── layout.tsx       # Next.js main layout wrapper
│   └── page.tsx         # Page assembly rendering the stats, controls, grid and modal
├── components/
│   ├── Card.tsx         # 3D Flip Card component with custom styling
│   ├── Board.tsx        # 4x4 layout mapping cards
│   ├── Timer.tsx        # Digital formatted timer display (MM:SS)
│   ├── MoveCounter.tsx  # Flips counter display
│   ├── ControlPanel.tsx # Theme selectors & Reset actions
│   └── WinModal.tsx     # celebratory win screen overlay with statistics
├── constants/
│   └── themes.ts        # Emojis, colors, and styling classes for themes
└── hooks/
    └── useGameState.ts  # Game engine state machine custom hook
```

---

## 🛠️ Getting Started (Local Setup)

Follow these instructions to run Neon Flip on your developer machine:

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org) (v18.x or later) and npm installed.

### 2. Install Dependencies
In the root directory of the project, run:
```bash
npm install
```

### 3. Run the Development Server
Launch the local server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the game.

### 4. Build for Production
To generate a highly optimized static build:
```bash
npm run build
```

---

## 📦 Git & GitHub Integration

To publish the code to a new GitHub repository, run the following terminal commands in the project folder:

```bash
# Initialize local git repository (if not already done)
git init

# Add all files to staging area
git add .

# Commit changes
git commit -m "feat: complete premium Next.js Memory Match Game with themes and stats"

# Rename default branch to main
git branch -M main

# Add your GitHub remote repository (replace with your repo URL)
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME.git

# Push changes to GitHub
git push -u origin main
```

---

## ⚡ Deployment to Vercel

### Method A: Deploy via GitHub Import (Recommended)
1. Push your project to GitHub (using the steps above).
2. Go to the [Vercel Dashboard](https://vercel.com).
3. Click **"New Project"**.
4. Import your newly created repository.
5. Vercel automatically detects Next.js. Leave settings as default, and click **"Deploy"**.
6. Any commits pushed to `main` will trigger automated production deployments!

### Method B: Deploy via Vercel CLI
If you prefer deploying directly from your terminal:

1. Install the Vercel CLI globally:
   ```bash
   npm install -g vercel
   ```
2. Log in to your Vercel account:
   ```bash
   vercel login
   ```
3. Run the deployment setup from your project root:
   ```bash
   vercel
   ```
   *(Select default options when prompted)*
4. To deploy to production:
   ```bash
   vercel --prod
   ```
