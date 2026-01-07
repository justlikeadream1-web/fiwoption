# FIWOPTION - Forex & Crypto Trading Platform

A modern, professional forex and cryptocurrency trading platform built with React, TypeScript, and Supabase.

## 🚀 Features

- **Landing Page**: Beautiful, conversion-optimized homepage with hero section, features, and services
- **User Authentication**: Secure signup/login system with Supabase Auth
- **User Dashboard**: Trading signals, portfolio tracking, and performance metrics
- **Blog System**: Full-featured blog with categories, tags, and post management
- **Admin Dashboard**: Complete admin panel for managing:
  - Users and subscriptions
  - Trading signals (forex & crypto)
  - Blog posts and content
  - Subscription tiers and payments
- **Subscription Management**: Multiple tiers (Free, Basic, Premium, VIP)
- **Responsive Design**: Mobile-first, fully responsive across all devices
- **Modern UI**: Built with TailwindCSS and Lucide icons

## 🛠️ Tech Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: TailwindCSS
- **Routing**: React Router v6
- **Backend**: Supabase (PostgreSQL, Auth, Real-time)
- **Icons**: Lucide React
- **Charts**: Recharts
- **Forms**: React Hook Form
- **Deployment**: Netlify

## 📋 Prerequisites

- Node.js 18+ and npm
- Supabase account (free tier works)
- Git

## 🔧 Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd fiwoption.com
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Get these values from your Supabase project settings.

4. **Set up the database**

Run the SQL commands in `supabase-schema.sql` in your Supabase SQL editor to create all necessary tables.

5. **Start the development server**
```bash
npm run dev
```

Visit `http://localhost:5173` to see your application.

## 🗄️ Database Setup

See `supabase-schema.sql` for the complete database schema. The schema includes:

- **profiles**: User profiles with subscription info
- **blog_posts**: Blog content management
- **trading_signals**: Forex and crypto trading signals
- **subscriptions**: User subscription tracking

## 🔐 Admin Access

To create an admin user:

1. Sign up through the website
2. Go to your Supabase dashboard
3. Navigate to Table Editor → profiles
4. Find your user and change the `role` field from `user` to `admin`

## 📦 Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🚢 Deployment to Netlify

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

2. **Deploy to Netlify**
   - Go to [Netlify](https://netlify.com)
   - Click "New site from Git"
   - Connect your GitHub repository
   - Configure build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Add environment variables:
     - `VITE_SUPABASE_URL`
     - `VITE_SUPABASE_ANON_KEY`
   - Click "Deploy site"

3. **Custom Domain (Optional)**
   - In Netlify dashboard, go to Domain settings
   - Add your custom domain (fiwoption.com)
   - Follow DNS configuration instructions

## 📁 Project Structure

```
fiwoption.com/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable components
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── ProtectedRoute.tsx
│   │   └── AdminRoute.tsx
│   ├── contexts/        # React contexts
│   │   └── AuthContext.tsx
│   ├── lib/            # Utilities and configurations
│   │   ├── supabase.ts
│   │   └── utils.ts
│   ├── pages/          # Page components
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── Services.tsx
│   │   ├── Blog.tsx
│   │   ├── BlogPost.tsx
│   │   ├── Login.tsx
│   │   ├── SignUp.tsx
│   │   ├── Dashboard.tsx
│   │   └── admin/
│   │       ├── AdminDashboard.tsx
│   │       ├── AdminBlog.tsx
│   │       ├── AdminUsers.tsx
│   │       ├── AdminSignals.tsx
│   │       └── AdminSubscriptions.tsx
│   ├── App.tsx         # Main app component
│   ├── main.tsx        # Entry point
│   └── index.css       # Global styles
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:
```javascript
colors: {
  primary: { /* Your primary colors */ },
  secondary: { /* Your secondary colors */ }
}
```

### Logo
Replace the logo in the `Navbar` and `Footer` components, or add your logo image to the `public` folder.

## 🔑 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_SUPABASE_URL` | Your Supabase project URL | Yes |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anonymous key | Yes |

## 📝 License

This project is private and proprietary.

## 🤝 Support

For support, email support@fiwoption.com

## 🔄 Updates & Maintenance

- Regularly update dependencies: `npm update`
- Monitor Supabase usage in your dashboard
- Review admin logs for any issues
- Backup your database regularly from Supabase dashboard

---

Built with ❤️ by FIWOPTION Team
