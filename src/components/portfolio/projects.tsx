import { useEffect, useRef, useState } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faArrowRight, faArrowUpRightFromSquare, faCode } from '@fortawesome/free-solid-svg-icons';
import { Button } from '@/components/ui/button';
import { SectionTitle } from './content';
import { projects, type Project, type TechName } from './data';
import { useMotionPreference } from './use-motion-preference';
import { useStepScroll } from './use-step-scroll';

const techIcons: Record<TechName, string> = {
  React: 'devicon-react-original',
  TypeScript: 'devicon-typescript-plain',
  'React Native': 'devicon-react-original',
  '.NET': 'devicon-dotnetcore-plain',
  'Next.js': 'devicon-nextjs-plain',
  'Tailwind CSS': 'devicon-tailwindcss-original',
  TypeORM: '',
  PostgreSQL: 'devicon-postgresql-plain',
  MySQL: 'devicon-mysql-plain',
};
const kindLabels = { full: 'desarrollo completo · allpasoft', collaboration: 'colaboraciones' };

function TechIcon({ name }: { name: TechName }) {
  return techIcons[name]
    ? <i className={techIcons[name]} aria-hidden="true" />
    : <FontAwesomeIcon icon={faCode} />;
}

// Decorative composition: the logo in the middle, the project's tools around it.
function ProjectArt({ project, index }: { project: Project; index: number }) {
  const tools = [...new Set(project.stack.flatMap(group => group.items))];
  return <div className="project-art" data-layout={index % 3} aria-hidden="true">
    <span className="art-ring" /><span className="art-ring art-ring-inner" />
    <span className="art-shape art-square" /><span className="art-shape art-circle" /><span className="art-shape art-triangle" /><span className="art-shape art-dots" />
    <div className="art-logo"><img src={`/img/logos/${project.slug}.png`} alt="" /></div>
    {tools.map((tool, i) => <span key={tool} className="art-tool" data-slot={i}><TechIcon name={tool} /><small>{tool}</small></span>)}
  </div>;
}

function ProjectSlide({ project, index, hidden }: { project: Project; index: number; hidden: boolean }) {
  return <article className="project-slide" data-project={project.slug} inert={hidden}>
    <div className="content-width project-slide-grid">
      <div className="project-info">
        <img className="project-logo" src={`/img/logos/${project.slug}.png`} alt="" />
        <span className="project-kind">{kindLabels[project.kind]}</span>
        <h3>{project.name}{project.inQa && <span className="qa-tag">en QA</span>}</h3>
        <p className="project-description">{project.description}</p>
        <div className="project-contribution"><span className="mono-label">{'// mi aporte'}</span><p>{project.contribution}</p></div>
        <span className="mono-label">{'// tecnologías del proyecto'}</span>
        <dl className="project-stack">{project.stack.map(group => <div key={group.layer}><dt>{group.layer}</dt><dd>{group.items.map(tool => <span key={tool}><TechIcon name={tool} />{tool}</span>)}</dd></div>)}</dl>
        {project.href && <Button asChild variant="portfolioOutline" className="project-link"><a href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`Ver proyecto ${project.name}`}>Ver proyecto<FontAwesomeIcon icon={faArrowUpRightFromSquare} /></a></Button>}
      </div>
      <ProjectArt project={project} index={index} />
    </div>
  </article>;
}

// Screens too short for a full slide fall back to a vertical list.
function useShortScreen() {
  const [short, setShort] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(max-height: 600px)');
    const update = () => setShort(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return short;
}

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const reduced = useMotionPreference();
  const short = useShortScreen();
  const pinned = !reduced && !short;
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', value => setActive(Math.round(value * (projects.length - 1))));
  const goTo = useStepScroll(sectionRef, projects.length, pinned);

  return <section id="proyectos" ref={sectionRef} className={`projects-section section-alternate ${pinned ? 'is-pinned' : 'portfolio-section'}`}>
    <div className="projects-viewport">
      <div className="content-width projects-heading"><SectionTitle number="04" title="proyectos" aside="DEL CÓDIGO AL MUNDO REAL" /></div>
      <div className="projects-window">
        <div className="projects-track" style={pinned ? { transform: `translateX(-${active * 100}%)` } : {}}>
          {projects.map((project, index) => <ProjectSlide key={project.slug} project={project} index={index} hidden={pinned && index !== active} />)}
        </div>
      </div>
      {pinned && <div className="content-width projects-controls">
        <div className="projects-dots">{projects.map((project, index) => <button type="button" key={project.slug} className={`${index === active ? 'is-active' : ''} ${project.kind === 'collaboration' ? 'is-collaboration' : ''}`} aria-label={`Ir a ${project.name}`} aria-current={index === active ? 'step' : undefined} onClick={() => goTo(index)} />)}</div>
        <span className="projects-counter">{String(active + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
        <Button variant="portfolioOutline" size="icon" aria-label="Proyecto anterior" disabled={active === 0} onClick={() => goTo(active - 1)}><FontAwesomeIcon icon={faArrowLeft} /></Button>
        <Button variant="portfolioOutline" size="icon" aria-label="Proyecto siguiente" disabled={active === projects.length - 1} onClick={() => goTo(active + 1)}><FontAwesomeIcon icon={faArrowRight} /></Button>
      </div>}
    </div>
  </section>;
}
