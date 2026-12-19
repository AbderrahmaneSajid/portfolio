import React from 'react';
import { Link } from 'react-scroll';
import { useLanguage } from '../LanguageContext';

const Nav = ({ className = '' }) => {
  const { language, t } = useLanguage();
  const links = Object.entries(t.nav);

  return (
    <nav
      aria-label={language === 'fr' ? 'Navigation principale' : 'Main navigation'}
      className={`grid grid-cols-5 gap-x-1 text-slate-400 xl:flex xl:items-center xl:justify-center xl:gap-x-1 ${className}`}
    >
      {links.map(([target, label]) => (
        <Link
          key={target}
          to={target}
          activeClass='active'
          smooth={false}
          spy={true}
          offset={-90}
          className='flex min-w-0 cursor-pointer items-center justify-center rounded-lg px-1 py-2 text-center text-[10px] font-medium leading-tight transition-colors hover:bg-slate-800/80 hover:text-slate-100 xl:whitespace-nowrap xl:px-2 xl:text-xs 2xl:px-3 2xl:text-sm'
        >
          {label}
        </Link>
      ))}
    </nav>
  );
};

export default Nav;
