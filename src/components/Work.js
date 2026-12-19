import React from 'react';
import { useLanguage } from '../LanguageContext';

const ProjectPreview = ({ project, ui }) => (
  <div className='h-56 overflow-hidden rounded-t-xl border-b border-slate-800 bg-[#0d1728] p-4 sm:p-6' aria-hidden='true'>
    <div className='mx-auto h-full max-w-xl overflow-hidden rounded-lg border border-slate-700/80 bg-[#111d30] shadow-2xl shadow-black/20'>
      <div className='flex items-center gap-1.5 border-b border-slate-700/80 px-3 py-2'>
        <span className='h-2 w-2 rounded-full bg-slate-600'></span>
        <span className='h-2 w-2 rounded-full bg-slate-600'></span>
        <span className='h-2 w-2 rounded-full bg-slate-600'></span>
        <span className='ml-2 text-[10px] font-medium tracking-wide text-slate-400'>{project.name}</span>
      </div>
      {project.name === 'Botola Fantasy' ? (
        <div className='p-4'>
          <div className='mb-3 flex items-center justify-between'>
            <div>
              <p className='text-[10px] uppercase tracking-widest text-blue-300'>Botola Pro</p>
              <p className='mt-1 text-xs font-semibold text-slate-100'>{ui.squad}</p>
            </div>
            <span className='rounded-md bg-blue-400/10 px-2 py-1 text-[9px] text-blue-200'>{ui.budget}</span>
          </div>
          <div className='grid grid-cols-3 gap-2'>
            {ui.positions.map((position, index) => (
              <div className='rounded-md border border-slate-700/80 bg-slate-900/60 p-2' key={position}>
                <p className='text-[8px] text-slate-500'>{position}</p>
                <div className='mt-2 h-1.5 rounded-full bg-slate-700'><div className={`h-full rounded-full bg-blue-400 ${index === 1 ? 'w-full' : 'w-2/3'}`}></div></div>
                <p className='mt-1 text-[8px] text-slate-400'>{ui.select}</p>
              </div>
            ))}
          </div>
          <div className='mt-3 flex items-center justify-between rounded-md bg-slate-900/70 px-3 py-2 text-[9px] text-slate-400'>
            <span>{ui.size}</span><span className='text-slate-200'>{ui.players}</span>
          </div>
        </div>
      ) : project.name === 'INPT-GPT' ? (
        <div className='space-y-3 p-4'>
          <p className='text-[10px] uppercase tracking-widest text-blue-300'>{ui.assistant}</p>
          <div className='ml-auto max-w-[82%] rounded-lg rounded-br-sm bg-blue-500/15 px-3 py-2 text-[9px] leading-4 text-blue-100'>{ui.question}</div>
          <div className='max-w-[90%] rounded-lg rounded-bl-sm border border-slate-700/80 bg-slate-900/70 px-3 py-2 text-[9px] leading-4 text-slate-300'>{ui.response}</div>
          <div className='flex items-center gap-2 rounded-md border border-slate-700/80 px-3 py-2 text-[9px] text-slate-500'>{ui.prompt}<span className='ml-auto text-blue-300'>↑</span></div>
        </div>
      ) : (
        <div className='p-4'>
          <div className='mb-3 flex items-center justify-between'>
            <div>
              <p className='text-[10px] uppercase tracking-widest text-blue-300'>INE-Learning</p>
              <p className='mt-1 text-xs font-semibold text-slate-100'>{ui.courses}</p>
            </div>
            <span className='rounded-md bg-blue-400/10 px-2 py-1 text-[9px] text-blue-200'>INPT</span>
          </div>
          <div className='grid grid-cols-2 gap-2'>
            {ui.courseExamples.map((course) => (
              <div className='rounded-md border border-slate-700/80 bg-slate-900/60 p-3' key={course}>
                <div className='mb-3 h-10 rounded bg-gradient-to-r from-blue-400/20 to-slate-700/40'></div>
                <p className='text-[9px] font-medium text-slate-200'>{course}</p>
                <p className='mt-1 text-[8px] text-slate-500'>{ui.interaction}</p>
              </div>
            ))}
          </div>
          <p className='mt-3 text-[9px] text-slate-400'>{ui.recommendations}</p>
        </div>
      )}
    </div>
  </div>
);

const Work = () => {
  const { t } = useLanguage();

  return (
    <section className='scroll-mt-24 py-16 lg:py-20' id='work'>
      <div className='container mx-auto'>
        <h2 className='h2'>{t.projects.title}</h2>
        <p className='mb-8 max-w-2xl text-slate-400'>{t.projects.subtitle}</p>
        <div className='grid gap-5 lg:grid-cols-2'>
          {t.projects.entries.map((project) => (
            <article className='interactive-card overflow-hidden rounded-xl border border-slate-800 bg-slate-900/40' key={project.name}>
              <ProjectPreview project={project} ui={t.projects.ui} />
              <div className='p-6'>
                <p className='mb-2 text-xs font-semibold uppercase tracking-wider text-blue-300'>{project.type}</p>
                <h3 className='mb-3 font-primary text-xl font-semibold text-slate-100'>{project.name}</h3>
                <p className='mb-5 text-sm leading-6 text-slate-400'>{project.description}</p>
                {project.repository && (
                  <a
                    href={project.repository}
                    target='_blank'
                    rel='noreferrer'
                    className='mb-5 inline-flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-sm font-medium text-blue-200 transition-colors hover:border-blue-400 hover:bg-blue-400/10'
                  >
                    {t.projects.repositoryLabel}<span aria-hidden='true'>↗</span>
                  </a>
                )}
                {project.features && (
                  <ul className='mb-5 grid gap-2 text-sm text-slate-300 sm:grid-cols-2'>
                    {project.features.map((feature) => <li className='flex gap-2' key={feature}><span className='text-blue-300' aria-hidden='true'>✓</span><span>{feature}</span></li>)}
                  </ul>
                )}
                {project.stack.length > 0 && (
                  <div className='flex flex-wrap gap-2'>
                    {project.stack.map((item) => <span className='rounded-md border border-slate-700 px-2.5 py-1 text-xs text-slate-300' key={item}>{item}</span>)}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
