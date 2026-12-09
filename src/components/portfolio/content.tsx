import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useMotionPreference } from './use-motion-preference';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedinIn, faGithub } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope, faArrowUpRightFromSquare, faArrowRight, faCode, faDisplay, faServer, faDatabase, faCloud, faGraduationCap, faLanguage, faCheck } from '@fortawesome/free-solid-svg-icons';
import { Button } from '@/components/ui/button';
import { socialLinks, skills, stack, experiences } from './data';

export function SocialButtons({ contact = false }: { contact?: boolean }) {
  return <div className="social-buttons">
    {contact && <Button asChild variant="portfolio" size="lg"><a href={socialLinks.email}><FontAwesomeIcon icon={faEnvelope} />Escríbeme<FontAwesomeIcon icon={faArrowRight} /></a></Button>}
    <Button asChild variant={contact ? 'portfolioOutline' : 'portfolio'} size="lg"><a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer"><FontAwesomeIcon icon={faLinkedinIn} />LinkedIn<FontAwesomeIcon icon={faArrowUpRightFromSquare} /></a></Button>
    <Button asChild variant="portfolioOutline" size="lg"><a href={socialLinks.github} target="_blank" rel="noopener noreferrer"><FontAwesomeIcon icon={faGithub} />GitHub<FontAwesomeIcon icon={faArrowUpRightFromSquare} /></a></Button>
    {!contact && <Button asChild variant="portfolioOutline" size="lg"><a href={socialLinks.email}><FontAwesomeIcon icon={faEnvelope} />Correo<FontAwesomeIcon icon={faArrowUpRightFromSquare} /></a></Button>}
  </div>;
}

export function Reveal({ children, direction = 1, className = '' }: { children: ReactNode; direction?: number; className?: string }) {
  const reduced = useMotionPreference();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, x: 26 * direction, y: 12 }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.65, ease: 'easeOut' }}>{children}</motion.div>;
}

export function SectionTitle({ number, title, aside }: { number: string; title: string; aside: string }) {
  return <div className="section-heading"><div><span className="section-number">{number}</span><h2><span>/</span> {title}</h2></div><span className="section-aside">{aside}</span></div>;
}

export function About() {
  return <section id="sobre-mi" className="portfolio-section"><div className="content-width">
    <SectionTitle number="01" title="sobre mí" aside="LA PERSONA DETRÁS DEL CÓDIGO" />
    <div className="about-grid"><Reveal direction={-1}><h3>Más que escribir código,<br /><span>entender el problema.</span></h3><p className="body-copy">Ingeniero de Software enfocado en el desarrollo de aplicaciones web y móviles a medida. Tengo experiencia con .NET, React y React Native, y participo en todo el ciclo: análisis de problemas, levantamiento de requerimientos, desarrollo y despliegue.</p><p className="body-copy">Me caracterizo por ser responsable, comprometido y orientado al aprendizaje continuo.</p></Reveal>
    <Reveal className="skills-side"><span className="mono-label">{'// habilidades humanas'}</span><div className="soft-skills">{skills.map(skill => <div key={skill}><FontAwesomeIcon icon={faCheck} /><span>{skill}</span></div>)}</div></Reveal></div>
    <Reveal className="process-line"><span>01 <b>Analizar</b></span><i>→</i><span>02 <b>Definir</b></span><i>→</i><span>03 <b>Desarrollar</b></span><i>→</i><span>04 <b>Desplegar</b></span></Reveal>
  </div></section>;
}

const stackIcons = { code: faCode, display: faDisplay, server: faServer, database: faDatabase, cloud: faCloud };
function StackIcon({ name }: { name: string }) {
  const icon = name === 'code' ? stackIcons.code : name === 'display' ? stackIcons.display : name === 'server' ? stackIcons.server : name === 'database' ? stackIcons.database : stackIcons.cloud;
  return <FontAwesomeIcon icon={icon} />;
}
export function Stack() {
  return <section id="stack" className="portfolio-section section-alternate"><div className="content-width">
    <SectionTitle number="02" title="mi stack" aside="CADA CAPA, UNA POSIBILIDAD" />
    <div className="stack-intro"><h3>Las herramientas cambian.<br /><span>La solución es lo que importa.</span></h3><p>Un stack conectado, del frontend a la nube.</p></div>
    <div className="stack-layers">{stack.map((layer, i) => <Reveal key={layer.label} direction={i % 2 === 0 ? -1 : 1} className="stack-layer"><div className="layer-heading"><span className="layer-icon"><StackIcon name={layer.icon} /></span><h4>{layer.label}</h4><span className="layer-code">{layer.code}</span></div><div className="technology-list">{layer.items.map(([name, icon]) => <span key={name} className="technology">{icon ? <i className={`devicon-${icon}-plain`} aria-hidden="true" /> : <FontAwesomeIcon icon={faCode} />}<span>{name}</span></span>)}</div>{layer.code === '05' && <p className="cloud-details">Cloud Run · Cloud Storage · Workflows</p>}<span className="layer-port" /></Reveal>)}</div>
  </div></section>;
}

export function Experience() {
  return <section id="experiencia" className="portfolio-section"><div className="content-width">
    <SectionTitle number="03" title="experiencia" aside="APRENDER. CONSTRUIR. EVOLUCIONAR." />
    <div className="experience-timeline">{experiences.map((experience, i) => <Reveal key={experience.company} direction={i % 2 === 0 ? -1 : 1} className={`experience-entry ${experience.current ? 'is-current' : ''}`}><span className="timeline-node" /><div className="experience-date"><span>{experience.date}</span>{experience.current && <span className="current-tag"><i className="status-dot" />ACTUALMENTE</span>}</div><div className="experience-detail"><span className="company-name">{experience.company}</span><h3>{experience.role}</h3>{experience.subtitle && <p className="experience-subtitle">{experience.subtitle}</p>}<ul>{experience.details.map(detail => <li key={detail}>{detail}</li>)}</ul><div className="experience-tags">{experience.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div></Reveal>)}</div>
  </div></section>;
}

export function Contact() {
  return <section id="contacto" className="portfolio-section contact-section"><div className="content-width">
    <SectionTitle number="05" title="educación y contacto" aside="EL SIGUIENTE PASO" />
    <Reveal className="education-row"><div><FontAwesomeIcon icon={faGraduationCap} /><span><b>Ingeniería de Software</b><small>Universidad de las Fuerzas Armadas ESPE</small></span></div><div><FontAwesomeIcon icon={faLanguage} /><span><b>Inglés básico</b><small>Instituto de Idiomas ESPE Online</small></span></div></Reveal>
    <Reveal className="contact-content"><span className="mono-label">{'// de tu idea a algo real'}</span><h2>¿Tienes un proyecto<br />en mente? <span>Hablemos.</span></h2><SocialButtons contact /><a className="contact-email" href={socialLinks.email}>stevenpozo0999@gmail.com <FontAwesomeIcon icon={faArrowUpRightFromSquare} /></a></Reveal>
    <footer><a href="#inicio" className="footer-signature">Steven Pozo<span>.</span></a><span>Ingeniero de Software · Quito, Ecuador</span><a href="#inicio" className="back-top">Volver arriba ↑</a></footer>
  </div></section>;
}
