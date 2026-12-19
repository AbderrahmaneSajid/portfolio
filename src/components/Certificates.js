import React from 'react';
import { useLanguage } from '../LanguageContext';

const Certificates = () => {
  const { t } = useLanguage();

  return (
    <section className='scroll-mt-24 py-16 lg:py-20' id='certifications'>
      <div className='container mx-auto'>
        <h2 className='h2 mb-3'>{t.certifications.title}</h2>
        <p className='mb-8 text-slate-400'>{t.certifications.subtitle}</p>
        <div className='grid gap-4 md:grid-cols-2'>
          {t.certifications.entries.map((certificate) => (
            <article className='interactive-card flex flex-col justify-between gap-5 rounded-xl border border-slate-800 bg-slate-900/50 p-6 sm:flex-row sm:items-center' key={certificate.name}>
              <div>
                <h3 className='font-primary text-lg font-semibold text-slate-100'>{certificate.name}</h3>
                <p className='mt-2 text-sm text-slate-400'>{certificate.issuer}</p>
              </div>
              {certificate.href && (
                <a
                  href={certificate.href}
                  target='_blank'
                  rel='noreferrer'
                  className='inline-flex w-fit shrink-0 items-center rounded-lg border border-slate-700 px-4 py-2 text-sm font-semibold text-blue-200 transition-colors hover:border-blue-400 hover:bg-blue-400/10'
                >
                  {certificate.linkLabel} <span className='ml-2' aria-hidden='true'>↗</span>
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
