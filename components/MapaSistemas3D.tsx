'use client';

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

/**
 * Mapa 3D dos sistemas: o ERP no centro, os serviços numa órbita e os sistemas na órbita de fora.
 * Pontos correm pelas ligações (ciano lê, violeta grava no ERP). Canvas próprio, sem biblioteca:
 * monta a partir do centro, gira devagar, arrasta para girar e, ao escolher um sistema, gira até ele.
 * Com "reduzir movimento" fica parado e só redesenha quando algo muda.
 */

type Lang = 'pt' | 'en';
type Tipo = 'core' | 'infra' | 'app';
type No = {
  id: string; nome: string; tipo: Tipo; r: number; a: number; y: number; novo?: boolean; link?: string[];
  status: string; txt: string; kpi: [string, string][]; li: string[]; st: string[];
};
type Labels = { hint: string; read: string; write: string; isNew: string };

const getNos = (lang: Lang): No[] => {
  const pt = lang === 'pt';
  return [
    { id: 'erp', nome: 'ERP · Oracle', tipo: 'core', r: 0, a: 0, y: 0,
      status: pt ? 'Fonte de dados' : 'Data source',
      txt: pt ? 'Banco do ERP da empresa. Nenhum sistema web conecta nele: só os serviços em Python, com usuário somente leitura.'
        : "The company's ERP database. No web system connects to it: only the Python services, with a read-only user.",
      kpi: pt ? [['0', 'apps com acesso direto'], ['RO', 'somente leitura'], ['SOAP', 'única via de gravação']]
        : [['0', 'apps with direct access'], ['RO', 'read-only'], ['SOAP', 'only way to write']],
      li: pt ? ['Consultas confirmadas no próprio banco antes de virar regra', 'Gravação apenas por web service publicado no ERP']
        : ['Queries confirmed in the database before becoming a rule', 'Writes only through web services published in the ERP'],
      st: ['Oracle', 'PL/SQL', 'ERP Senior'] },
    { id: 'py', nome: pt ? 'Serviços Python' : 'Python services', tipo: 'infra', r: 1.15, a: 0.4, y: 0.55,
      status: pt ? 'Integração' : 'Integration',
      txt: pt ? 'Leem o ERP, montam os dados e publicam por fila no PostgreSQL. Também chamam os web services quando algo precisa voltar ao ERP.'
        : 'They read the ERP, shape the data and publish it to PostgreSQL through a queue. They also call the web services when something must go back to the ERP.',
      kpi: pt ? [['Fila', 'pedido e resposta'], ['Lotes', 'sem travar o ERP'], ['Log', 'de cada execução']]
        : [['Queue', 'request and reply'], ['Batches', 'without locking the ERP'], ['Log', 'for every run']],
      li: pt ? ['Modo de teste antes de ligar em produção', 'Testes automáticos antes de cada publicação']
        : ['Test mode before going live', 'Automated tests before every release'],
      st: ['Python', 'pandas', 'zeep (SOAP)'] },
    { id: 'pg', nome: 'PostgreSQL + RLS', tipo: 'infra', r: 1.15, a: 2.5, y: -0.5,
      status: pt ? 'Segurança no banco' : 'Database security',
      txt: pt ? 'Banco dos sistemas web. A permissão por área, empresa e papel fica no próprio banco (Row Level Security), não só na tela.'
        : "The web systems' database. Permissions by area, company and role live in the database itself (Row Level Security), not just on screen.",
      kpi: pt ? [['RLS', 'em todas as tabelas'], ['401', 'para quem não entrou'], ['100', 'migrations versionadas']]
        : [['RLS', 'on every table'], ['401', 'for anyone signed out'], ['100', 'versioned migrations']],
      li: pt ? ['Cada usuário vê só as empresas liberadas para ele', 'Auditoria de segurança antes de publicar']
        : ['Each user only sees the companies granted to them', 'Security audit before every release'],
      st: ['PostgreSQL', 'Supabase', 'RLS · RBAC'] },
    { id: 'ws', nome: 'Web services', tipo: 'infra', r: 1.15, a: 4.5, y: 0.15,
      status: pt ? 'Gravação no ERP' : 'ERP writes',
      txt: pt ? 'Portas publicadas no próprio ERP. É por elas, e só por elas, que os sistemas gravam: admissão, vagas e solicitações.'
        : 'Endpoints published inside the ERP. They are the only way the systems write: hiring, positions and requests.',
      kpi: pt ? [['3+', 'portas criadas'], ['HML', 'testado antes da produção'], ['E-mail', 'aviso padrão']]
        : [['3+', 'endpoints built'], ['UAT', 'tested before production'], ['Email', 'standard notice']],
      li: pt ? ['Nada de INSERT direto no ERP', 'Cada gravação é conferida depois']
        : ['No direct INSERT into the ERP', 'Every write is checked afterwards'],
      st: ['SOAP', 'LSP', 'Web services'] },
    { id: 'portal', nome: pt ? 'Portal de Relatórios' : 'Reporting Portal', tipo: 'app', r: 2.35, a: 0, y: 0.25, link: ['pg'],
      status: pt ? 'Em produção' : 'In production',
      txt: pt ? 'Login único para RH, Financeiro, Operações e TI. Cada relatório lê o PostgreSQL com a permissão do papel do usuário.'
        : "Single sign-on for HR, Finance, Operations and IT. Each report reads PostgreSQL with the user's role permissions.",
      kpi: pt ? [['4', 'áreas atendidas'], ['14', 'relatórios'], ['390 px', 'testado no celular']]
        : [['4', 'areas served'], ['14', 'reports'], ['390 px', 'tested on mobile']],
      li: pt ? ['Períodos de férias, afastamentos, holerites e remessa bancária', 'Testes E2E em cada relatório']
        : ['Vacation periods, leave, payslips and bank remittance', 'E2E tests for every report'],
      st: ['PostgreSQL', 'Python', 'Playwright'] },
    { id: 'ferias', nome: pt ? 'Férias & Coberturas' : 'Vacation & Coverage', tipo: 'app', r: 2.35, a: 0.9, y: -0.35, link: ['pg', 'ws'],
      status: pt ? 'Em desenvolvimento' : 'In development',
      txt: pt ? 'Planejamento de férias, sugestão de cobertura por proximidade e trava de demissão de quem está de férias.'
        : 'Vacation planning, proximity-based coverage suggestions and a dismissal lock for people on vacation.',
      kpi: pt ? [['3', 'empresas'], ['Auto', 'trava de demissão'], ['Mapa', 'cobertura por distância']]
        : [['3', 'companies'], ['Auto', 'dismissal lock'], ['Map', 'coverage by distance']],
      li: pt ? ['Excel do planejamento com o filtro da tela', 'Pedido do gestor vai ao RH quando trava']
        : ['Planning export to Excel with the on-screen filter', "The manager's request goes to HR when locked"],
      st: ['Python', 'SOAP', pt ? 'Geocodificação' : 'Geocoding'] },
    { id: 'fat', nome: pt ? 'Documentos de Faturamento' : 'Billing Documents', tipo: 'app', r: 2.35, a: 1.8, y: 0.4, link: ['pg'],
      status: pt ? 'Em desenvolvimento' : 'In development',
      txt: pt ? 'Pacote mensal de cada contrato gerado a partir do ERP: relatórios em PDF, conferência e comprovantes juntos.'
        : "Each contract's monthly package built from the ERP: PDF reports, checks and receipts together.",
      kpi: pt ? [['5', 'relatórios em PDF'], ['89%', 'nível de segurança'], ['24 h', 'pacote disponível']]
        : [['5', 'PDF reports'], ['89%', 'security score'], ['24 h', 'package available']],
      li: pt ? ['Comparação com os PDFs do próprio ERP', 'Quem entrou e saiu no mês na conferência']
        : ["Compared against the ERP's own PDFs", "Month's hires and exits in the check"],
      st: ['reportlab', 'pypdf', 'PostgreSQL'] },
    { id: 'adm', nome: pt ? 'Admissão Digital' : 'Digital Hiring', tipo: 'app', novo: true, r: 2.35, a: 2.75, y: -0.2, link: ['pg', 'ws'],
      status: pt ? 'Novo · em produção' : 'New · in production',
      txt: pt ? 'O candidato manda os documentos pelo celular, o DP confere um por um e só então a solicitação de admissão segue para o ERP.'
        : 'Candidates send documents from their phone, HR checks each one and only then does the hiring request go to the ERP.',
      kpi: pt ? [['5', 'idiomas na página'], ['3', 'perfis de acesso'], ['95%', 'auditoria']]
        : [['5', 'page languages'], ['3', 'access profiles'], ['95%', 'audit score']],
      li: pt ? ['Fotos reduzidas e cifradas no próprio celular', 'Aceito ou refazer, sempre com motivo', 'Pasta digital do colaborador criada sozinha (em teste)']
        : ['Photos resized and encrypted on the phone', 'Accepted or redo, always with a reason', 'Employee digital folder created automatically (in testing)'],
      st: ['PostgreSQL + RLS', 'Python', 'SOAP', 'Playwright'] },
    { id: 'vagas', nome: pt ? 'Quadro de Vagas' : 'Headcount Planner', tipo: 'app', novo: true, r: 2.35, a: 3.65, y: 0.35, link: ['pg', 'ws'],
      status: pt ? 'Novo · em produção' : 'New · in production',
      txt: pt ? 'Abre e fecha vagas temporárias e efetivas no ERP pela Central, avisa quem pediu por e-mail e guarda o histórico de cada vaga.'
        : 'Opens and closes temporary and permanent positions in the ERP, emails the requester and keeps the history of each position.',
      kpi: pt ? [['48', 'testes E2E'], ['Mês a mês', 'gravado e conferido'], ['Aviso', 'posto acima do quadro']]
        : [['48', 'E2E tests'], ['Monthly', 'written and checked'], ['Alert', 'post over headcount']],
      li: pt ? ['Cola o e-mail do gestor e confere antes de gravar', 'Mudança feita direto no ERP aparece no histórico']
        : ["Paste the manager's email and review before saving", 'Changes made directly in the ERP show up in the history'],
      st: ['PostgreSQL', 'Python', 'SOAP', pt ? 'E-mail HTML' : 'HTML email'] },
    { id: 'campo', nome: pt ? 'App de Campo' : 'Field App', tipo: 'app', r: 2.35, a: 4.55, y: -0.3, link: ['pg'],
      status: pt ? 'Em homologação' : 'In staging (UAT)',
      txt: pt ? 'PWA para registrar ações em campo com fotos, com envio ao ERP pela fila de integração.'
        : 'PWA to log field work with photos, sent to the ERP through the integration queue.',
      kpi: pt ? [['30 min', 'ciclo de sync'], ['5', 'fotos por registro'], ['2 h', 'janela de edição']]
        : [['30 min', 'sync cycle'], ['5', 'photos per entry'], ['2 h', 'edit window']],
      li: pt ? ['Funciona como app no celular', 'Fila de integração nos dois sentidos'] : ['Works as an app on the phone', 'Two-way integration queue'],
      st: ['Next.js', 'PWA', 'Edge Functions'] },
    { id: 'rodaz', nome: pt ? 'Rodaz · SaaS de frotas' : 'Rodaz · fleet SaaS', tipo: 'app', r: 2.35, a: 5.45, y: 0.2, link: ['pg'],
      status: pt ? 'Em homologação' : 'In staging (UAT)',
      txt: pt ? 'Produto próprio, white-label e multi-tenant: cada cliente isolado no banco. Não depende do ERP.'
        : 'Own product, white-label and multi-tenant: each client isolated in the database. Independent of the ERP.',
      kpi: pt ? [['109', 'testes'], ['6', 'papéis'], ['90%', 'segurança']] : [['109', 'tests'], ['6', 'roles'], ['90%', 'security']],
      li: pt ? ['CI no GitHub Actions e Docker', 'Marca do cliente configurável, sem código'] : ['CI on GitHub Actions and Docker', 'Client branding without code'],
      st: ['Next.js 16', 'PostgreSQL + RLS', 'Vitest'] }
  ];
};

const COR: Record<Tipo, string> = { core: '34,211,238', infra: '167,139,250', app: '148,197,255' };

export default function MapaSistemas3D({ lang, labels }: { lang: Lang; labels: Labels }) {
  const nos = React.useMemo(() => getNos(lang), [lang]);
  const [sel, setSel] = React.useState('adm');
  const stageRef = React.useRef<HTMLDivElement>(null);
  const cvRef = React.useRef<HTMLCanvasElement>(null);
  const api = React.useRef<{ escolher: (id: string) => void; redesenhar: () => void } | null>(null);
  const selRef = React.useRef(sel);

  React.useEffect(() => {
    const stage = stageRef.current, cv = cvRef.current;
    if (!stage || !cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const reduz = window.matchMedia('(prefers-reduced-motion: reduce)');
    const by: Record<string, No & { x: number; z: number; p?: { x: number; y: number; k: number; z: number } }> = {};
    nos.forEach(n => { by[n.id] = { ...n, x: Math.cos(n.a) * n.r, z: Math.sin(n.a) * n.r }; });
    const lista = Object.values(by);
    const E: [string, string, 'r' | 'w'][] = [['erp', 'py', 'r'], ['py', 'pg', 'r'], ['py', 'ws', 'w'], ['ws', 'erp', 'w']];
    nos.forEach(n => n.link?.forEach(l => E.push([l, n.id, l === 'ws' ? 'w' : 'r'])));
    const pacotes = E.map((e, i) => ({ e, t: (i * 0.37) % 1, sp: 0.16 + ((i * 7) % 5) * 0.03 }));
    let W = 0, H = 0, yaw = 0.5, pitch = -0.42, vel = 0, intro = reduz.matches ? 1 : 0, alvo: number | null = null;
    let hover: string | null = null, raf = 0, last = 0;
    let drag: { x: number; y: number; ox: number; px: number; py: number; id: number } | null = null;

    const proj = (x: number, y: number, z: number) => {
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      const x1 = x * cy - z * sy, z1 = x * sy + z * cy, y1 = y * cp - z1 * sp, z2 = y * sp + z1 * cp;
      const e = 1 - Math.pow(1 - intro, 3), s = Math.min(W, H) * (W < 520 ? 0.15 : 0.18) * (0.35 + 0.65 * e), f = 4.2 / (4.2 + z2);
      return { x: W / 2 + x1 * s * f, y: H / 2 - y1 * s * f - H * 0.06, k: f, z: z2 };
    };
    const cor = (n: No) => (n.novo ? '52,211,153' : COR[n.tipo]);

    const desenhar = () => {
      ctx.clearRect(0, 0, W, H);
      lista.forEach(n => { n.p = proj(n.x, n.y, n.z); });
      ctx.setLineDash([3, 6]);
      [1.15, 2.35].forEach(r => {
        ctx.beginPath();
        for (let i = 0; i <= 64; i++) { const a = (i / 64) * Math.PI * 2, p = proj(Math.cos(a) * r, 0, Math.sin(a) * r); if (i) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); }
        ctx.strokeStyle = 'rgba(148,163,184,.12)'; ctx.lineWidth = 1; ctx.stroke();
      });
      ctx.setLineDash([]);
      const s = selRef.current;
      E.forEach(([a, b, t]) => {
        const A = by[a].p!, B = by[b].p!, on = s === a || s === b || hover === a || hover === b;
        ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y);
        ctx.strokeStyle = t === 'w' ? `rgba(167,139,250,${on ? 0.7 : 0.22})` : `rgba(34,211,238,${on ? 0.7 : 0.2})`;
        ctx.lineWidth = on ? 1.8 : 1; ctx.stroke();
      });
      pacotes.forEach(pk => {
        const [a, b, t] = pk.e, A = by[a], B = by[b];
        const p = proj(A.x + (B.x - A.x) * pk.t, A.y + (B.y - A.y) * pk.t, A.z + (B.z - A.z) * pk.t);
        ctx.beginPath(); ctx.arc(p.x, p.y, 2.4 * p.k, 0, 7); ctx.fillStyle = t === 'w' ? '#c4b5fd' : '#67e8f9'; ctx.fill();
      });
      [...lista].sort((a, b) => b.p!.z - a.p!.z).forEach(n => {
        const p = n.p!, c = cor(n), R = (n.tipo === 'core' ? 17 : n.tipo === 'infra' ? 11 : 9) * p.k, act = s === n.id || hover === n.id;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, R * 3.2);
        g.addColorStop(0, `rgba(${c},${act ? 0.45 : 0.22})`); g.addColorStop(1, `rgba(${c},0)`);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, R * 3.2, 0, 7); ctx.fill();
        ctx.beginPath(); ctx.arc(p.x, p.y, R, 0, 7); ctx.fillStyle = `rgba(${c},${Math.max(0.2, 0.05 + 0.5 * p.k)})`; ctx.fill();
        ctx.lineWidth = act ? 2.5 : 1.2; ctx.strokeStyle = `rgba(${c},.95)`; ctx.stroke();
        if (act) { ctx.beginPath(); ctx.arc(p.x, p.y, R + 6, 0, 7); ctx.strokeStyle = `rgba(${c},.5)`; ctx.lineWidth = 1; ctx.stroke(); }
        const longe = (p.z > 0.9 || (W < 520 && n.tipo === 'app')) && !act && n.tipo !== 'core';
        if (longe) return;
        const fs = Math.min(15, Math.max(12, Math.round((W < 520 ? 11.5 : 13) * p.k)));
        ctx.font = `${n.tipo === 'app' ? 500 : 700} ${fs}px Inter, system-ui, sans-serif`; ctx.textAlign = 'center';
        const lb = W < 520 && n.tipo === 'app' ? n.nome.split(' · ')[0] : n.nome;
        const hw = ctx.measureText(lb).width / 2 + 10, lx = Math.max(hw, Math.min(W - hw, p.x)), ty0 = p.y + R + fs + 4, ty = ty0 > H - 34 ? p.y - R - 8 : ty0;
        ctx.globalAlpha = Math.min(1, 0.45 + (0.6 * (p.k - 0.6)) / 0.6);
        ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(6,9,12,.9)'; ctx.strokeText(lb, lx, ty);
        ctx.fillStyle = n.novo ? '#6ee7b7' : '#e2e8f0'; ctx.fillText(lb, lx, ty); ctx.globalAlpha = 1;
      });
    };

    const medir = () => {
      const r = stage.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height; cv.width = Math.round(W * d); cv.height = Math.round(H * d);
      ctx.setTransform(d, 0, 0, d, 0, 0); desenhar();
    };
    const loop = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000 || 0); last = t;
      intro = Math.min(1, intro + dt / 1.6);
      if (alvo !== null && !drag) {
        const d = (((alvo - yaw) % (2 * Math.PI)) + 3 * Math.PI) % (2 * Math.PI) - Math.PI;
        yaw += d * Math.min(1, dt * 3.2); if (Math.abs(d) < 0.002) alvo = null;
      } else if (!drag) { yaw += dt * 0.12 + vel; vel *= 0.94; }
      pacotes.forEach(pk => { pk.t += dt * pk.sp; if (pk.t > 1) pk.t -= 1; });
      desenhar(); raf = requestAnimationFrame(loop);
    };
    let visivel = true;
    const iniciar = () => {
      cancelAnimationFrame(raf);
      if (reduz.matches) intro = 1;
      if (reduz.matches || document.hidden || !visivel) desenhar();
      else { last = performance.now(); raf = requestAnimationFrame(loop); }
    };
    const pick = (x: number, y: number) => {
      let best: string | null = null, bd = 1e9;
      lista.forEach(n => { const p = n.p!; const d = Math.hypot(p.x - x, p.y - y), R = (n.tipo === 'core' ? 17 : 12) * p.k + 10; if (d < R && p.z < bd) { best = n.id; bd = p.z; } });
      return best;
    };
    const escolher = (id: string) => {
      const n = by[id]; selRef.current = id;
      if (n && n.r) { alvo = -Math.PI / 2 - n.a; if (reduz.matches) { yaw = alvo; alvo = null; } }
      if (reduz.matches) desenhar();
    };
    api.current = { escolher, redesenhar: desenhar };

    const onDown = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      drag = { x: e.clientX, y: e.clientY, ox: e.clientX, px: e.clientX - r.left, py: e.clientY - r.top, id: e.pointerId };
      stage.style.cursor = 'grabbing';
    };
    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      if (drag && e.pointerId === drag.id) {
        const dx = e.clientX - drag.x; yaw += dx * 0.006; vel = dx * 0.0004; alvo = null;
        if (e.pointerType === 'mouse') pitch = Math.max(-1.1, Math.min(-0.1, pitch + (e.clientY - drag.y) * 0.004));
        drag.x = e.clientX; drag.y = e.clientY; if (reduz.matches) desenhar(); return;
      }
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) { if (hover) { hover = null; stage.style.cursor = ''; } return; }
      const h = pick(e.clientX - r.left, e.clientY - r.top);
      if (h !== hover) { hover = h; stage.style.cursor = h ? 'pointer' : 'grab'; if (reduz.matches) desenhar(); }
    };
    const onUp = (e: PointerEvent) => {
      if (!drag) return;
      const moved = Math.abs(e.clientX - drag.ox) > 5; stage.style.cursor = '';
      if (!moved) { const id = pick(drag.px, drag.py); if (id) setSel(id); }
      drag = null;
    };
    const io = new IntersectionObserver(([en]) => { visivel = en.isIntersecting; iniciar(); });
    const ro = new ResizeObserver(medir);
    ro.observe(stage); io.observe(stage);
    stage.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);
    document.addEventListener('visibilitychange', iniciar);
    reduz.addEventListener?.('change', iniciar);
    escolher(selRef.current); medir(); iniciar();
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      stage.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('visibilitychange', iniciar);
      reduz.removeEventListener?.('change', iniciar);
      api.current = null;
    };
  }, [nos]);

  React.useEffect(() => { selRef.current = sel; api.current?.escolher(sel); }, [sel]);

  const n = nos.find(x => x.id === sel) ?? nos[0];
  const mover = (dir: number) => { const i = nos.findIndex(x => x.id === sel); setSel(nos[(i + dir + nos.length) % nos.length].id); };

  return (
    <div>
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] gap-5">
        <div
          ref={stageRef}
          role="img"
          aria-label={lang === 'pt' ? 'Mapa 3D dos sistemas e das ligações entre eles' : '3D map of the systems and how they connect'}
          className="relative min-h-[400px] sm:min-h-[440px] lg:min-h-[520px] rounded-2xl border border-stone-800 overflow-hidden cursor-grab select-none"
          style={{ touchAction: 'pan-y', background: 'radial-gradient(520px 360px at 50% 48%, rgba(34,211,238,.10), transparent 70%), #06090c' }}
        >
          <canvas ref={cvRef} className="absolute inset-0 w-full h-full block" />
          <span className="hidden sm:block absolute right-4 top-3 text-xs text-stone-500 pointer-events-none">{labels.hint}</span>
          <div className="absolute left-4 bottom-3 flex flex-wrap gap-4 text-xs text-stone-400 pointer-events-none">
            <span className="flex items-center gap-1.5"><i className="inline-block w-4 h-[3px] rounded bg-cyan-400" />{labels.read}</span>
            <span className="flex items-center gap-1.5"><i className="inline-block w-4 h-[3px] rounded bg-violet-400" />{labels.write}</span>
            <span className="flex items-center gap-1.5"><i className="inline-block w-4 h-[3px] rounded bg-emerald-400" />{labels.isNew}</span>
          </div>
        </div>

        <div className="rounded-2xl border border-stone-800 bg-stone-950/80 p-6 min-h-[360px]" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={n.id + lang}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
              className="flex flex-col gap-4"
            >
              <span className={`self-start text-xs rounded-full px-3 py-1 border ${n.novo ? 'border-emerald-500/40 text-emerald-300' : 'border-cyan-500/35 text-cyan-300'}`}>{n.status}</span>
              <h3 className="text-2xl font-bold tracking-tight text-white">{n.nome}</h3>
              <p className="text-stone-300 leading-relaxed">{n.txt}</p>
              <div className="grid grid-cols-3 gap-2">
                {n.kpi.map(([v, l]) => (
                  <div key={l} className="rounded-xl border border-stone-800 bg-stone-900/60 p-3 min-w-0">
                    <b className="block text-lg sm:text-xl text-cyan-400 leading-tight whitespace-nowrap">{v}</b>
                    <span className="text-xs text-stone-400">{l}</span>
                  </div>
                ))}
              </div>
              <ul className="list-disc pl-5 text-sm text-stone-300 space-y-1">{n.li.map(x => <li key={x}>{x}</li>)}</ul>
              <div className="flex flex-wrap gap-1.5">
                {n.st.map(x => <span key={x} className="text-xs font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 rounded-md px-2 py-0.5">{x}</span>)}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div
        className="flex flex-wrap gap-2 mt-4"
        role="group"
        aria-label={lang === 'pt' ? 'Escolher sistema' : 'Choose a system'}
        onKeyDown={e => { if (e.key === 'ArrowRight') { e.preventDefault(); mover(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); mover(-1); } }}
      >
        {nos.map(x => (
          <button
            key={x.id}
            type="button"
            onClick={() => setSel(x.id)}
            aria-pressed={x.id === sel}
            className={`text-sm rounded-full border px-3.5 py-2 min-h-10 transition-colors cursor-pointer ${x.id === sel ? 'border-cyan-400 bg-cyan-500/10 text-white' : 'border-stone-800 bg-stone-900/60 text-stone-300 hover:border-cyan-500/50'}`}
          >
            {x.nome}{x.novo && <span className="ml-1.5 text-xs text-emerald-400">{labels.isNew}</span>}
          </button>
        ))}
      </div>
    </div>
  );
}
