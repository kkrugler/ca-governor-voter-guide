# Deployment Checklist

## Before You Deploy

1. **Get your Anthropic API key**
   - Visit https://console.anthropic.com
   - Create or copy your API key (starts with `sk-ant-`)

2. **Create a GitHub repository**
   - Initialize git in this folder: `git init`
   - Add remote: `git remote add origin https://github.com/YOUR-USERNAME/ca-governor-voter-guide.git`
   - Commit everything: `git add . && git commit -m "Initial commit"`
   - Push: `git push -u origin main`

## Deployment Steps

### Option A: Using Netlify Web UI (Easiest)

1. Go to https://app.netlify.com and sign in (or create account)
2. Click "Add new site" > "Import an existing project"
3. Select GitHub as your Git provider
4. Choose the ca-governor-voter-guide repository
5. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Functions directory: `netlify/functions`
   - Click "Deploy site"
6. After deployment finishes, go to Site settings
7. Go to Build & deploy > Environment variables
8. Click "Edit variables" and add:
   - Key: `ANTHROPIC_API_KEY`
   - Value: `sk-ant-...` (your actual API key)
9. Redeploy: In Deployments tab, click "Trigger deploy" > "Deploy site"

### Option B: Using Netlify CLI

1. Install Netlify CLI: `npm install -g netlify-cli`
2. Login: `netlify login`
3. Link to site: `netlify init` (follow prompts)
4. Build locally: `npm run build`
5. Deploy: `netlify deploy --prod`
6. Set environment variable:
   ```bash
   netlify env:set ANTHROPIC_API_KEY "sk-ant-..."
   ```
7. Redeploy: `netlify deploy --prod`

## After Deployment

1. Your site will be live at: `https://YOUR-SITE-NAME.netlify.app`
2. Test the full flow:
   - Allocate priorities
   - Answer all questions
   - Click "Generate Personalized Explanation"
   - Verify Claude explanation generates correctly

## Troubleshooting

**API Key not working?**
- Verify the key in Netlify environment variables (no quotes, no extra spaces)
- Check that ANTHROPIC_API_KEY is set (not misspelled)
- Redeploy after changing environment variables

**Function 404 error?**
- Ensure `netlify/functions/generate-explanation.js` exists
- Check netlify.toml has correct `functions = "netlify/functions"` path
- Redeploy the site

**Build fails?**
- Run `npm install` locally first
- Check that all files are committed to git
- View build logs in Netlify deployment page

## Cost Considerations

- **Netlify hosting**: Free tier includes generous bandwidth
- **Anthropic API**: Pay-as-you-go; estimate ~$0.01-0.03 per explanation
- **Monthly cap**: Set a monthly spend limit in Anthropic console if desired

## Monitoring

In Netlify dashboard:
1. Go to Analytics tab to see traffic
2. Go to Functions tab to see serverless function usage
3. Check error logs if issues occur

You're done! Your voter guide is now live.
