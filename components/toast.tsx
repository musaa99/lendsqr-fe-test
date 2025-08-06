'use client';
import { Toaster } from 'sonner';

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang='en'>
            <body>
                <Toaster richColors />
                {children}
            </body>
        </html>
    );
}
