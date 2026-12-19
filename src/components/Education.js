import React from 'react';
import { useLanguage } from '../LanguageContext';

const Education = () => {
  const { t } = useLanguage();

  return (
    <section className='scroll-mt-24 py-16 lg:py-20' id='education'>
      <div className='container mx-auto'>
        <h2 className='h2 mb-3'>{t.education.title}</h2>
        <p className='mb-8 text-slate-400'>{t.education.subtitle}</p>
        <div className='relative ml-2 space-y-7 border-l border-slate-700 pl-7 sm:ml-3 sm:pl-9'>
          {t.education.entries.map((item) => (
            <article className='interactive-card relative rounded-xl border border-slate-800 bg-slate-900/50 p-6' key={item.title}>
              <span className='absolute -left-[2.35rem] top-7 h-3 w-3 rounded-full border-2 border-blue-300 bg-[#0b1120] sm:-left-[2.85rem]' aria-hidden='true'></span>
              <h3 className='mb-3 font-primary text-lg font-semibold text-slate-100'>{item.title}</h3>
              <p className='text-slate-300'>{item.school}</p>
              <p className='mt-1 text-sm text-slate-400'>{item.field}</p>
              <p className='mt-4 text-sm text-slate-500'>{item.dates} <span aria-hidden='true'>·</span> {item.location}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
