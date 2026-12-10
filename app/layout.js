import './globals.css'
import { Inter, Outfit } from 'next/font/google';
import { Toaster } from 'sonner';
import { ThemeProvider } from '@/app/context/ThemeContext';

const inter = Inter({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700', '800'],
    variable: '--font-inter',
    display: 'swap',
});

const outfit = Outfit({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700', '800'],
    variable: '--font-outfit',
    display: 'swap',
});

export const metadata = {
    title: 'NFC by Smart Enrolls',
    description: 'One Tap to Share Your Professional World',
    manifest: '/manifest.json',
    appleWebApp: {
        capable: true,
        statusBarStyle: 'default',
        title: 'NFC'
    },
    other: {
        'mobile-web-app-capable': 'yes',
        'apple-mobile-web-app-capable': 'yes',
        'apple-mobile-web-app-status-bar-style': 'black-translucent',
        'apple-mobile-web-app-title': 'NFC',
        'application-name': 'NFC',
        'msapplication-TileColor': '#6366F1',
        'msapplication-tap-highlight': 'no'
    }
}

export const viewport = {
    themeColor: '#6366F1',
    minimumScale: 1,
    initialScale: 1,
    width: 'device-width',
    shrinkToFit: 'no',
    viewportFit: 'cover'
}

export default function RootLayout({ children }) {
    return (
        <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
            <head>
                <link rel="icon" href="/icon.svg" type="image/svg+xml" />
                <link rel="apple-touch-icon" href="/icon-192x192.png" />
                <meta name="apple-mobile-web-app-capable" content="yes" />
                <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
                <meta name="apple-mobile-web-app-title" content="NFC" />
                <meta name="application-name" content="NFC" />
                <meta name="mobile-web-app-capable" content="yes" />
                <meta name="msapplication-TileColor" content="#6366F1" />
                <meta name="msapplication-tap-highlight" content="no" />
            </head>
            <body>
                <ThemeProvider>
                    {children}
                </ThemeProvider>
                <Toaster
                    position="top-right"
                    richColors
                    closeButton
                    duration={4000}
                />
            </body>
        </html>
    )
}