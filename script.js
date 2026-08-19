/* =========================================================
   Brenda Gontijo — 30.500
   Interações e animações (padrão "Dive Club": revelação em
   cascata, título letra a letra, parallax leve e hovers).
   ========================================================= */

const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── máscaras do formulário ── */
const nameInput = document.querySelector('input[name="nome"]');
nameInput?.addEventListener('input', () => {
  nameInput.value = nameInput.value.replace(/[^a-zA-ZÀ-ÿ\s]/g, '');
});

const phoneInput = document.querySelector('input[name="whatsapp"]');
phoneInput?.addEventListener('input', () => {
  let v = phoneInput.value.replace(/\D/g, '').slice(0, 11);
  if (v.length > 10) {
    v = v.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
  } else if (v.length > 6) {
    v = v.replace(/^(\d{2})(\d{4})(\d*)$/, '($1) $2-$3');
  } else if (v.length > 2) {
    v = v.replace(/^(\d{2})(\d*)$/, '($1) $2');
  } else if (v.length > 0) {
    v = v.replace(/^(\d*)$/, '($1');
  }
  phoneInput.value = v;
});

const cidadesGO = [
  'Abadia de Goiás','Abadiânia','Acreúna','Adelândia','Água Fria de Goiás',
  'Água Limpa','Águas Lindas de Goiás','Alexânia','Aloândia','Alto Horizonte',
  'Alto Paraíso de Goiás','Alvorada do Norte','Amaralina','Americano do Brasil',
  'Amorinópolis','Anápolis','Anhanguera','Anicuns','Aparecida de Goiânia',
  'Aparecida do Rio Doce','Aporé','Araçu','Aragarças','Aragoiânia','Araguapaz',
  'Arenópolis','Aruanã','Aurilândia','Avelinópolis','Baliza','Barro Alto',
  'Bela Vista de Goiás','Bom Jardim de Goiás','Bom Jesus de Goiás','Bonfinópolis',
  'Bonópolis','Brazabrantes','Britânia','Buriti Alegre','Buriti de Goiás',
  'Buritinópolis','Cabeceiras','Cachoeira Alta','Cachoeira de Goiás',
  'Cachoeira Dourada','Caçu','Caiapônia','Caldas Novas','Caldazinha',
  'Campestre de Goiás','Campinaçu','Campinorte','Campo Alegre de Goiás',
  'Campo Limpo de Goiás','Campos Belos','Campos Verdes','Carmo do Rio Verde',
  'Castelândia','Catalão','Caturaí','Cavalcante','Ceres','Cezarina',
  'Chapadão do Céu','Cidade Ocidental','Cocalzinho de Goiás','Colinas do Sul',
  'Córrego do Ouro','Corumbá de Goiás','Corumbaíba','Cristalina','Cristianópolis',
  'Crixás','Cromínia','Cumari','Damianópolis','Davinópolis','Diorama',
  'Divinópolis de Goiás','Doverlândia','Edealina','Edéia','Estrela do Norte',
  'Faina','Fazenda Nova','Firminópolis','Flores de Goiás','Formosa','Formoso',
  'Gameleira de Goiás','Goiandira','Goianésia','Goiânia','Goianira','Goiás',
  'Goiatuba','Gouvelândia','Guapó','Guaraíta','Guarani de Goiás','Guarinos',
  'Heitoraí','Hidrolândia','Hidrolina','Iaciara','Inaciolândia','Indiara',
  'Inhumas','Ipameri','Ipiranga de Goiás','Iporá','Israelândia','Itaberaí',
  'Itaguari','Itaguaru','Itajá','Itapaci','Itapirapuã','Itapuranga','Itarumã',
  'Itauçu','Itumbiara','Ivolândia','Jandaia','Jaraguá','Jataí','Jaupaci',
  'Jesúpolis','Joviânia','Jussara','Lagoa Santa','Leopoldo de Bulhões','Luziânia',
  'Mairipotaba','Mambaí','Mara Rosa','Marzagão','Matrinchã','Maurilândia',
  'Mimoso de Goiás','Minaçu','Mineiros','Moiporá','Monte Alegre de Goiás',
  'Montes Claros de Goiás','Montividiu','Montividiu do Norte','Morrinhos',
  'Morro Agudo de Goiás','Mossâmedes','Mozarlândia','Mundo Novo','Mutunópolis',
  'Nazário','Nerópolis','Niquelândia','Nova América','Nova Aurora','Nova Crixás',
  'Nova Glória','Nova Iguaçu de Goiás','Nova Roma','Nova Veneza','Novo Brasil',
  'Novo Gama','Novo Planalto','Orizona','Ouro Verde de Goiás','Ouvidor',
  'Padre Bernardo','Palestina de Goiás','Palmeiras de Goiás','Palmelo',
  'Palminópolis','Panamá','Paranaiguara','Paraúna','Perolândia',
  'Petrolina de Goiás','Pilar de Goiás','Piracanjuba','Piranhas','Pirenópolis',
  'Pires do Rio','Planaltina','Pontalina','Porangatu','Portelândia','Posse',
  'Professor Jamil','Quirinópolis','Rialma','Rianápolis','Rio Quente','Rio Verde',
  'Rubiataba','Sanclerlândia','Santa Bárbara de Goiás','Santa Cruz de Goiás',
  'Santa Fé de Goiás','Santa Helena de Goiás','Santa Isabel',
  'Santa Rita do Araguaia','Santa Rita do Novo Destino','Santa Rosa de Goiás',
  'Santa Tereza de Goiás','Santa Terezinha de Goiás','Santo Antônio da Barra',
  'Santo Antônio de Goiás','Santo Antônio do Descoberto','São Domingos',
  'São Francisco de Goiás',"São João d'Aliança",'São João da Paraúna',
  'São Luís de Montes Belos','São Miguel do Araguaia','São Miguel do Passa Quatro',
  'São Patrício','São Simão','Senador Canedo','Serranópolis','Silvânia',
  'Simolândia',"Sítio d'Abadia",'Taquaral de Goiás','Teresina de Goiás',
  'Terezópolis de Goiás','Três Ranchos','Trindade','Trombas','Turvânia',
  'Turvelândia','Uirapuru','Uruaçu','Uruana','Urutaí','Valparaíso de Goiás',
  'Varjão','Vianópolis','Vicentinópolis','Vila Boa','Vila Propício',
];

(function buscaCidades() {
  const input = document.getElementById('cidade');
  const lista = document.getElementById('cidades-sugestoes');
  if (!input || !lista) return;

  const semAcento = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const base = cidadesGO.map(nome => ({ nome, chave: semAcento(nome) }));

  let ativo = -1;
  let itens = [];

  function fechar() {
    lista.classList.remove('aberta');
    input.setAttribute('aria-expanded', 'false');
    ativo = -1;
  }

  function marcar(nome, termo) {
    if (!termo) return nome;
    const pos = semAcento(nome).indexOf(termo);
    if (pos < 0) return nome;
    return nome.slice(0, pos) + '<b>' + nome.slice(pos, pos + termo.length) + '</b>' + nome.slice(pos + termo.length);
  }

  function abrir() {
    const termo = semAcento(input.value.trim());
    const achados = termo
      ? base.filter(c => c.chave.includes(termo))
          .sort((a, b) => a.chave.indexOf(termo) - b.chave.indexOf(termo))
          .slice(0, 6)
      : base.slice(0, 6);

    lista.innerHTML = '';
    itens = [];

    if (!achados.length) {
      const li = document.createElement('li');
      li.className = 'vazio';
      li.textContent = 'Nenhum município encontrado em Goiás';
      lista.appendChild(li);
    } else {
      achados.forEach(c => {
        const li = document.createElement('li');
        li.setAttribute('role', 'option');
        const rotulo = document.createElement('span');
        rotulo.innerHTML = marcar(c.nome, termo);
        li.appendChild(rotulo);
        li.addEventListener('mousedown', e => {
          e.preventDefault();
          input.value = c.nome;
          fechar();
          input.focus();
        });
        lista.appendChild(li);
        itens.push(li);
      });
    }

    lista.classList.add('aberta');
    input.setAttribute('aria-expanded', 'true');
    ativo = -1;
  }

  function destacar(i) {
    itens.forEach(el => el.classList.remove('ativa'));
    if (i >= 0 && itens[i]) {
      itens[i].classList.add('ativa');
      itens[i].scrollIntoView({ block: 'nearest' });
    }
  }

  input.addEventListener('input', abrir);
  input.addEventListener('focus', abrir);
  input.addEventListener('blur', () => setTimeout(fechar, 120));

  input.addEventListener('keydown', e => {
    if (!lista.classList.contains('aberta') || !itens.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault(); ativo = (ativo + 1) % itens.length; destacar(ativo);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault(); ativo = (ativo - 1 + itens.length) % itens.length; destacar(ativo);
    } else if (e.key === 'Enter' && ativo >= 0) {
      e.preventDefault(); input.value = itens[ativo].textContent; fechar();
    } else if (e.key === 'Escape') {
      fechar();
    }
  });
})();
/* ── título do hero letra a letra ── */
(function tituloHero() {
  const h1 = document.querySelector('h1[data-split]');
  if (!h1) return;

  const texto = h1.textContent.trim();
  h1.setAttribute('aria-label', texto);
  h1.textContent = '';

  const destaque = Number(h1.dataset.destaque || 0);
  const palavras = texto.split(' ');
  let i = 0;
  palavras.forEach((palavra, idx, arr) => {
    const w = document.createElement('span');
    w.className = destaque && idx >= arr.length - destaque ? 'palavra tom' : 'palavra';
    w.setAttribute('aria-hidden', 'true');
    [...palavra].forEach(char => {
      const s = document.createElement('span');
      s.className = 'letra';
      s.style.setProperty('--i', i++);
      s.textContent = char;
      w.appendChild(s);
    });
    h1.appendChild(w);
    if (idx < arr.length - 1) h1.appendChild(document.createTextNode(' '));
  });

  requestAnimationFrame(() => h1.classList.add('animar'));
})();

/* ── cascata: cada filho de [data-cascata] entra um após o outro ── */
document.querySelectorAll('[data-cascata]').forEach(grupo => {
  [...grupo.children].forEach((filho, i) => {
    filho.classList.add('reveal');
    filho.style.setProperty('--d', (i * 0.09).toFixed(2) + 's');
  });
});

/* ── revelação: reencena toda vez que a seção entra em cena ──
   Com a rolagem travada o usuário vai e volta entre seções; se a
   animação só rodasse na primeira vez, a segunda visita chegaria
   com tudo parado. Aqui a seção inteira acende e apaga. */
const SECOES_ANIM = '.hero, .historia-section, .causes-section, .jingle-section, .cadastro-section';

const acender = (secao, ligar) => {
  secao.querySelectorAll('.reveal').forEach(el => el.classList.toggle('visible', ligar));
};

const obsSecao = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.intersectionRatio >= 0.42) acender(e.target, true);
    else if (e.intersectionRatio < 0.12) acender(e.target, false);
  });
}, { threshold: [0, 0.12, 0.42, 0.7, 1] });

document.querySelectorAll(SECOES_ANIM).forEach(s => obsSecao.observe(s));

/* qualquer .reveal fora dessas seções segue com entrada única */
const soltos = [...document.querySelectorAll('.reveal')].filter(el => !el.closest(SECOES_ANIM));
const obsSolto = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); obsSolto.unobserve(e.target); }
  });
}, { threshold: 0.16, rootMargin: '0px 0px -8% 0px' });
soltos.forEach(el => obsSolto.observe(el));

/* ── carrossel infinito das causas ── */
(function carrossel() {
  const trilha = document.querySelector('[data-trilha]');
  const ant = document.querySelector('[data-seta="ant"]');
  const prox = document.querySelector('[data-seta="prox"]');
  if (!trilha || !ant || !prox) return;

  const originais = Array.from(trilha.children);
  if (!originais.length) return;

  /* clona o conjunto para o laço nunca mostrar vazio */
  originais.forEach(card => {
    const copia = card.cloneNode(true);
    copia.setAttribute('aria-hidden', 'true');
    copia.dataset.clone = '1';
    copia.querySelectorAll('a').forEach(a => a.setAttribute('tabindex', '-1'));
    trilha.appendChild(copia);
  });

  /* largura de um card + o gap, lida das posicoes reais (o gap do CSS
     pode mudar por breakpoint, entao nao vale cravar 24) */
  const passo = () => {
    const cards = trilha.querySelectorAll('.cause-card');
    if (!cards.length) return trilha.clientWidth;
    const largura = cards[0].getBoundingClientRect().width;
    if (cards.length < 2) return largura;
    return cards[1].getBoundingClientRect().left - cards[0].getBoundingClientRect().left;
  };
  /* deslocamento de um conjunto inteiro. NAO e scrollWidth/2: o
     scrollWidth soma o padding-inline da trilha (--recuo), o que
     jogava o reposicionamento ~280px fora do lugar em telas largas. */
  const conjunto = () => originais.length * passo();

  /* reposiciona sem animação quando cruza o limite do conjunto original */
  let ajustando = false;
  function reenquadrar() {
    if (ajustando) return;
    const m = conjunto();
    if (trilha.scrollLeft < m) return;   /* o navegador já trava em 0 à esquerda */
    const alvo = trilha.scrollLeft - m;
    ajustando = true;
    const comportamento = trilha.style.scrollBehavior;
    trilha.style.scrollBehavior = 'auto';
    trilha.scrollLeft = alvo;
    trilha.style.scrollBehavior = comportamento;
    requestAnimationFrame(() => { ajustando = false; });
  }

  let parada;
  trilha.addEventListener('scroll', () => {
    clearTimeout(parada);
    parada = setTimeout(reenquadrar, 90);
  }, { passive: true });

  ant.addEventListener('click', () => {
    if (trilha.scrollLeft < passo()) {           // salta para o fim do clone antes de andar
      const comportamento = trilha.style.scrollBehavior;
      trilha.style.scrollBehavior = 'auto';
      trilha.scrollLeft += conjunto();
      trilha.style.scrollBehavior = comportamento;
    }
    trilha.scrollBy({ left: -passo(), behavior: 'smooth' });
  });
  prox.addEventListener('click', () => trilha.scrollBy({ left: passo(), behavior: 'smooth' }));
  window.addEventListener('resize', reenquadrar);
})();

/* ── menu hambúrguer ── */
(function menu() {
  const btn = document.querySelector('.menu-btn');
  const painel = document.getElementById('menu-painel');
  if (!btn || !painel) return;

  let aberto = false;
  function abrir() {
    if (aberto) return;
    aberto = true;
    painel.hidden = false;
    requestAnimationFrame(() => painel.classList.add('aberto'));
    btn.setAttribute('aria-expanded', 'true');
    btn.setAttribute('aria-label', 'Fechar o menu');
    document.body.classList.add('menu-travado');
  }
  function fechar() {
    if (!aberto) return;
    aberto = false;
    painel.classList.remove('aberto');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Abrir o menu');
    document.body.classList.remove('menu-travado');
    setTimeout(() => { if (!aberto) painel.hidden = true; }, 450);
  }

  btn.addEventListener('click', () => (aberto ? fechar() : abrir()));
  painel.querySelectorAll('a').forEach(a => a.addEventListener('click', fechar));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') fechar(); });
})();

/* ── navegação da ilha: pílula que segue a seção visível ── */
(function navegacao() {
  const nav = document.querySelector('.header-nav');
  const pilula = document.querySelector('.nav-pilula');
  if (!nav || !pilula) return;

  const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
  const secoes = links
    .map(a => ({ a, el: document.querySelector(a.getAttribute('href')) }))
    .filter(item => item.el);
  if (!secoes.length) return;

  let atual = null;
  function mover(link) {
    if (link === atual) return;
    atual = link;
    links.forEach(a => a.classList.toggle('ativo', a === link));
    if (!link) { pilula.classList.remove('ativa'); return; }
    pilula.style.setProperty('--x', `${link.offsetLeft}px`);
    pilula.style.setProperty('--w', `${link.offsetWidth}px`);
    pilula.classList.add('ativa');
  }

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const item = secoes.find(s => s.el === entry.target);
        if (item) mover(item.a);
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

  secoes.forEach(s => obs.observe(s.el));
  const recalcular = () => { const link = atual; atual = null; mover(link); };
  window.addEventListener('resize', recalcular);
  /* as fontes entram com preload+onload: até a Fraunces/Inter trocarem
     a métrica, offsetLeft/offsetWidth medem a fonte de fallback */
  document.fonts?.ready?.then(recalcular);
  window.addEventListener('scroll', () => {
    clearTimeout(nav.dataset.t);
    nav.dataset.t = setTimeout(recalcular, 700);
  }, { passive: true });
})();

/* ── header muda ao rolar ── */
const header = document.querySelector('.site-header');
const marca = document.querySelector('.map-shape');

let ticking = false;
function aoRolar() {
  const y = window.scrollY;
  header?.classList.toggle('rolando', y > 40);

  if (!semMovimento) {
    if (marca) marca.style.setProperty('--parallax', `${y * -0.14}px`);
  }
  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking) { ticking = true; requestAnimationFrame(aoRolar); }
}, { passive: true });
aoRolar();

/* ── contagem dos números ── */
const contadores = document.querySelectorAll('[data-count]');
const obsContador = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    obsContador.unobserve(entry.target);
    const alvo = Number(entry.target.dataset.count);
    const sufixo = entry.target.dataset.suffix || '';
    if (semMovimento || !alvo) return;

    const inicio = performance.now();
    const dur = 1400;
    (function passo(agora) {
      const t = Math.min((agora - inicio) / dur, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      entry.target.textContent = Math.round(alvo * eased) + sufixo;
      if (t < 1) requestAnimationFrame(passo);
    })(inicio);
  });
}, { threshold: 0.6 });
contadores.forEach(c => obsContador.observe(c));

/* ── player do jingle ── */
(function player() {
  const audio = document.getElementById('jingle-audio');
  const btn = document.querySelector('.play-pause-btn');
  const seek = document.querySelector('.player-seek');
  const capa = document.querySelector('.player-capa');
  const tAtual = document.querySelector('[data-tempo="atual"]');
  const tTotal = document.querySelector('[data-tempo="total"]');
  const download = document.querySelector('.download-link');
  if (!audio || !btn) return;

  /* o mp3 oficial é lido do link de download; enquanto não houver
     arquivo, o botão apenas não reproduz nada. */
  const fonte = download?.getAttribute('href');
  if (fonte && fonte !== '#') audio.src = fonte;

  const relogio = seg => {
    if (!isFinite(seg)) return '0:00';
    const m = Math.floor(seg / 60);
    const s = Math.floor(seg % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  };
  const pintar = pct => seek?.style.setProperty('--p', `${pct}%`);

  let arrastando = false;
  pintar(0);

  btn.addEventListener('click', () => {
    if (!audio.src) return;
    if (audio.paused) audio.play().catch(() => {});
    else audio.pause();
  });

  audio.addEventListener('play', () => {
    btn.classList.add('tocando');
    capa?.classList.add('tocando');
  });
  audio.addEventListener('pause', () => {
    btn.classList.remove('tocando');
    capa?.classList.remove('tocando');
  });
  audio.addEventListener('loadedmetadata', () => {
    if (tTotal) tTotal.textContent = relogio(audio.duration);
  });
  audio.addEventListener('timeupdate', () => {
    if (arrastando || !audio.duration) return;
    const pct = (audio.currentTime / audio.duration) * 100;
    if (seek) seek.value = Math.round(pct * 10);
    pintar(pct);
    if (tAtual) tAtual.textContent = relogio(audio.currentTime);
  });
  audio.addEventListener('ended', () => {
    if (seek) seek.value = 0;
    pintar(0);
    if (tAtual) tAtual.textContent = '0:00';
  });

  seek?.addEventListener('input', () => {
    arrastando = true;
    const pct = seek.value / 10;
    pintar(pct);
    if (tAtual && audio.duration) tAtual.textContent = relogio((pct / 100) * audio.duration);
  });
  seek?.addEventListener('change', () => {
    if (audio.duration) audio.currentTime = (seek.value / 1000) * audio.duration;
    arrastando = false;
  });
})();

/* ── envio do formulário ── */
const form = document.querySelector('[data-form]');
form?.addEventListener('submit', async event => {
  event.preventDefault();

  const data = Object.fromEntries(new FormData(form).entries());
  const btn = form.querySelector('button[type="submit"]');

  btn.disabled = true;
  btn.textContent = 'Enviando…';

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);

  try {
    await fetch('https://hook.us2.make.com/1si9am8u967gekbnsubsc5a64qa5k2hx', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      signal: controller.signal,
    });
  } catch {
    // timeout ou erro de rede — redireciona de qualquer forma
  } finally {
    clearTimeout(timer);
  }

  track('form_submit', { form: 'cadastro' });
  window.location.href = 'obrigado.html';
});

/* ── Camada de mensuração (GTM dataLayer) ── */
function track(event, payload = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...payload });
}

document.querySelectorAll('[data-cta]').forEach(el => {
  el.addEventListener('click', () => track('cta_click', { cta: el.dataset.cta }));
});

document.querySelectorAll('.cause-action a').forEach(el => {
  el.addEventListener('click', () => {
    const label = el.textContent.trim().includes('FILTRO') ? 'filtro-instagram' : 'material-apoio';
    track('cta_click', { cta: label });
  });
});

/* ── links ainda sem destino: viram no-op em vez de pular para o topo
   (o do jingle, com `download`, chegava a baixar o próprio HTML) ── */
document.querySelectorAll('a[href="#"]').forEach(a => {
  a.addEventListener('click', e => e.preventDefault());
});

/* ── modais ── */
document.querySelectorAll('[data-modal-open]').forEach(btn => {
  btn.addEventListener('click', () => {
    const id = 'modal-' + btn.dataset.modalOpen;
    document.getElementById(id)?.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});

document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeModal(overlay);
  });
  overlay.querySelector('[data-modal-close]')?.addEventListener('click', () => closeModal(overlay));
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(closeModal);
  }
});

function closeModal(overlay) {
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}


/* ── rolagem seção a seção, suave ──────────────────────────
   O snap nativo do Chrome chega seco demais. Este scroller
   anima com easing próprio (700ms, easeOutCubic: sai rápido e
   assenta macio).
   Diferente da primeira tentativa, um evento durante a
   animação NÃO é descartado — ele redireciona o alvo, então a
   rolagem encadeia em vez de travar. A guarda de 240ms só
   impede que um giro de trackpad atravesse cinco seções.     */
(function rolagemSuave() {
  const CAB = 68, DUR = 700, GUARDA = 240;
  const IGNORA = '.modal-box, .sugestoes, .menu-painel';
  const HORIZ  = '.cause-trilha';   /* so rola na horizontal */
  const mqTela  = matchMedia('(min-width: 1081px) and (min-height: 680px)');
  const mqCalma = matchMedia('(prefers-reduced-motion: reduce)');
  const ativo = () => mqTela.matches && !mqCalma.matches;
  const secoes = () => [...document.querySelectorAll(
    '.hero, .historia-section, .causes-section, .jingle-section, .cadastro-section, .site-footer')];

  let raf = null, alvo = null, ultimo = 0;
  const suavizar = t => 1 - Math.pow(1 - t, 3);

  function deslizar(el) {
    const teto = document.documentElement.scrollHeight - innerHeight;
    const destino = Math.max(0, Math.min(teto,
      Math.round(scrollY + el.getBoundingClientRect().top - CAB)));
    const inicio = scrollY, delta = destino - inicio;
    if (Math.abs(delta) < 2) { alvo = null; return; }
    if (raf) cancelAnimationFrame(raf);
    const t0 = performance.now();
    raf = requestAnimationFrame(function passo(t) {
      const p = Math.min(1, (t - t0) / DUR);
      scrollTo({ top: inicio + delta * suavizar(p), behavior: 'instant' });
      if (p < 1) raf = requestAnimationFrame(passo);
      else { raf = null; alvo = null; }
    });
  }

  function indiceAtual() {
    let idx = 0, menor = Infinity;
    secoes().forEach((s, i) => {
      const d = Math.abs(s.getBoundingClientRect().top - CAB);
      if (d < menor) { menor = d; idx = i; }
    });
    return idx;
  }

  function andar(passo) {
    const agora = performance.now();
    if (agora - ultimo < GUARDA) return;
    const lista = secoes();
    const base = alvo !== null ? alvo : indiceAtual();
    const prox = Math.max(0, Math.min(lista.length - 1, base + passo));
    if (prox === base) return;
    ultimo = agora; alvo = prox;
    deslizar(lista[prox]);
  }

  addEventListener('wheel', e => {
    if (!ativo() || e.ctrlKey) return;
    if (e.target.closest && e.target.closest(IGNORA)) return;
    /* na trilha das causas o gesto lateral é dela; o vertical continua
       andando de seção, senão a página muda de comportamento ali */
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) &&
        e.target.closest && e.target.closest(HORIZ)) return;
    if (document.body.classList.contains('menu-travado')) return;
    e.preventDefault();
    andar(e.deltaY > 0 ? 1 : -1);
  }, { passive: false });

  addEventListener('keydown', e => {
    if (!ativo() || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    if (document.body.classList.contains('menu-travado')) return;
    if (e.key === 'PageDown') { e.preventDefault(); andar(1); }
    else if (e.key === 'PageUp') { e.preventDefault(); andar(-1); }
  });

  /* assumiu o controle: desliga o snap nativo pra não brigarem */
  const sincronizar = () => {
    document.documentElement.style.scrollSnapType = ativo() ? 'none' : '';
  };
  sincronizar();
  mqTela.addEventListener('change', sincronizar);
  mqCalma.addEventListener('change', sincronizar);
})();
