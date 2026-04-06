import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Founders Community | O\'zbekiston yetakchi startup asoschilari uchun',
  description: 'Ta\'lim, networking va investitsiya imkoniyatlari — endi telefoningizda. Founders Community mobil ilovasini yuklab oling.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-[#0B0F19] text-foreground">
        {children}
      </body>
    </html>
  );
}