# Essential Funeral Services

**Compassionate Funeral Services | Professional Care with Dignity**

A modern, responsive website for Essential Funeral Services providing comprehensive funeral, memorial, cremation, and burial services. Built with React, TypeScript, and Tailwind CSS for optimal performance and user experience.

🌐 **Website:** [essentialfuneralservices.com](https://essentialfuneralservices.com)  
📍 **Locations:** Salaama Road (Opp. Kiruddu Hospital) & Entebbe, Uganda  
📞 **24/7 Support:** 0758201998  
📧 **Email:** support@essentialfuneralservices.com

---

## 📋 Overview

Essential Funeral Services is a professional funeral home providing compassionate and dignified services to families during their most difficult moments. Our website showcases our services, allows clients to inquire about services, and provides information about pre-planning options.

### Key Features

✅ **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices  
✅ **Modern UI** - Beautiful, professional interface with smooth animations  
✅ **Service Information** - Detailed information about all funeral services  
✅ **Online Inquiry Forms** - Contact and pre-planning forms with secure backend  
✅ **Obituaries Section** - Display and manage obituaries  
✅ **Photo Gallery** - Showcase services and facilities  
✅ **24/7 Availability** - Emergency contact information prominently displayed  
✅ **Multi-Page Layout** - Home, About, Services, Pre-Planning, Obituaries, Gallery, Contact  
✅ **SEO Optimized** - Fully optimized for search engines  

---

## 🏗️ Tech Stack

### Frontend
- **React 18.3** - UI framework
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Next-generation build tool
- **Framer Motion** - Smooth animations and transitions
- **React Router** - Client-side routing
- **Shadcn/ui** - High-quality component library
- **React Hook Form** - Efficient form handling
- **Zod** - Schema validation

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Nodemailer** - Email sending via SMTP
- **CORS** - Cross-origin resource sharing
- **Body Parser** - Request parsing middleware

---

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm
- Backend server running (see Backend Setup)

### Installation

1. **Clone the repository:**
```bash
git clone https://github.com/PixelFrostCloud/essentialfuneralservices.git
cd essentialfuneralservices
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create .env file:**
```bash
cp .env.example .env
```

Configure your environment variables:
```env
VITE_BACKEND_URL=http://localhost:3001
```

4. **Start development server:**
```bash
npm run dev
```

The site will be available at `http://localhost:8080`

### Build for Production

```bash
npm run build
```

Output files will be in the `dist/` directory.

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.tsx          # Navigation header with logo
│   ├── Footer.tsx          # Footer with contact info
│   ├── PageTransition.tsx   # Smooth page transitions
│   └── ui/                 # Shadcn/ui components
├── pages/
│   ├── Index.tsx           # Home page
│   ├── About.tsx           # About us page
│   ├── Services.tsx        # Services offered
│   ├── PrePlanning.tsx     # Pre-planning inquiry form
│   ├── Obituaries.tsx      # Obituaries section
│   ├── Gallery.tsx         # Photo gallery
│   ├── Contact.tsx         # Contact page with form
│   └── NotFound.tsx        # 404 page
├── lib/
│   ├── utils.ts            # Utility functions
│   └── sendEmail.ts        # Email sending logic
├── App.tsx                 # Main app component
└── main.tsx                # Entry point
```

---

## 🔧 Backend Setup

The backend is a separate Express server for secure email handling. See the [backend README](../essential-funeral-services-backend/README.md) for setup instructions.

### Quick Start Backend

```bash
cd ../essential-funeral-services-backend
npm install
npm run dev
```

Backend will run on `http://localhost:3001`

---

## 📧 Email Configuration

Forms send emails through a secure backend server using private email SMTP (mail.privateemail.com:465). Users receive:
- Confirmation email acknowledging their submission
- Support team receives detailed inquiry email

For email configuration details, see [EMAIL_CONFIG.md](./EMAIL_CONFIG.md)

---

## 🔍 SEO Features

- ✅ **Semantic HTML** - Proper heading hierarchy and semantic elements
- ✅ **Meta Tags** - Title, description, keywords for all pages
- ✅ **Sitemap** - `sitemap.xml` for search engine crawling
- ✅ **Robots.txt** - Search engine directives
- ✅ **Schema Markup** - JSON-LD structured data for rich snippets
- ✅ **Open Graph Tags** - Social media sharing optimization
- ✅ **Mobile Responsive** - Mobile-first design
- ✅ **Fast Performance** - Optimized bundle size and lazy loading
- ✅ **Accessibility** - WCAG compliant

---

## 📋 Pages & Routes

| Route | Purpose |
|-------|---------|
| `/` | Home page with hero section and services overview |
| `/about` | Company history and values |
| `/services` | Detailed service offerings |
| `/pre-planning` | Pre-planning inquiry form |
| `/obituaries` | Obituaries listing |
| `/gallery` | Photo gallery of facilities |
| `/contact` | Contact form and location information |

---

## 🎨 Design Features

- **Professional Color Scheme** - Respectful funeral home branding
- **Smooth Animations** - Page transitions and hover effects
- **Hero Section** - Engaging hero with parallax effect
- **Service Cards** - Easy-to-scan service information
- **Testimonials** - Client testimonials carousel
- **Contact Info** - Prominent contact details (phone, email, locations)
- **Mobile Menu** - Responsive navigation

---

## 📞 Contact Information

**Essential Funeral Services**
- **Phone:** 0758201998 (24/7)
- **Email:** support@essentialfuneralservices.com
- **Location 1:** Salaama Road, Opp. Kiruddu Hospital
- **Location 2:** Entebbe, Uganda

---

## 📄 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run build:dev` - Build in development mode

---

## 🔐 Security Features

- ✅ SMTP credentials stored securely on backend
- ✅ Input validation with Zod schemas
- ✅ CORS protection
- ✅ No sensitive data exposed in frontend
- ✅ Environment variables for configuration

---

## 📦 Dependencies

### Core
- react, react-dom, react-router-dom
- typescript, vite
- tailwindcss, tailwind-merge

### UI & Forms
- @radix-ui/* (button, dialog, form components)
- shadcn/ui
- react-hook-form, zod, @hookform/resolvers

### Animations & Utils
- framer-motion
- lucide-react (icons)
- class-variance-authority
- clsx

---

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Other Platforms

The `dist/` folder can be deployed to:
- Netlify
- GitHub Pages
- Traditional web hosting
- Docker containers
- Cloud services (AWS, Google Cloud, Azure)

---

## 🔄 Git Repositories

- **Frontend:** https://github.com/PixelFrostCloud/essentialfuneralservices
- **Backend:** https://github.com/PixelFrostCloud/essential-funeral-services-backend

---

## 📝 License

This project is proprietary software for Essential Funeral Services.

---

## 👥 Support & Maintenance

For support, contact:
- **Email:** support@essentialfuneralservices.com
- **Phone:** 0758201998

---

## 🎯 Future Enhancements

- Payment integration for service packages
- Appointment booking system
- Testimonial management system
- Blog/news section
- Video content library
- Multi-language support
- CMS integration

---

**Built with ❤️ for Essential Funeral Services**

Last Updated: January 2026
- **Zod** - Schema validation

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Nodemailer** - Email sending
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment configuration

## 📦 Installation

### Frontend Setup

```bash
# Clone the repository
git clone https://github.com/PixelFrostCloud/essentialfuneralservices.git
cd essential-funeral-services

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start development server
npm run dev

# Build for production
npm run build
```

### Backend Setup

```bash
# Clone backend repository
git clone https://github.com/PixelFrostCloud/essential-funeral-services-backend.git
cd essential-funeral-services-backend

# Install dependencies
npm install

# Create .env file with SMTP credentials
cp .env.example .env

# Configure SMTP settings in .env:
# SMTP_HOST=mail.privateemail.com
# SMTP_PORT=465
# SMTP_USER=support@essentialfuneralservices.com
# SMTP_PASSWORD=your_password
# SUPPORT_EMAIL=support@essentialfuneralservices.com

# Start development server
npm run dev

# Start production server
npm start
```

## 🚀 Getting Started

### Development

1. **Start Frontend:**
   ```bash
   cd essential-funeral-services
   npm run dev
   ```
   Frontend runs at: `http://localhost:8080`

2. **Start Backend:**
   ```bash
   cd essential-funeral-services-backend
   npm run dev
   ```
   Backend runs at: `http://localhost:3001`

3. **Access Website:**
   - Open browser to `http://localhost:8080`
   - Forms will send to backend at `http://localhost:3001/api/send-email`

### Build for Production

```bash
# Frontend build
npm run build

# Backend uses npm start
npm start
```

## 📧 Email Configuration

The backend sends emails through your private email server (mail.privateemail.com) with:

- **Incoming Mail:** Port 993 (SSL/TLS)
- **Outgoing Mail:** Port 465 (SSL/TLS)

### Email Features
- ✅ Contact form submissions
- ✅ Pre-planning inquiries
- ✅ Automatic user confirmation emails
- ✅ Secure credential handling
- ✅ HTML and plain text formats

## 🔒 Security

- SMTP credentials stored securely on backend only
- Environment variables for sensitive data
- CORS configured for trusted origins
- Input validation on all forms
- No sensitive data exposed to frontend

## 📖 Pages

- **Home** - Hero section with key messaging
- **About Us** - Company history and values
- **Services** - Detailed service offerings
- **Pre-Planning** - Forward planning form
- **Obituaries** - Memorial section
- **Gallery** - Photo showcase
- **Contact Us** - Contact form and location info

## 🎨 Design

- Modern, compassionate design
- Professional color scheme
- Serif fonts for elegance
- Smooth animations and transitions
- Mobile-first responsive design
- Accessibility optimized

## 📊 SEO Optimization

This website is optimized for search engines with:

- Proper meta tags (title, description, keywords)
- Open Graph social media tags
- Schema.org structured data
- Optimized page titles and descriptions
- Mobile-friendly design (Lighthouse score optimized)
- Fast load times (Vite optimization)
- Semantic HTML
- Image alt text
- Clean URL structure
- Sitemap and robots.txt ready

## 🔗 Project Repositories

- **Frontend:** https://github.com/PixelFrostCloud/essentialfuneralservices
- **Backend:** https://github.com/PixelFrostCloud/essential-funeral-services-backend

## 📝 Environment Variables

### Frontend (.env)
```env
VITE_SUPABASE_URL=https://placeholder.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=placeholder_key
VITE_SUPPORT_EMAIL=support@essentialfuneralservices.com
VITE_BACKEND_URL=http://localhost:3001
```

### Backend (.env)
```env
SMTP_HOST=mail.privateemail.com
SMTP_PORT=465
SMTP_USER=support@essentialfuneralservices.com
SMTP_PASSWORD=your_password
SUPPORT_EMAIL=support@essentialfuneralservices.com
PORT=3001
NODE_ENV=development
```

## 📱 Scripts

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build for development
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Backend
- `npm run dev` - Start with auto-reload
- `npm start` - Start server
- `npm run lint` - Run ESLint (if configured)

## 🚢 Deployment

### Frontend Deployment Options
- Vercel (recommended for Vite projects)
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Traditional web hosting

### Backend Deployment Options
- Heroku
- Railway
- Render
- AWS EC2
- DigitalOcean
- Any Node.js hosting

## 🐛 Troubleshooting

### Emails Not Sending
1. Verify SMTP credentials in backend .env
2. Check that port 465 is open
3. Ensure SSL/TLS is enabled
4. Review server logs for error messages

### Frontend Can't Connect to Backend
1. Ensure backend server is running on port 3001
2. Check VITE_BACKEND_URL in frontend .env
3. Verify CORS settings in backend
4. Check browser console for errors

### Build Issues
1. Clear node_modules and reinstall: `rm -rf node_modules && npm install`
2. Clear build cache: `rm -rf dist && npm run build`
3. Check Node.js version (16+ required)

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Shadcn/ui Components](https://ui.shadcn.com)
- [Nodemailer Documentation](https://nodemailer.com)

## 👨‍💼 Team

Built and maintained by PixelFrostCloud

## 📄 License

This project is proprietary and confidential.

## 🙏 Support

For support or inquiries:
- **Email:** support@essentialfuneralservices.com
- **Phone:** 0758201998
- **24/7 Available**

---

**Essential Funeral Services** - Honoring Life With Dignity and Care
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
