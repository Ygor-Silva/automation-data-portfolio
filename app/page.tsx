'use client';

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';
import { 
  Terminal, 
  Database, 
  BarChart3, 
  Cpu, 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ArrowLeft,
  ArrowRight,
  Code2,
  Workflow,
  Check,
  Menu,
  X,
  Network,
  Trophy,
  ArrowUpRight,
  User,
  Filter,
  LayoutGrid,
  ArrowUp,
  BarChart2,
  PieChart,
  Maximize2,
  Sparkles,
  FileText,
  Activity,
  Layers,
  Send
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  CartesianGrid
} from 'recharts';

import FloatingChat from '../components/FloatingChat';
import ProjectFocusModal, { ProjectItem } from '../components/ProjectFocusModal';
import { CompanyMarquee } from '../components/CompanyMarquee';
import ResumeDownloadModal from '../components/ResumeDownloadModal';
import Showcase3D from '../components/Showcase3D';
import MagneticDotField from '../components/MagneticDotField';
import MapaSistemas3D from '../components/MapaSistemas3D';
import { 
  JarvisDataSpine, 
  Card3D, 
  ArcReactorFrame, 
} from '../components/JarvisHUD';

interface CustomStatsTooltipProps {
  active?: boolean;
  payload?: any[];
  lang: 'pt' | 'en';
  totalProjects: number;
}

const CustomStatsTooltip = ({ active, payload, lang, totalProjects }: CustomStatsTooltipProps) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    const percentage = totalProjects > 0 ? Math.round((data.count / totalProjects) * 100) : 0;
    return (
      <div className="bg-stone-900/95 border border-stone-700/80 p-3.5 rounded-xl shadow-2xl backdrop-blur-md font-mono text-xs z-50">
        <div className="flex items-center gap-2 mb-1.5">
          <span className={`w-2.5 h-2.5 rounded-full ${data.dotColor}`} />
          <span className="text-white font-bold text-sm">{data.category}</span>
        </div>
        <div className="text-stone-300 flex items-center justify-between gap-4 py-0.5">
          <span className="text-stone-400">{lang === 'pt' ? 'Projetos:' : 'Projects:'}</span>
          <span className={`font-bold ${data.accentText}`}>
            {data.count} {lang === 'pt' ? (data.count === 1 ? 'projeto' : 'projetos') : (data.count === 1 ? 'project' : 'projects')}
          </span>
        </div>
        <div className="text-stone-400 flex items-center justify-between gap-4 text-[11px] mt-1 border-t border-stone-800 pt-1">
          <span>{lang === 'pt' ? 'Participação:' : 'Portfolio Share:'}</span>
          <span className="text-stone-200 font-semibold">{percentage}%</span>
        </div>
        <div className="text-[10px] text-stone-500 mt-1 italic">
          {lang === 'pt' ? '↗ Clique para filtrar no catálogo' : '↗ Click to filter in catalog'}
        </div>
      </div>
    );
  }
  return null;
};

const InteractiveBackground = () => (
  <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/15 blur-[120px] rounded-full" />
    {/* Campo magnético: grade de pontos que reage ao cursor e ao clique */}
    <MagneticDotField />
  </div>
);

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = React.useState(false);

  React.useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          onClick={scrollToTop}
          className="fixed bottom-5 right-4 md:bottom-12 md:right-12 p-3 bg-stone-900/90 border border-stone-700 hover:border-cyan-400 text-cyan-400 rounded-full shadow-lg shadow-black/40 z-50 transition-all group backdrop-blur-md cursor-pointer"
          aria-label="Voltar ao topo"
        >
          <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

const colors = {
  primary: 'cyan-400',
  secondary: 'violet-500',
  accent: 'emerald-400',
  bg: 'stone-950',
};

const SectionHeading = ({ children, icon: Icon }: { children: React.ReactNode, icon?: any, tag?: string }) => (
  <div className="flex flex-col mb-12">
    <div className="flex items-center gap-3">
      {Icon && (
        <div className="p-2 rounded-lg bg-cyan-950/40 border border-cyan-500/25 text-cyan-400">
          <Icon className="w-5 h-5" />
        </div>
      )}
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
        {children}
      </h2>
      <div className="h-px flex-1 bg-stone-800 ml-4" />
    </div>
  </div>
);

const ProjectCard = ({ 
  title, 
  description, 
  tags, 
  link, 
  github, 
  image, 
  images, 
  githubIcon: GithubIcon = Github,
  onOpenFocus,
  lang = 'pt'
}: any) => {
  const [isExpanded, setIsExpanded] = React.useState(false);
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);
  const [isHovered, setIsHovered] = React.useState(false);

  React.useEffect(() => {
    if (!isHovered || !images || images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 1500);
    return () => clearInterval(interval);
  }, [isHovered, images]);

  const activeIndex = isHovered ? currentImageIndex : 0;
  const displayImage = images && images.length > 0 ? images[activeIndex] : image;

  return (
    <Card3D glowColor="cyan" className="h-full">
      <div 
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => onOpenFocus && onOpenFocus()}
        className="group relative overflow-hidden flex flex-col h-full rounded-2xl cursor-pointer"
      >
        {/* Top actions bar */}
        {(github || link) && (
          <div className="bg-stone-900/80 px-4 py-2 border-b border-stone-800 flex items-center justify-end gap-2 z-10 relative">
            {github && (
              <motion.a 
                href={github} 
                target="_blank" 
                onClick={(e) => e.stopPropagation()}
                whileTap={{ scale: 0.9, opacity: 0.8 }}
                className="text-stone-400 hover:text-cyan-400 transition-colors p-1"
                title="Código Fonte / Post"
              >
                <GithubIcon className="w-4 h-4" />
              </motion.a>
            )}
            {link && (
              <motion.a 
                href={link} 
                target="_blank" 
                onClick={(e) => e.stopPropagation()}
                whileTap={{ scale: 0.9, opacity: 0.8 }}
                className="text-stone-400 hover:text-cyan-400 transition-colors p-1"
                title="Acessar Projeto"
              >
                <ExternalLink className="w-4 h-4" />
              </motion.a>
            )}
          </div>
        )}

        {(displayImage || images) && (
          <div className="relative aspect-[16/10] sm:aspect-video w-full border-b border-stone-800 overflow-hidden bg-stone-900/50 group/img">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="w-full h-full"
            >
              <Image 
                src={displayImage} 
                alt={title} 
                fill 
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                quality={100}
                className="object-cover group-hover:scale-105 transition-transform duration-700" 
                referrerPolicy="no-referrer"
              />
            </motion.div>

            {/* Hover overlay hint */}
            <div className="absolute inset-0 bg-stone-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none z-20">
              <span className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-900/90 border border-cyan-400/50 text-cyan-300 font-mono text-[11px] shadow-xl tracking-wider uppercase backdrop-blur-md">
                <Maximize2 className="w-3.5 h-3.5 text-cyan-400" />
                {lang === 'pt' ? 'Clique para Modo Foco' : 'Click for Focus Mode'}
              </span>
            </div>
            
            {images && images.length > 1 && (
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1 z-20">
                {images.map((_: any, i: number) => (
                  <div 
                    key={i} 
                    className={`h-1 rounded-full transition-all duration-300 ${i === activeIndex ? 'w-4 bg-cyan-400' : 'w-1.5 bg-white/20'}`} 
                  />
                ))}
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/20 to-transparent pointer-events-none" />
          </div>
        )}

        <div className="p-6 flex flex-col flex-1">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-stone-800/80 rounded-lg group-hover:bg-cyan-400/10 transition-colors">
                <Code2 className="text-stone-400 group-hover:text-cyan-400 w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors leading-tight">{title}</h3>
            </div>
            <button 
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsExpanded(!isExpanded);
              }}
              className="text-stone-500 hover:text-cyan-400 transition-colors p-1"
            >
              <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
            </button>
          </div>
          
          <p className={`text-stone-400 text-sm mb-6 leading-relaxed transition-all duration-300 ${isExpanded ? '' : 'line-clamp-2'}`}>
            {description}
          </p>

          {/* Expandable details with smooth height transition */}
          <motion.div
            initial={false}
            animate={{ height: isExpanded ? 'auto' : 0, opacity: isExpanded ? 1 : 0 }}
            className="overflow-hidden"
          >
            <div className="pt-2 pb-6 border-t border-stone-800/50 mt-4">
              <p className="text-xs text-stone-500 font-mono leading-relaxed">
                Focado em eficiência operacional, automação de processos complexos e geração de valor através de inteligência de dados aplicada.
              </p>
            </div>
          </motion.div>
          
          <div className="flex flex-wrap gap-2 mt-auto">
            {tags.map((tag: string) => (
              <span key={tag} className="text-[9px] uppercase font-mono tracking-widest px-2 py-1 bg-stone-900/90 text-stone-400 rounded border border-stone-800 group-hover:border-cyan-500/30 transition-colors">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Card3D>
  );
};

const ExperienceItem = ({ company, role, period, description, impact, logo }: any) => (
  <Card3D glowColor="cyan" className="mb-6">
    <div className="p-6 md:p-8 flex flex-col md:flex-row items-start gap-6">
      {logo && (
        <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl bg-white border border-stone-800 overflow-hidden flex items-center justify-center p-2.5 md:p-3 shrink-0 shadow-lg shadow-white/5">
          <Image src={logo} alt={company} width={80} height={80} className="object-contain" referrerPolicy="no-referrer" />
        </div>
      )}
      <div className="flex-1 w-full">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h3 className="text-xl font-bold text-white leading-tight">
            {role} <span className="text-cyan-400 text-lg">@ {company}</span>
          </h3>
          <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-500/30 px-3 py-1 rounded-full uppercase tracking-widest">
            {period}
          </span>
        </div>
        <p className="text-stone-400 text-sm leading-relaxed mb-4">{description}</p>
        {impact && (
          <div className="flex flex-wrap gap-2">
            {impact.map((item: string, i: number) => (
              <div 
                key={i} 
                className="flex items-center text-emerald-400 text-xs font-medium bg-emerald-400/5 px-3 py-1 rounded-full border border-emerald-400/20"
              >
                <Trophy className="w-3 h-3 mr-2 text-emerald-400 shrink-0" />
                {item}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  </Card3D>
);

const translations = {
  pt: {
    nav: { about: "Sobre", experience: "Carreira", projects: "Projetos", stats: "Métricas", tech: "Stack", contact: "Contato", resume: "Currículo", lang: "EN", menu: "Menu" },
    hero: {
      specialist: "Analista e desenvolvedor de sistemas. Trabalho com",
      rpa: "ERP Senior",
      and: "e construo",
      dataInsight: "sistemas web integrados a ele",
      description: "Portais, apps e um SaaS com a permissão aplicada no banco de dados e testes automatizados. Três deles estão em produção hoje.",
      viewProjects: "Ver projetos",
      downloadCv: "Baixar currículo"
    },
    about: {
      title: "Sobre",
      p1: "Comecei na indústria: foram",
      p1_bold: "quase 4 anos na linha de montagem e na inspeção de qualidade da Mercedes-Benz",
      p2: "Lá aprendi o",
      p2_italic: "Kaizen",
      p2_rest: ": medir, padronizar e ir atrás da causa de cada falha. Uso o mesmo método para entender um processo antes de escrever código.",
      p3: "Hoje trabalho na",
      p3_bold: "Tecnolimp",
      p3_mid: ", grupo paranaense de facilities, como",
      p3_role: "Analista e Desenvolvedor de Sistemas (ERP Senior)",
      p3_rest: ". Cuido de regras de negócio em LSP, relatórios SGI e integrações por web service, e construo os sistemas web que usam os dados do ERP (Next.js, PostgreSQL/Supabase e Python).",
      p4: "Uso",
      p4_bold: "IA no desenvolvimento (Claude Code)",
      p4_rest: " com regras claras: cada tarefa vai para o modelo do tamanho certo, todo código passa por revisão e nada vai para produção sem teste e auditoria de segurança.",
      stat1: "anos na indústria automotiva",
      stat2: "sistemas em produção",
      howTitle: "Como eu trabalho",
      how: ["O ERP só é lido; gravação, só por web service", "Permissão no banco de dados, não só na tela", "Teste automático antes de cada publicação"]
    },
    experience: {
      title: "Experiência",
      page: "Página",
      of: "de",
      prev: "Anterior",
      next: "Próxima"
    },
    projects: {
      title: "Projetos",
      subtitle: "O que construí, com o status real de cada um",
      note: "Os dados das telas são fictícios ou anonimizados (LGPD). Projetos de empresa aparecem sem o nome da empresa ou de colaboradores.",
      empty: "Nenhum projeto nesta categoria.",
      all: "Todos"
    },
    map: {
      title: "Como os sistemas se conectam",
      subtitle: "O ERP fica no centro e só é lido. Serviços em Python levam os dados para o PostgreSQL, cada sistema vê só o que o papel do usuário permite, e o que precisa voltar ao ERP vai por web service.",
      hint: "Arraste para girar · clique num sistema",
      read: "leitura",
      write: "gravação no ERP",
      isNew: "novo"
    },
    stats: {
      title: "Projetos em números",
      subtitle: "Quantidade de projetos por categoria",
      clickToFilter: "Clique numa barra ou num card para filtrar",
      chartTitle: "Projetos por categoria",
      systems: "Sistemas",
      dashboards: "Dashboards",
      automation: "Automação",
      total: "Total de projetos",
      share: "do total",
      allCategories: "Todas as categorias",
      yAxisLabel: "Eixo Y: quantidade de projetos",
      totalDeliverables: "projetos no catálogo",
      ctaFilter: "Filtrar no catálogo"
    },
    skills: {
      title: "Stack"
    },
    contact: {
      title: "Vamos conversar?",
      subtitle: "Respondo por e-mail e pelo LinkedIn.",
      email: "E-mail",
      footer: "© 2026 Ygor Teixeira · Curitiba, PR"
    }
  },
  en: {
    nav: { about: "About", experience: "Career", projects: "Projects", stats: "Numbers", tech: "Stack", contact: "Contact", resume: "Resume", lang: "PT", menu: "Menu" },
    hero: {
      specialist: "Systems analyst and developer. I work with the",
      rpa: "Senior ERP",
      and: "and build",
      dataInsight: "web systems on top of it",
      description: "Portals, apps and a SaaS with database-level permissions and automated tests. Three of them are in production today.",
      viewProjects: "View projects",
      downloadCv: "Download resume"
    },
    about: {
      title: "About",
      p1: "I started in manufacturing: I spent",
      p1_bold: "almost 4 years on the assembly line and in quality inspection at Mercedes-Benz",
      p2: "That is where I learned",
      p2_italic: "Kaizen",
      p2_rest: ": measure, standardize and go after the cause of each failure. I use the same method to understand a process before writing code.",
      p3: "Today I work at",
      p3_bold: "Tecnolimp",
      p3_mid: ", a facilities group in Paraná, Brazil, as a",
      p3_role: "Systems Analyst and Developer (Senior ERP)",
      p3_rest: ". I handle LSP business rules, SGI reports and web service integrations, and I build the web systems that use the ERP data (Next.js, PostgreSQL/Supabase and Python).",
      p4: "I use",
      p4_bold: "AI for development (Claude Code)",
      p4_rest: " with clear rules: each task goes to the right-sized model, all code gets reviewed and nothing reaches production without tests and a security audit.",
      stat1: "years in the auto industry",
      stat2: "systems in production",
      howTitle: "How I work",
      how: ["The ERP is read-only; writes go through web services", "Permissions in the database, not just the screen", "Automated tests before every release"]
    },
    experience: {
      title: "Experience",
      page: "Page",
      of: "of",
      prev: "Previous",
      next: "Next"
    },
    projects: {
      title: "Projects",
      subtitle: "What I built, with each one's real status",
      note: "Screen data is fictitious or anonymized (LGPD). Company projects are shown without the company's or employees' names.",
      empty: "No projects in this category.",
      all: "All"
    },
    map: {
      title: "How the systems connect",
      subtitle: "The ERP sits in the middle and is only read. Python services move the data to PostgreSQL, each system sees only what the user's role allows, and anything that goes back to the ERP uses a web service.",
      hint: "Drag to rotate · click a system",
      read: "read",
      write: "ERP write",
      isNew: "new"
    },
    stats: {
      title: "Projects in numbers",
      subtitle: "Number of projects by category",
      clickToFilter: "Click a bar or card to filter",
      chartTitle: "Projects by category",
      systems: "Systems",
      dashboards: "Dashboards",
      automation: "Automation",
      total: "Total projects",
      share: "of total",
      allCategories: "All categories",
      yAxisLabel: "Y axis: number of projects",
      totalDeliverables: "projects in the catalog",
      ctaFilter: "Filter in catalog"
    },
    skills: {
      title: "Stack"
    },
    contact: {
      title: "Let's talk?",
      subtitle: "I reply by email and on LinkedIn.",
      email: "Email",
      footer: "© 2026 Ygor Teixeira · Curitiba, Brazil"
    }
  }
};

const getExperiences = (lang: 'pt' | 'en') => {
  return [
    {
      period: lang === 'pt' ? "Set/2026 – atual" : "Sep/2026 – present",
      company: "Tecnolimp",
      role: lang === 'pt' ? "Analista e Desenvolvedor de Sistemas (ERP Senior)" : "Systems Analyst and Developer (Senior ERP)",
      logo: "/tecnolimp_square.svg",
      description: lang === 'pt'
        ? "Sustento e evoluo o ERP Senior (Sapiens): regras de negócio em LSP, relatórios SGI e integrações por web service. Construo os sistemas web ligados a ele: portal de relatórios, admissão digital, quadro de vagas, férias e coberturas, documentos de faturamento e um app de campo, todos com a permissão aplicada no banco e testes automatizados. Também padronizei o uso de IA no desenvolvimento (Claude Code), com revisão de código e auditoria de segurança."
        : "I maintain and evolve the Senior ERP (Sapiens): LSP business rules, SGI reports and web service integrations. I build the web systems connected to it: a reporting portal, digital hiring, a headcount planner, vacation and coverage planning, billing documents and a field app, all with database-level permissions and automated tests. I also standardized AI-assisted development (Claude Code), with code review and security audits.",
      impact: lang === 'pt'
        ? ["ERP Senior (LSP/SGI)", "3 sistemas em produção", "Permissão no banco (RLS)", "IA com revisão (Claude Code)"]
        : ["Senior ERP (LSP/SGI)", "3 systems in production", "Database permissions (RLS)", "AI with review (Claude Code)"]
    },
    {
      period: lang === 'pt' ? "Dez/2025 – Jul/2026" : "Dec/2025 – Jul/2026",
      company: "Livrarias Curitiba",
      role: lang === 'pt' ? "Analista de Sistemas Pleno" : "Systems Analyst",
      logo: "/livrarias-curitiba.png",
      description: lang === 'pt'
        ? "Sustentação do ERP Senior nos módulos Gestão Empresarial e Vetorh: incidentes, regras de negócio em LSP, relatórios e telas SGI. Queries e transações em PL/SQL (Oracle) para investigar inconsistências, integrações com fornecedores por web service e APIs, e suporte aos PDVs em Linux."
        : "Senior ERP support in the Business Management and Vetorh modules: incidents, LSP business rules, SGI reports and screens. PL/SQL (Oracle) queries and transactions to track down inconsistencies, supplier integrations through web services and APIs, and support for Linux POS terminals.",
      impact: lang === 'pt'
        ? ["ERP Senior (LSP/SGI)", "PL/SQL (Oracle)", "PDVs em Linux"]
        : ["Senior ERP (LSP/SGI)", "PL/SQL (Oracle)", "Linux POS"]
    },
    {
      period: lang === 'pt' ? "Abr/2025 – Dez/2025" : "Apr/2025 – Dec/2025",
      company: "Hepta Tecnologia",
      role: lang === 'pt' ? "Analista de Sistemas Pleno / Suporte Especializado" : "Systems Analyst / Specialized Support",
      logo: "/Logo-hepta.png",
      description: lang === 'pt'
        ? "Dashboards em Power BI (DAX, Power Query) para acompanhar SLAs e KPIs de 8 clientes estratégicos. Atendimento de incidentes em processo ITSM com 98% de cumprimento de SLA, e análise do histórico de chamados que reduziu em 20% os incidentes repetidos. Extração do Jira por SQL e JQL, tratada em Python, no lugar dos relatórios manuais."
        : "Power BI dashboards (DAX, Power Query) tracking SLAs and KPIs for 8 key clients. Incident handling in an ITSM process with 98% SLA compliance, plus an analysis of ticket history that cut repeat incidents by 20%. Jira data pulled with SQL and JQL and processed in Python, replacing manual reports.",
      impact: lang === 'pt'
        ? ["98% de SLA cumprido", "20% menos incidentes repetidos", "Resolução 15% mais rápida"]
        : ["98% SLA compliance", "20% fewer repeat incidents", "15% faster resolution"]
    },
    {
      period: lang === 'pt' ? "Ago/2023 – Abr/2025" : "Aug/2023 – Apr/2025",
      company: "Cadmus",
      role: "Ticket Operations Manager",
      logo: "/logo-cadmus.png",
      description: lang === 'pt'
        ? "Triagem e resolução de incidentes de infraestrutura e sistemas no Jira Software, com automações em JQL e análise dos dados de atendimento para achar tendências e melhorar o processo. Administração de acessos no Active Directory."
        : "Triage and resolution of infrastructure and systems incidents in Jira Software, with JQL automations and analysis of support data to spot trends and improve the process. Access administration in Active Directory.",
      impact: lang === 'pt'
        ? ["Jira Software (JQL)", "Active Directory"]
        : ["Jira Software (JQL)", "Active Directory"]
    },
    {
      period: lang === 'pt' ? "Mai/2019 – Mar/2023" : "May/2019 – Mar/2023",
      company: "Mercedes-Benz",
      role: lang === 'pt' ? "Operador de Produção (Qualidade)" : "Production Operator (Quality)",
      logo: "/mercedes_logo.png",
      description: lang === 'pt'
        ? "Conferência de qualidade de motores para exportação, com melhoria contínua (Kaizen). Foi onde aprendi a padronizar, medir e procurar a causa de cada falha, o que levo hoje para a análise de sistemas."
        : "Quality checks on export engines, with continuous improvement (Kaizen). It is where I learned to standardize, measure and look for the cause of each failure, which I now bring to systems analysis.",
      impact: lang === 'pt'
        ? ["Kaizen / Lean", "Inspeção de qualidade"]
        : ["Kaizen / Lean", "Quality inspection"]
    }
  ];
};

const getProjects = (lang: 'pt' | 'en') => [
  {
    category: lang === 'pt' ? "Sistemas" : "Systems",
    title: lang === 'pt' ? "Rodaz · SaaS de Gestão de Frotas" : "Rodaz · Fleet Management SaaS",
    status: lang === 'pt' ? "Em homologação" : "In staging (UAT)",
    description: lang === 'pt'
      ? "Plataforma SaaS multi-tenant e white-label para frotas corporativas: veículos, condutores, documentos, reservas, inspeções e manutenção. Isolamento por cliente com RLS no PostgreSQL, RBAC com 6 papéis, auditoria por trigger e 109 testes automatizados (unitários + banco, incluindo IDOR/BOLA). CI no GitHub Actions, Docker e auditoria de segurança com nível de 90%."
      : "Multi-tenant, white-label SaaS for corporate fleets: vehicles, drivers, documents, bookings, inspections and maintenance. Per-tenant isolation with PostgreSQL RLS, 6-role RBAC, trigger-based auditing and 109 automated tests (unit + database, including IDOR/BOLA). CI on GitHub Actions, Docker and a security audit scored at 90%.",
    tags: ["Next.js 16", "React 19", "TypeScript", "PostgreSQL (RLS)", "Supabase", "Vitest", "Playwright", "GitHub Actions", "Docker"],
    images: ["/projects/rodaz/capa.jpg", "/projects/rodaz/tela-1.jpg", "/projects/rodaz/tela-2.jpg", "/projects/rodaz/tela-3.jpg", "/projects/rodaz/tela-4.jpg"]
  },
  {
    category: lang === 'pt' ? "Sistemas" : "Systems",
    title: lang === 'pt' ? "Portal Corporativo de Relatórios" : "Corporate Reporting Portal",
    status: lang === 'pt' ? "Em produção" : "In production",
    description: lang === 'pt'
      ? "Login único para os relatórios gerenciais de RH, Financeiro, Operações e TI de um grupo de facilities. Workers Python leem o ERP Oracle (Senior) em modo somente leitura e publicam por fila no Supabase; a permissão por área, relatório e papel é aplicada no banco (RLS). São 14 relatórios, entre eles desligamentos por centro de custo, períodos de férias, afastamentos por colaborador, liberação de holerites e remessa bancária. Cada usuário vê só as empresas liberadas para ele. 100 migrations versionadas, com testes E2E e de tela em 390 px."
      : "Single sign-on hub for HR, Finance, Operations and IT reports in a facilities group. Python workers read the Oracle ERP (Senior) in read-only mode and publish through a queue to Supabase; permissions by area, report and role are enforced in the database (RLS). There are 14 reports, including turnover by cost center, vacation periods, leave by employee, payslip release and bank remittance. Each user only sees the companies granted to them. 100 versioned migrations, covered by E2E and 390 px layout tests.",
    tags: ["Python", "Oracle", "Supabase", "PostgreSQL (RLS)", "JavaScript", "Playwright", "LGPD"],
    images: ["/projects/portal-relatorios/capa.jpg", "/projects/portal-relatorios/tela-1.jpg", "/projects/portal-relatorios/tela-2.jpg", "/projects/portal-relatorios/tela-3.jpg", "/projects/portal-relatorios/tela-4.jpg"]
  },
  {
    category: lang === 'pt' ? "Sistemas" : "Systems",
    title: lang === 'pt' ? "Admissão Digital" : "Digital Hiring",
    status: lang === 'pt' ? "Em produção" : "In production",
    description: lang === 'pt'
      ? "O candidato recebe um link pelo WhatsApp e manda as fotos dos documentos e a conta bancária pelo celular, numa página em 5 idiomas. As fotos são reduzidas e cifradas no próprio aparelho. O DP confere documento por documento (aceito, refazer ou não precisa, sempre com motivo) e só depois disso a solicitação de admissão é liberada e gravada no ERP por web service. Três perfis de acesso (entrevistador, recrutamento e DP) aplicados no banco. Auditoria de segurança com nível de 95%."
      : "Candidates get a link on WhatsApp and send photos of their documents and bank details from their phone, on a page available in 5 languages. Photos are resized and encrypted on the device. HR checks each document (accepted, redo or not needed, always with a reason) and only then is the hiring request released and written to the ERP via web service. Three access profiles (interviewer, recruiting and HR) enforced in the database. Security audit scored at 95%.",
    tags: ["PostgreSQL (RLS)", "Supabase", "Python", "SOAP", "JavaScript", "Playwright", "LGPD"],
    images: ["/projects/admissao-digital/capa.jpg", "/projects/admissao-digital/tela-1.jpg", "/projects/admissao-digital/tela-2.jpg", "/projects/admissao-digital/tela-3.jpg", "/projects/admissao-digital/tela-4.jpg"]
  },
  {
    category: lang === 'pt' ? "Sistemas" : "Systems",
    title: lang === 'pt' ? "Quadro de Vagas" : "Headcount Planner",
    status: lang === 'pt' ? "Em produção" : "In production",
    description: lang === 'pt'
      ? "Abre e fecha vagas temporárias e efetivas no quadro de lotação do ERP sem entrar no ERP. O RH pode colar o e-mail do gestor e conferir o que foi entendido antes de gravar; a tela avisa quando o posto já está acima do quadro. Um serviço em Python grava mês a mês por web service, confere o que ficou gravado e manda o e-mail para quem pediu. Todo o histórico fica registrado, inclusive mudanças feitas direto no ERP. 48 testes E2E."
      : "Opens and closes temporary and permanent positions in the ERP headcount plan without opening the ERP. HR can paste the manager's email and review what was understood before saving; the screen warns when a post is already over headcount. A Python service writes month by month via web service, checks what was saved and emails the requester. Every change is logged, including changes made directly in the ERP. 48 E2E tests.",
    tags: ["PostgreSQL (RLS)", "Supabase", "Python", "SOAP", "E-mail HTML", "Playwright"],
    images: ["/projects/quadro-vagas/capa.jpg", "/projects/quadro-vagas/tela-1.jpg", "/projects/quadro-vagas/tela-2.jpg", "/projects/quadro-vagas/tela-3.jpg", "/projects/quadro-vagas/tela-4.jpg", "/projects/quadro-vagas/tela-5.jpg"]
  },
  {
    category: lang === 'pt' ? "Sistemas" : "Systems",
    title: "Férias & Coberturas",
    status: lang === 'pt' ? "Em desenvolvimento" : "In development",
    description: lang === 'pt'
      ? "Módulo de RH para três empresas: planejamento de férias, sugestão de cobertura por proximidade (geocodificação IBGE/ViaCEP), saldo de recesso calculado em Python e trava automática de demissão para quem está de férias ou cobrindo alguém, com aprovação via web service SOAP do ERP. LGPD por papel: o gestor não vê CID nem endereço."
      : "HR module for three companies: vacation planning, proximity-based coverage suggestions (IBGE/ViaCEP geocoding), Python-computed leave balances and an automatic dismissal lock for employees on vacation or covering someone, approved through the ERP's SOAP web service. Role-based LGPD: managers never see medical codes or addresses.",
    tags: ["Python", "pandas", "SOAP", "Oracle", "Supabase", "Geocodificação", "LGPD"],
    images: ["/projects/ferias-coberturas/capa.jpg", "/projects/ferias-coberturas/tela-1.jpg", "/projects/ferias-coberturas/tela-2.jpg", "/projects/ferias-coberturas/tela-3.jpg", "/projects/ferias-coberturas/tela-4.jpg", "/projects/ferias-coberturas/tela-5.jpg"]
  },
  {
    category: lang === 'pt' ? "Sistemas" : "Systems",
    title: lang === 'pt' ? "Documentos de Faturamento" : "Billing Documents",
    status: lang === 'pt' ? "Em desenvolvimento" : "In development",
    description: lang === 'pt'
      ? "Monta o pacote mensal de documentos de cada contrato de terceirização. Um serviço em Python lê a folha no ERP Oracle, gera os relatórios em PDF (empregados, cálculo, vale-transporte, vale-alimentação, admitidos e demitidos), lê e confere os anexos enviados (nota fiscal, certidões, cartão-ponto, retorno do banco) e entrega um zip na ordem que cada cliente pede. A assinatura só entra nos PDFs depois do aceite de um termo versionado, com hash. Auditoria de segurança com nível de 89%."
      : "Builds each outsourcing contract's monthly document package. A Python service reads payroll from the Oracle ERP, generates the PDF reports (employees, payroll, transit and meal vouchers, hires and terminations), reads and checks the uploaded attachments (invoice, certificates, timesheets, bank return file) and delivers a zip in the order each client requires. Signatures only go into the PDFs after a versioned, hashed terms acceptance. Security audit scored at 89%.",
    tags: ["Python", "Oracle", "reportlab", "pypdf", "Supabase", "PostgreSQL (RLS)", "Playwright"],
    images: ["/projects/faturamento/capa.jpg", "/projects/faturamento/tela-1.jpg", "/projects/faturamento/tela-2.jpg", "/projects/faturamento/tela-3.jpg", "/projects/faturamento/tela-4.jpg"]
  },
  {
    category: lang === 'pt' ? "Sistemas" : "Systems",
    title: lang === 'pt' ? "App de Campo (PWA)" : "Field App (PWA)",
    status: lang === 'pt' ? "Em homologação" : "In staging (UAT)",
    description: lang === 'pt'
      ? "App mobile para gestores registrarem, no local, serviços e necessidades fora do contrato, com texto rico e até 5 fotos comprimidas no celular. Fila de integração com reenvio e sync bidirecional Oracle ↔ Supabase a cada 30 min; RLS em todas as tabelas e regras (autoria, janela de edição de 2 h) impostas no banco. Arquitetura em camadas com troca de provedor por interface."
      : "Mobile app for managers to log on-site services and out-of-contract needs, with rich text and up to 5 photos compressed on the device. Integration queue with retries and bidirectional Oracle ↔ Supabase sync every 30 min; RLS on every table and rules (authorship, 2-hour edit window) enforced in the database. Layered architecture with swappable providers.",
    tags: ["Next.js", "TypeScript", "PWA", "Supabase", "Edge Functions", "Python", "Oracle"],
    image: "/projects/app-campo/capa.jpg"
  },
  {
    category: lang === 'pt' ? "Sistemas" : "Systems",
    title: lang === 'pt' ? "Sites Institucionais com Ouvidoria" : "Corporate Websites with Ombudsman",
    description: lang === 'pt'
      ? "Três sites institucionais de um grupo de serviços, com orçamento, contato, igualdade salarial e ouvidoria com canal anônimo e consulta de protocolo. API Node/Express + Nodemailer com contas SMTP separadas para a ouvidoria, reCAPTCHA e acessibilidade com VLibras."
      : "Three corporate websites for a services group, with quotes, contact, pay-equity pages and an ombudsman channel with anonymous reports and protocol tracking. Node/Express + Nodemailer API with separate SMTP accounts for the ombudsman, reCAPTCHA and VLibras accessibility.",
    tags: ["React", "Vite", "TypeScript", "Tailwind", "Node.js", "Express"],
    image: "/projects/sites-institucionais/capa.jpg"
  },
  {
    category: lang === 'pt' ? "Automação" : "Automation",
    title: lang === 'pt' ? "Engenharia de Agentes com Claude Code" : "Agent Engineering with Claude Code",
    status: lang === 'pt' ? "Em uso" : "In use",
    description: lang === 'pt'
      ? "Padrão reutilizável para desenvolver com IA sem perder qualidade: subagentes por complexidade (Haiku para busca, Sonnet para execução e validação, Opus para planejamento e revisão), skill de auditoria de segurança em 12 riscos com evidência real e skills de início e encerramento de projeto. Menos retrabalho e menos tokens."
      : "A reusable standard for AI-assisted development without losing quality: subagents by complexity (Haiku for search, Sonnet for execution and validation, Opus for planning and review), a 12-risk security audit skill backed by real evidence, and project kickoff/closing skills. Less rework, fewer tokens.",
    tags: ["Claude Code", "Claude Opus", "Sonnet", "Haiku", "MCP", "Skills", "Agentes de IA"],
    github: "https://github.com/Ygor-Silva/modelo-projeto-claude",
    image: "/projects/agentes-claude/capa.jpg"
  },
  {
    category: "Dashboards",
    title: lang === 'pt' ? "Pipeline de Dados Financeiro" : "Financial Data Pipeline",
    description: lang === 'pt'
      ? "Pipeline ETL em Python que carrega os arquivos de retorno bancário (CNAB240) no Oracle, com deduplicação em três camadas e conferência exata com os totais do arquivo. Alimenta a camada de dados do painel de KPIs financeiros (Looker Studio)."
      : "Python ETL pipeline that loads bank files (CNAB240) into Oracle, with three-layer deduplication and an exact check against the file totals. It feeds the data layer behind the financial KPI dashboard (Looker Studio).",
    tags: ["Python (Pandas)", "Oracle (PL/SQL)", "CNAB240", "ETL Batch", "Looker Studio"],
    github: "https://www.linkedin.com/in/ygor-silva-developer/",
    githubIcon: Linkedin,
    image: "/projects/pipeline-dados/capa.jpg"
  },
  {
    category: lang === 'pt' ? "Sistemas" : "Systems",
    title: "AuraDocs",
    description: lang === 'pt' 
      ? "Busca em manuais longos com resumo por IA (Gemini), para achar a resposta sem ler o documento inteiro."
      : "Search across long manuals with AI summaries (Gemini), so you find the answer without reading the whole document.",
    tags: ["Gemini", "Supabase", "TypeScript"],
    link: "https://docu-aura-spark.lovable.app",
    github: "https://docu-aura-spark.lovable.app",
    image: "/auradocs-preview-real.png"
  },
  {
    category: lang === 'pt' ? "Sistemas" : "Systems",
    title: "Registro de Atividades",
    description: lang === 'pt'
      ? "Sistema de registro e acompanhamento de atividades técnicas (ajustes em ERP, suporte de infraestrutura e automações) para um cliente corporativo, com geração automatizada de resumos semanais e mensais enviados à gestão."
      : "System for logging and tracking technical activities (ERP adjustments, infrastructure support, automations) for a corporate client, with automated weekly and monthly summary reports sent to management.",
    tags: ["React", "Supabase", "Vercel", "TypeScript", "Automação de Relatórios"],
    image: "/RegistroAtividades_preview.png"
  },
  {
    category: lang === 'pt' ? "Sistemas" : "Systems",
    title: "Kerdos",
    description: lang === 'pt'
      ? "Assistente financeiro pessoal: saldo, fluxo de caixa, conciliação e relatórios em uma tela."
      : "Personal finance assistant: balance, cash flow, reconciliation and reports on one screen.",
    tags: ["Next.js", "Tailwind CSS", "TypeScript"],
    github: "https://github.com/Ygor-Silva/kerdos__",
    image: "/Kerdos_preview.png"
  },
  {
    category: lang === 'pt' ? "Sistemas" : "Systems",
    title: "DivCom",
    description: lang === 'pt'
      ? "Para profissionais comissionados de salão de beleza: calcula as comissões e gera o relatório de faturamento."
      : "For commissioned beauty-salon professionals: calculates commissions and builds the billing report.",
    tags: ["Next.js", "PostgreSQL", "Auth", "Tailwind"],
    link: "https://divcom-101.vercel.app/login",
    github: "https://github.com/Ygor-Silva/DivCom",
    image: "/DivCom_preview.png"
  },
  {
    category: lang === 'pt' ? "Sistemas" : "Systems",
    title: "CondoFlow",
    description: lang === 'pt'
      ? "Gestão de condomínio sem papel: centraliza a operação e automatiza as rotinas administrativas."
      : "Paperless condo management: brings operations together and automates admin routines.",
    tags: ["React", "Firebase"],
    link: "https://condo-flow-eta.vercel.app",
    github: "https://github.com/Ygor-Silva/CondoFlow",
    image: "/CondoFlow_preview.png"
  },
  {
    category: lang === 'pt' ? "Sistemas" : "Systems",
    title: "NexoFin",
    description: lang === 'pt'
      ? "Painel financeiro que junta dados de várias fontes para acompanhar os principais indicadores."
      : "Finance dashboard that brings data from several sources together to track the key indicators.",
    tags: ["Node.js", "Auth", "Data Viz"],
    link: "https://nexo-fin.vercel.app/auth",
    github: "https://github.com/Ygor-Silva/NexoFin",
    image: "/NexoFin_preview.png"
  },
  {
    category: "Dashboards",
    title: "BI Operation Dashboard",
    description: lang === 'pt'
      ? "Painéis operacionais em Power BI que substituíram relatórios montados à mão, com os KPIs atualizados automaticamente."
      : "Power BI operational dashboards that replaced hand-built reports, with KPIs refreshed automatically.",
    tags: ["Power BI", "SQL", "DAX", "Python"],
    github: "https://www.linkedin.com/feed/update/urn:li:activity:7379670470251528192/",
    githubIcon: Linkedin,
    image: "/BI_preview.png"
  },
  {
    category: lang === 'pt' ? "Automação" : "Automation",
    title: lang === 'pt' ? "Bot Suporte N1/N2" : "L1/L2 Support Bot",
    description: lang === 'pt'
      ? "Robô no Teams que recebe e classifica os chamados antes do analista, reduzindo o tempo de espera (TME) e de solução (MTTR)."
      : "Teams bot that receives and classifies tickets before an analyst picks them up, cutting wait time (AHT) and resolution time (MTTR).",
    tags: ["Power Automate", "Teams API", "Python"],
    github: "https://www.linkedin.com/feed/update/urn:li:activity:7384978331571548160/",
    githubIcon: Linkedin,
    image: "/Bot_preview.png"
  },
  {
    category: "Dashboards",
    title: lang === 'pt' ? "Relatório Gerencial Servicedesk N1" : "L1 Servicedesk Managerial Report",
    description: lang === 'pt'
      ? "Análise anual da operação de service desk N1, com os dados extraídos do Jira pela API: produtividade e SLAs."
      : "Annual analysis of the L1 service desk, with data pulled from Jira through the API: productivity and SLAs.",
    tags: ["Jira API", "Data Analytics", "Dashboards", "JQL"],
    github: "https://www.linkedin.com/in/ygor-silva-developer/",
    githubIcon: Linkedin,
    images: [
      "/dash-gerencial/dash_1.png",
      "/dash-gerencial/dash_2.png",
      "/dash-gerencial/dash_3.png",
      "/dash-gerencial/dash_4.png",
      "/dash-gerencial/dash_5.png"
    ]
  },
  {
    category: "Dashboards",
    title: lang === 'pt' ? "Monitoramento SLA Teams (N1)" : "Teams SLA Monitoring (L1)",
    description: lang === 'pt'
      ? "Painel que acompanha o SLA dos chamados abertos pelo Microsoft Teams, com meta de resposta em menos de 1 h."
      : "Dashboard tracking the SLA of tickets opened through Microsoft Teams, targeting a response in under 1 hour.",
    tags: ["Jira", "MS Teams", "SLA"],
    github: "https://www.linkedin.com/in/ygor-silva-developer/",
    githubIcon: Linkedin,
    image: "/dash-teams/dash-teams.jpeg"
  },
  {
    category: "Dashboards",
    title: lang === 'pt' ? "Gestão de Saúde Operacional N1" : "L1 Operational Health Management",
    description: lang === 'pt'
      ? "Painel ligado ao Jira pela API (JQL), com ranking de chamados e filtros atualizados a cada 15 min."
      : "Dashboard connected to Jira through the API (JQL), with a ticket ranking and filters refreshed every 15 min.",
    tags: ["Jira API", "JQL"],
    github: "https://www.linkedin.com/in/ygor-silva-developer/",
    githubIcon: Linkedin,
    images: [
      "/dash-gestao/dash-gestao.jpeg",
      "/dash-gestao/dash-gestao-2.jpeg"
    ]
  }
];

const getTechStack = (lang: 'pt' | 'en') => [
  {
    category: lang === 'pt' ? "IA & LLMs" : "AI & LLMs",
    icon: Sparkles,
    color: "text-sky-400",
    skills: [
      { name: "Claude (Anthropic)", details: lang === 'pt' ? "Claude Code, Opus · Sonnet · Haiku, Subagentes, Skills, MCP" : "Claude Code, Opus · Sonnet · Haiku, Subagents, Skills, MCP" },
      { name: lang === 'pt' ? "Engenharia de Prompts" : "Prompt Engineering", details: lang === 'pt' ? "Few-Shot, CoT, System Prompts, Structured Outputs (JSON)" : "Few-Shot, CoT, System Prompts, Structured Outputs (JSON)" },
      { name: lang === 'pt' ? "Integração & APIs de LLMs" : "LLM APIs & Integration", details: lang === 'pt' ? "Anthropic API, Tool Use, Function Calling, Agentes Autônomos" : "Anthropic API, Tool Use, Function Calling, Autonomous Agents" },
      { name: lang === 'pt' ? "RAG & Automação Cognitiva" : "RAG & Cognitive Automation", details: lang === 'pt' ? "Embeddings, IA conectada a ERPs e automação de rotinas" : "Embeddings, AI connected to ERPs and workflow automation" }
    ]
  },
  {
    category: lang === 'pt' ? "ERP & Desenvolvimento" : "ERP & Development",
    icon: Terminal,
    color: "text-emerald-400",
    skills: [
      { name: "ERP Senior Sapiens", details: lang === 'pt' ? "LSP (Linguagem Senior), SGI, Regras de Negócio e Telas" : "LSP (Senior Language), SGI, Business Rules and UI" },
      { name: lang === 'pt' ? "Web Services & APIs" : "Web Services & APIs", details: lang === 'pt' ? "REST/SOAP, Webhooks, Middleware e Integrações ERP" : "REST/SOAP, Webhooks, Middleware and ERP Integrations" },
      { name: lang === 'pt' ? "Linux & Servidores" : "Linux & Servers", details: lang === 'pt' ? "Ubuntu/Debian, Shell/Bash Scripting, Cron, PDV Linux" : "Ubuntu/Debian, Shell/Bash Scripting, Cron, Linux POS" },
      { name: lang === 'pt' ? "Full-Stack & Ferramentas" : "Full-Stack & Tools", details: "Next.js 16, React 19, TypeScript, Tailwind, Node.js, Python, PWA" },
      { name: lang === 'pt' ? "Qualidade & DevOps" : "Quality & DevOps", details: "Playwright (E2E), Vitest, GitHub Actions, Docker, Vercel, IIS" }
    ]
  },
  {
    category: lang === 'pt' ? "Automação & RPA" : "Automation & RPA",
    icon: Workflow,
    color: "text-cyan-400",
    skills: [
      { name: "Python Automation", details: "Selenium, BeautifulSoup, PyAutoGUI, Requests, Headless" },
      { name: "Power Automate", details: lang === 'pt' ? "Desktop (RPA), Cloud Flows, Conectores e Gatilhos" : "Desktop (RPA), Cloud Flows, Connectors and Triggers" },
      { name: "N8N & Make", details: lang === 'pt' ? "Orquestração de Workflows, Webhooks, Integração Multi-Sistemas" : "Workflow Orchestration, Webhooks, Multi-System Integration" },
      { name: lang === 'pt' ? "Bots & Agentes de Suporte" : "Bots & Support Agents", details: lang === 'pt' ? "Teams API, Discord Bots, Triagem e Resolução N1/N2" : "Teams API, Discord Bots, L1/L2 Triage and Resolution" }
    ]
  },
  {
    category: lang === 'pt' ? "Dados & BI" : "Data & BI",
    icon: Database,
    color: "text-violet-400",
    skills: [
      { name: "Power BI", details: lang === 'pt' ? "DAX Avançado, Power Query, Modelagem Star Schema, Dashboards" : "Advanced DAX, Power Query, Star Schema Modeling, Dashboards" },
      { name: lang === 'pt' ? "SQL & Relacionais" : "SQL & Relational DBs", details: "Oracle PL/SQL, Microsoft SQL Server, PostgreSQL, MySQL" },
      { name: "PostgreSQL & Supabase", details: lang === 'pt' ? "RLS, RBAC, Multi-tenant, Migrations, Edge Functions, LGPD" : "RLS, RBAC, Multi-tenant, Migrations, Edge Functions, LGPD" },
      { name: "Python Data Stack", details: lang === 'pt' ? "Pandas, NumPy, Pipelines ETL e Limpeza de Dados" : "Pandas, NumPy, ETL Pipelines and Data Cleaning" },
      { name: lang === 'pt' ? "Gestão de SLAs & KPIs" : "SLA & KPI Management", details: lang === 'pt' ? "Monitoramento Operacional em Tempo Real, Análise de MTTR" : "Real-time Operational Monitoring, MTTR Analysis" }
    ]
  }
];

const emptySubscribe = () => () => {};

export default function Portfolio() {
  const [lang, setLang] = React.useState<'pt' | 'en'>('pt');
  const [currentExpPage, setCurrentExpPage] = React.useState(0);
  const [toastMsg, setToastMsg] = React.useState<string | null>(null);
  const [focusedProject, setFocusedProject] = React.useState<ProjectItem | null>(null);
  const [isResumeModalOpen, setIsResumeModalOpen] = React.useState(false);
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const isMounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  
  const t = translations[lang];
  
  const experiences = React.useMemo(() => getExperiences(lang), [lang]);
  const projects = React.useMemo(() => getProjects(lang), [lang]);
  const techStack = React.useMemo(() => getTechStack(lang), [lang]);

  const [activeCategory, setActiveCategory] = React.useState("Todos"); // Will update dynamically or keep track
  
  const experiencesPerPage = 2;
  const totalExpPages = Math.ceil(experiences.length / experiencesPerPage);
  
  const currentExperiences = experiences.slice(
    currentExpPage * experiencesPerPage, 
    (currentExpPage + 1) * experiencesPerPage
  );
  
  const categories = [t.projects.all, "Dashboards", lang === 'pt' ? "Automação" : "Automation", lang === 'pt' ? "Sistemas" : "Systems"];
  
  // Use a derived fallback for active category if it's the specific "All" label
  const currentActiveCategory = (activeCategory === "Todos" || activeCategory === "All" || activeCategory === t.projects.all) ? t.projects.all : activeCategory;

  const filteredProjects = currentActiveCategory === t.projects.all 
    ? projects 
    : projects.filter(p => p.category === currentActiveCategory);

  // Paginação dos projetos: 6 por página (3 colunas) no desktop, 4 no celular/tablet
  const [projPage, setProjPage] = React.useState(0);
  const [projPerPage, setProjPerPage] = React.useState(6);
  React.useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const upd = () => setProjPerPage(mq.matches ? 6 : 4);
    upd(); mq.addEventListener('change', upd);
    return () => mq.removeEventListener('change', upd);
  }, []);
  const totalProjPages = Math.max(1, Math.ceil(filteredProjects.length / projPerPage));
  const safeProjPage = Math.min(projPage, totalProjPages - 1);
  const pagedProjects = filteredProjects.slice(safeProjPage * projPerPage, (safeProjPage + 1) * projPerPage);
  const goProjPage = (n: number) => {
    setProjPage(Math.max(0, Math.min(totalProjPages - 1, n)));
    const el = document.getElementById('projects');
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const statsData = React.useMemo(() => {
    const systemsCategoryName = lang === 'pt' ? "Sistemas" : "Systems";
    const automationCategoryName = lang === 'pt' ? "Automação" : "Automation";
    const dashboardsCategoryName = "Dashboards";

    const systemsCount = projects.filter(p => p.category === systemsCategoryName).length;
    const dashboardsCount = projects.filter(p => p.category === dashboardsCategoryName).length;
    const automationCount = projects.filter(p => p.category === automationCategoryName).length;

    return [
      {
        key: 'systems',
        category: systemsCategoryName,
        count: systemsCount,
        filterCategory: systemsCategoryName,
        color: '#22d3ee', // cyan-400
        strokeColor: '#06b6d4',
        accentBg: 'bg-cyan-500/10',
        accentBorder: 'border-cyan-500/30',
        accentText: 'text-cyan-400',
        dotColor: 'bg-cyan-400',
        desc: lang === 'pt' ? 'Aplicações full-stack, ERPs e ferramentas SaaS' : 'Full-stack applications, ERPs and SaaS tools'
      },
      {
        key: 'dashboards',
        category: dashboardsCategoryName,
        count: dashboardsCount,
        filterCategory: dashboardsCategoryName,
        color: '#a855f7', // violet-500
        strokeColor: '#8b5cf6',
        accentBg: 'bg-violet-500/10',
        accentBorder: 'border-violet-500/30',
        accentText: 'text-violet-400',
        dotColor: 'bg-violet-400',
        desc: lang === 'pt' ? 'Relatórios gerenciais, KPIs e análises em tempo real' : 'Management reports, KPIs and real-time analytics'
      },
      {
        key: 'automation',
        category: automationCategoryName,
        count: automationCount,
        filterCategory: automationCategoryName,
        color: '#34d399', // emerald-400
        strokeColor: '#10b981',
        accentBg: 'bg-emerald-500/10',
        accentBorder: 'border-emerald-500/30',
        accentText: 'text-emerald-400',
        dotColor: 'bg-emerald-400',
        desc: lang === 'pt' ? 'Bots RPA, fluxos de integração e automação de triagem' : 'RPA bots, integration flows and triage automation'
      }
    ];
  }, [projects, lang]);

  const handleFilterCategory = (categoryToFilter: string) => {
    setActiveCategory(categoryToFilter);
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const [activeSector, setActiveSector] = React.useState('about');

  React.useEffect(() => {
    const sectionIds = ['about', 'experience', 'projects', 'project-statistics', 'skills', 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 280;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSector(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="bg-[#050505] min-h-screen text-stone-200 selection:bg-cyan-500/30 selection:text-cyan-200">
      <InteractiveBackground />
      {!focusedProject && <JarvisDataSpine lang={lang} activeSection={activeSector} />}

      {/* Focus Mode Overlay Component */}
      <ProjectFocusModal
        project={focusedProject}
        allProjects={projects}
        lang={lang}
        onClose={() => setFocusedProject(null)}
        onSelectProject={(p) => setFocusedProject(p)}
      />

      {/* Resume Download Modal with Real-time Notification Alert */}
      <ResumeDownloadModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
        lang={lang}
      />

      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            className="fixed top-20 left-1/2 z-[100] bg-stone-900 border border-cyan-500/30 text-stone-200 px-4 py-2 rounded-full text-xs font-mono shadow-2xl flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 px-4 md:px-8 py-3.5 flex justify-between items-center backdrop-blur-md bg-stone-950/80 border-b border-cyan-500/10">
        <a href="#" className="text-xl md:text-2xl font-black tracking-tighter text-white hover:opacity-90 transition-opacity">
          Y<span className="text-cyan-400">.</span>TEIXEIRA
        </a>
        <div className="flex items-center gap-3 lg:gap-6">
          <div className="hidden lg:flex gap-7 text-sm text-stone-400">
            <a href="#about" className="hover:text-cyan-400 transition-colors">{t.nav.about}</a>
            <a href="#experience" className="hover:text-cyan-400 transition-colors">{t.nav.experience}</a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors">{t.nav.projects}</a>
            <a href="#project-statistics" className="hover:text-cyan-400 transition-colors">{t.nav.stats}</a>
            <a href="#skills" className="hover:text-cyan-400 transition-colors">{t.nav.tech}</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">{t.nav.contact}</a>
          </div>
          <button
            onClick={() => setIsResumeModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-900/90 border border-cyan-500/30 text-stone-300 hover:text-cyan-300 hover:border-cyan-400 transition-all cursor-pointer text-sm font-medium"
          >
            <FileText className="w-3.5 h-3.5 text-cyan-400" />
            <span>{t.nav.resume}</span>
          </button>
          <button 
            onClick={() => {
              const nextLang = lang === 'pt' ? 'en' : 'pt';
              setLang(nextLang);
              setCurrentExpPage(0);
              setActiveCategory(translations[nextLang].projects.all);
              setToastMsg(nextLang === 'en' ? 'Language: English' : 'Idioma: Português');
              setTimeout(() => setToastMsg(null), 3000);
            }}
            className="flex items-center justify-center px-3 py-1.5 rounded-lg bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 hover:text-white hover:border-cyan-400 hover:bg-cyan-500/20 transition-all cursor-pointer text-sm font-semibold"
            aria-label={lang === 'pt' ? 'Mudar para inglês' : 'Switch to Portuguese'}
          >
            {t.nav.lang}
          </button>
          <button
            onClick={() => setIsMenuOpen(o => !o)}
            className="lg:hidden flex items-center justify-center w-9 h-9 rounded-lg border border-stone-700 text-stone-300 hover:text-white hover:border-cyan-400 transition-colors cursor-pointer"
            aria-label={t.nav.menu}
            aria-expanded={isMenuOpen}
            aria-controls="menu-mobile"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        {isMenuOpen && (
          <div id="menu-mobile" className="lg:hidden absolute top-full left-0 right-0 border-b border-stone-800 bg-stone-950/95 backdrop-blur-md px-4 py-3 grid grid-cols-2 gap-1">
            {[['#about', t.nav.about], ['#experience', t.nav.experience], ['#projects', t.nav.projects], ['#mapa-sistemas', lang === 'pt' ? 'Mapa 3D' : '3D map'], ['#skills', t.nav.tech], ['#contact', t.nav.contact]].map(([href, label]) => (
              <a key={href} href={href} onClick={() => setIsMenuOpen(false)} className="px-3 py-3 rounded-lg text-stone-300 hover:text-white hover:bg-stone-900 text-base">{label}</a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-28 md:pt-36 pb-24 md:pb-32 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 text-center md:text-left"
          >

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight leading-[0.95] mb-6 md:mb-8">
              Ygor <span className="text-cyan-400">Teixeira</span>
            </h1>
            <p className="text-lg md:text-2xl text-stone-300 max-w-2xl font-light leading-relaxed mx-auto md:mx-0">
              {t.hero.specialist} <span className="text-white font-normal">{t.hero.rpa}</span> {t.hero.and} <span className="text-white font-normal">{t.hero.dataInsight}</span>. {t.hero.description}
            </p>
            
            <div className="mt-10 md:mt-12 flex flex-col sm:flex-row flex-wrap gap-4 justify-center md:justify-start items-center">
              <a 
                href="#projects" 
                className="group w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-400 to-cyan-500 text-stone-950 font-bold px-8 py-4 rounded-xl hover:shadow-[0_0_25px_rgba(6,182,212,0.4)] transition-all text-sm cursor-pointer"
              >
                {t.hero.viewProjects}
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
              <button
                onClick={() => setIsResumeModalOpen(true)}
                className="group w-full sm:w-auto flex items-center justify-center gap-2 bg-stone-900/90 hover:bg-stone-850 text-stone-200 hover:text-white font-bold px-6 py-4 rounded-xl border border-stone-800 hover:border-cyan-400/50 hover:shadow-[0_0_20px_rgba(6,182,212,0.2)] transition-all text-sm cursor-pointer"
              >
                <FileText className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
                <span>{t.hero.downloadCv}</span>
              </button>
              <div className="flex gap-4 items-center pl-0 sm:pl-4 mt-4 sm:mt-0">
                <motion.a 
                  href="https://github.com/Ygor-Silva" 
                  target="_blank" 
                  whileTap={{ scale: 0.9, opacity: 0.8 }}
                  className="p-3.5 bg-stone-900/90 border border-stone-800 rounded-xl hover:border-cyan-400 hover:text-cyan-400 transition-all text-stone-400 hover:shadow-[0_0_15px_rgba(6,182,212,0.2)]"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-5 h-5" />
                </motion.a>
                <motion.a 
                  href="https://www.linkedin.com/in/ygor-silva-developer/" 
                  target="_blank" 
                  whileTap={{ scale: 0.9, opacity: 0.8 }}
                  className="p-3.5 bg-stone-900/90 border border-stone-800 rounded-xl hover:border-violet-400 hover:text-violet-400 transition-all text-stone-400 hover:shadow-[0_0_15px_rgba(168,85,247,0.2)]"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5" />
                </motion.a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative order-first md:order-none"
          >
            <ArcReactorFrame>
              <div className="w-40 h-40 sm:w-56 sm:h-56 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-cyan-400/40 p-2 bg-stone-950/90 shadow-2xl shadow-cyan-500/20 backdrop-blur-md relative z-10">
                <div className="w-full h-full rounded-full overflow-hidden relative">
                  <Image 
                    src="/ygor-perfil.jpg" 
                    alt="Ygor Teixeira" 
                    fill
                    priority
                    quality={100}
                    sizes="(max-width: 640px) 160px, (max-width: 768px) 224px, 320px"
                    className="object-cover transition-all duration-700 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-cyan-400/10 mix-blend-overlay pointer-events-none" />
                </div>
              </div>
            </ArcReactorFrame>
          </motion.div>
        </div>
      </section>

      {/* About Section - Contextual Narrative */}
      <motion.section 
        id="about" 
        className="py-24 px-6 bg-stone-950/50 scroll-mt-24"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="col-span-full">
            <SectionHeading icon={Cpu}>{t.about.title}</SectionHeading>
          </div>
          <div className="col-span-full md:col-span-1">
            <div className="space-y-6 text-stone-400 text-lg leading-relaxed">
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                {t.about.p1} <span className="text-white font-semibold">{t.about.p1_bold}</span>.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                {t.about.p2} <span className="text-white font-semibold">{t.about.p2_italic}</span>{t.about.p2_rest}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                {t.about.p3} <span className="text-white font-semibold">{t.about.p3_bold}</span>{t.about.p3_mid} <span className="text-white font-semibold">{t.about.p3_role}</span>{t.about.p3_rest}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                {t.about.p4} <span className="text-white font-semibold">{t.about.p4_bold}</span>{t.about.p4_rest}
              </motion.p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Card3D glowColor="cyan">
              <div className="p-6 md:p-8 flex flex-col items-center justify-center text-center">
                <span className="text-4xl font-black text-cyan-400 mb-2">4</span>
                <span className="text-sm text-stone-400">{t.about.stat1}</span>
              </div>
            </Card3D>
            <Card3D glowColor="cyan">
              <div className="p-6 md:p-8 flex flex-col items-center justify-center text-center">
                <span className="text-4xl font-black text-cyan-400 mb-2">3</span>
                <span className="text-sm text-stone-400">{t.about.stat2}</span>
              </div>
            </Card3D>
            <Card3D glowColor="cyan" className="col-span-2">
              <div className="p-6 md:p-8">
                <p className="text-white font-semibold mb-3">{t.about.howTitle}</p>
                <ul className="space-y-2">
                  {t.about.how.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-stone-300 leading-relaxed">
                      <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card3D>
          </div>
        </div>
      </motion.section>

      {/* Experience Section */}
      <motion.section 
        id="experience" 
        className="py-24 px-6 overflow-hidden scroll-mt-24"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="max-w-4xl mx-auto">
          <SectionHeading icon={Terminal}>{t.experience.title}</SectionHeading>
          
          <div className="min-h-[600px] transition-all duration-300">
            {currentExperiences.map((exp, index) => (
              <ExperienceItem 
                key={exp.company + index}
                period={exp.period}
                company={exp.company}
                role={exp.role}
                logo={exp.logo}
                description={exp.description}
                impact={exp.impact}
              />
            ))}
          </div>

          <div className="mt-12 flex flex-col md:flex-row justify-between items-center border-t border-stone-800 pt-8 gap-6">
            <div className="text-xs font-mono text-stone-500 uppercase tracking-[0.2em] flex items-center gap-4 order-2 md:order-1">
              <span className="w-8 h-px bg-stone-800" />
              {t.experience.page} {currentExpPage + 1} {t.experience.of} {totalExpPages}
              <span className="w-8 h-px bg-stone-800" />
            </div>
            <div className="flex gap-3 order-1 md:order-2">
              <button 
                onClick={() => setCurrentExpPage(p => Math.max(0, p - 1))}
                disabled={currentExpPage === 0}
                className="flex items-center gap-3 px-6 py-3 bg-stone-900 border border-stone-800 rounded-2xl hover:border-cyan-400 hover:bg-cyan-400/5 transition-all duration-300 disabled:opacity-20 disabled:cursor-not-allowed group active:scale-95"
              >
                <ArrowLeft className="w-5 h-5 text-white group-hover:text-cyan-400 group-hover:-translate-x-1 transition-transform" />
                <span className="text-xs font-bold uppercase tracking-widest text-stone-400 group-hover:text-white transition-colors">{t.experience.prev}</span>
              </button>
              <button 
                onClick={() => setCurrentExpPage(p => Math.min(totalExpPages - 1, p + 1))}
                disabled={currentExpPage === totalExpPages - 1}
                className="flex items-center gap-3 px-6 py-3 bg-stone-900 border border-stone-800 rounded-2xl hover:border-cyan-400 hover:bg-cyan-400/5 transition-all duration-300 disabled:opacity-20 disabled:cursor-not-allowed group active:scale-95"
              >
                <span className="text-xs font-bold uppercase tracking-widest text-stone-400 group-hover:text-white transition-colors">{t.experience.next}</span>
                <ArrowRight className="w-5 h-5 text-white group-hover:text-cyan-400 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Showcase 3D: telas reais (dados fictícios) com scroll em perspectiva */}
      <Showcase3D lang={lang} />

      {/* Projects Showcase */}
      <motion.section 
        id="projects" 
        className="py-24 px-6 bg-stone-950/20 scroll-mt-24"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <div className="flex-1">
              <SectionHeading icon={Layers}>{t.projects.title}</SectionHeading>
              <div className="flex flex-col gap-1 -mt-8">
                <p className="text-stone-400 text-base max-w-xl">
                  {t.projects.subtitle}
                </p>
                <p className="text-sm text-stone-500 flex items-start gap-1.5 leading-relaxed max-w-xl">
                  <span className="w-1 h-1 rounded-full bg-cyan-500/50 shrink-0 mt-2" />
                  {t.projects.note}
                </p>
              </div>
            </div>
            
            {/* Filter Bar */}
            <div className="flex overflow-x-auto no-scrollbar pb-1 md:pb-0 gap-2 bg-stone-900/50 p-1.5 rounded-2xl border border-stone-800 backdrop-blur-sm self-start max-w-full">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => { setActiveCategory(cat); setProjPage(0); }}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-500 relative whitespace-nowrap ${
                    currentActiveCategory === cat ? 'text-white' : 'text-stone-500 hover:text-stone-300'
                  }`}
                >
                  <span className="relative z-10">{cat}</span>
                  {currentActiveCategory === cat && (
                    <motion.div 
                      layoutId="activeFilter"
                      className="absolute inset-0 bg-cyan-500/20 border border-cyan-400/30 rounded-xl"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
          
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {pagedProjects.map((project) => (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 10 }}
                  transition={{ duration: 0.5, ease: "circOut" }}
                >
                  <ProjectCard 
                    {...project} 
                    lang={lang}
                    onOpenFocus={() => setFocusedProject(project)} 
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {totalProjPages > 1 && (
            <nav aria-label={lang === 'pt' ? 'Páginas de projetos' : 'Project pages'} className="mt-10 flex items-center justify-center gap-2">
              <button
                onClick={() => goProjPage(safeProjPage - 1)}
                disabled={safeProjPage === 0}
                aria-label={t.experience.prev}
                className="flex items-center justify-center w-11 h-11 rounded-xl bg-stone-900 border border-stone-800 text-stone-300 hover:border-cyan-400 hover:text-cyan-400 transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="hidden sm:flex items-center gap-2">
                {Array.from({ length: totalProjPages }, (_, i) => (
                  <button
                    key={i}
                    onClick={() => goProjPage(i)}
                    aria-current={i === safeProjPage ? 'page' : undefined}
                    aria-label={`${t.experience.page} ${i + 1}`}
                    className={`w-11 h-11 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${i === safeProjPage ? 'border-cyan-400 bg-cyan-500/10 text-white' : 'border-stone-800 bg-stone-900 text-stone-400 hover:border-cyan-500/50 hover:text-white'}`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
              <span className="sm:hidden min-w-24 text-center text-sm text-stone-400" aria-live="polite">
                {safeProjPage + 1} {t.experience.of} {totalProjPages}
              </span>
              <button
                onClick={() => goProjPage(safeProjPage + 1)}
                disabled={safeProjPage === totalProjPages - 1}
                aria-label={t.experience.next}
                className="flex items-center justify-center w-11 h-11 rounded-xl bg-stone-900 border border-stone-800 text-stone-300 hover:border-cyan-400 hover:text-cyan-400 transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </nav>
          )}
          <p className="mt-3 text-center text-xs text-stone-500">
            {lang === 'pt'
              ? `${filteredProjects.length === 0 ? 0 : safeProjPage * projPerPage + 1}–${safeProjPage * projPerPage + pagedProjects.length} de ${filteredProjects.length} projetos`
              : `${filteredProjects.length === 0 ? 0 : safeProjPage * projPerPage + 1}–${safeProjPage * projPerPage + pagedProjects.length} of ${filteredProjects.length} projects`}
          </p>

          {filteredProjects.length === 0 && (
            <div className="py-20 text-center text-stone-600 font-mono italic">
              {t.projects.empty}
            </div>
          )}
        </div>
      </motion.section>

      {/* Mapa 3D: como os sistemas se conectam (canvas próprio, sem biblioteca) */}
      <section id="mapa-sistemas" className="py-24 px-6 scroll-mt-24">
        <div className="max-w-6xl mx-auto">
          <SectionHeading icon={Network}>{t.map.title}</SectionHeading>
          <p className="text-stone-400 text-base max-w-3xl -mt-8 mb-8 leading-relaxed">{t.map.subtitle}</p>
          <MapaSistemas3D lang={lang} labels={t.map} />
        </div>
      </section>

      {/* Project Statistics Section */}
      <motion.section 
        id="project-statistics" 
        className="py-20 px-6 bg-stone-950/40 border-t border-b border-stone-800/40 scroll-mt-24"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <SectionHeading icon={BarChart2}>{t.stats.title}</SectionHeading>
              <p className="text-stone-400 text-base max-w-xl -mt-8">
                {t.stats.subtitle}
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-stone-500 bg-stone-900/60 px-3.5 py-2 rounded-xl border border-stone-800 self-start md:self-auto">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span>{t.stats.clickToFilter}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Chart Card */}
            <div 
              id="project-stats-chart-card"
              className="lg:col-span-7 bg-stone-900/40 border border-stone-800 rounded-2xl p-6 md:p-8 backdrop-blur-sm flex flex-col justify-between"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-stone-800/60">
                <div className="flex items-center gap-2.5">
                  <BarChart3 className="w-5 h-5 text-cyan-400" />
                  <span className="text-white text-sm font-semibold">
                    {t.stats.chartTitle}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-stone-400">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-cyan-400" />
                    {t.stats.systems}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-violet-400" />
                    {t.stats.dashboards}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    {t.stats.automation}
                  </span>
                </div>
              </div>

              {/* Chart container */}
              <div id="project-stats-recharts-wrapper" className="w-full h-[280px] md:h-[300px]">
                {isMounted ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart 
                      data={statsData} 
                      margin={{ top: 20, right: 15, left: -20, bottom: 5 }}
                      onClick={(state: any) => {
                        if (state && state.activePayload && state.activePayload.length) {
                          const clickedItem = state.activePayload[0].payload;
                          handleFilterCategory(clickedItem.filterCategory);
                        }
                      }}
                    >
                      <defs>
                        <linearGradient id="barGrad-systems" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.9} />
                          <stop offset="100%" stopColor="#0891b2" stopOpacity={0.4} />
                        </linearGradient>
                        <linearGradient id="barGrad-dashboards" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#c084fc" stopOpacity={0.9} />
                          <stop offset="100%" stopColor="#7c3aed" stopOpacity={0.4} />
                        </linearGradient>
                        <linearGradient id="barGrad-automation" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#34d399" stopOpacity={0.9} />
                          <stop offset="100%" stopColor="#059669" stopOpacity={0.4} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#262626" vertical={false} opacity={0.6} />
                      <XAxis 
                        dataKey="category" 
                        stroke="#737373" 
                        tickLine={false} 
                        axisLine={{ stroke: '#262626' }}
                        tick={{ fill: '#a8a29e', fontSize: 12, fontFamily: 'monospace' }}
                      />
                      <YAxis 
                        stroke="#737373" 
                        tickLine={false} 
                        axisLine={{ stroke: '#262626' }}
                        allowDecimals={false}
                        tick={{ fill: '#78716c', fontSize: 11, fontFamily: 'monospace' }}
                      />
                      <Tooltip 
                        content={<CustomStatsTooltip lang={lang} totalProjects={projects.length} />} 
                        cursor={{ fill: 'rgba(255, 255, 255, 0.04)', radius: 8 }} 
                      />
                      <Bar 
                        dataKey="count" 
                        radius={[8, 8, 0, 0]} 
                        maxBarSize={64}
                        animationDuration={1000}
                        className="cursor-pointer"
                      >
                        {statsData.map((entry, index) => (
                          <Cell 
                            key={`cell-${index}`} 
                            fill={`url(#barGrad-${entry.key})`}
                            stroke={entry.strokeColor}
                            strokeWidth={1}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-6 h-6 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                  </div>
                )}
              </div>

              <div className="mt-4 pt-3 border-t border-stone-800/60 flex items-center justify-between text-[11px] font-mono text-stone-500">
                <span>{t.stats.yAxisLabel}</span>
                <span className="text-cyan-400/80">{projects.length} {t.stats.totalDeliverables}</span>
              </div>
            </div>

            {/* KPI Cards Breakdown */}
            <div 
              id="project-stats-kpi-container"
              className="lg:col-span-5 flex flex-col justify-between gap-4"
            >
              {/* Total KPI */}
              <div 
                id="stat-card-total"
                onClick={() => handleFilterCategory(t.projects.all)}
                className="bg-stone-900/40 border border-stone-800 hover:border-cyan-400/40 rounded-2xl p-5 backdrop-blur-sm cursor-pointer transition-all duration-300 group"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-stone-500 block mb-1">
                      {t.stats.total}
                    </span>
                    <div className="text-3xl font-black text-white group-hover:text-cyan-400 transition-colors font-mono">
                      {projects.length}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center gap-1 text-xs font-mono text-cyan-400 bg-cyan-400/10 px-2.5 py-1 rounded-full border border-cyan-400/20">
                      100% {t.stats.share}
                    </span>
                    <p className="text-[11px] font-mono text-stone-500 mt-1">
                      {t.stats.allCategories}
                    </p>
                  </div>
                </div>
              </div>

              {/* 3 Categories KPI */}
              {statsData.map((item) => {
                const percentage = projects.length > 0 ? Math.round((item.count / projects.length) * 100) : 0;
                return (
                  <div 
                    key={item.key}
                    id={`stat-card-${item.key}`}
                    onClick={() => handleFilterCategory(item.filterCategory)}
                    className="bg-stone-900/40 border border-stone-800 hover:border-stone-700 rounded-2xl p-4 md:p-5 backdrop-blur-sm cursor-pointer transition-all duration-300 group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2.5">
                        <span className={`w-2.5 h-2.5 rounded-full ${item.dotColor}`} />
                        <h4 className="text-white font-bold text-sm group-hover:text-cyan-400 transition-colors">
                          {item.category}
                        </h4>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-black font-mono text-white group-hover:text-stone-200 transition-colors">
                          {item.count}
                        </span>
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${item.accentBg} ${item.accentText} border ${item.accentBorder}`}>
                          {percentage}%
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-xs text-stone-400 font-light leading-relaxed mb-3">
                      {item.desc}
                    </p>

                    {/* Mini progress bar */}
                    <div className="w-full h-1.5 bg-stone-800 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </motion.section>

      {/* Skills Radar */}
      <motion.section 
        id="skills" 
        className="py-24 px-6 scroll-mt-24"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="max-w-6xl mx-auto">
          <SectionHeading icon={Activity}>{t.skills.title}</SectionHeading>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {techStack.map((section, idx) => {
              const Icon = section.icon;
              return (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: idx * 0.15 }}
                >
                  <h3 className="text-white font-semibold text-base mb-6 flex items-center gap-3">
                    <motion.div 
                      className=""
                    >
                      <Icon className={`w-6 h-6 ${section.color}`} />
                    </motion.div>
                    {section.category}
                  </h3>
                  <ul className="space-y-4">
                    {section.skills.map((s, sIdx) => (
                      <motion.li 
                        key={s.name}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        whileHover={{ scale: 1.02, y: -2 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: idx * 0.1 + sIdx * 0.05 }}
                        className="flex flex-col gap-1.5 text-stone-400 bg-stone-900/40 p-4 rounded-xl border border-white/5 hover:border-cyan-500/20 hover:bg-stone-800/80 transition-all duration-300 cursor-pointer shadow-lg shadow-transparent hover:shadow-cyan-500/5 group"
                      >
                        <div className="flex justify-between items-center text-stone-200 font-bold text-sm group-hover:text-cyan-400 transition-colors">
                          {s.name}
                        </div>
                        <div className="text-sm text-stone-500 leading-relaxed group-hover:text-stone-300 transition-colors">
                          {s.details}
                        </div>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* Companies Logo Carousel / Trajectory Marquee */}
      <CompanyMarquee lang={lang} />

      {/* Footer / Contact */}
      <motion.footer 
        id="contact" 
        className="pt-28 pb-36 md:pb-28 px-6 border-t border-white/5 scroll-mt-24"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-cyan-950/40 border border-cyan-500/30 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.15)] mb-6">
              <Send className="w-6 h-6" />
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight">
              {t.contact.title}
            </h2>
            <p className="text-stone-400 text-lg">{t.contact.subtitle}</p>
            <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-12 mt-12">
              <button
                onClick={() => setIsResumeModalOpen(true)}
                className="flex items-center gap-3 text-stone-400 hover:text-white transition-colors group cursor-pointer"
              >
                <div className="p-4 bg-stone-900 rounded-full group-hover:bg-cyan-500/20 group-hover:text-cyan-400 transition-colors">
                  <FileText className="w-8 h-8" />
                </div>
                <div className="text-left">
                  <span className="text-xs block text-stone-500">
                    {lang === 'pt' ? 'Currículo' : 'Resume'}
                  </span>
                  <span className="text-lg font-semibold text-white group-hover:text-cyan-300 transition-colors">
                    {lang === 'pt' ? 'Baixar PDF' : 'Download PDF'}
                  </span>
                </div>
              </button>
              <motion.a 
                href="mailto:ygor-1996@hotmail.com" 
                whileTap={{ scale: 0.95, opacity: 0.9 }}
                className="flex items-center gap-3 text-stone-400 hover:text-white transition-colors group"
              >
                <div className="p-4 bg-stone-900 rounded-full group-hover:bg-cyan-500/20 transition-colors">
                  <Mail className="w-8 h-8" />
                </div>
                <div className="text-left">
                  <span className="text-xs block text-stone-500">{t.contact.email}</span>
                  <span className="text-lg">ygor-1996@hotmail.com</span>
                </div>
              </motion.a>
              <motion.a 
                href="https://www.linkedin.com/in/ygor-silva-developer/" 
                target="_blank" 
                whileTap={{ scale: 0.95, opacity: 0.9 }}
                className="flex items-center gap-3 text-stone-400 hover:text-white transition-colors group"
              >
                <div className="p-4 bg-stone-900 rounded-full group-hover:bg-violet-500/20 transition-colors">
                  <Linkedin className="w-8 h-8" />
                </div>
                <div className="text-left">
                  <span className="text-xs block text-stone-500">LinkedIn</span>
                  <span className="text-lg">/in/ygor-silva-developer</span>
                </div>
              </motion.a>
            </div>
          </motion.div>
          
          <div className="mt-32 text-sm text-stone-500">
            {t.contact.footer}
          </div>
        </div>
      </motion.footer>

      {!focusedProject && (
        <>
          <FloatingChat lang={lang} />
          <ScrollToTop />
        </>
      )}
    </main>
  );
}
