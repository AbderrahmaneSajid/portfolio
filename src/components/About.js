import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { useLanguage } from '../LanguageContext';

const About = () => {
  const { t } = useLanguage();

  return (
    <section className='scroll-mt-24 py-16 lg:py-20' id='about'>
      <div className='container mx-auto'>
        <div className='max-w-3xl'>
          <h2 className='h2'>{t.about.title}</h2>
          <h3 className='h3 mb-4'>{t.about.headline}</h3>
          <p className='mb-4 text-slate-300'>{t.about.paragraph1}</p>
          <p className='mb-6 text-slate-400'>{t.about.paragraph2}</p>
          <div className='flex items-center gap-4 text-slate-400'>
            <span className='text-sm font-medium text-slate-300'>{t.about.social}</span>
            <a className='transition-colors hover:text-slate-100' href='https://github.com/AbderrahmaneSajid' target='_blank' rel='noreferrer' aria-label='GitHub'>
              <FaGithub size={20} />
            </a>
            <a className='transition-colors hover:text-slate-100' href='https://www.linkedin.com/in/abderrahmane-sajid-a6154b273/' target='_blank' rel='noreferrer' aria-label='LinkedIn'>
              <FaLinkedin size={20} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
