// Partes comuns às 6 páginas: dados da clínica, cores/fontes do Tailwind, topo e rodapé.
// Carregar logo depois do Tailwind (no <head>) e chamar montaPagina() no fim do <body>.

// ===== Dados da clínica: trocar aqui para cada cliente =====
const CLINICA = {
  nome: 'Alinha',
  nomeCompleto: 'Alinha Fisioterapia',
  cidade: 'Goiânia', uf: 'GO', bairro: 'Setor Bueno',
  endereco: 'Av. Fictícia, 500, sala 302',
  telefone: '(62) 3000-0000',
  whatsapp: '5562900000000',               // só números, com 55 e DDD
  email: 'contato@alinha.exemplo',
  responsavel: 'Dra. Laura Mendes',
  crefito: 'CREFITO-11 000000-F (fictício)',
  horarioSemana: 'Seg a qui · 7h30 às 19h30',
  horarioSexta: 'Sex · 8h às 16h30',
  convenios: ['Seu convênio aqui', 'Convênio 2', 'Convênio 3', 'Convênio 4'],
};
// Também trocar à mão: <title> e meta description de cada página, e as fotos.

tailwind.config = {
  theme: {
    extend: {
      colors: {
        verde: '#3F766E', 'verde-escuro': '#2C5852', menta: '#D6E8E0', 'menta-clara': '#E9F2ED',
        creme: '#F1EFEA', fundo: '#FBFBF8', tinta: '#1E2422', cinza: '#56605D', amarelo: '#F3DC6B', oliva: '#6F7232',
      },
      fontFamily: {
        serif: ['Newsreader', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
    },
  },
};

const MENU = [
  ['index.html', 'Início'],
  ['sobre.html', 'Sobre'],
  ['servicos.html', 'Serviços'],
  ['condicoes.html', 'O que tratamos'],
  ['pacientes.html', 'Fichas do paciente'],
  ['contato.html', 'Contato'],
];

const linkWhats = texto => `https://wa.me/${CLINICA.whatsapp}${texto ? `?text=${encodeURIComponent(texto)}` : ''}`;
const telLink = () => `tel:+${CLINICA.whatsapp}`;

const ICONE = {
  // marca: três vértebras alinhadas
  logo: '<svg aria-hidden="true" width="26" height="26" viewBox="0 0 26 26"><rect x="7" y="2" width="12" height="6" rx="3" fill="currentColor"/><rect x="7" y="10" width="12" height="6" rx="3" fill="currentColor" opacity=".75"/><rect x="7" y="18" width="12" height="6" rx="3" fill="currentColor" opacity=".5"/></svg>',
  mais: '<svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12"><path d="M6 1.5v9M1.5 6h9" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
  fone: '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"/></svg>',
  seta: '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 11l8-8M5 3h6v6"/></svg>',
};

function montaTopo() {
  const aqui = location.pathname.split('/').pop() || 'index.html';
  const itens = MENU.map(([href, nome]) =>
    `<a href="${href}" class="px-2.5 min-h-[44px] inline-flex items-center hover:text-verde ${href === aqui ? 'text-verde underline underline-offset-[6px] decoration-2' : ''}" ${href === aqui ? 'aria-current="page"' : ''}>${nome}</a>`).join('');
  return `
  <a href="#conteudo" class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 bg-verde text-white px-4 py-3 rounded-full">Pular para o conteúdo</a>
  <header class="relative z-40 bg-fundo">
    <div class="mx-auto max-w-[1200px] px-5 h-[72px] flex items-center gap-4">
      <a href="index.html" class="flex items-center gap-2 text-verde min-h-[44px]" aria-label="${CLINICA.nomeCompleto}, página inicial">${ICONE.logo}<span class="font-serif text-[22px] text-tinta">${CLINICA.nome}</span></a>
      <nav class="hidden lg:flex mx-auto text-[14px] font-medium text-tinta" aria-label="Principal">${itens}</nav>
      <a href="${telLink()}" class="hidden xl:inline-flex items-center gap-2 text-[14px] font-semibold min-h-[44px]"><span class="w-9 h-9 rounded-full bg-creme grid place-items-center text-verde">${ICONE.fone}</span>${CLINICA.telefone}</a>
      <a href="${linkWhats('Olá! Quero agendar uma avaliação.')}" target="_blank" rel="noopener noreferrer" class="ml-auto lg:ml-0 inline-flex items-center gap-2 bg-menta text-verde-escuro font-semibold text-[14px] rounded-full pl-2 pr-5 min-h-[44px] hover:bg-verde hover:text-white transition-colors"><span class="w-7 h-7 rounded-full bg-white grid place-items-center text-verde">${ICONE.mais}</span>Agendar</a>
      <button type="button" class="lg:hidden w-11 h-11 grid place-items-center rounded-full bg-creme" aria-expanded="false" aria-controls="menu-celular" data-abre-menu>
        <span class="sr-only">Abrir menu</span>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" stroke-width="1.8"><path d="M3 6h14M3 10h14M3 14h14"/></svg>
      </button>
    </div>
    <nav id="menu-celular" class="lg:hidden hidden border-t border-creme bg-fundo px-5 pb-4 flex-col text-[16px] font-medium" aria-label="Principal (celular)">${itens}</nav>
  </header>`;
}

function montaRodape() {
  const colunas = [
    ['Clínica', [['sobre.html', 'Quem somos'], ['sobre.html#equipe', 'Equipe e formação'], ['index.html#dicas', 'Dicas'], ['contato.html', 'Contato']]],
    ['Serviços', [['servicos.html#fisioterapia', 'Fisioterapia'], ['servicos.html#pilates', 'Pilates clínico'], ['servicos.html#terapias', 'Terapias manuais']]],
    ['O que tratamos', [['condicoes.html#lombar', 'Dor lombar'], ['condicoes.html#cervical', 'Dor no pescoço'], ['condicoes.html#cabeca', 'Dor de cabeça'], ['condicoes.html#ciatico', 'Ciático'], ['condicoes.html#ombro', 'Ombro']]],
    ['Pacientes', [['pacientes.html#cadastro', 'Ficha de cadastro'], ['pacientes.html#anamnese', 'Ficha de anamnese'], ['index.html#perguntas', 'Perguntas frequentes']]],
  ].map(([titulo, links]) => `
      <div>
        <p class="text-[11px] font-bold uppercase tracking-[.14em] text-white/70 mb-3">${titulo}</p>
        <ul class="text-[14px]">${links.map(([h, t]) => `<li><a class="inline-flex min-h-[36px] items-center hover:underline" href="${h}">${t}</a></li>`).join('')}</ul>
      </div>`).join('');
  return `
  <footer class="mt-20">
    <div class="relative h-[260px] md:h-[300px] bg-menta-clara overflow-hidden" role="img" aria-label="Espaço reservado para o mapa da clínica">
      <svg class="absolute inset-0 w-full h-full text-menta" aria-hidden="true"><defs><pattern id="ruas" width="90" height="90" patternUnits="userSpaceOnUse" patternTransform="rotate(18)"><path d="M0 45h90M45 0v90" stroke="currentColor" stroke-width="10"/></pattern></defs><rect width="100%" height="100%" fill="url(#ruas)"/></svg>
      <span class="absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-full text-verde"><svg aria-hidden="true" width="34" height="44" viewBox="0 0 34 44"><path d="M17 43S3 27 3 16a14 14 0 0128 0c0 11-14 27-14 27z" fill="currentColor"/><circle cx="17" cy="16" r="5" fill="#fff"/></svg></span>
      <p class="absolute left-5 top-5 bg-white rounded-xl px-4 py-3 text-[13px] shadow-sm max-w-[240px]"><strong class="block">Mapa da clínica</strong>Espaço reservado: entra o mapa com o endereço real do cliente.</p>
    </div>
    <div class="relative bg-verde text-white">
      <div class="absolute left-1/2 -translate-x-1/2 -top-[64px] w-[min(92%,560px)] bg-verde rounded-t-[36px] px-8 pt-6 pb-2 grid grid-cols-2 gap-6 text-[13px]">
        <div><p class="text-[11px] font-bold uppercase tracking-[.14em] text-white/70">Endereço</p><p class="mt-1">${CLINICA.endereco}<br>${CLINICA.bairro}, ${CLINICA.cidade}/${CLINICA.uf}</p></div>
        <div class="text-right"><p class="text-[11px] font-bold uppercase tracking-[.14em] text-white/70">Horário</p><p class="mt-1">${CLINICA.horarioSemana}<br>${CLINICA.horarioSexta}</p></div>
      </div>
      <div class="mx-auto max-w-[1200px] px-5 pt-20 pb-8">
        <div class="flex flex-col items-center gap-2 text-white">${ICONE.logo.replace('width="26" height="26"', 'width="40" height="40"')}<span class="font-serif text-[30px]">${CLINICA.nomeCompleto}</span></div>
        <div class="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-10">
          <a href="${telLink()}" class="inline-flex items-center gap-3 text-[20px] font-semibold min-h-[44px]"><span class="w-10 h-10 rounded-full bg-white/15 grid place-items-center">${ICONE.fone}</span>${CLINICA.telefone}</a>
          <span class="hidden sm:block w-40 h-px bg-white/30" aria-hidden="true"></span>
          <a href="${linkWhats('Olá! Quero agendar uma avaliação.')}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 bg-menta text-verde-escuro font-semibold text-[14px] rounded-full pl-2 pr-5 min-h-[44px]"><span class="w-7 h-7 rounded-full bg-white grid place-items-center text-verde">${ICONE.mais}</span>Agendar avaliação</a>
        </div>
        <div class="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8">${colunas}</div>
        <div class="mt-10 pt-6 border-t border-white/20 flex flex-col md:flex-row gap-2 md:items-center justify-between text-[12px] text-white/80">
          <p>${CLINICA.nomeCompleto} · Resp. técnica: ${CLINICA.responsavel}, ${CLINICA.crefito}</p>
          <p>Clínica fictícia. Fotos ilustrativas do Pexels.</p>
          <a href="https://bonidigital.com.br" target="_blank" rel="noopener noreferrer" class="inline-flex min-h-[44px] items-center hover:text-white">Site por Boni Digital Studio</a>
        </div>
      </div>
    </div>
  </footer>`;
}

// Formulários com data-whats: montam a mensagem com os campos preenchidos e abrem o WhatsApp.
function ligaFormularios() {
  document.querySelectorAll('form[data-whats]').forEach(form => form.addEventListener('submit', e => {
    e.preventDefault();
    const erro = form.querySelector('[data-erro]');
    const vazio = [...form.querySelectorAll('[required]')].find(c => !c.value.trim());
    if (vazio) {
      erro.textContent = `Preencha: ${form.querySelector(`label[for="${vazio.id}"]`).textContent.replace(' *', '')}.`;
      erro.hidden = false; vazio.focus(); return;
    }
    erro.hidden = true;
    const linhas = [...form.querySelectorAll('input, select, textarea')]
      .filter(c => c.value.trim() && c.type !== 'checkbox' || c.checked)
      .map(c => `${form.querySelector(`label[for="${c.id}"]`).textContent.replace(' *', '')}: ${c.type === 'checkbox' ? 'sim' : c.value.trim()}`);
    window.open(linkWhats(`${form.dataset.whats}\n${linhas.join('\n')}`), '_blank', 'noopener,noreferrer');
  }));
}

function montaPagina() {
  document.querySelector('[data-topo]').outerHTML = montaTopo();
  document.querySelector('[data-rodape]').outerHTML = montaRodape();
  document.querySelectorAll('[data-c]').forEach(el => {
    if (el.dataset.c in CLINICA) el.textContent = CLINICA[el.dataset.c];
    else console.warn(`CLINICA.${el.dataset.c} não definido`);
  });
  document.querySelectorAll('[data-icone]').forEach(el => el.innerHTML = ICONE[el.dataset.icone]);
  document.querySelectorAll('[data-href="whats"]').forEach(a => a.href = linkWhats(a.dataset.texto));
  document.querySelectorAll('[data-href="tel"]').forEach(a => a.href = telLink());
  document.querySelectorAll('[data-href="email"]').forEach(a => a.href = `mailto:${CLINICA.email}`);
  document.querySelectorAll('[data-convenios]').forEach(el => {
    el.innerHTML = CLINICA.convenios.map(c => `<li class="font-serif text-[19px] text-cinza">${c}</li>`).join('');
  });
  const botao = document.querySelector('[data-abre-menu]');
  const menu = document.getElementById('menu-celular');
  botao.addEventListener('click', () => {
    const aberto = botao.getAttribute('aria-expanded') === 'true';
    botao.setAttribute('aria-expanded', String(!aberto));
    botao.querySelector('.sr-only').textContent = aberto ? 'Abrir menu' : 'Fechar menu';
    menu.classList.toggle('hidden', aberto); menu.classList.toggle('flex', !aberto);
  });
  ligaFormularios();
  document.querySelectorAll('[data-imprimir]').forEach(b => b.addEventListener('click', () => window.print()));
  const olho = new IntersectionObserver(entradas => entradas.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visivel'); olho.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('[data-revela]').forEach(el => olho.observe(el));
}
