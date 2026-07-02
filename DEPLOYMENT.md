# Vercel Deployment Guide

This project is now configured for seamless deployment on Vercel.

## What Was Added

1. **vercel.json** - Configuration file specifying:
   - Build command: `npm run build`
   - Output directory: `.output/public`
   - Node.js environment: production
   - Serverless function region: `iad1`

2. **.vercelignore** - Excludes unnecessary files from deployment:
   - Development directories (.git, .vscode, node_modules, etc.)
   - Build artifacts
   - Cache files

3. **package.json engines** - Specifies Node.js >= 18.0.0 compatibility

## Deployment Steps

### 1. Connect Your Repository to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign in or create an account
3. Click "New Project"
4. Import your Git repository (GitHub, GitLab, or Bitbucket)
5. Select the `precision-fleet-forge` repository

### 2. Configure Environment Variables (if needed)

If your application uses environment variables:

1. In the Vercel dashboard, go to **Settings** → **Environment Variables**
2. Add any required environment variables (e.g., API keys, database URLs)
3. Make sure they are set for the production environment

### 3. Deploy

#### Option A: Automatic Deployment (Recommended)
- Simply push to your main branch
- Vercel will automatically build and deploy
- You'll see deployment logs in the Vercel dashboard

#### Option B: Manual Deployment
```bash
npm i -g vercel
vercel --prod
```

## Build & Preview Locally

Before deploying, test the production build locally:

```bash
npm run build      # Build for production
npm run preview    # Preview the build
```

The preview will be available at `http://localhost:4173` (or the port shown in terminal)

## Deployment Configuration Details

### Build Settings
- **Build Command**: `npm run build`
- **Output Directory**: `.output/public`
- **Node Version**: 18.x or higher

### What Gets Deployed
- Static assets from `.output/public`
- Server runtime from `.output/server` (handled by Vercel's serverless functions)
- All necessary dependencies from `node_modules`

## Troubleshooting

### Build Fails on Vercel
1. Check the build logs in the Vercel dashboard
2. Run `npm run build` locally to reproduce the issue
3. Ensure all dependencies are installed: `npm install`
4. Clear the build cache in Vercel settings and redeploy

### Environment Variable Issues
- Make sure all environment variables used in the code are defined in Vercel settings
- Check the `.env.example` file (if one exists) for required variables
- Verify variable names match exactly (case-sensitive)

### Site Returns 404 or Blank
- This is typically a framework routing issue
- Verify the build was successful in the Vercel logs
- Check that TanStack Router routes are configured correctly

### Performance Issues
- Run `npm run build` locally and check bundle sizes
- Use the Vercel analytics dashboard to identify slow pages
- Consider code splitting or lazy loading components

## Monitoring & Maintenance

1. **Monitor Deployments**: Check the Vercel dashboard regularly
2. **Check Analytics**: Use Vercel's built-in analytics for performance metrics
3. **Review Logs**: Check deployment and runtime logs for errors
4. **Update Dependencies**: Regularly run `npm update` to keep dependencies current

## Rollback

To rollback to a previous deployment:

1. In the Vercel dashboard, go to the **Deployments** tab
2. Find the previous deployment you want to restore
3. Click the three dots → **Promote to Production**

## Continuous Deployment

This project is now set up for continuous deployment:
- Any push to the main branch triggers an automatic deployment
- Pull requests get preview URLs
- You can configure deployment rules in Vercel settings

For more information, see the [Vercel Documentation](https://vercel.com/docs)
