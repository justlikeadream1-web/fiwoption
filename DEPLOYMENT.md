# FIWOPTION Deployment Guide

## Prerequisites

Before deploying, ensure you have:
- ✅ A Supabase account and project set up
- ✅ A GitHub account
- ✅ A Netlify account (free tier works)
- ✅ Your domain name (optional, can use Netlify subdomain)

## Step 1: Set Up Supabase Database

1. **Create a Supabase Project**
   - Go to [supabase.com](https://supabase.com)
   - Click "New Project"
   - Fill in project details
   - Wait for the database to be provisioned

2. **Run Database Schema**
   - In your Supabase dashboard, go to the SQL Editor
   - Copy the entire content of `supabase-schema.sql`
   - Paste it into the SQL Editor
   - Click "Run" to execute
   - Verify tables were created in the Table Editor

3. **Get Your Supabase Credentials**
   - Go to Project Settings → API
   - Copy the `Project URL` (VITE_SUPABASE_URL)
   - Copy the `anon public` key (VITE_SUPABASE_ANON_KEY)
   - Save these for later

4. **Configure Email Authentication** (Optional)
   - Go to Authentication → Settings
   - Configure your email provider (or use Supabase's built-in)
   - Set your site URL to your production domain

## Step 2: Prepare Your Code

1. **Test Locally**
```bash
# Create .env file with your Supabase credentials
echo "VITE_SUPABASE_URL=your_supabase_url" > .env
echo "VITE_SUPABASE_ANON_KEY=your_supabase_key" >> .env

# Install dependencies
npm install

# Test the build
npm run build

# Preview the production build
npm run preview
```

2. **Verify Everything Works**
   - Sign up for a test account
   - Log in and check the dashboard
   - Test navigation between pages
   - Check that data loads correctly

## Step 3: Push to GitHub

1. **Initialize Git Repository**
```bash
git init
git add .
git commit -m "Initial commit: FIWOPTION trading platform"
```

2. **Create GitHub Repository**
   - Go to [github.com](https://github.com)
   - Click "New Repository"
   - Name it `fiwoption-trading-platform` (or your preferred name)
   - Do NOT initialize with README (you already have one)
   - Click "Create Repository"

3. **Push Your Code**
```bash
git remote add origin https://github.com/YOUR_USERNAME/fiwoption-trading-platform.git
git branch -M main
git push -u origin main
```

## Step 4: Deploy to Netlify

### Option A: Deploy via Netlify UI (Recommended)

1. **Connect to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Choose "GitHub"
   - Authorize Netlify to access your repositories
   - Select your `fiwoption-trading-platform` repository

2. **Configure Build Settings**
   - **Branch to deploy**: `main`
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - Click "Show advanced" → "New variable"

3. **Add Environment Variables**
   Add these environment variables:
   ```
   VITE_SUPABASE_URL = your_supabase_project_url
   VITE_SUPABASE_ANON_KEY = your_supabase_anon_key
   ```

4. **Deploy**
   - Click "Deploy site"
   - Wait for the build to complete (2-3 minutes)
   - Your site will be live at `https://random-name-123456.netlify.app`

### Option B: Deploy via Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Initialize and deploy
netlify init

# Follow the prompts:
# - Create & configure new site
# - Choose your team
# - Site name: fiwoption (or your choice)
# - Build command: npm run build
# - Deploy directory: dist

# Set environment variables
netlify env:set VITE_SUPABASE_URL "your_supabase_url"
netlify env:set VITE_SUPABASE_ANON_KEY "your_supabase_anon_key"

# Deploy
netlify deploy --prod
```

## Step 5: Configure Custom Domain (Optional)

1. **In Netlify Dashboard**
   - Go to Site settings → Domain management
   - Click "Add custom domain"
   - Enter your domain (e.g., `fiwoption.com`)
   - Click "Verify"

2. **Update DNS Settings**
   
   **Option A: Use Netlify DNS (Recommended)**
   - Click "Use Netlify DNS"
   - Follow the instructions to update nameservers at your domain registrar
   
   **Option B: Use External DNS**
   Add these records to your DNS provider:
   ```
   Type: A
   Name: @
   Value: 75.2.60.5
   
   Type: CNAME
   Name: www
   Value: your-site-name.netlify.app
   ```

3. **Enable HTTPS**
   - Netlify will automatically provision an SSL certificate
   - This takes 24-48 hours to propagate
   - You'll receive an email when it's ready

## Step 6: Configure Supabase for Production

1. **Update Supabase Auth Settings**
   - Go to Authentication → URL Configuration
   - Set Site URL to: `https://fiwoption.com` (your domain)
   - Add Redirect URLs:
     - `https://fiwoption.com/**`
     - `https://www.fiwoption.com/**`
     - `https://your-netlify-subdomain.netlify.app/**`

2. **Test Authentication**
   - Visit your live site
   - Try signing up with a new account
   - Verify you receive the confirmation email
   - Test login functionality

## Step 7: Create Your Admin Account

1. **Sign Up on Your Live Site**
   - Go to your live site
   - Click "Sign Up"
   - Create your account

2. **Make Yourself Admin**
   - Go to Supabase Dashboard
   - Navigate to Table Editor → `profiles`
   - Find your account by email
   - Change `role` field from `user` to `admin`
   - Save changes

3. **Verify Admin Access**
   - Log out and log back in
   - You should now see "Admin" link in navigation
   - Access `/admin` to see the admin dashboard

## Step 8: Post-Deployment Tasks

### Add Initial Content

1. **Create Trading Signals**
   - Go to Admin → Trading Signals
   - Add your first forex/crypto signals

2. **Write Blog Posts**
   - Go to Admin → Blog
   - Create your first blog post
   - Publish it

3. **Test User Experience**
   - Create a test user account
   - Verify they can see signals
   - Check that they can't access admin area

### Set Up Monitoring

1. **Supabase Monitoring**
   - Check database usage
   - Monitor auth events
   - Review error logs

2. **Netlify Monitoring**
   - Check build logs
   - Monitor site analytics
   - Review function logs

### Performance Optimization

1. **Enable Netlify Features**
   - Asset optimization (automatic)
   - Prerendering (if needed)
   - Split testing (optional)

2. **Add Supabase Indexes**
   - Already included in schema
   - Monitor slow queries

## Continuous Deployment

Every time you push to GitHub, Netlify will automatically:
1. Pull your latest code
2. Run the build command
3. Deploy the new version
4. Update your live site

To deploy updates:
```bash
git add .
git commit -m "Your update message"
git push origin main
```

## Troubleshooting

### Build Fails on Netlify

**Issue**: Build fails with module not found errors
**Solution**: 
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
git add package-lock.json
git commit -m "Update package lock"
git push
```

### Environment Variables Not Working

**Issue**: Supabase connection fails
**Solution**: 
- Verify env vars in Netlify dashboard
- Make sure they start with `VITE_`
- Redeploy the site after adding vars

### Authentication Not Working

**Issue**: Users can't sign up/login
**Solution**:
- Check Supabase Auth URL configuration
- Verify site URL matches your domain
- Check browser console for errors

### Database Connection Issues

**Issue**: Data doesn't load
**Solution**:
- Verify Supabase credentials
- Check RLS policies in Supabase
- Review browser network tab for failed requests

### 404 Errors on Refresh

**Issue**: Page shows 404 when refreshing
**Solution**: 
- Verify `netlify.toml` is in root directory
- Check redirect rules are configured

## Security Checklist

Before going live, ensure:
- ✅ All environment variables are set correctly
- ✅ Supabase RLS policies are enabled
- ✅ Admin routes are protected
- ✅ SSL/HTTPS is enabled
- ✅ Security headers are configured (in netlify.toml)
- ✅ API keys are not committed to Git
- ✅ Default admin password is changed
- ✅ Email verification is enabled

## Backup Strategy

1. **Database Backups**
   - Supabase automatically backs up your database
   - Manual backup: Project Settings → Database → Backup

2. **Code Backups**
   - Maintained automatically in GitHub
   - Create releases for major versions

## Support

If you encounter issues:
- Check Supabase logs: Dashboard → Logs
- Check Netlify logs: Site → Deploys → Deploy log
- Review browser console errors
- Check network tab for failed requests

## Next Steps

- Set up custom email templates in Supabase
- Configure payment processing (Stripe)
- Add Google Analytics
- Set up error tracking (Sentry)
- Configure email notifications
- Add SEO meta tags
- Set up sitemap.xml

---

Your FIWOPTION trading platform is now live! 🚀
