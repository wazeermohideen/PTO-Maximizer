import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'PTO Maximizer',
  description: 'Strategically plan your paid time off to maximize consecutive days off',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
