import React, { createContext, useContext, useEffect, useState } from 'react';

const translations = {
  en: {
    headerRole: 'Software Engineer · Oracle',
    location: 'Casablanca, Morocco',
    languageButton: 'Français',
    nav: { home: 'Home', about: 'About', experience: 'Experience', education: 'Education', work: 'Projects', skills: 'Skills', certifications: 'Certificates', languages: 'Languages', contact: 'Contact' },
    hero: {
      eyebrow: 'Software Engineer · Oracle', name: 'Abderrahmane Sajid',
      summary: 'A Software Engineer at Oracle, passionate about creating impactful and efficient solutions. I build full-stack applications and developer tools, and use AI to turn ideas into useful products, automate workflows, and solve real-world problems.',
      contact: 'Get in touch', resumeEnglish: 'English resume', resumeFrench: 'French resume', relocation: 'Open to relocation',
      highlights: [['Full-stack engineering', 'Web, mobile and backend development'], ['Developer tools', 'VS Code extensions and database workflows'], ['Applied AI', 'LLMs, RAG, code review and automation']],
    },
    about: {
      title: 'About', headline: 'I build reliable software and thoughtful developer experiences.',
      paragraph1: 'I’m a Software Engineer at Oracle working on database developer tools and AI features.',
      paragraph2: 'My work spans full-stack engineering, database tooling, and generative AI. I enjoy taking features from an early idea through implementation, testing, and release.',
      social: 'Find me online',
    },
    skills: { title: 'Skills', subtitle: 'Tools and technologies I use.', groups: { programming: 'Programming languages', fullstack: 'Full stack', databases: 'Databases', devops: 'DevOps & tools', ai: 'AI engineering', practices: 'Engineering practices' } },
    languages: {
      title: 'Languages', subtitle: 'Comfortable working across languages and cultures.',
      entries: [
        { name: 'English', level: 'Fluent', detail: 'TOEIC C1' },
        { name: 'French', level: 'Fluent', detail: 'TCF C2' },
        { name: 'Arabic', level: 'Native', detail: 'Native speaker' },
      ],
    },
    education: {
      title: 'Education', subtitle: 'Academic background',
      entries: [
        { title: 'Software Engineering Degree', school: 'National Institute of Posts and Telecommunications (INPT)', field: 'Software Engineering for Digital Services', dates: 'September 2022 – September 2025', location: 'Rabat, Morocco' },
        { title: 'CPGE · Classes préparatoires aux grandes écoles', school: 'CPGE Salmane El Farissi', field: 'Mathematics and Physics (MP)', dates: 'September 2020 – June 2022', location: 'Salé, Morocco' },
      ],
    },
    certifications: {
      title: 'Certificates', subtitle: 'Professional certifications and language exams',
      entries: [
        { name: 'Oracle Certified Java SE 8 Programmer', issuer: 'Oracle', href: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=A402DF081A9AFDA831075B0346830601CF9D65BABD2A0A52A02FA7F915AF0D62', linkLabel: 'View certificate' },
        { name: 'TOEIC Listening & Reading · 955 · C1', issuer: 'ETS', href: `${process.env.PUBLIC_URL}/TOEIC_C1_Attestation.pdf`, linkLabel: 'View attestation' },
        { name: 'TCF French · C2', issuer: 'France Éducation international', href: `${process.env.PUBLIC_URL}/TCF_C2_Attestation.pdf`, linkLabel: 'View attestation' },
      ],
    },
    experience: {
      title: 'Experience', subtitle: 'Engineering database developer tools, full-stack products, and AI features in international Agile teams.',
      roles: [
        {
          title: 'Software Engineer', company: 'Oracle', dates: 'July 2025 – Present', location: 'Casablanca, Morocco', stack: 'TypeScript · React · Java · Python · Generative AI',
          points: [
            'Shipped the Job Scheduler feature for the Oracle SQL Developer VS Code extension, taking it from design through release.',
            'Building AI Review to analyze SQL and PL/SQL, explain findings, recommend improvements, and generate reviewable code fixes.',
            'Improved reliability through bug triage, performance tuning, and CI/CD hardening, helping cut production incidents by 20%.',
            'Prototyped a RAG-based developer assistant at an Oracle hackathon, integrating GitLab and Jira workflows and reducing repetitive task time by about 30%.',
            'Collaborate with teammates from different countries in a multicultural, international environment, using Agile practices to coordinate work and deliver changes iteratively.',
          ],
        },
        {
          title: 'Software Engineer Intern', company: 'Oracle', dates: 'January 2025 – July 2025', location: 'Casablanca, Morocco', stack: 'TypeScript · React · Java',
          points: [
            'Contributed to the development of the Oracle SQL Developer extension, a VS Code extension with over 1 million installs, enabling developers and database administrators to efficiently manage, run, and automate their SQL tasks directly from VS Code without switching tools.',
            'Owned Data Import end to end, enabling Excel, CSV, DSV, and TSV files to be imported directly into Oracle tables and reducing manual loading effort by about 40%.',
          ],
        },
        {
          title: 'Software Engineer Intern', company: 'Oracle', dates: 'June 2024 – September 2024', location: 'Casablanca, Morocco', stack: 'TypeScript · React · Java · Spring Boot',
          points: [
            'Redesigned parts of the UI and turned user feedback directly into interface changes for Data Studio, an Oracle notebook-style tool that lets data scientists and developers create interactive documents combining executable code, graphical visualizations, and data tables.',
            'Fixed backend bugs, reduced code smells, and added unit tests to improve maintainability and test coverage.',
          ],
        },
        {
          title: 'Software Engineer Intern', company: 'Ekitlab', dates: 'July 2023 – August 2023 · 2 months', location: 'Paris, Île-de-France, France · Remote', stack: 'Expo Go · React Native · TypeScript · Redux.js · Firebase',
          points: [
            'Contributed to developing customer-facing features for Piato.fr, a mobile restaurant-management application serving the French market.',
            'Contributed to the customer ordering flow, allowing users to browse participating restaurants, choose a restaurant, explore its menu, place an order, and select their preferred payment method.',
          ],
        },
      ],
    },
    projects: {
      title: 'Projects', subtitle: 'Recent work across full-stack product development and applied AI.', repositoryLabel: 'View on GitHub',
      ui: { squad: 'Squad builder', budget: '100M DH budget', positions: ['Goalkeeper', 'Defenders', 'Midfielders'], select: 'Select players', size: 'Squad size', players: '15 players', assistant: 'INPT academic assistant', question: 'What programs does INPT offer?', response: 'I found information in the INPT program documents that may help. Here is a short summary with the relevant source…', prompt: 'Ask about INPT…', courses: 'Student-created courses', interaction: 'Comments · Ratings · Feedback', recommendations: 'Recommendations · Notifications', courseExamples: ['Course 1', 'Course 2'] },
      entries: [
        {
          name: 'Botola Fantasy', type: 'Fantasy football · Web application', repository: 'https://github.com/AbderrahmaneSajid/Botola-Fantasy',
          description: 'A fantasy platform for Morocco’s Botola Pro. Build a 15-player squad within a 100M DH budget, manage transfers and dynamic player prices, join private leagues, and track gameweek performance in a responsive dashboard.',
          stack: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
        },
        {
          name: 'INPT-GPT', type: 'AI · Education', repository: 'https://github.com/AbderrahmaneSajid/INPT-GPT',
          description: 'An educational chatbot that answers questions about INPT and its academic programs. A document ingestion and retrieval pipeline uses embeddings and ChromaDB to find relevant context for LLM-generated responses, delivered through Streamlit.',
          stack: ['Python', 'LangChain', 'LLMs', 'ChromaDB', 'Streamlit'],
        },
        {
          name: 'INELearning', type: 'E-learning · INPT', repository: 'https://github.com/AbderrahmaneSajid/INE-Learningand',
          description: 'An interactive learning platform for INPT students to create, share, and discover courses and learn together.',
          features: ['Student-created courses with sharing and management', 'Course comments, ratings, and feedback', 'Personalized recommendations and notifications', 'Secure authentication and user data protection'],
          stack: ['TypeScript', 'React', 'Java', 'Spring Boot', 'MongoDB', 'Docker', 'Kubernetes', 'JUnit'],
        },
      ],
    },
    contact: { eyebrow: 'Get in touch', title: 'Let’s work together.', summary: 'Have a software engineering role or project in mind? Send me a note.', name: 'Your name', email: 'Your email', message: 'Your message', send: 'Send message' },
  },
  fr: {
    headerRole: 'Ingénieur logiciel · Oracle',
    location: 'Casablanca, Maroc',
    languageButton: 'English',
    nav: { home: 'Accueil', about: 'À propos', experience: 'Expérience', education: 'Formation', work: 'Projets', skills: 'Compétences', certifications: 'Certificats', languages: 'Langues', contact: 'Contact' },
    hero: {
      eyebrow: 'Ingénieur logiciel · Oracle', name: 'Abderrahmane Sajid',
      summary: 'Ingénieur logiciel chez Oracle, passionné par la création de solutions utiles et efficaces. Je développe des applications full stack et des outils pour développeurs, et j’utilise l’IA pour transformer des idées en produits concrets, automatiser des workflows et résoudre des problèmes réels.',
      contact: 'Me contacter', resumeEnglish: 'CV anglais', resumeFrench: 'CV français', relocation: 'Ouvert à la mobilité internationale',
      highlights: [['Développement full stack', 'Web, mobile et backend'], ['Outils développeur', 'Extensions VS Code et workflows de bases de données'], ['IA appliquée', 'LLM, RAG, revue de code et automatisation']],
    },
    about: {
      title: 'À propos', headline: 'Je conçois des logiciels fiables et des expériences développeur utiles.',
      paragraph1: 'Je suis ingénieur logiciel chez Oracle, où je travaille sur des outils pour les développeurs de bases de données et des fonctionnalités d’IA.',
      paragraph2: 'Mon travail couvre le développement full stack, les outils de bases de données et l’IA générative. J’aime accompagner une fonctionnalité de l’idée jusqu’à son développement, ses tests et sa mise en production.',
      social: 'Retrouvez-moi en ligne',
    },
    skills: { title: 'Compétences', subtitle: 'Outils et technologies que j’utilise.', groups: { programming: 'Langages de programmation', fullstack: 'Développement full stack', databases: 'Bases de données', devops: 'DevOps et outils', ai: 'Ingénierie IA', practices: 'Pratiques d’ingénierie' } },
    languages: {
      title: 'Langues', subtitle: 'À l’aise dans des environnements multilingues et multiculturels.',
      entries: [
        { name: 'Anglais', level: 'Courant', detail: 'TOEIC C1' },
        { name: 'Français', level: 'Courant', detail: 'TCF C2' },
        { name: 'Arabe', level: 'Langue maternelle', detail: 'Locuteur natif' },
      ],
    },
    education: {
      title: 'Formation', subtitle: 'Parcours académique',
      entries: [
        { title: 'Diplôme d’ingénieur en logiciel', school: 'Institut national des postes et télécommunications (INPT)', field: 'Ingénierie logicielle pour les services numériques', dates: 'Septembre 2022 – Septembre 2025', location: 'Rabat, Maroc' },
        { title: 'CPGE · Classes préparatoires aux grandes écoles', school: 'CPGE Salmane El Farissi', field: 'Mathématiques et physique (MP)', dates: 'Septembre 2020 – Juin 2022', location: 'Salé, Maroc' },
      ],
    },
    certifications: {
      title: 'Certificats', subtitle: 'Certifications professionnelles et examens de langue',
      entries: [
        { name: 'Oracle Certified Java SE 8 Programmer', issuer: 'Oracle', href: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=A402DF081A9AFDA831075B0346830601CF9D65BABD2A0A52A02FA7F915AF0D62', linkLabel: 'Voir le certificat' },
        { name: 'TOEIC Listening & Reading · 955 · C1', issuer: 'ETS', href: `${process.env.PUBLIC_URL}/TOEIC_C1_Attestation.pdf`, linkLabel: 'Voir l’attestation' },
        { name: 'TCF français · C2', issuer: 'France Éducation international', href: `${process.env.PUBLIC_URL}/TCF_C2_Attestation.pdf`, linkLabel: 'Voir l’attestation' },
      ],
    },
    experience: {
      title: 'Expérience', subtitle: 'Développement d’outils pour bases de données, de produits full stack et de fonctionnalités d’IA au sein d’équipes Agile internationales.',
      roles: [
        {
          title: 'Ingénieur logiciel', company: 'Oracle', dates: 'Juillet 2025 – Aujourd’hui', location: 'Casablanca, Maroc', stack: 'TypeScript · React · Java · Python · IA générative',
          points: [
            'Livraison de la fonctionnalité Job Scheduler de l’extension Oracle SQL Developer pour VS Code, de la conception à la mise en production.',
            'Développement d’AI Review pour analyser le SQL et le PL/SQL, expliquer les résultats, proposer des améliorations et générer des corrections vérifiables.',
            'Amélioration de la fiabilité grâce au tri des bugs, à l’optimisation des performances et au renforcement de la CI/CD, contribuant à réduire les incidents de production de 20 %.',
            'Prototypage d’un assistant développeur basé sur le RAG lors d’un hackathon Oracle, avec intégrations GitLab et Jira, réduisant d’environ 30 % le temps consacré aux tâches répétitives.',
            'Collaboration avec des collègues de différents pays dans un environnement international et multiculturel, en appliquant les méthodes Agile pour coordonner le travail et livrer les évolutions par itérations.',
          ],
        },
        {
          title: 'Stagiaire ingénieur logiciel', company: 'Oracle', dates: 'Janvier 2025 – Juillet 2025', location: 'Casablanca, Maroc', stack: 'TypeScript · React · Java',
          points: [
            'Contribution au développement de l’extension Oracle SQL Developer, une extension VS Code comptant plus d’un million d’installations, qui permet aux développeurs et aux administrateurs de bases de données de gérer, exécuter et automatiser efficacement leurs tâches SQL directement dans VS Code, sans changer d’outil.',
            'Prise en charge de Data Import de bout en bout : import direct de fichiers Excel, CSV, DSV et TSV dans les tables Oracle, réduisant d’environ 40 % le chargement manuel.',
          ],
        },
        {
          title: 'Stagiaire ingénieur logiciel', company: 'Oracle', dates: 'Juin 2024 – Septembre 2024', location: 'Casablanca, Maroc', stack: 'TypeScript · React · Java · Spring Boot',
          points: [
            'Refonte de certaines parties de l’interface et traduction directe des retours utilisateurs en évolutions de Data Studio, un outil Oracle de type notebook permettant aux data scientists et aux développeurs de créer des documents interactifs associant du code exécutable, des visualisations graphiques et des tableaux de données.',
            'Correction de bugs backend, réduction des code smells et ajout de tests unitaires pour améliorer la maintenabilité et la couverture de tests.',
          ],
        },
        {
          title: 'Stagiaire ingénieur logiciel', company: 'Ekitlab', dates: 'Juillet 2023 – Août 2023 · 2 mois', location: 'Paris, Île-de-France, France · À distance', stack: 'Expo Go · React Native · TypeScript · Redux.js · Firebase',
          points: [
            'Contribution au développement de fonctionnalités destinées aux clients de Piato.fr, une application mobile de gestion de restaurants conçue pour le marché français.',
            'Développement du parcours de commande permettant aux clients de découvrir les restaurants partenaires, de choisir un établissement, de consulter son menu, de passer commande et de sélectionner leur moyen de paiement préféré.',
          ],
        },
      ],
    },
    projects: {
      title: 'Projets', subtitle: 'Projets récents en développement full stack et en intelligence artificielle appliquée.', repositoryLabel: 'Voir sur GitHub',
      ui: { squad: 'Composition de l’équipe', budget: 'Budget de 100M DH', positions: ['Gardien', 'Défenseurs', 'Milieux'], select: 'Sélectionner des joueurs', size: 'Taille de l’équipe', players: '15 joueurs', assistant: 'Assistant académique INPT', question: 'Quels programmes propose l’INPT ?', response: 'J’ai trouvé des informations utiles dans les documents des programmes de l’INPT. Voici un résumé avec la source correspondante…', prompt: 'Posez une question sur l’INPT…', courses: 'Cours créés par les étudiants', interaction: 'Commentaires · Notes · Avis', recommendations: 'Recommandations · Notifications', courseExamples: ['Cours 1', 'Cours 2'] },
      entries: [
        {
          name: 'Botola Fantasy', type: 'Football fantasy · Application web', repository: 'https://github.com/AbderrahmaneSajid/Botola-Fantasy',
          description: 'Une plateforme fantasy pour la Botola Pro marocaine. Constituez une équipe de 15 joueurs avec un budget de 100M DH, gérez les transferts et l’évolution des prix, participez à des ligues privées et suivez les journées dans un tableau de bord adaptatif.',
          stack: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
        },
        {
          name: 'INPT-GPT', type: 'IA · Éducation', repository: 'https://github.com/AbderrahmaneSajid/INPT-GPT',
          description: 'Un chatbot éducatif qui répond aux questions sur l’INPT et ses programmes. Un pipeline d’ingestion et de recherche documentaire utilise des embeddings et ChromaDB pour fournir le contexte pertinent aux réponses générées par un LLM, via Streamlit.',
          stack: ['Python', 'LangChain', 'LLMs', 'ChromaDB', 'Streamlit'],
        },
        {
          name: 'INELearning', type: 'E-learning · INPT', repository: 'https://github.com/AbderrahmaneSajid/INE-Learningand',
          description: 'Une plateforme d’apprentissage interactive pour les étudiants de l’INPT, conçue pour créer, partager et découvrir des cours et apprendre ensemble.',
          features: ['Création, partage et gestion de cours par les étudiants', 'Commentaires, évaluations et retours sur les cours', 'Recommandations personnalisées et notifications', 'Authentification sécurisée et protection des données'],
          stack: ['TypeScript', 'React', 'Java', 'Spring Boot', 'MongoDB', 'Docker', 'Kubernetes', 'JUnit'],
        },
      ],
    },
    contact: { eyebrow: 'Contact', title: 'Travaillons ensemble.', summary: 'Vous avez une opportunité ou un projet en ingénierie logicielle ? Écrivez-moi.', name: 'Votre nom', email: 'Votre adresse e-mail', message: 'Votre message', send: 'Envoyer le message' },
  },
};

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
