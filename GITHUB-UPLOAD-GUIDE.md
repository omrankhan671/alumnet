# 🚀 GitHub Upload Guide

Complete step-by-step instructions to upload your AlumNet project to GitHub.

---

## 📋 Prerequisites

1. **GitHub Account** - Create one at [github.com](https://github.com/signup)
2. **Git Installed** - Download from [git-scm.com](https://git-scm.com/downloads)
3. **Verify Git Installation**:
   ```powershell
   git --version
   ```
   If not installed, download and install Git first.

---

## 🌐 Step 1: Create GitHub Repository

1. **Go to GitHub** - Sign in to [github.com](https://github.com)
2. **Click the "+" icon** in top right → Select "New repository"
3. **Configure Repository**:
   - **Repository name**: `alumnet` (or your preferred name)
   - **Description**: "A stunning 3D alumni networking platform with immersive WebGL experiences"
   - **Visibility**: 
     - ✅ **Public** (recommended - showcase your work!)
     - ⚠️ Private (only you can see)
   - **DO NOT** check:
     - ❌ Add a README file (we already have one)
     - ❌ Add .gitignore (we already have one)
     - ❌ Choose a license (we already have MIT)
4. **Click "Create repository"**

---

## 💻 Step 2: Initialize Local Git Repository

Open PowerShell in your project folder and run these commands:

### 1. Navigate to Project Directory
```powershell
cd "c:\Users\omran\store\alumnet\alumnet-main\alumnet-main"
```

### 2. Initialize Git
```powershell
git init
```
✅ You should see: `Initialized empty Git repository`

### 3. Configure Git (First Time Only)
```powershell
# Set your GitHub username
git config --global user.name "YOUR_GITHUB_USERNAME"

# Set your GitHub email
git config --global user.email "your.email@example.com"
```
Replace with your actual GitHub credentials.

---

## 📦 Step 3: Stage and Commit Files

### 1. Check Status
```powershell
git status
```
You'll see all your files listed in red (untracked).

### 2. Stage All Files
```powershell
git add .
```
This adds all files to the staging area (respects .gitignore).

### 3. Verify Staging
```powershell
git status
```
Files should now be green (staged).

### 4. Commit Changes
```powershell
git commit -m "Initial commit: AlumNet 3D platform with enhanced features"
```
✅ You should see: `[main (root-commit) xxxxxxx] Initial commit`

---

## 🔗 Step 4: Connect to GitHub

### 1. Add Remote Repository
After creating your GitHub repo, you'll see a URL like:
- HTTPS: `https://github.com/YOUR_USERNAME/alumnet.git`
- SSH: `git@github.com:YOUR_USERNAME/alumnet.git`

**Use HTTPS (easier for beginners)**:
```powershell
git remote add origin https://github.com/YOUR_USERNAME/alumnet.git
```
Replace `YOUR_USERNAME` with your actual GitHub username.

### 2. Verify Remote
```powershell
git remote -v
```
✅ You should see:
```
origin  https://github.com/YOUR_USERNAME/alumnet.git (fetch)
origin  https://github.com/YOUR_USERNAME/alumnet.git (push)
```

### 3. Set Default Branch
```powershell
git branch -M main
```

---

## 🚀 Step 5: Push to GitHub

### 1. Push Your Code
```powershell
git push -u origin main
```

### 2. Authenticate
- **Windows**: Git Credential Manager will open
- **Enter GitHub credentials**:
  - Username: Your GitHub username
  - Password: Your GitHub password **OR** Personal Access Token (recommended)

### 3. Create Personal Access Token (If Needed)
If password doesn't work, create a token:
1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token" → "Generate new token (classic)"
3. Set expiration and check:
   - ✅ `repo` (Full control of private repositories)
4. Click "Generate token"
5. **Copy the token** (you won't see it again!)
6. Use token instead of password when prompted

---

## ✅ Step 6: Verify Upload

1. **Refresh GitHub Repository Page**
2. You should see:
   - ✅ All your files uploaded
   - ✅ README.md displayed on main page
   - ✅ Green "MIT License" badge
   - ✅ File count and size
3. **Check README renders correctly** with all formatting

---

## 🎉 Success! Your Repository is Live

Your AlumNet project is now on GitHub! 🚀

**Share your repository**:
```
https://github.com/YOUR_USERNAME/alumnet
```

---

## 📝 Future Updates

When you make changes to your project:

### 1. Check what changed
```powershell
git status
```

### 2. Stage changes
```powershell
# Stage all changes
git add .

# Or stage specific files
git add path/to/file.html
```

### 3. Commit with message
```powershell
git commit -m "Add new feature: event notifications"
```

### 4. Push to GitHub
```powershell
git push
```

---

## 🔧 Troubleshooting

### Issue: "git: command not found"
**Solution**: Install Git from [git-scm.com](https://git-scm.com/downloads)

### Issue: "Authentication failed"
**Solution**: Use Personal Access Token instead of password (see Step 5.3)

### Issue: "Repository not found"
**Solution**: Check remote URL with `git remote -v` and ensure it matches your GitHub repo

### Issue: "Permission denied"
**Solution**: 
- Check you're logged into correct GitHub account
- Verify repository visibility (public/private)
- Use HTTPS instead of SSH

### Issue: "Files too large"
**Solution**: GitHub has 100MB file limit. Check for:
- Large node_modules (should be in .gitignore)
- Database files (should be in .gitignore)
- Video/image assets (consider Git LFS or external hosting)

---

## 🌟 Optional: Add GitHub Pages (Deploy Live Site)

Deploy your frontend to GitHub Pages for free hosting:

### 1. Create gh-pages branch
```powershell
git checkout -b gh-pages
```

### 2. Push to gh-pages
```powershell
git push origin gh-pages
```

### 3. Enable GitHub Pages
1. Go to repository → Settings → Pages
2. Source: Deploy from branch
3. Branch: `gh-pages` → `/ (root)` → Save
4. Your site will be live at: `https://YOUR_USERNAME.github.io/alumnet`

**Note**: Backend won't work on GitHub Pages (static hosting only). You'll need to deploy backend separately to Heroku, Railway, or Render.

---

## 📚 Useful Git Commands

```powershell
# Check status
git status

# View commit history
git log --oneline

# View changes before committing
git diff

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo changes to a file
git checkout -- path/to/file.html

# Create new branch
git checkout -b feature/new-feature

# Switch branches
git checkout main

# Merge branch into main
git merge feature/new-feature

# Pull latest changes
git pull origin main

# Clone repository
git clone https://github.com/YOUR_USERNAME/alumnet.git
```

---

## 🎯 Next Steps

1. ✅ **Add Repository Topics** - GitHub repo → Settings → Topics
   - Suggested: `threejs`, `3d`, `webgl`, `alumni`, `networking`, `nodejs`, `express`
2. ✅ **Add Repository Description** - Edit at top of repo page
3. ✅ **Star Your Repository** - Show it's active!
4. ✅ **Share on Social Media** - LinkedIn, Twitter, portfolio
5. ✅ **Add to Your Resume** - Link to GitHub repo

---

## 🤝 Need Help?

- **Git Documentation**: [git-scm.com/doc](https://git-scm.com/doc)
- **GitHub Guides**: [docs.github.com](https://docs.github.com)
- **Git Cheat Sheet**: [education.github.com/git-cheat-sheet-education.pdf](https://education.github.com/git-cheat-sheet-education.pdf)

---

<p align="center">
  <strong>Happy Coding! 🚀</strong>
</p>

<p align="center">
  If this guide helped you, consider starring the repository! ⭐
</p>
