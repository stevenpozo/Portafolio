export const sections = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'stack', label: 'Stack' },
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'contacto', label: 'Contacto' },
];
export const socialLinks = {
  linkedin: 'https://www.linkedin.com/in/steven-pozo-046a32267/',
  github: 'https://github.com/stevenpozo',
  email: 'mailto:stevenpozo0999@gmail.com',
};
export const skills = ['Trabajo en equipo', 'Comunicación efectiva', 'Responsabilidad', 'Pensamiento analítico', 'Resolución de problemas', 'Aprendizaje continuo'];
export const stack = [
  { label: 'Lenguajes', code: '01', icon: 'code', items: [['C#', 'csharp'], ['Java', 'java'], ['JavaScript', 'javascript'], ['TypeScript', 'typescript'], ['Python', 'python'], ['Dart', 'dart']] },
  { label: 'Frontend y móvil', code: '02', icon: 'display', items: [['React', 'react'], ['Next.js', 'nextjs'], ['React Native (Expo)', 'react']] },
  { label: 'Backend', code: '03', icon: 'server', items: [['.NET', 'dotnetcore'], ['ASP.NET Core', 'dotnetcore'], ['NestJS', 'nestjs'], ['Spring Boot', 'spring'], ['APIs REST', ''], ['Entity Framework', '']] },
  { label: 'Datos', code: '04', icon: 'database', items: [['SQL Server', 'microsoftsqlserver'], ['MySQL', 'mysql'], ['PostgreSQL', 'postgresql'], ['MongoDB', 'mongodb'], ['Oracle', 'oracle'], ['BigQuery', 'googlecloud']] },
  { label: 'Nube y herramientas', code: '05', icon: 'cloud', items: [['Google Cloud', 'googlecloud'], ['AWS', 'amazonwebservices'], ['Vercel', 'vercel'], ['Docker', 'docker'], ['Git', 'git'], ['GitHub', 'github'], ['Odoo', ''], ['WordPress', 'wordpress'], ['Web Scraping', '']] },
];
export const experiences = [
  { role: 'Desarrollador FullStack', company: 'AllpaSoft', date: 'junio 2026 — actualidad', current: true, details: ['Funcionalidades backend y APIs REST con C# y .NET, con Entity Framework, LINQ y SQL en sistemas empresariales y ERP.', 'Aplicaciones web y móviles con React, Next.js y React Native, integrando servicios REST.', 'Integración de pasarelas de pago, con trabajo colaborativo y Git.'], tags: ['C# / .NET', 'React', 'React Native', 'SQL'] },
  { role: 'Desarrollador FullStack', subtitle: 'Automatización de Procesos', company: 'Construex S.A.S.', date: 'octubre 2025 — junio 2026', current: false, details: ['Aplicaciones web y móviles con React, NestJS y React Native; bases de datos MySQL y BigQuery.', 'Automatización de procesos y archivos con Python, IA, Google Cloud, Google Drive y web scraping.', 'Integración de WhatsApp Business API y personalización de Odoo.'], tags: ['NestJS', 'Python', 'Google Cloud', 'Odoo'] },
  { role: 'Desarrollador Backend', company: 'Consultoría Académica Independiente', date: 'junio 2025 — agosto 2025', current: false, details: ['APIs RESTful para el framework AVARCIBER, de gestión de amenazas y vulnerabilidades.'], tags: ['APIs RESTful', 'AVARCIBER'] },
];
export type TechName =
  | 'React' | 'TypeScript' | 'React Native' | '.NET' | 'Next.js'
  | 'Tailwind CSS' | 'TypeORM' | 'PostgreSQL' | 'MySQL';
export interface Project {
  slug: string;
  name: string;
  kind: 'full' | 'collaboration';
  inQa?: boolean;
  description: string;
  contribution: string;
  stack: { layer: 'Web' | 'Backend' | 'App móvil' | 'Base de datos'; items: TechName[] }[];
  href?: string;
}
const web: Project['stack'][number] = { layer: 'Web', items: ['React', 'TypeScript'] };
const dotnet: Project['stack'][number] = { layer: 'Backend', items: ['.NET'] };
const mobile: Project['stack'][number] = { layer: 'App móvil', items: ['React Native'] };
const postgres: Project['stack'][number] = { layer: 'Base de datos', items: ['PostgreSQL'] };
const mysql: Project['stack'][number] = { layer: 'Base de datos', items: ['MySQL'] };

export const projects: Project[] = [
  { slug: 'north', name: 'North Encuestas', kind: 'full', inQa: true, description: 'Gestión de encuestas en la web y en app móvil para iOS y Android.', contribution: 'Backend, frontend web y aplicación móvil.', stack: [web, dotnet, mobile, postgres], href: 'https://dev-north.vercel.app' },
  { slug: 'elearning', name: 'Comuna E-learning', kind: 'full', description: 'Aula virtual para Comuna School.', contribution: 'Desarrollo completo de la plataforma web.', stack: [web, dotnet, mysql], href: 'https://e-learning.comunaec.com/auth/signin' },
  { slug: 'sacos', name: 'Sacos Gallardo', kind: 'full', description: 'Landing page para un fabricante de sacos y telas de polipropileno.', contribution: 'Desarrollo completo.', stack: [web], href: 'https://www.sacosgallardo.com.ec' },
  { slug: 'cieb', name: 'CIEB', kind: 'collaboration', description: 'Sistema de eventos, pagos y reservas.', contribution: 'Corregí errores y creé el control del estado de los asientos.', stack: [web, dotnet, mysql], href: 'https://cieb.ec' },
  { slug: 'menu', name: 'Menu Tickets', kind: 'collaboration', description: 'Menús y pedidos entre caterings y empresas.', contribution: 'Desarrollé backend y frontend web.', stack: [web, dotnet, postgres], href: 'https://menu-ticket-dev.allpasoft.com' },
  { slug: 'erp', name: 'Fundación Comuna ERP', kind: 'collaboration', description: 'Sistema de gestión administrativa.', contribution: 'Implementé funcionalidades en su app móvil.', stack: [web, dotnet, mobile, postgres], href: 'https://sys.comunaec.com/auth/signin' },
  { slug: 'ecua', name: 'Ecuainn Botas', kind: 'collaboration', inQa: true, description: 'Tienda en línea de botas.', contribution: 'Refactoricé el diseño del frontend.', stack: [{ layer: 'Web', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'] }, { layer: 'Backend', items: ['Next.js', 'TypeORM'] }, postgres], href: 'https://dev.ecuainnbotas.com.ec' },
];
