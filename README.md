# GrowSnap - Next.js

A modern digital business card platform built with Next.js, featuring NFC technology and professional networking tools.

## Features

- 🚀 **Next.js 14** with App Router
- 💅 **Tailwind CSS** for styling
- ⚡ **Motion** (Framer Motion) for animations
- 🔐 **Google OAuth** authentication
- 📱 **Responsive** design
- 🎨 **Modern UI** with premium aesthetics

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd remix_-growsnap
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the root directory:
```env
GOOGLE_CLIENT_ID=your_google_client_id
APP_URL=http://localhost:3001
GEMINI_API_KEY=your_gemini_api_key
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3001](http://localhost:3001) in your browser.

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   ├── auth/              # Authentication routes
│   ├── dashboard/         # Dashboard page
│   ├── p/[id]/           # Dynamic profile pages
│   ├── signup/            # Signup page
│   ├── globals.css        # Global styles
│   ├── layout.js          # Root layout
│   └── page.js            # Landing page
├── lib/                    # Utility functions and constants
│   ├── api.js             # API hooks
│   ├── axios.js           # Axios instance
│   ├── constants.js       # App constants
│   ├── endpoints.js       # API endpoints
│   └── utils.js           # Utility functions
├── public/                 # Static assets
├── next.config.js         # Next.js configuration
├── tailwind.config.js     # Tailwind CSS configuration
└── package.json           # Dependencies
```

## Building for Production

```bash
npm run build
npm start
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository in Vercel
3. Configure environment variables in Vercel dashboard
4. Deploy!

The `vercel.json` configuration is already set up for Next.js deployment.

## Environment Variables

- `GOOGLE_CLIENT_ID` - Google OAuth client ID
- `APP_URL` - Your application URL (e.g., https://yourdomain.vercel.app)
- `GEMINI_API_KEY` - Google Gemini API key (optional)

## Tech Stack

- **Framework:** Next.js 14
- **Styling:** Tailwind CSS
- **Animations:** Motion (Framer Motion)
- **HTTP Client:** Axios
- **Data Fetching:** SWR
- **Icons:** Lucide React
- **QR Codes:** qrcode.react

## License

MIT

## Support

For support, email info@walkershive.com or visit [walkershive.com](https://walkershive.com)
