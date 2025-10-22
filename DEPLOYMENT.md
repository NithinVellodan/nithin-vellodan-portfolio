# 🚀 Portfolio Deployment Guide

## Free Hosting with GitHub Pages + Custom Domain

### Step 1: Create GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in
2. Click "New repository"
3. Name it: `nithin-vellodan-portfolio` (or your preferred name)
4. Make it **Public** (required for free GitHub Pages)
5. Don't initialize with README (we already have files)
6. Click "Create repository"

### Step 2: Push Your Code

```bash
# Add remote repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/nithin-vellodan-portfolio.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** tab
3. Scroll down to **Pages** section
4. Under **Source**, select **GitHub Actions**
5. The workflow will automatically deploy your site

### Step 4: Get Your Free Domain

#### Option A: GitHub Subdomain (Free)
- Your site will be available at: `https://YOUR_USERNAME.github.io/nithin-vellodan-portfolio`

#### Option B: Custom Domain (Free)
1. **Get a free domain from:**
   - [Freenom](https://freenom.com) - Free .tk, .ml, .ga domains
   - [Dot TK](https://dot.tk) - Free .tk domains
   - [InfinityFree](https://infinityfree.net) - Free domains

2. **Popular free domain options:**
   - `nithin-vellodan.tk`
   - `nithin-vellodan.ml`
   - `nithin-vellodan.ga`

### Step 5: Configure Custom Domain

1. **In your GitHub repository:**
   - Go to Settings → Pages
   - Under "Custom domain", enter your domain (e.g., `nithin-vellodan.tk`)
   - Check "Enforce HTTPS"

2. **In your domain provider:**
   - Add these DNS records:
   ```
   Type: A
   Name: @
   Value: 185.199.108.153
   
   Type: A  
   Name: @
   Value: 185.199.109.153
   
   Type: A
   Name: @
   Value: 185.199.110.153
   
   Type: A
   Name: @
   Value: 185.199.111.153
   
   Type: CNAME
   Name: www
   Value: YOUR_USERNAME.github.io
   ```

3. **Create CNAME file in your repository:**
   ```bash
   echo "nithin-vellodan.tk" > public/CNAME
   git add public/CNAME
   git commit -m "Add custom domain"
   git push
   ```

### Step 6: Update Portfolio for Production

Update the image path in your Hero component:

```typescript
// In src/sections/Hero.tsx, change:
src="/src/assets/nithin-profile.jpeg"
// To:
src="./assets/nithin-profile.jpeg"
```

### Step 7: Build and Deploy

The GitHub Actions workflow will automatically:
1. Install dependencies
2. Build your React app
3. Deploy to GitHub Pages
4. Make it available at your custom domain

### 🎉 You're Done!

Your portfolio will be live at:
- **GitHub subdomain**: `https://YOUR_USERNAME.github.io/nithin-vellodan-portfolio`
- **Custom domain**: `https://nithin-vellodan.tk` (or your chosen domain)

### 🔄 Automatic Updates

Every time you push changes to the `main` branch:
1. GitHub Actions will automatically rebuild
2. Your site will update within 2-3 minutes
3. No manual deployment needed!

### 💡 Pro Tips

1. **Free SSL Certificate**: GitHub provides free SSL for custom domains
2. **Fast CDN**: GitHub Pages uses a global CDN for fast loading
3. **Version Control**: All your changes are tracked in Git
4. **Professional URL**: Use your custom domain on your resume

### 🆘 Troubleshooting

- **Domain not working?** Wait 24-48 hours for DNS propagation
- **Build failing?** Check the Actions tab in your GitHub repository
- **Images not loading?** Make sure image paths are relative (./assets/...)

### 📱 Mobile Optimization

Your portfolio is already fully responsive and will work perfectly on:
- Desktop computers
- Tablets
- Mobile phones
- All modern browsers

---

**Total Cost: $0** 🎉
**Setup Time: 15-30 minutes**
**Maintenance: Automatic updates**
