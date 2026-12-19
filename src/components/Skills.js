import React from 'react';
import { useLanguage } from '../LanguageContext';

const groups = [
  { key: 'programming', skills: ['JavaScript', 'TypeScript', 'Java', 'Python', 'SQL'] },
  { key: 'fullstack', skills: ['React', 'Angular', 'React Native', 'Node.js', 'Next.js', 'Spring Boot', 'Go', 'Supabase', 'Jest', 'JUnit'] },
  { key: 'databases', skills: ['Oracle DB', 'MySQL', 'MongoDB', 'PostgreSQL'] },
  { key: 'devops', skills: ['Docker', 'Kubernetes', 'Kafka', 'Jenkins', 'GitLab', 'AWS', 'Git', 'Linux', 'Jira', 'Bitbucket', 'Postman'] },
  { key: 'ai', skills: ['LangChain', 'RAG', 'LLMs', 'Vector embeddings', 'Prompt engineering', 'Codex', 'Claude Code'] },
  { key: 'practices', skills: ['Object-oriented programming', 'Clean code', 'Software architecture', 'REST APIs', 'Agile / Scrum', 'Application security'] },
];

const Skills = () => {
  const { t } = useLanguage();

  return (
    <section className='scroll-mt-24 py-16 lg:py-20' id='skills'>
      <div className='container mx-auto'>
        <h2 className='h2 mb-4'>{t.skills.title}</h2>
        <p className='mb-8 text-slate-400'>{t.skills.subtitle}</p>
        <div className='grid gap-5 md:grid-cols-2'>
          {groups.map(({ key, skills }) => (
            <div className='interactive-card rounded-xl border border-slate-800 bg-slate-900/50 p-6' key={key}>
              <h3 className='mb-4 font-primary text-xl font-semibold'>{t.skills.groups[key]}</h3>
              <div className='flex flex-wrap gap-2'>
                {skills.map((skill) => (
                  <span className='interactive-chip rounded-md border border-slate-700 px-3 py-1 text-sm text-slate-300' key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
