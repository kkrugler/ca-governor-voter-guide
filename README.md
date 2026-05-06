# 2026 California Governor Voter Alignment Guide

A nonpartisan interactive tool to help California voters discover which candidate for governor best aligns with their priorities and policy positions.

## Features

- Allocate 100 priority points across 6 issue areas
- Answer 30 policy questions covering fiscal policy, immigration, climate, healthcare, education, and technology
- Receive a ranked list of all 7 candidates with alignment scores
- Get personalized analysis explaining the results

## Tech Stack

- React 18 + Vite
- Netlify Functions (serverless backend)
- Anthropic Claude API (personalized explanations)

## Local Development

### Prerequisites

- Node.js 18+
- npm or yarn
- Netlify CLI (`npm install -g netlify-cli`)
- Anthropic API key

### Setup

1. Clone this repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file with your Anthropic API key:
   ```
   ANTHROPIC_API_KEY=sk-ant-...
   ```

4. Start the development server:
   ```bash
   netlify dev
   ```

   This will start both the Vite dev server (port 3000) and Netlify Functions locally.

5. Open http://localhost:3000 in your browser

## Deployment to Netlify

### 1. Connect to GitHub

Push your code to a GitHub repository.

### 2. Create a Netlify Project

1. Go to https://app.netlify.com
2. Click "Add new site" > "Import an existing project"
3. Select your GitHub repository
4. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Functions directory: `netlify/functions`

### 3. Set Environment Variables

In your Netlify project settings:

1. Go to Site settings > Build & deploy > Environment
2. Click "Edit variables"
3. Add:
   - Key: `ANTHROPIC_API_KEY`
   - Value: Your Anthropic API key (from https://console.anthropic.com)

### 4. Deploy

Push a commit to your main branch. Netlify will automatically build and deploy.

Alternatively, use the CLI:
```bash
netlify deploy --prod
```

## Project Structure

```
.
├── index.html                      # HTML entry point
├── src/
│   ├── main.jsx                   # React entry point
│   └── App.jsx                    # Main React component
├── netlify/
│   └── functions/
│       └── generate-explanation.js # Serverless function
├── package.json
├── vite.config.js
├── netlify.toml                   # Netlify configuration
└── .env.example                   # Environment variables template
```

## How It Works

### Priority Allocation (Step 1)

Users distribute 100 points across 6 issue areas using sliders. The app maintains the constraint that total points always equal 100 by proportionally redistributing points when weights change.

### Policy Questions (Step 2)

30 questions across the 6 issue areas. Each question has multiple answer options, each scoring points for different candidates. The app only reveals the final ranking, not per-candidate scores during the quiz.

### Scoring & Results

- Raw scores are weighted by user priorities
- Normalized to 0-100 based on the highest-scoring candidate
- Per-issue breakdown shown to help users understand alignment
- Claude generates personalized, nonpartisan explanation of results

### Personalized Analysis

The `generate-explanation` serverless function calls Claude to produce a customized analysis that:
- Explains why top candidates aligned with the voter's priorities
- Notes tensions or trade-offs in the voter's choices
- Suggests areas for further research
- Never recommends a specific candidate

## Data & Accuracy

Candidate positions are based on publicly reported statements as of May 2026. This is a nonpartisan information tool and does not endorse any candidate.

**Important**: Candidate positions should be regularly reviewed and updated as campaigns evolve. Users should verify positions against official candidate websites and statements.

## Security

- API keys are stored securely in Netlify environment variables
- The Anthropic API call happens server-side, not in the browser
- No user data is persisted or logged
- Responses are generated fresh for each request

## License

[Specify your license here]

## Support

For issues or questions, contact [your contact info].
