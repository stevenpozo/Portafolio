import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useMotionPreference } from '@/components/portfolio/use-motion-preference';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowDown, faArrowUpRightFromSquare, faLocationDot, faBars, faXmark, faCode } from '@fortawesome/free-solid-svg-icons';
import { Button } from '@/components/ui/button';
import { Network } from '@/components/portfolio/network';
import { Assembly } from '@/components/portfolio/assembly';
import { About, Stack, Experience, Contact, SocialButtons } from '@/components/portfolio/content';
import { Projects } from '@/components/portfolio/projects';
import { sections, socialLinks } from '@/components/portfolio/data';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Steven Pozo — Ingeniero de Software' },
    { name: 'description', content: 'Portafolio de Steven Pozo, Ingeniero de Software en Quito, Ecuador. Desarrollo web y móvil a medida con .NET, React y React Native.' },
    { property: 'og:title', content: 'Steven Pozo — Ingeniero de Software' },
    { property: 'og:description', content: 'Del problema a la solución: desarrollo web, móvil y backend. Conoce mi experiencia, stack y proyectos.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Index,
});

function TypedName() {
  const reduced = useMotionPreference();
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => setCount(c => Math.min(c + 1, 11)), 110);
    return () => window.clearInterval(timer);
  }, [reduced]);
  const name = reduced ? 'Steven Pozo' : 'Steven Pozo'.slice(0, count);
  return <h1 aria-label="Steven Pozo"><span>{name.slice(0, 6)}</span><span>{name.slice(7)}<b>.</b><i className="typing-caret" /></span></h1>;
}

function Index() {
  const heroRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLImageElement>(null);
  const [portraitMissing, setPortraitMissing] = useState(false);
  const [active, setActive] = useState('inicio');
  const [menuOpen, setMenuOpen] = useState(false);
  const reduced = useMotionPreference();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const { scrollYProgress: heroProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const glowPosition = useTransform(scrollYProgress, [0, 1], ['50% 0%', '50% 100%']);
  useEffect(() => {
    const image = portraitRef.current;
    if (image?.complete && image.naturalWidth === 0) setPortraitMissing(true);
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: '-15% 0px -65% 0px' });
    for (const section of sections) {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);
  return <div className="portfolio-app">
    <Network />
    <motion.div className="ambient-wash" style={reduced ? {} : { backgroundPosition: glowPosition }} aria-hidden="true" />
    <motion.div className="scroll-progress" style={{ scaleX: reduced ? scrollYProgress : progress }} />
    <header className="site-header"><div className="header-inner">
      <a href="#inicio" className="brand" aria-label="Steven Pozo, inicio"><span className="brand-mark">sp<span>.</span></span><span className="brand-divider" /><span className="brand-caption">STEVEN POZO<span>INGENIERO DE SOFTWARE</span></span></a>
      <nav className={`desktop-nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Navegación principal">{sections.map(section => <Button variant="navigation" asChild className={active === section.id ? 'nav-link nav-active' : 'nav-link'} key={section.id}><a href={`#${section.id}`} aria-current={active === section.id ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{section.label}</a></Button>)}</nav>
      <Button asChild variant="portfolioOutline" className="header-contact"><a href={socialLinks.email}>Hablemos<FontAwesomeIcon icon={faArrowUpRightFromSquare} /></a></Button>
      <Button variant="navigation" size="icon" className="menu-toggle" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}><FontAwesomeIcon icon={menuOpen ? faXmark : faBars} /></Button>
    </div></header>
    <main>
      <section id="inicio" ref={heroRef} className="hero-scroll-section"><div className="hero-sticky"><div className="content-width hero-main">
        <div className="hero-copy"><motion.div className="hero-eyebrow" initial={reduced ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}><FontAwesomeIcon icon={faCode} /><span>DEL PROBLEMA A LA SOLUCIÓN</span></motion.div>
          <TypedName />
          <div className="hero-identity"><div className="portrait-ring"><img ref={portraitRef} src="/img/foto.png" alt="Steven Pozo" hidden={portraitMissing} onError={() => setPortraitMissing(true)} /></div><div><p>Ingeniero de Software</p><span><FontAwesomeIcon icon={faLocationDot} /> Quito, Ecuador</span></div></div>
          <p className="hero-description">Convierto necesidades en soluciones de software a medida: analizo el problema, levanto requerimientos, desarrollo y despliego.</p>
          <SocialButtons />
          <div className="hero-tech"><span className="hero-tech-label">MI ECOSISTEMA</span><span><i className="devicon-dotnetcore-plain" />.NET</span><span><i className="devicon-react-original" />React</span><span><i className="devicon-react-original" />React Native</span></div>
        </div>
        <Assembly progress={heroProgress} />
      </div><div className="hero-bottom content-width"><a href="#sobre-mi" className="scroll-invitation"><span className="scroll-icon"><FontAwesomeIcon icon={faArrowDown} /></span><span>Desplázate para conectar las piezas</span></a><span className="hero-bottom-note"><span className="status-dot" /> CÓDIGO CON PROPÓSITO</span></div></div></section>
      <About /><Stack /><Experience /><Projects /><Contact />
    </main>
  </div>;
}
