import type { Metadata } from "next";
import {
  Instrument_Sans,
  Instrument_Serif,
  Source_Code_Pro,
} from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument-serif",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-source-code-pro",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Eduardo R. Oliveira — Full Stack Developer",
  description:
    "Personal portfolio of Eduardo R. Oliveira, a Full Stack Developer with 5+ years of experience in TypeScript, React, Next.js, Node.js, and C# .NET.",
};

const themeInitScript = `(function(){try{var t=window.localStorage.getItem('eduoliveira-theme');if(t==='dark'){document.documentElement.classList.add('dark');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${instrumentSans.variable} ${sourceCodePro.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-surface text-on-surface font-body antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
