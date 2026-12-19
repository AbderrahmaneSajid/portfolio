import React, { useRef } from 'react';
import emailjs from '@emailjs/browser';
import { useLanguage } from '../LanguageContext';

const Contact = () => {
  const { t } = useLanguage();
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm('service_7sci0f4', 'template_u2qk80f', form.current, '3aEUv7-Pi3jZrg3qf')
      .then((result) => {
          console.log(result.text);
          e.target.reset();
      }, (error) => {
          console.log(error.text);
      });
    }
  return <section className='scroll-mt-24 py-16 lg:py-20' id='contact'>
    <div className='container mx-auto'>
      <div className='flex flex-col gap-10 lg:flex-row lg:gap-16'>
        {/* text */}
        <div 
        className='flex-1 flex justify-start items-center'>
          <div>
            <h4 className='mb-2 text-sm font-semibold uppercase tracking-wider text-blue-300'>{t.contact.eyebrow}</h4>
            <h2 className='font-primary text-4xl font-semibold leading-tight tracking-tight text-slate-100 sm:text-5xl'>{t.contact.title}</h2>
            <p className='mt-5 max-w-md text-slate-400'>{t.contact.summary}</p>
          </div>
        </div>
        {/* form */}
        <form 
        className='flex-1 rounded-xl border border-slate-800 bg-slate-900/50 p-6 flex flex-col gap-y-5 items-start'
        ref={form} onSubmit={sendEmail}>
        <input className='w-full rounded-lg border border-slate-700 bg-[#0b1120] px-4 py-3 outline-none placeholder:text-slate-500 focus:border-blue-400 transition-colors
          ' 
          type='text'
          placeholder={t.contact.name}
          name="user_name"
          aria-label={t.contact.name}
          required />
          <input className='w-full rounded-lg border border-slate-700 bg-[#0b1120] px-4 py-3 outline-none placeholder:text-slate-500 focus:border-blue-400 transition-colors
          ' 
          type='email'
          placeholder={t.contact.email}
          name="user_email"
          aria-label={t.contact.email}
          required />
          <textarea className='w-full resize-none rounded-lg border border-slate-700 bg-[#0b1120] px-4 py-3 outline-none placeholder:text-slate-500 focus:border-blue-400 transition-colors'
          rows='5'
          placeholder={t.contact.message}
          name="message"
          aria-label={t.contact.message}
          required></textarea>
          <button className='btn rounded-lg px-5 py-3 text-sm font-semibold'>{t.contact.send}</button>
        </form>
      </div>
    </div>
  </section>;
};

export default Contact;
