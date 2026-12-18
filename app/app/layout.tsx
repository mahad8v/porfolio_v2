import type { Metadata } from 'next';
import { Instrument_Serif, DM_Sans, DM_Mono } from 'next/font/google';
import './globals.css';

const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--serif' });
const sans = DM_Sans({ subsets: ['latin'], variable: '--sans' });
const mono = DM_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--mono' });

export const metadata: Metadata = { title: 'Muhammed Bojang — Software developer' };

const fitScreenScript = `(function(){function fit(){var scale=window.innerWidth>=1024?Math.min(1,window.innerWidth/1440,window.innerHeight/1050):1;var style=document.getElementById('fit-screen-zoom');if(!style){style=document.createElement('style');style.id='fit-screen-zoom';document.head.appendChild(style);}style.textContent='.fit-screen-inner{zoom:'+scale+'}';}fit();window.addEventListener('resize',fit);})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: fitScreenScript }} />
        {children}
      </body>
    </html>
  );
}
