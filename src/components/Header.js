import React from 'react';
import { useLanguage } from '../LanguageContext';
import Nav from './Nav';

const Header = () => {
  const { language, setLanguage, t } = useLanguage();

  return (
    <header className='sticky top-0 z-50 border-b border-slate-800 bg-[#0b1120]/95 backdrop-blur'>
      <div className='mx-auto grid w-full grid-cols-[1fr_auto] items-center gap-x-3 px-4 py-3 sm:px-6 xl:flex xl:justify-between xl:px-12'>
        <a href='#home' className='order-1 whitespace-nowrap font-primary text-base font-semibold tracking-tight text-slate-100 sm:text-lg xl:order-1' aria-label='Abderrahmane Sajid, home'>
          Abderrahmane Sajid
        </a>
        <Nav className='order-3 col-span-2 row-start-2 w-full xl:order-2 xl:col-span-1 xl:row-auto xl:mx-8 xl:flex-1' />
        <button
          type='button'
          onClick={() => setLanguage(language === 'en' ? 'fr' : 'en')}
          className='order-2 rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-blue-100 sm:text-sm xl:order-3'
          aria-label={language === 'en' ? 'Passer le site en français' : 'Switch website to English'}
        >
          {t.languageButton}
        </button>
      </div>
    </header>
  );
};

export default Header;
