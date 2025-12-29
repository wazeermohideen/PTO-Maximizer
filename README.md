# PTO Maximizer

A modern web application that helps you strategically plan your paid time off (PTO) to maximize consecutive days off in 2026 by clustering them around weekends and public holidays.

## Features

- 🤖 AI-powered PTO planning using Google Gemini
- 📅 Optimized for 2026 with all US federal holidays
- 📊 Multiple plan suggestions ranked by efficiency
- 📱 Responsive design for all devices
- ⚡ Fast and intuitive user interface
- 🎨 Built with shadcn/ui components

## Quick Start

### Prerequisites
- Node.js 18+
- Google Gemini API key (free tier available)

### Setup

1. **Get API Key**: Visit [Google AI Studio](https://aistudio.google.com/app/apikey) and create a free API key

2. **Configure Environment**: Add your API key to `.env.local`:
   ```
   GOOGLE_GENAI_API_KEY=your_api_key_here
   ```

3. **Install Dependencies**:
   ```bash
   npm install
   ```

4. **Run Development Server**:
   ```bash
   npm run dev
   ```

5. **Open Application**: Visit `http://localhost:3000`

## Usage

1. Enter your number of PTO days for 2026
2. Click "Generate Plans"
3. Review 1-3 optimized PTO strategies
4. Each plan shows break dates, PTO days used, and total days off

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui
- **AI**: Google Gemini 2.0 Flash API

## Deployment

Deploy to Vercel with one click:
1. Push code to GitHub
2. Connect repository to Vercel
3. Add `GOOGLE_GENAI_API_KEY` environment variable
4. Deploy!

## Documentation

See [SETUP.md](./SETUP.md) for detailed setup instructions and troubleshooting.
