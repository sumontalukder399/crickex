import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '../index.css';
import { LanguageProvider } from '../i18n/LanguageContext';

export const metadata: Metadata = {
  title: 'Crickex | শীর্ষ ক্রিকেট বেটিং এবং অনলাইন ক্যাসিনো প্ল্যাটফর্ম',
  description: 'বাংলাদেশের সবচেয়ে বিশ্বস্ত ক্রিকেট এক্সচেঞ্জ, স্লট এবং লাইভ ক্যাসিনো গেমিং পোর্টাল।',
  openGraph: {
    title: 'Crickex | শীর্ষ ক্রিকেট বেটিং এবং অনলাইন ক্যাসিনো',
    description: 'বাংলাদেশের সবচেয়ে বিশ্বস্ত ক্রিকেট এক্সচেঞ্জ, স্লট এবং লাইভ ক্যাসিনো।',
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="bn">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@300;400;500;600;700&family=Outfit:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-[#f0f4f9] text-[#1e293b] font-['Hind_Siliguri',sans-serif] antialiased select-none">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
