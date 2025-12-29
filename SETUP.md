# PTO Maximizer - Setup Guide

This is a Next.js application that helps you strategically plan your paid time off (PTO) to maximize consecutive days off in 2026.

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Google Gemini API key (free tier available)

## Getting Started

### 1. Get a Google Gemini API Key

1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy your API key

### 2. Set Up Environment Variables

1. Open `.env.local` in the project root
2. Replace the empty `GOOGLE_GENAI_API_KEY` with your actual API key:
   ```
   GOOGLE_GENAI_API_KEY=your_actual_api_key_here
   ```

### 3. Install Dependencies

```bash
npm install
```

### 4. Run the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### 5. Build for Production

```bash
npm run build
npm start
```

## Usage

1. Enter the number of PTO days you have for 2026
2. Click "Generate Plans"
3. The AI will suggest 1-3 optimized PTO plans
4. Each plan shows:
   - Individual breaks with dates
   - PTO days used for each break
   - Total consecutive days off
   - Reasoning for each break

## Features

- **Smart Planning**: Uses Google Gemini AI to generate optimal PTO strategies
- **2026 Holiday Integration**: Automatically considers all US federal holidays
- **Efficiency Metrics**: Shows total days off vs PTO days used
- **Multiple Plans**: Suggests 1-3 alternative approaches ranked by efficiency
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Clean UI**: Built with shadcn/ui components and Tailwind CSS

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui components
- **API**: Google Gemini 2.0 Flash
- **Hosting**: Ready for Vercel deployment

## Deployment to Vercel

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Click "New Project" and select your repository
4. Add environment variable:
   - Key: `GOOGLE_GENAI_API_KEY`
   - Value: Your Google Gemini API key
5. Click "Deploy"

## Project Structure

```
.
├── app/
│   ├── api/
│   │   └── generate-plan/     # API route for Gemini calls
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Main page
│   └── globals.css             # Global styles
├── components/
│   ├── ui/                     # shadcn/ui components
│   ├── pto-form.tsx            # Form component
│   └── pto-results.tsx         # Results display
├── lib/
│   ├── constants.ts            # Holidays and system prompt
│   └── utils.ts                # Utility functions
└── public/                     # Static assets
```

## Key Files

- `lib/constants.ts`: Contains all 2026 US federal holidays and the system prompt for Gemini
- `app/api/generate-plan/route.ts`: API endpoint that calls Google Gemini
- `components/pto-form.tsx`: Input form for PTO days
- `components/pto-results.tsx`: Results display and plan visualization

## Troubleshooting

### API Key Not Working
- Verify your API key is correct in `.env.local`
- Ensure you're using the Gemini API key, not a different Google API key
- Check that the API key has access to the `generativelanguage.googleapis.com` service

### No Results Generated
- Check browser console for error messages
- Verify the `GOOGLE_GENAI_API_KEY` is set correctly
- Ensure your internet connection is stable

### Build Issues
- Run `npm install` again to ensure all dependencies are installed
- Delete `node_modules` and `.next` folders, then reinstall
- Check that Node.js version is 18 or higher (`node --version`)

## Development

To add new features or modify the application:

1. Components are in the `components/` directory
2. API routes are in the `app/api/` directory
3. Styling uses Tailwind CSS classes
4. For new shadcn components, copy from [shadcn/ui](https://ui.shadcn.com/)

## License

This project is open source and available under the MIT License.
