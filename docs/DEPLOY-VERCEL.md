# 🚀 Deploy to Vercel - Quick Guide

## Option 1: Deploy via Vercel CLI

### Step 1: Navigate to your project
```bash
cd "C:\Users\Adeel Ahmed\Documents\GitHub\My-Portfolio"
```

### Step 2: Login to Vercel
```bash
npx vercel login
```

### Step 3: Deploy
```bash
npx vercel --prod
```

---

## Option 2: Deploy via GitHub (Recommended)

### Step 1: Push to GitHub
```bash
git add .
git commit -m "Ready for Vercel deployment"
git push origin main
```

### Step 2: Connect to Vercel

1. Go to **https://vercel.com**
2. Click **"Add New Project"**
3. Select **"Import Git Repository"**
4. Choose your GitHub repository: `AdeelAhmed03/My-Portfolio`
5. Click **"Import"**

### Step 3: Configure Build Settings

Vercel will auto-detect Next.js. Verify these settings:

| Setting | Value |
|---------|-------|
| **Framework Preset** | Next.js |
| **Build Command** | `npm run build` |
| **Output Directory** | `.next` |
| **Install Command** | `npm install` |

### Step 4: Add Environment Variables

In Vercel dashboard, go to **Settings → Environment Variables** and add:

```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_SECURE=false
SMTP_RECIPIENT_EMAIL=adeelabro007@gmail.com
NEXT_PUBLIC_SITE_URL=https://your-project.vercel.app
```

### Step 5: Deploy
Click **"Deploy"** and wait for the build to complete!

---

## 📁 Files Ready for Deployment

- ✅ `vercel.json` - Vercel configuration
- ✅ `next.config.ts` - Next.js configuration
- ✅ `package.json` - Dependencies and scripts
- ✅ `.gitignore` - Excludes node_modules and .env

---

## 🔗 After Deployment

1. **Custom Domain** (Optional):
   - Go to **Settings → Domains**
   - Add your custom domain

2. **Environment Variables**:
   - Add all variables from `.env.example`
   - Redeploy after adding variables

3. **Monitor Deployments**:
   - View deployment logs in **Deployments** tab
   - Rollback if needed

---

## 🎯 Quick Links

- **Vercel Dashboard**: https://vercel.com/dashboard
- **Vercel Docs**: https://vercel.com/docs
- **Next.js on Vercel**: https://nextjs.org/docs/deployment

---

**Your portfolio will be live at:** `https://your-project-name.vercel.app`
