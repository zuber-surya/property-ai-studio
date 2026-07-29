import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'Property AI Studio',
  description: 'AI-powered real estate platform',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}