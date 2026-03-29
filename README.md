# Sanjayraam GV - Personal Portfolio

A modern, animated personal portfolio website built with React, TypeScript, and Tailwind CSS. Featuring smooth animations, responsive design, and a premium UI experience.

## 🚀 Features

- **Modern Design**: Clean, professional interface with glassmorphism effects
- **Smooth Animations**: 
  - Page load animations with staggered effects
  - Scroll-triggered animations using Intersection Observer
  - Typing animation for dynamic text
  - Hover effects and micro-interactions
- **Fully Responsive**: Optimized for all devices (mobile, tablet, desktop)
- **Dark Theme**: Elegant dark color scheme with accent colors
- **Interactive Components**:
  - Sticky navigation with scroll effects
  - Animated skill bars
  - Project cards with hover effects
  - Contact form with validation
  - Scroll-to-top button

## 🛠️ Technologies Used

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library
- **Framer Motion** - Animation library

### Build Tools
- **Vite** - Build tool and dev server
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixes

## 📁 Project Structure

```
personal-portfolio/
├── public/
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── Education.tsx
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── Projects.tsx
│   │   ├── ScrollToTop.tsx
│   │   └── Skills.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/sanjayraam/personal-portfolio.git
   cd personal-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🎨 Customization

### Personal Information

Update the following files with your information:

1. **Hero Section** (`src/components/Hero.tsx`):
   - Name and tagline
   - Location
   - Social media links

2. **About Section** (`src/components/About.tsx`):
   - Personal description
   - Stats and highlights
   - Technologies

3. **Projects** (`src/components/Projects.tsx`):
   - Project details
   - GitHub and demo links
   - Technologies used

4. **Skills** (`src/components/Skills.tsx`):
   - Skill categories
   - Proficiency levels
   - Additional skills

5. **Education** (`src/components/Education.tsx`):
   - Academic background
   - Certifications
   - Learning timeline

6. **Contact** (`src/components/Contact.tsx`):
   - Contact information
   - Social links
   - Form configuration

### Styling

- **Colors**: Modify `tailwind.config.js` to update the color scheme
- **Fonts**: Update font imports in `index.html`
- **Animations**: Modify CSS animations in `src/index.css`

## 📱 Sections

### 1. Hero Section
- Animated introduction with typing effect
- Call-to-action buttons
- Social media links
- Animated background gradients

### 2. About Section
- Personal introduction
- Key statistics
- Technical highlights
- Technologies overview

### 3. Skills Section
- Categorized skill display
- Animated progress bars
- Additional expertise areas
- Currently learning section

### 4. Projects Section
- Project showcase cards
- Technology tags
- GitHub and demo links
- Status indicators

### 5. Education Section
- Academic background
- Certifications
- Learning journey timeline
- Continuous learning stats

### 6. Contact Section
- Contact information
- Interactive contact form
- Social media links
- Availability status

## 🎯 Animation Features

### Page Load Animations
- Fade-in hero section with upward motion
- Staggered text animations
- Scale-up effects for buttons

### Scroll Animations
- Intersection Observer for performance
- Fade and slide animations
- Staggered reveals for cards

### Hover Effects
- Smooth scale transitions
- Color changes
- Shadow enhancements
- Glow effects

### Micro-interactions
- Smooth scrolling navigation
- Animated underlines
- Form field focus states
- Button press effects

## 🌐 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically on push

### Netlify
1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. Configure build settings

### Other Platforms
The built files in the `dist` folder can be deployed to any static hosting service.

## 🔧 Configuration

### Environment Variables
Create a `.env` file for environment-specific configurations:

```env
VITE_CONTACT_EMAIL=your-email@example.com
VITE_GITHUB_URL=https://github.com/yourusername
VITE_LINKEDIN_URL=https://linkedin.com/in/yourusername
```

### Meta Tags
Update `index.html` with your meta information:
- Title
- Description
- Open Graph tags
- Favicon

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -m 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Open a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Lucide](https://lucide.dev/) for the beautiful icon set
- [Framer Motion](https://www.framer.com/motion/) for smooth animations
- [Vite](https://vitejs.dev/) for the fast build tool

## 📞 Contact

- **Email**: sanjayraam@example.com
- **GitHub**: https://github.com/sanjayraam
- **LinkedIn**: https://linkedin.com/in/sanjayraam

---

⭐ If you like this portfolio, please give it a star!
