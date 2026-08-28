import React, { useEffect, useState } from 'react';
import { ModalType } from '../types';

interface HeroCarouselProps {
  onOpenModal: (modal: ModalType) => void;
  onSelectCategory?: (cat: string) => void;
}

const slides = [
  { id: 'bonus', image: '/assets/crickex-bonus-hero.png', label: '৬% সীমাহীন ডিপোজিট বোনাস' },
  { id: 'spin', image: '/assets/crickex-bonus-hero.png', label: 'ফ্রি স্পিন অফার' },
  { id: 'games', image: '/assets/crickex-bonus-hero.png', label: 'জনপ্রিয় গেমস' },
];

export const HeroCarousel: React.FC<HeroCarouselProps> = ({ onOpenModal }) => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setActive((value) => (value + 1) % slides.length), 3000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full select-none" aria-label="প্রচারমূলক অফার">
      <button type="button" onClick={() => onOpenModal('promo-popup')} className="block w-full aspect-[5/2] sm:aspect-[7/2] overflow-hidden rounded-[4px] bg-[#032f55] text-left">
        <img src={slides[active].image} alt={slides[active].label} className="block w-full h-full object-cover" />
      </button>
      <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex gap-1">
        {slides.map((slide, index) => (
          <button key={slide.id} type="button" aria-label={`${index + 1} নম্বর ব্যানার`} onClick={() => setActive(index)} className={`h-[2px] w-20 ${index === active ? 'bg-[#0878c9]' : 'bg-[#9bc7e5]'}`} />
        ))}
      </div>
    </section>
  );
};
