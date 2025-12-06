# Portfolio Website

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🎨 Modern and clean UI design
- 📱 Fully responsive (mobile, tablet, desktop)
- ✨ Smooth animations with Framer Motion
- 🚀 Optimized for performance
- 📝 Easy content management with JSON files
- 🔍 SEO optimized

## Sections

- **Hero/Home**: Introduction and call-to-action
- **About**: Personal information and skills
- **Education**: Academic background
- **Courses**: B.Tech courses completed
- **Certifications**: Professional certifications and badges
- **Research**: Research paper publications
- **Projects**: Portfolio projects with filters
- **Experience**: Work experience timeline
- **Contact**: Contact form and social links

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd Portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

### Update Content

Edit the JSON files in the `data/` directory:
- `education.json` - Education details
- `courses.json` - Course list
- `certifications.json` - Certifications
- `projects.json` - Projects
- `experience.json` - Work experience
- `research.json` - Research paper

### Update Personal Information

1. Edit `app/components/Hero.tsx` to update your name and title
2. Edit `app/components/About.tsx` to update your bio and skills
3. Edit `app/components/Contact.tsx` to update social media links and email

### Styling

The project uses Tailwind CSS. You can customize colors in `tailwind.config.js`.

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and deploy

### Other Deployment Options

- **Netlify**: Connect your GitHub repo
- **GitHub Pages**: Build static export and deploy

## Build for Production

```bash
npm run build
npm start
```

## Technologies Used

- **Next.js 14+** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations

## License

This project is open source and available under the MIT License.

