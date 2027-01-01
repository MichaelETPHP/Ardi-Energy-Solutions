# Ardi Energy Solutions - Electrical Engineering Services & Products

A modern, responsive website showcasing comprehensive electrical engineering services and manufacturing capabilities for power distribution systems.

## 🚀 Features

### Services Section

- **Project Consulting & Management**: Complete project lifecycle management
- **Electrical Design**: Professional design services for power systems
- **MV & LV Distribution Lines**: Construction, installation, testing & commissioning
- **Specialized Services**: Transformer oil treatment, PFC analysis, SF6 gas refilling
- **Equipment Installation & Maintenance**: Professional installation services
- **Training & Certification**: Comprehensive training programs

### Products Section

#### Distribution Equipment

- **Transformers & Switchgear**: Distribution transformers, RMU, switchgear panels
- **Distribution Line Components**: Fuse arresters, insulators, cross arms, conductors
- **Protection & Control**: HRC fuses, bus bars, protection relays, CT/VT
- **Cables & Conductors**: MV/LV power cables, control cables, conductors
- **Consumables & Gases**: Transformer oil, PFC, SF6 gas, insulating materials

#### Tools & Equipment

- **Safety Equipment**: Electrical gloves, boots, safety gear
- **Testing & Measurement**: Voltage detectors, multimeters, insulation testers
- **Cable Tools**: Cutters, crimpers, jointing kits, termination tools
- **Installation Tools**: Torque wrenches, specialized hand tools

## 🎨 Design Features

- **Modern UI/UX**: Clean, professional design with smooth animations
- **Responsive Design**: Optimized for all devices and screen sizes
- **Interactive Elements**: Hover effects, smooth transitions, accordion menus
- **Category Tabs**: Easy navigation between product categories
- **Call-to-Action**: Strategic CTAs for consultation and quotes
- **Professional Branding**: Consistent with electrical engineering industry standards

## 🛠️ Technology Stack

- **React 18** with modern hooks and functional components
- **Tailwind CSS** for responsive styling and design system
- **React Icons** for professional iconography
- **Vite** for fast development and building

## 📱 Responsive Design

- **Mobile First**: Optimized for mobile devices
- **Tablet Friendly**: Responsive grid layouts
- **Desktop Optimized**: Full-featured desktop experience
- **Touch Friendly**: Optimized for touch interactions

## 🎯 Key Sections

1. **Hero Section**: Compelling introduction with call-to-action
2. **About Section**: Company overview and expertise
3. **Services Section**: Detailed service offerings with expandable details
4. **Products Section**: Categorized product catalog with filtering
5. **Projects Section**: Portfolio of completed projects
6. **Contact Section**: Multiple contact methods and inquiry forms

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx      # Navigation component
│   ├── Footer.jsx      # Footer component
│   └── EvLogo.jsx
├── sections/           # Main page sections
│   ├── Hero.jsx       # Hero section
│   ├── About.jsx      # About section
│   ├── Services.jsx   # Services showcase
│   ├── Products.jsx   # Products catalog
│   ├── Projects.jsx   # Portfolio
│   └── Contact.jsx    # Contact form
└── assets/            # Images and static files
```

## 🎨 Design System

### Color Palette

- **Primary**: Red (#dd0a1b) - Energy and power
- **Secondary**: Green (#8cba23) - Sustainability
- **Neutral**: Dark Blue (#00308F) - Professional trust

### Typography

- **Headings**: Poppins (Bold, Professional)
- **Body**: Inter (Clean, Readable)

### Components

- **Buttons**: Rounded, with hover effects
- **Cards**: Clean white cards with subtle shadows
- **Icons**: Professional electrical engineering icons
- **Animations**: Smooth, purposeful motion

## 📞 Contact Information

For inquiries about:

- **Services**: Project consulting, design, installation
- **Products**: Distribution equipment, tools, safety gear
- **Custom Solutions**: Bulk supply, custom manufacturing

## 🔧 Customization

The design is fully customizable through:

- Tailwind CSS configuration
- Component props and styling
- Color scheme adjustments
- Content management through data arrays

## 📄 License

This project is proprietary to Ardi Energy Solutions.

---

**Built with ❤️ for the electrical engineering industry**


## Client files

Add a file with the exact name and rebuild. The site picks it up without code changes.

| File | Where it appears |
| --- | --- |
| `src/assets/ev-corner/logo.png` (or svg, webp, jpg) | Hero slide, EV Corner card and page |
| `src/assets/ev-corner/posts/*.jpg` | "From EV Corner" gallery on `/ev-corner/` |
| `src/assets/panel-boards/*.jpg` | Distribution panel board card |
| `src/assets/video/power-factor.mp4` | Power factor correction card (or set `pfcYoutubeId` in `src/content.js`) |
| `src/assets/teams/abdu.jpg`, `endalk.jpg` | Our team |
| `src/assets/clients/yiha.png`, `getu.png` | Trusted clients |

Text lives in `src/content.js`. Search titles and structured data live in `src/seo.js`.

## Deployment

1. Copy `.env.example` to `.env` and set `VITE_API_URL`. Set `VITE_SITE_URL` only when the site has its own domain; the default is the Vercel address in `src/seo.js`.
2. Copy `backend/env.example` to `backend/.env` and set the email values and `CORS_ORIGIN`.
3. Run `npm run build` and upload `dist/`.
