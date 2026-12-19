import React from 'react';
import { Link } from 'react-scroll';
import { useLanguage } from '../LanguageContext';
import Image from '../assets/profile-cutout.png';

const Banner = () => {
  const { t } = useLanguage();

  return (
    <section className='scroll-mt-20 py-12 sm:py-20 lg:py-24' id='home'>
      <div className='container mx-auto'>
        <div className='flex flex-col-reverse items-center gap-8 lg:flex-row lg:justify-between lg:gap-12'>
          <div className='max-w-3xl flex-1 text-center lg:text-left'>
            <p className='mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-blue-300'>{t.hero.eyebrow}</p>
            <h1 className='mb-6 font-primary text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl'>
              {t.hero.name}
            </h1>
            <p className='mb-8 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl'>
              {t.hero.summary}
            </p>
            <p className='mb-5 inline-flex rounded-full border border-blue-400/30 bg-blue-400/10 px-3 py-1 text-xs font-medium text-blue-200'>{t.hero.relocation}</p>
            <div className='mb-10 flex flex-wrap justify-center gap-3 lg:justify-start'>
              <Link to='contact' smooth={false} offset={-90} className='btn cursor-pointer rounded-lg px-5 py-3 text-sm font-semibold text-white'>
                {t.hero.contact}
              </Link>
              <a
                href={`${process.env.PUBLIC_URL}/Abderrahmane_Sajid_English.pdf`}
                target='_blank'
                rel='noreferrer'
                className='rounded-lg border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:bg-slate-800/60'
              >
                {t.hero.resumeEnglish}
              </a>
              <a
                href={`${process.env.PUBLIC_URL}/Abderrahmane_Sajid_Francais.pdf`}
                target='_blank'
                rel='noreferrer'
                className='rounded-lg border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:bg-slate-800/60'
              >
                {t.hero.resumeFrench}
              </a>
            </div>
            <div className='grid gap-3 text-left sm:grid-cols-3'>
              {t.hero.highlights.map(([title, detail]) => (
                <div className='interactive-card rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3' key={title}>
                  <p className='font-primary text-sm font-semibold text-slate-100'>{title}</p>
                  <p className='mt-1 text-xs leading-5 text-slate-400'>{detail}</p>
                </div>
              ))}
            </div>
          </div>
          <div className='w-64 shrink-0 sm:w-72 lg:w-[360px]'>
            <img src={Image} alt='Abderrahmane Sajid' className='h-auto w-full object-contain' />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
