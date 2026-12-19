import React from 'react';
import { useLanguage } from '../LanguageContext';

const Languages = () => {
  const { t } = useLanguage();

  return (
    <section className='scroll-mt-24 py-16 lg:py-20' id='languages'>
      <div className='container mx-auto'>
        <h2 className='h2 mb-3'>{t.languages.title}</h2>
        <p className='mb-8 text-slate-400'>{t.languages.subtitle}</p>
        <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          {t.languages.entries.map((item) => (
            <article className='interactive-card rounded-xl border border-slate-800 bg-slate-900/50 p-5' key={item.name}>
              <h3 className='font-primary text-lg font-semibold text-slate-100'>{item.name}</h3>
              <p className='mt-3 inline-flex rounded-full border border-blue-400/30 bg-blue-400/10 px-3 py-1 text-sm font-medium text-blue-200'>{item.level}</p>
              <p className='mt-3 text-sm text-slate-400'>{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Languages;
