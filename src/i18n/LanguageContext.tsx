'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export type Language = 'bn' | 'en';
type Value = { language: Language; setLanguage: (language: Language) => void; toggleLanguage: () => void };
const Context = createContext<Value | null>(null);
const STORAGE_KEY = 'crickex-language';

const dictionary: Record<string, string> = {
  'সাইন আপ':'Sign Up','লগ ইন':'Log In','লগইন':'Log In','লগ আউট':'Log Out','রেজিস্টার':'Register','প্রবেশ করুন':'Log In','হোম':'Home','বাড়ি':'Home','প্রমোশন':'Promotions','ডিপোজিট':'Deposit','উত্তোলন':'Withdraw','ফান্ডস':'Funds','মাই একাউন্ট':'My Account','স্পিনার':'Spinner','বিজয়ীদের তালিকা':'Winners List','আমার জয়':'My Winnings','আপনি জিতেছেন':'You won','আপনার স্পিন টিকিট শেষ হয়েছে':'You have no spin tickets left','এখনও কোনো পুরস্কার নেই':'No prizes yet','স্পিন':'Spins','পয়েন্ট':'Points',
  'হট গেম':'Hot Games','সকল গেম':'All Games','স্পোর্টস':'Sports','ক্যাসিনো':'Casino','প্রিয়':'Featured','স্লট':'Slots','ক্র্যাশ':'Crash','টেবিল':'Table','ফিশিং':'Fishing','আর্কেড':'Arcade','লটারি':'Lottery','গেম খুঁজুন':'Search games','অনুসন্ধান করুন':'Search','আরও দেখুন':'View More','এখনই খেলুন':'Play Now','খেলুন':'Play','বন্ধ করুন':'Close','ফিরে যান':'Go Back',
  'ব্যক্তিগত তথ্য':'Personal Information','পাসওয়ার্ড পরিবর্তন':'Change Password','ইনবক্স নোটিফিকেশন':'Inbox Notifications','লেনদেনের রেকর্ড':'Transaction Records','বাজি রেকর্ডস':'Betting Records','টার্নওভার':'Turnover','রেফার বোনাস':'Referral Bonus','রিয়েল-টাইম বোনাস':'Real-time Bonus','দৈনিক স্ট্রিক চ্যালেঞ্জ':'Daily Streak Challenge','লিডারবোর্ড':'Leaderboard','ফ্রি স্পিন':'Free Spin',
  'বর্তমান ব্যালেন্স':'Current Balance','ব্যালেন্স':'Balance','ব্যবহারকারীর নাম':'Username','পাসওয়ার্ড':'Password','ফোন নম্বর':'Phone Number','ইমেইল ঠিকানা':'Email Address','আইডি':'ID','মুদ্রা বেছে নিন':'Choose Currency','আপনার ফোন নম্বর লিখুন':'Enter your phone number','সাবমিট':'Submit','নিশ্চিত করুন':'Confirm','বাতিল করুন':'Cancel','সংরক্ষণ করুন':'Save','ইতোমধ্যে একজন সদস্য?':'Already a member?','শর্তাবলী':'Terms and Conditions','নিয়ম ও শর্তাবলী':'Terms and Conditions','গোপনীয়তা নীতি':'Privacy Policy','যোগাযোগ করুন':'Contact Us','আমাদের সম্পর্কে':'About Us','দায়িত্বশীল গেমিং':'Responsible Gaming',
  'কপি হয়েছে':'Copied','কপি হয়েছে':'Copied','কপি করুন':'Copy','কপি':'Copy','শেয়ার করুন':'Share','সক্রিয়':'Active','সফল':'Successful','ভেরিফাইড':'Verified','সব':'All','বোনাস':'Bonus','রিবেট':'Rebate','উদ্ধার':'Rescue','দাবি করুন':'Claim','দাবি সম্পন্ন হয়েছে':'Claim completed','উপলব্ধ পরিমাণ':'Available Amount','আজ দাবি করা হয়েছে':'Claimed Today','এই মাসে দাবি করা হয়েছে':'Claimed This Month','রেসকিউ বোনাস':'Rescue Bonus','নিয়মাবলী':'Rules','আমন্ত্রণ লিঙ্ক':'Invitation Link','আপনার আমন্ত্রণ কোড':'Your Invitation Code','টোটাল রেফার':'Total Referrals','টোটাল জয় করা বোনাস':'Total Bonus Won','রেফারেল নিয়মাবলী':'Referral Rules',
  'অসম্পূর্ণ টার্নওভার':'Incomplete Turnover','সম্পন্ন হয়েছে':'Completed','প্রয়োজনীয় টার্নওভার':'Required Turnover','বাকি পরিমাণ':'Remaining Amount','পেমেন্ট মেথড নির্বাচন করুন':'Select Payment Method','ক্যাশ আউট':'Cash Out','ডিপোজিট পরিমাণ (টাকা)':'Deposit Amount (BDT)','ট্রানজেকশন আইডি (TrxID)':'Transaction ID (TrxID)','প্রমোশন বোনাস নির্বাচন করুন':'Select Promotion Bonus','ডিপোজিট নিশ্চিত করুন':'Confirm Deposit','উত্তোলনের নিয়মাবলী':'Withdrawal Rules','উত্তোলনের মাধ্যম':'Withdrawal Method','উত্তোলন পরিমাণ (টাকা)':'Withdrawal Amount (BDT)','উত্তোলন রিকোয়েস্ট পাঠান':'Send Withdrawal Request',
  'অফিসিয়াল স্পনসর অফার':'Official Sponsor Offer','প্রগ্রেসিভ স্পোর্টস বোনাস':'Progressive Sports Bonus','সর্বোচ্চ বোনাস':'Maximum Bonus','ন্যূনতম ডিপোজিট':'Minimum Deposit','রেজিস্ট্রেশন তারিখ':'Registration Date','অ্যাকাউন্ট স্ট্যাটাস':'Account Status','সক্রিয় ও সুরক্ষিত':'Active and Secure','বন্ধুকে রেফার করুন':'Refer a Friend','আপনার বন্ধুদের রেফার করুন ও উপার্জন করুন':'Refer Your Friends and Earn','ইনভাইট':'Invite','বুকির রিবেট কমিশন':'Bookie Rebate Commission',
  'আনলিমিটেড রেফারেল প্রোগ্রাম':'Unlimited Referral Program','বন্ধু আনুন,':'Invite Friends,','প্রতিদিন আয় করুন':'Earn Every Day','কীভাবে কাজ করে':'How It Works','রেফার করার ধাপ':'Referral Steps','ধাপ':'Step','আমার অ্যাকাউন্টে যান':'Go to My Account','রেফারেল বোনাস খুলুন':'Open Referral Bonus','একসাথে আয় করুন':'Earn Together','আপনার উপার্জন বৃক্ষ':'Your Earning Tree','আপনি':'You','কমিশন':'Commission','দৈনিক আনলিমিটেড রিবেট কীভাবে পাবেন?':'How to Get Daily Unlimited Rebate?','অবস্থান':'Rank','উপার্জন':'Earnings','অর্জনের সারণী':'Achievement Table','কার্যকরী ডিপোজিট ব্যবহারকারী':'Qualified Depositing Users','এখনই আপনার বন্ধুদের রেফার করুন':'Refer Your Friends Now','নিরাপদ ও বিশ্বস্ত প্ল্যাটফর্ম':'Safe and Trusted Platform','সর্বস্বত্ব সংরক্ষিত':'All Rights Reserved','ক্রিকেক্স খবর':'Crickex News','ভিআইপি প্রোগ্রাম':'VIP Program','বিজ্ঞপ্তি':'Notice','লাইভ ক্রিকেট এক্সচেঞ্জ':'Live Cricket Exchange','বাজি ধরুন':'Place Bet','ব্যাক':'BACK','লে':'LAY','কোনো রেকর্ড পাওয়া যায়নি':'No records found','কোনো বার্তা নেই':'No messages','নতুন পাসওয়ার্ড':'New Password','বর্তমান পাসওয়ার্ড':'Current Password','পাসওয়ার্ড নিশ্চিত করুন':'Confirm Password'
};

const words: Record<string, string> = {'এখনই':'Now','আপনার':'Your','আমাদের':'Our','বন্ধুদের':'friends','বন্ধু':'friend','রেফারেল':'Referral','প্রোগ্রাম':'Program','প্রতিদিন':'daily','আয়':'earn','করুন':'','পান':'get','বেছে':'choose','নিন':'','নতুন':'new','সদস্য':'member','অফার':'offer','প্রথম':'first','সর্বনিম্ন':'minimum','সর্বোচ্চ':'maximum','পরিমাণ':'amount','টাকা':'BDT','আজ':'today','মাসে':'month','তারিখ':'date','সময়':'time','নিরাপদ':'safe','খবর':'news','গেমিং':'gaming','রেকর্ড':'record','কোনো':'no','সকল':'all','মোট':'total','নাম':'name','নম্বর':'number','পরবর্তী':'next','অ্যাকাউন্ট':'account','তথ্য':'information','পরিবর্তন':'change','দৈনিক':'daily','চ্যালেঞ্জ':'challenge','নোটিফিকেশন':'notification','লেনদেনের':'transaction','বাজি':'bet','রেকর্ডস':'records','প্রমোশন':'promotion','নিয়ম':'rules','বিবরণ':'details','স্ট্যাটাস':'status','সফলভাবে':'successfully','সম্পন্ন':'completed','হয়েছে':'has been','হয়েছে':'has been','লিখুন':'enter','নির্বাচন':'select','মাধ্যম':'method','ব্যক্তিগত':'personal','উত্তোলনের':'withdrawal','ডিপোজিটের':'deposit','লাইভ':'live','ক্রিকেট':'cricket','এক্সচেঞ্জ':'exchange','পৃষ্ঠা':'page','ফিরুন':'return'};
const digits = '০১২৩৪৫৬৭৮৯';
const entries = Object.entries(dictionary).sort((a,b) => b[0].length-a[0].length);
const transliteration: Record<string, string> = {
  'অ':'o','আ':'a','ই':'i','ঈ':'i','উ':'u','ঊ':'u','ঋ':'ri','এ':'e','ঐ':'oi','ও':'o','ঔ':'ou',
  'ক':'k','খ':'kh','গ':'g','ঘ':'gh','ঙ':'ng','চ':'ch','ছ':'chh','জ':'j','ঝ':'jh','ঞ':'n','ট':'t','ঠ':'th','ড':'d','ঢ':'dh','ণ':'n',
  'ত':'t','থ':'th','দ':'d','ধ':'dh','ন':'n','প':'p','ফ':'f','ব':'b','ভ':'bh','ম':'m','য':'j','র':'r','ল':'l','শ':'sh','ষ':'sh','স':'s','হ':'h','ড়':'r','ঢ়':'rh','য়':'y','ৎ':'t','ং':'ng','ঃ':'h','ঁ':'n',
  'া':'a','ি':'i','ী':'i','ু':'u','ূ':'u','ৃ':'ri','ে':'e','ৈ':'oi','ো':'o','ৌ':'ou','্':'','়':'','৳':'BDT '
};

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export function translateToEnglish(input: string) {
  if (!/[\u0980-\u09ff]/.test(input)) return input;
  let out=input;
  for (const [bn,en] of entries) out=out.replace(new RegExp(`(?<![\\u0980-\\u09ff])${escapeRegExp(bn)}(?![\\u0980-\\u09ff])`, 'g'),en);
  for (const [bn,en] of Object.entries(words)) out=out.replace(new RegExp(`(?<![\\u0980-\\u09ff])${escapeRegExp(bn)}(?![\\u0980-\\u09ff])`, 'g'),en);
  out=out.replace(/[০-৯]/g,d=>String(digits.indexOf(d)));
  out=out.replace(/[\u0980-\u09ff]/g,character=>transliteration[character] ?? '');
  return out.replace(/\s{2,}/g,' ').replace(/\s+([,.:!?।])/g,'$1').replace(/।/g,'.').trim();
}

const textOriginals = new WeakMap<Node,string>();
const elementAttributeOriginals = new WeakMap<Element,Map<string,string>>();

function PageTranslator({language}:{language:Language}) {
  useEffect(()=>{
    let busy=false;
    const visit=(node:Node)=>{
      if(node.nodeType===Node.TEXT_NODE){const p=node.parentElement;if(!p||p.closest('[translate="no"]')||['SCRIPT','STYLE','NOSCRIPT'].includes(p.tagName))return;const current=node.nodeValue??'';if(!textOriginals.has(node))textOriginals.set(node,current);const original=textOriginals.get(node)??current;const next=language==='en'?translateToEnglish(original):original;if(current!==next)node.nodeValue=next;return;}
      if(!(node instanceof Element)||node.closest('[translate="no"]'))return;let stored=elementAttributeOriginals.get(node);if(!stored){stored=new Map();elementAttributeOriginals.set(node,stored)}
      for(const attr of ['placeholder','title','aria-label','alt','content']){const value=node.getAttribute(attr);if(value!==null&&!stored.has(attr))stored.set(attr,value);const original=stored.get(attr);if(original!==undefined)node.setAttribute(attr,language==='en'?translateToEnglish(original):original)}node.childNodes.forEach(visit);
    };
    const run=()=>{busy=true;visit(document.documentElement);busy=false};run();const observer=new MutationObserver(records=>{if(busy)return;busy=true;for(const record of records){if(record.type==='characterData'){const current=record.target.nodeValue??'';const original=textOriginals.get(record.target);if(original===undefined || (current!==original && current!==translateToEnglish(original))) textOriginals.set(record.target,current);visit(record.target)}else record.addedNodes.forEach(visit)}busy=false});observer.observe(document.documentElement,{childList:true,characterData:true,subtree:true});document.documentElement.lang=language;return()=>observer.disconnect();
  },[language]);return null;
}

export function LanguageProvider({children}:{children:React.ReactNode}) {
  const [language,setLanguageState]=useState<Language>('bn');
  useEffect(()=>{const saved=localStorage.getItem(STORAGE_KEY);if(saved==='bn'||saved==='en')setLanguageState(saved)},[]);
  const setLanguage=useCallback((next:Language)=>{setLanguageState(next);localStorage.setItem(STORAGE_KEY,next)},[]);
  const toggleLanguage=useCallback(()=>setLanguage(language==='bn'?'en':'bn'),[language,setLanguage]);
  const value=useMemo(()=>({language,setLanguage,toggleLanguage}),[language,setLanguage,toggleLanguage]);
  return <Context.Provider value={value}><PageTranslator language={language}/>{children}</Context.Provider>;
}
export function useLanguage(){const value=useContext(Context);if(!value)throw new Error('useLanguage must be used inside LanguageProvider');return value}
