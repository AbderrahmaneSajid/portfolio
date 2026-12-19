import React from 'react';
import { useLanguage } from '../LanguageContext';

const Experience = () => {
  const { t } = useLanguage();

  return (
    <section className='scroll-mt-24 py-16 lg:py-20' id='experience'>
      <div className='container mx-auto'>
        <h2 className='h2 mb-4'>{t.experience.title}</h2>
        <p className='mb-10 max-w-2xl text-slate-400'>{t.experience.subtitle}</p>
        <div className='relative ml-2 space-y-7 border-l border-slate-700 pl-7 sm:ml-3 sm:pl-9'>
          {t.experience.roles.map((role) => (
            <article className='interactive-card relative rounded-xl border border-slate-800 bg-slate-900/50 p-6 md:p-8' key={`${role.company}-${role.dates}-${role.title}`}>
              <span className='absolute -left-[2.35rem] top-7 h-3 w-3 rounded-full border-2 border-blue-300 bg-[#0b1120] sm:-left-[2.85rem]' aria-hidden='true'></span>
              <div className='mb-5 flex flex-col justify-between gap-2 md:flex-row md:items-start'>
                <div>
                  <h3 className='font-primary text-xl font-semibold text-slate-100 sm:text-2xl'>{role.title} <span className='text-blue-300'>· {role.company}</span></h3>
                  <p className='mt-1 text-sm text-slate-400'>{role.location}</p>
                </div>
                <p className='text-sm text-slate-400'>{role.dates}</p>
              </div>
              <ul className='mb-5 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-300'>
                {role.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
              <p className='text-sm text-slate-500'>{role.stack}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
