import type { Metadata } from 'next';
import { JetBrains_Mono } from 'next/font/google';
import './globals.css';

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  title: 'The Pit of Despair',
  description: 'Anonymously post your worst days. An Arbiter scores your misery.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jetbrainsMono.variable}>
      <body className="font-mono bg-[#080808] text-white min-h-screen selection:bg-[#ff2a2a] selection:text-black">
        <main className="max-w-4xl mx-auto p-4 md:p-8">
          <header className="mb-12 border-b-4 border-white pb-6 pt-12 text-center md:text-left">
            <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter mix-blend-difference">
              The Pit<br/>of Despair
            </h1>
            <p className="mt-4 text-[#888888] text-sm md:text-base max-w-lg mx-auto md:mx-0 uppercase tracking-widest">
              Scream into the void. The Arbiter is listening.
            </p>
          </header>
          {children}
        </main>
      </body>
    </html>
  );
}
