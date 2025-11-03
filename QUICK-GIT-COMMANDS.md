# ⚡ Quick Git Commands Reference

Copy and paste these commands in order to upload your project to GitHub.

---

## 🚀 Quick Start (Copy This!)

```powershell
# 1. Navigate to your project
cd "c:\Users\omran\store\alumnet\alumnet-main\alumnet-main"

# 2. Configure Git (First time only - update with YOUR details!)
git config --global user.name "YOUR_GITHUB_USERNAME"
git config --global user.email "your.email@example.com"

# 3. Initialize Git repository
git init

# 4. Stage all files
git add .

# 5. Commit changes
git commit -m "Initial commit: AlumNet 3D platform with enhanced features"

# 6. Add remote (Replace YOUR_USERNAME with your GitHub username!)
git remote add origin https://github.com/YOUR_USERNAME/alumnet.git

# 7. Set default branch
git branch -M main

# 8. Push to GitHub
git push -u origin main
```

---

## 📝 Before Running Commands

### ✅ Step 1: Create GitHub Repository
1. Go to [github.com](https://github.com)
2. Click **+** → **New repository**
3. Name: `alumnet`
4. Visibility: **Public**
5. **DO NOT** check any boxes (we have README, .gitignore, LICENSE)
6. Click **Create repository**

### ✅ Step 2: Update Commands
Replace in the commands above:
- `YOUR_GITHUB_USERNAME` → Your actual GitHub username
- `your.email@example.com` → Your GitHub email

---

## 🔄 Future Updates

When you make changes to your project:

```powershell
# Check status
git status

# Stage changes
git add .

# Commit
git commit -m "Description of your changes"

# Push
git push
```

---

## 🆘 Common Issues

### Authentication Failed?
Use Personal Access Token instead of password:
1. GitHub → Settings → Developer settings → Personal access tokens
2. Generate new token (classic)
3. Check: ✅ `repo`
4. Copy token and use as password

### Repository Not Found?
```powershell
# Check remote URL
git remote -v

# If wrong, remove and add correct URL
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/alumnet.git
```

---

## ✨ Your Repository URL

After uploading, your project will be live at:
```
https://github.com/YOUR_USERNAME/alumnet
```

---

## 📚 Full Guide

For detailed step-by-step instructions, see:
- **[GITHUB-UPLOAD-GUIDE.md](GITHUB-UPLOAD-GUIDE.md)** - Complete walkthrough

---

<p align="center">
  <strong>Ready to share your amazing 3D platform! 🚀</strong>
</p>
