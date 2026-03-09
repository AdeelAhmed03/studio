# Adeel Ahmed | Portfolio

A modern, professional portfolio website built with Next.js 15, React, Tailwind CSS, and shadcn/ui. Showcasing expertise in Agentic AI Engineering, Full-Stack Development, and Data Science.

![Portfolio Banner](./public/og-image.png)

## 🌐 Live Demo

[Visit Portfolio](https://adeelahmed-portfolio.web.app)

## ✨ Features

### Core Features
- **Responsive Design** - Works seamlessly on all devices
- **Dark/Light Mode** - System-aware theme switching
- **Smooth Animations** - GSAP-powered animations and transitions
- **SEO Optimized** - Open Graph tags, Twitter cards, and meta descriptions
- **Analytics Ready** - Google Analytics and Vercel Analytics support

### Pages
- **Home** - Hero section, tech stack, services, skills, featured projects, process, testimonials, CTA
- **About** - Professional bio, education, certifications
- **Services** - Detailed service offerings
- **Portfolio** - Project showcase with filtering
- **Blog** - Technical articles and insights
- **Contact** - Contact form with email integration

### New Features (Latest)
- **Blog Section** - 6 pre-written articles about AI, software development, and data science
- **Resume Download** - Quick access to CV/resume
- **GitHub Activity Feed** - Live GitHub repositories display
- **Enhanced SEO** - Open Graph and Twitter card meta tags
- **Analytics Integration** - Google Analytics ready

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Git (optional, for version control)

### Installation

1. **Clone the repository** (if not already done)
   ```bash
   git clone <repository-url>
   cd My-Portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Copy the example environment file:
   ```bash
   copy .env.example .env.local
   ```
   
   Edit `.env.local` and add your configuration (see [Environment Variables](#environment-variables) below)

4. **Add your personal files**
   
   Place the following files in the `public/` directory:
   - `resume.pdf` - Your CV/resume
   - `og-image.png` - Open Graph image (1200x630px)

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open in browser**
   
   Navigate to [http://localhost:9002](http://localhost:9002)

## 📧 Environment Variables

Create a `.env.local` file in the root directory with the following variables:

### Email Configuration (Required for Contact Form)

```env
# SMTP Configuration (Gmail example)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_SECURE=false
SMTP_RECIPIENT_EMAIL=adeelabro007@gmail.com
```

#### Setting up Gmail SMTP

1. Go to your Google Account settings
2. Enable 2-Factor Authentication
3. Generate an App Password:
   - Visit: https://myaccount.google.com/apppasswords
   - Select "Mail" and your device
   - Copy the 16-character password
   - Use this password in `SMTP_PASS`

#### Alternative SMTP Providers

| Provider | SMTP Host | Port | Secure |
|----------|-----------|------|--------|
| Gmail | smtp.gmail.com | 587 | false |
| Outlook | smtp.office365.com | 587 | false |
| Yahoo | smtp.mail.yahoo.com | 465 | true |
| SendGrid | smtp.sendgrid.net | 587 | false |

### Google Analytics (Optional)

```env
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

Get your Measurement ID from [Google Analytics](https://analytics.google.com/)

### Firebase (Optional)

```env
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

## 🛠 Build & Deployment

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

### Deploy to Firebase App Hosting

This project is configured for Firebase App Hosting. See `apphosting.yaml` for configuration.

1. Install Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```

2. Login to Firebase:
   ```bash
   firebase login
   ```

3. Deploy:
   ```bash
   firebase apphosting:deploy
   ```

### Deploy to Vercel

1. Push code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy

## 📁 Project Structure

```
My-Portfolio/
├── public/
│   ├── resume.pdf          # Your resume (add this)
│   └── og-image.png        # Open Graph image (add this)
├── src/
│   ├── app/
│   │   ├── blog/           # Blog pages
│   │   │   ├── [slug]/     # Individual blog posts
│   │   │   └── page.tsx    # Blog listing
│   │   ├── about/
│   │   ├── contact/
│   │   ├── portfolio/
│   │   ├── services/
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Homepage
│   ├── components/
│   │   ├── landing/        # Landing page sections
│   │   ├── layout/         # Navbar, Footer
│   │   ├── contact/        # Contact form
│   │   └── ui/             # shadcn/ui components
│   ├── lib/
│   │   ├── data.ts         # Content data (edit this!)
│   │   └── utils.ts        # Utility functions
│   └── hooks/              # Custom React hooks
├── .env.example            # Environment variables template
├── next.config.ts          # Next.js configuration
├── tailwind.config.ts      # Tailwind CSS configuration
└── package.json
```

## 🎨 Customization

### Update Personal Information

Edit `src/lib/data.ts` to update:
- Social media links
- Tech stack
- Services
- Skills
- Process steps
- Testimonials
- Blog posts
- Projects

### Update Resume

1. Create your resume as a PDF
2. Name it `resume.pdf`
3. Place it in the `public/` folder

### Update Open Graph Image

1. Create an image (1200x630px recommended)
2. Include your name and title
3. Save as `og-image.png` in `public/`
4. Update the URL in `src/app/layout.tsx`

### Add Real Projects

Replace placeholder projects in `src/lib/data.ts`:

```typescript
export const projects = [
  {
    id: '1',
    title: 'Your Project Name',
    description: 'Project description...',
    imageUrl: '/images/project-1.jpg',
    technologies: ['Next.js', 'TypeScript'],
    liveUrl: 'https://your-project.com',
    githubUrl: 'https://github.com/your-username/project',
    category: 'Web',
  },
  // Add more projects...
];
```

## 📝 Blog

The blog section includes 6 pre-written articles:

1. Building Autonomous AI Agents
2. Spec-Driven Development
3. Designing Scalable Data Pipelines
4. Deploying Next.js Applications
5. Integrating Machine Learning into Web Apps
6. The Future of Software Development with AI

To add new posts, edit `src/lib/data.ts` and add to the `blogPosts` array.

## 🧪 Testing

```bash
# Run type checking
npm run typecheck

# Run linting
npm run lint

# Run development server with hot reload
npm run dev
```

## 📦 Dependencies

### Core
- **Next.js 15** - React framework
- **React 19** - UI library
- **TypeScript 5** - Type safety

### Styling
- **Tailwind CSS** - Utility-first CSS
- **shadcn/ui** - Component library
- **GSAP** - Animations

### Functionality
- **nodemailer** - Email sending
- **react-hook-form** - Form handling
- **zod** - Validation
- **next-themes** - Theme switching

## 🔧 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (port 9002) |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript type checking |

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 👤 Contact

- **Email**: adeelabro007@gmail.com
- **LinkedIn**: [linkedin.com/in/adeel-ahmed-004002279](https://www.linkedin.com/in/adeel-ahmed-004002279)
- **GitHub**: [github.com/AdeelAhmed03](https://github.com/AdeelAhmed03)
- **Twitter**: [@adeelahmed0347](https://x.com/adeelahmed0347)

---

Built with ❤️ by Adeel Ahmed
