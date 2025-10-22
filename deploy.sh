#!/bin/bash

# 🚀 Portfolio Deployment Script
echo "🚀 Deploying Nithin Vellodan Portfolio..."

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "❌ Git not initialized. Run 'git init' first."
    exit 1
fi

# Add all changes
echo "📁 Adding files to git..."
git add .

# Commit changes
echo "💾 Committing changes..."
git commit -m "Update portfolio: $(date '+%Y-%m-%d %H:%M:%S')"

# Push to GitHub
echo "🚀 Pushing to GitHub..."
git push origin main

echo "✅ Deployment complete!"
echo "🌐 Your portfolio will be live at:"
echo "   https://YOUR_USERNAME.github.io/nithin-vellodan-portfolio"
echo "   (Replace YOUR_USERNAME with your GitHub username)"
echo ""
echo "⏱️  Deployment usually takes 2-3 minutes."
echo "🔍 Check the Actions tab in your GitHub repository for build status."
