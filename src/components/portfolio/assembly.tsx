import { motion, useTransform, type MotionValue } from 'framer-motion';
import { useMotionPreference } from './use-motion-preference';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCode, faCheck, faArrowUpRightFromSquare, faSignal, faBatteryFull, faWifi } from '@fortawesome/free-solid-svg-icons';

export function Assembly({ progress }: { progress: MotionValue<number> }) {
  const reduced = useMotionPreference();
  const browserY = useTransform(progress, [0, 0.5], [36, -18]);
  const phoneY = useTransform(progress, [0, 0.55], [70, -8]);
  const partY = useTransform(progress, [0, 0.38], [22, 0]);
  const rotation = useTransform(progress, [0, 0.5], [-4, 0]);
  const chromeX = useTransform(progress, [0, 0.2], [-22, 0]);
  const codeX = useTransform(progress, [0, 0.28], [16, 0]);
  const featureY = useTransform(progress, [0, 0.4], [14, 0]);
  return <div className="assembly-scene" aria-label="Ventana de código y aplicación móvil que se ensamblan con el desplazamiento">
    <div className="scene-grid" />
    <div className="assembly-caption"><span className="status-dot" /> IDEAS CONECTADAS. SOLUCIONES REALES.</div>
    <motion.div className="browser-window" style={reduced ? {} : { y: browserY }}>
      <motion.div className="browser-chrome" style={reduced ? {} : { x: chromeX }}><div className="window-dots"><span /><span /><span /></div><span>steven / espacio de trabajo</span><FontAwesomeIcon icon={faArrowUpRightFromSquare} /></motion.div>
      <div className="editor-tab"><FontAwesomeIcon icon={faCode} /><span>solution.ts</span><span className="editor-tab-dot" /></div>
      <motion.div className="editor-code" style={reduced ? {} : { x: codeX }}>
        <div><span className="line-number">01</span><span><b>const</b> developer = {'{'}</span></div>
        <div><span className="line-number">02</span><span>  name: <em>"Steven Pozo"</em>,</span></div>
        <div><span className="line-number">03</span><span>  role: <em>"Ingeniero de Software"</em>,</span></div>
        <div><span className="line-number">04</span><span>  focus: [</span></div>
        <div><span className="line-number">05</span><span>    <em>"Web"</em>, <em>"Mobile"</em>, <em>"Backend"</em></span></div>
        <div><span className="line-number">06</span><span>  ],</span></div>
        <div><span className="line-number">07</span><span>  mindset: <em>"Construir. Aprender."</em></span></div>
        <div><span className="line-number">08</span><span>{'}'};</span></div>
        <div className="code-comment"><span className="line-number">09</span><span>{'// Del problema a la solución.'}</span></div>
        <div><span className="line-number">10</span><span>developer.<b>build</b>(yourIdea);<i className="code-caret" /></span></div>
      </motion.div>
      <div className="editor-footer"><span><span className="status-dot" /> main*</span><span>TypeScript <FontAwesomeIcon icon={faCheck} /></span></div>
    </motion.div>
    <div className="connection-track"><span /><span /><span /></div>
    <motion.div className="phone-frame" style={reduced ? {} : { y: phoneY, rotate: rotation }}>
      <div className="phone-status"><span>9:41</span><span><FontAwesomeIcon icon={faSignal} /><FontAwesomeIcon icon={faWifi} /><FontAwesomeIcon icon={faBatteryFull} /></span></div>
      <div className="phone-island" />
      <div className="phone-content"><span className="phone-brand">sp<span>.</span></span><p>Hola, soy Steven.</p><h3>De la idea<br />al código<span>.</span></h3>
        <motion.div className="phone-visual" style={reduced ? {} : { y: partY }}><div className="visual-orbit" /><div className="visual-orbit orbit-two" /><div className="code-core"><FontAwesomeIcon icon={faCode} /></div><i className="orbit-node node-one" /><i className="orbit-node node-two" /><i className="orbit-node node-three" /></motion.div>
        <motion.div className="phone-feature" style={reduced ? {} : { y: featureY }}><span className="feature-icon"><FontAwesomeIcon icon={faCheck} /></span><span>Diseñado para resolver.<small>Web · Móvil · Backend</small></span></motion.div>
        <div className="phone-action">Construyamos algo <span>↗</span></div>
      </div><div className="phone-home" />
    </motion.div>
    <motion.div className="floating-code" style={reduced ? {} : { y: partY }}><FontAwesomeIcon icon={faCode} /><span>software a medida</span><i className="status-dot" /></motion.div>
    <div className="scene-coordinate">ANÁLISIS → DESARROLLO → DESPLIEGUE</div>
  </div>;
}
