import React from 'react';
import { ChevronDown } from 'lucide-react';
import { ModalType } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface FooterProps { onOpenModal: (modal: ModalType) => void }

const payments = [
  { mark: '♜', name: 'BANK\nDEPOSIT', cls: 'bank' }, { mark: 'TP', name: '', cls: 'tp' },
  { mark: '', name: 'bKash', cls: 'bkash' }, { mark: 'রকেট', name: '', cls: 'rocket' },
  { mark: '◉', name: 'নগদ', cls: 'nagad' }, { mark: 'U', name: 'উপায়', cls: 'upay' },
  { mark: 'P', name: 'iPay', cls: 'ipay' }, { mark: '✿', name: 'wallet', cls: 'wallet' },
  { mark: '', name: 'SureCash', cls: 'surecash' }, { mark: 'tap', name: '', cls: 'tap' },
];
const teams = [
  ['DB', 'চেপক সুপার গিলিস', 'প্রধান স্পন্সর', '২০২৩'], ['KINGS', 'সেন্ট লুসিয়া কিংস', 'টাইটেল স্পন্সর', '২০২৩ - ২০২৪'],
  ['KRR', 'গল টাইটান্স', 'প্রধান স্পন্সর', '২০২৩'], ['KT', 'মরিসভিল স্যাম্প আর্মি', 'টাইটেল স্পন্সর', '২০২৩'],
  ['KINGS', 'লস অ্যাঞ্জেলেস নাইট রাইডার্স', 'প্রধান স্পন্সর', '২০২৪'], ['FALCONS', 'অ্যান্টিগুয়া ও বারবুডা ফ্যালকনস', 'অফিসিয়াল প্রধান পার্টনার', '২০২৫'],
];
const ambassadors = [
  ['Robin Uthappa', 'রবিন উথাপ্পা', 'ভারতীয় ক্রিকেট কিংবদন্তি', '২০২৩ - ২০২৪'],
  ['Srabanti Chatterjee', 'শ্রাবন্তী চ্যাটার্জি', 'বাংলা সিনেমার হৃদয়', '২০২৩ - বর্তমান'],
  ['Pori Moni', 'পরী মনি', 'ঢালিউড তারকা', '২০২৩ - ২০২৫'],
  ['Dinesh Karthik', 'দীনেশ কার্তিক', 'দ্য ইন্ডিয়ান ফিনিশার', '২০২৪ - বর্তমান'],
  ['Tangia Zaman Methila', 'তানজিয়া জামান মিথিলা', 'বাঙালি বিউটি কুইন', '২০২৫ - বর্তমান'],
];
const socials = [['f','facebook'],['◎','instagram'],['➤','telegram'],['♪','tiktok'],['𝕏','x'],['P','pinterest'],['▶','youtube'],['●','whatsapp']];

const englishTeams = [
  ['DB', 'Chepauk Super Gillies', 'Principal Sponsor', '2023'],
  ['KINGS', 'Saint Lucia Kings', 'Title Sponsor', '2023 - 2024'],
  ['KRR', 'Galle Titans', 'Main Sponsor', '2023'],
  ['KT', 'Morrisville Samp Army', 'Title Sponsor', '2023'],
  ['KINGS', 'Los Angeles Knight Riders', 'Principal Sponsor', '2024'],
  ['FALCONS', 'Antigua & Barbuda Falcons', 'Official Principal Partner', '2025'],
];
const englishAmbassadors = [
  ['Robin Uthappa', 'Robin Uthappa', 'Indian Cricket Legend', '2023 - 2024'],
  ['Srabanti Chatterjee', 'Srabanti Chatterjee', 'Heart of Bengali Cinema', '2023 - Present'],
  ['Pori Moni', 'Pori Moni', 'Star of Dhallywood', '2023 - 2025'],
  ['Dinesh Karthik', 'Dinesh Karthik', 'The Indian Finisher', '2024 - Present'],
  ['Tangia Zaman Methila', 'Tangia Zaman Methila', 'Bengali Beauty Queen', '2025 - Present'],
];

export const Footer: React.FC<FooterProps> = ({ onOpenModal }) => {
  const { language } = useLanguage();
  const isEnglish = language === 'en';
  const displayedTeams = isEnglish ? englishTeams : teams;
  const displayedAmbassadors = isEnglish ? englishAmbassadors : ambassadors;
  const seoDescription = isEnglish
    ? 'With numerous sports betting options, including cricket, football, kabaddi, basketball, tennis, and many others, Crickex is at the forefront as one of the best online sports betting sites and casinos in Bangladesh. It is worth noting that Crickex is famous for its live streaming services, where users can watch games while at the same time placing bets. To enrich the betting experience, users are rewarded with numerous offers, including the welcome offer.'
    : 'ক্রিকেট, ফুটবল, কাবাডি, বাস্কেটবল, টেনিস এবং আরও অনেক ধরনের খেলাধুলায় বাজির বিকল্পের সাথে, Crickex বাংলাদেশের সেরা অনলাইন স্পোর্টস বেটিং সাইট এবং ক্যাসিনোগুলোর মধ্যে একটি হিসেবে শীর্ষে রয়েছে। এটি লক্ষণীয় যে Crickex তার লাইভ স্ট্রিমিং পরিষেবার জন্য বিখ্যাত, যেখানে ব্যবহারকারীরা একই সাথে বাজি ধরার পাশাপাশি খেলা দেখতে পারেন। বাজির অভিজ্ঞতা সমৃদ্ধ করতে, ব্যবহারকারীদের স্বাগত অফারসহ অসংখ্য অফার দিয়ে পুরস্কৃত করা হয়।';
  const links = isEnglish
    ? ['About Us','Contact Us','Terms & Conditions','FAQ','Affiliate','Sponsor','Crickex Blog']
    : ['আমাদের সম্পর্কে','যোগাযোগ করুন','শর্তাবলী','সচরাচর জিজ্ঞাসা','এফিলিয়েট','স্পন্সর','ক্রিকেক্স ব্লগ'];

  return (
  <footer key={`footer-${language}`} className="reference-footer">
    <div className="footer-top-rule"><span /></div>
    <div className="footer-main">
      <section className="payment-block"><h3>{isEnglish ? 'Payment Methods' : 'মূল্য পরিশোধ পদ্ধতি'}</h3><div className="payment-list" translate="no">
        {payments.map((p) => <div className={`payment-logo ${p.cls}`} key={p.cls}><b>{p.mark}</b>{p.name && <span>{p.name}</span>}</div>)}
      </div></section>
      <section className="social-block"><h3>{isEnglish ? 'Social Networks' : 'কমিউনিটি ওয়েবসাইট'}</h3><div className="social-list">
        {socials.map(([icon,name]) => <a key={name} aria-label={name} href="#" className={`social ${name}`}>{icon}</a>)}
      </div></section>
      <section className="sponsor-block"><h3>{isEnglish ? 'Sponsor' : 'স্পন্সর'}</h3><div className="team-list">
        {displayedTeams.map(([mark,name,role,year],i) => <div className="team" key={name}><div className={`team-badge team-${i}`}><span>{mark}</span></div><strong>{name}</strong><small>{role}</small><small>{year}</small></div>)}
      </div></section>
      <section className="ambassador-block"><h3>{isEnglish ? 'Brand Ambassador' : 'ব্র্যান্ড অ্যাম্বাসেডর'}</h3><div className="ambassador-list">
        {displayedAmbassadors.map(([signature,name,role,year]) => <div className="ambassador" key={name}><div className="signature" translate="no">{signature}</div><strong>{name}</strong><small>{role}</small><small>{year}</small></div>)}
      </div></section>
      <section className="partner-block"><h3>{isEnglish ? 'Official Partner' : 'অফিসিয়াল পার্টনার'}</h3><div className="heyvip"><b>HV</b><span>HEYVIP</span></div></section>
    </div>
    <nav className="footer-links" aria-label="Footer navigation">
      {links.map((label,i) => <button key={label} onClick={() => {
        const page = i === 0 ? '/about-us' : i === 4 ? '/affiliate' : i === 6 ? '/crickex-blog' : null;
        if (page) window.location.assign(page);
        else onOpenModal(i===1?'inbox':'promo-popup');
      }}>{label}</button>)}
    </nav>
    <section className={`seo-row ${isEnglish ? 'seo-row-english' : ''}`}>
      <h2>{isEnglish ? 'Crickex - The Most Reliable Online Betting Site' : 'Crickex - সবচেয়ে নির্ভরযোগ্য অনলাইন বেটিং সাইট'}</h2>
      <p>{seoDescription}</p>
      <button onClick={() => onOpenModal('promo-popup')}>{isEnglish ? 'Read More' : 'আরও দেখুন'} <ChevronDown size={13} strokeWidth={3}/></button>
    </section>
    <div className="copyright-row"><div className="crickex-mini">CRICKEX</div><div><b>Best Quality Platform</b><span>{isEnglish ? '© 2026 CRICKEX Copyrights. All Rights Reserved' : '© 2026 CRICKEX কপিরাইট। সমস্ত অধিকার সংরক্ষিত'}</span></div></div>
  </footer>
  );
};
