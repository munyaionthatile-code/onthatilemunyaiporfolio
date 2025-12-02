# Onthatile Munyai - UX/UI Designer Portfolio

A professional portfolio website showcasing UX/UI design projects and case studies.

## 🚀 Deployment on Vercel

### Quick Deploy

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will automatically detect the settings
   - Click "Deploy"

### Manual Configuration (if needed)

If Vercel doesn't auto-detect, use these settings:

- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`

## 📦 Local Development

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository
   ```bash
   git clone YOUR_REPO_URL
   cd portfolio
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Start development server
   ```bash
   npm run dev
   ```

4. Open browser to `http://localhost:5173`

## 🏗️ Build for Production

```bash
npm run build
```

Preview production build locally:
```bash
npm run preview
```

## 📁 Project Structure

```
/
├── components/          # React components
│   ├── ui/             # Shadcn UI components
│   ├── Hero.tsx        # Homepage hero section
│   ├── FeaturedWork.tsx # Project showcase
│   ├── ProjectPage.tsx  # Case study template
│   └── ...
├── data/               # Project data
│   └── projects.ts     # Portfolio project information
├── styles/             # CSS files
│   └── globals.css     # Global styles and Tailwind config
├── src/                # Source files
│   └── main.tsx        # App entry point
├── App.tsx             # Main app component
├── index.html          # HTML entry point
└── package.json        # Dependencies

```

## 🎨 Featured Projects

- **Prokecta** - Design & Development Consultancy Website
- **Apex** - Premium Luggage E-commerce Platform  
- **Academica** - Student Success Platform for Universities

## 📧 Contact

- **Email:** relomrelo@gmail.com
- **Phone:** 065 834 4907

## 🛠️ Technologies Used

- React 18
- TypeScript
- Tailwind CSS v4
- Vite
- Shadcn UI Components
- Lucide React Icons

## 📄 License

© 2025 Onthatile Munyai. All rights reserved.
