# Push to GitHub - Step by Step

## Step 1: Create GitHub Repository

1. Go to **https://github.com/new**
2. Create a new repository:
   - **Repository name:** `bill-maker` (or your preferred name)
   - **Description:** "Bill Maker - A5 Purchase Challan Form with PDF Download"
   - **Public** or **Private** (your choice)
   - **DO NOT** initialize with README, .gitignore, or license (we have these)
   - Click **Create repository**

## Step 2: Copy the Repository URL

After creating, you'll see a page with your repository URL:
- Look for the green **"Code"** button
- Copy the HTTPS URL: `https://github.com/YOUR_USERNAME/bill-maker.git`

## Step 3: Configure Git (First Time Only)

Run these commands in PowerShell:

```powershell
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

## Step 4: Add Remote and Push

Run these commands in `e:\Bill Shreya Enterprises`:

```powershell
cd "e:\Bill Shreya Enterprises"

# Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/bill-maker.git

# Rename branch to main (GitHub default)
git branch -M main

# Push to GitHub
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username!

## Step 5: Verify

Visit `https://github.com/YOUR_USERNAME/bill-maker` in your browser to verify it's there.

---

## Alternative: Using GitHub Desktop (Easier)

1. Download **GitHub Desktop** from https://desktop.github.com
2. Open GitHub Desktop
3. Click **File** → **Add Local Repository**
4. Select folder: `e:\Bill Shreya Enterprises`
5. Click **Publish repository** button
6. Sign in with GitHub
7. Done! Your code is on GitHub

---

## What Gets Pushed

✅ All source code (frontend & backend)
✅ Configuration files (package.json, requirements.txt, etc.)
✅ Documentation (README.md, etc.)
✅ Launcher scripts (start.bat, start.ps1)

❌ Excluded (per .gitignore):
- `node_modules/` (too large)
- `.venv/` (too large)
- `.env` (sensitive credentials)
- Database files

---

## Future Updates

After the first push, to update your GitHub code:

```powershell
git add .
git commit -m "Description of changes"
git push
```

---

**Ready to push? Follow Steps 1-4 above!** 🚀
