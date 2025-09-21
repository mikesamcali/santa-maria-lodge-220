# Santa Maria Lodge 220 - Italian American Club Website

A beautiful, modern website for Santa Maria Lodge 220, an Italian American club dedicated to preserving Italian heritage and building community.

## 🇮🇹 Features

- **Responsive Design**: Optimized for all devices and screen sizes
- **Italian Theme**: Custom color scheme featuring Italian flag colors and lodge branding
- **Modern UI**: Built with Astro and Tailwind CSS for optimal performance
- **Cultural Focus**: Content that celebrates Italian heritage and traditions
- **Community Oriented**: Pages for membership, events, and community engagement

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd santa-maria-lodge-220
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:4321`

## 🛠️ Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the site for production
- `npm run preview` - Preview the production build locally

## 📁 Project Structure

```
/
├── public/
│   ├── favicon.svg
│   └── lodge-logo.svg
├── src/
│   ├── components/
│   │   ├── Header.astro
│   │   └── Footer.astro
│   ├── layouts/
│   │   └── Layout.astro
│   └── pages/
│       ├── index.astro
│       ├── about.astro
│       ├── membership.astro
│       └── contact.astro
├── astro.config.mjs
├── tailwind.config.mjs
└── package.json
```

## 🎨 Design System

### Colors
- **Italian Green**: #009246
- **Italian Red**: #CE2B37
- **Italian White**: #FFFFFF
- **Lodge Gold**: #FFD700
- **Lodge Navy**: #1e3a8a

### Typography
- **Display Font**: Playfair Display (serif)
- **Body Font**: Inter (sans-serif)

## 📄 Pages

1. **Home** (`/`) - Welcome page with hero section and overview
2. **About Us** (`/about`) - Lodge history, mission, and leadership
3. **Membership** (`/membership`) - Membership benefits and how to join
4. **Contact** (`/contact`) - Contact information and inquiry form

## 🔧 Customization

To customize the website for your specific lodge:

1. Update lodge information in the components and pages
2. Replace placeholder contact information with actual details
3. Add real images to the `public/` directory
4. Modify the color scheme in `tailwind.config.mjs` if needed
5. Update the site URL in `astro.config.mjs`

## 🌐 Deployment

The site is configured for static deployment and can be hosted on:
- Netlify
- Vercel
- GitHub Pages
- Any static hosting service

Build the site for production:
```bash
npm run build
```

The built site will be in the `dist/` directory.

## 📝 Content Management

To add new content:
- Events: Add to the events section on the homepage or create a dedicated events page
- News: Create a new page or add a news section
- Photos: Add to the `public/` directory and reference in your pages

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For questions about this website template or customization help, please contact the development team.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**Viva l'Italia! 🇮🇹**

Built with ❤️ for the Italian American community
