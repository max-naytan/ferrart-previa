/* comum.js: vale para todas as páginas. Número do WhatsApp, desenhos (José Ilson, ícone do WhatsApp), topo, visor de fotos. */
const WHATSAPP = "5514997075970";

// desenhos em SVG usados por <use href="#...">: José Ilson e ícone do WhatsApp (o logo é a imagem img/logo-ferrart-*.webp)
document.body.insertAdjacentHTML("afterbegin", `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
 <defs>
  <pattern id="listras" width="200" height="22" patternUnits="userSpaceOnUse">
    <rect width="200" height="22" fill="#fafafa"/><rect width="200" height="11" fill="#d7262b"/>
  </pattern>
  <g id="ilson">
    <ellipse cx="100" cy="392" rx="70" ry="7" fill="rgba(0,0,0,.35)"/>
    <!-- braços (mãos no bolso) -->
    <path d="M42 170 L58 174 L70 250 L55 254Z" fill="#e9b48e" stroke="#1b1b1b" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M158 170 L142 174 L130 250 L145 254Z" fill="#e9b48e" stroke="#1b1b1b" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
    <!-- pescoço -->
    <rect x="89" y="100" width="22" height="20" fill="#e9b48e" stroke="#1b1b1b" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
    <!-- mangas -->
    <path d="M56 128 L36 172 L60 178 L66 142Z" fill="url(#listras)" stroke="#1b1b1b" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M144 128 L164 172 L140 178 L134 142Z" fill="url(#listras)" stroke="#1b1b1b" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
    <!-- polo -->
    <path d="M54 128 Q60 116 88 114 L112 114 Q140 116 146 128 L150 232 L50 232Z" fill="url(#listras)" stroke="#1b1b1b" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M86 113 L100 134 L114 113 L106 110 L100 122 L94 110Z" fill="#fafafa" stroke="#1b1b1b" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
    <!-- jeans -->
    <path d="M50 228 L150 228 L148 382 L110 382 L100 282 L90 382 L52 382Z" fill="#3f5f95" stroke="#1b1b1b" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M56 236 Q66 252 72 236 M144 236 Q134 252 128 236 M100 232 L100 270" fill="none" stroke="#2c4570" stroke-width="2.5"/>
    <!-- sapatos -->
    <path d="M48 380 L92 380 Q94 392 86 394 L46 394 Q40 388 48 380Z" fill="#222" stroke="#1b1b1b" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M152 380 L108 380 Q106 392 114 394 L154 394 Q160 388 152 380Z" fill="#222" stroke="#1b1b1b" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
    <!-- cabeça -->
    <ellipse cx="65" cy="72" rx="7" ry="11" fill="#e9b48e" stroke="#1b1b1b" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
    <ellipse cx="135" cy="72" rx="7" ry="11" fill="#e9b48e" stroke="#1b1b1b" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
    <ellipse cx="100" cy="66" rx="34" ry="41" fill="#e9b48e" stroke="#1b1b1b" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M66 62 C62 30 84 20 100 22 C118 20 140 30 134 62 C131 48 124 42 114 40 C104 38 96 39 86 41 C76 44 70 52 66 62Z" fill="#3a2a20" stroke="#1b1b1b" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
    <!-- rosto -->
    <path d="M82 60 Q88 56 94 60 M106 60 Q112 56 118 60" fill="none" stroke="#3a2a20" stroke-width="3" stroke-linecap="round"/>
    <circle cx="88" cy="69" r="3.4" fill="#1b1b1b"/><circle cx="112" cy="69" r="3.4" fill="#1b1b1b"/>
    <path d="M100 72 Q95 84 100 86" fill="none" stroke="#b9815c" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M84 91 Q100 106 116 91 Q100 98 84 91Z" fill="#fff" stroke="#1b1b1b" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
    <ellipse cx="80" cy="84" rx="6" ry="3.5" fill="#e48f7a" opacity=".5"/><ellipse cx="120" cy="84" rx="6" ry="3.5" fill="#e48f7a" opacity=".5"/>
  </g>
 </defs>
</svg>
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="i-wa" viewBox="0 0 24 24"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.03c-.24.68-1.42 1.32-1.96 1.37-.5.05-1.13.07-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.8-4.17-4.94-4.36-.15-.2-1.18-1.57-1.18-3s.75-2.13 1.02-2.42c.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.66.5.24.58.83 2.01.9 2.16.07.15.12.32.02.51-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.03 1.12 1 2.07 1.31 2.36 1.46.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.7.8 1.99.95.29.15.49.22.56.34.07.12.07.7-.17 1.38z"/></symbol>
</svg>
`);

// mensagem única do WhatsApp (texto do Max, 22/12/2026). Os detalhes que a pessoa informou entram em lista, no meio.
const WA_ABRE = "Olá! Vim através do seu site e gostaria de solicitar um orçamento para um projeto de serralheria.";
const WA_FECHA = "Poderiam entrar em contato para conversarmos sobre meu projeto?";
let ESCOLHAS = []; // o que foi escolhido no "Monte seu portão" desta página; vale para todos os botões dela
function waUrl(itens){
  const lista = (itens || []).filter(Boolean);
  const msg = [WA_ABRE, lista.length && lista.map(t => "• " + t).join("\n"), WA_FECHA].filter(Boolean).join("\n\n");
  return WHATSAPP ? "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg) : null;
}
const maiuscula = t => t.charAt(0).toUpperCase() + t.slice(1);
function wire(a){
  // data-modelo: a pessoa veio de um modelo do catálogo, então a mensagem diz qual; data-servico: de um serviço
  const {modelo, servico} = a.dataset;
  const url = waUrl(modelo ? ["Modelo: " + modelo] : [servico && "Serviço: " + maiuscula(servico), ...ESCOLHAS]);
  if (url){ a.href = url; a.target = "_blank"; a.rel = "noopener"; }
}
// roda depois de todos os scripts da página, então pega também os botões criados por eles
document.addEventListener("DOMContentLoaded", () => document.querySelectorAll(".js-wa").forEach(wire));

// animação dos visores: a imagem entra do lado para onde a pessoa passou; no celular dá para arrastar com o dedo
const CALMO = matchMedia("(prefers-reduced-motion: reduce)").matches;
function entraImagem(el, lado){
  if (CALMO || !el.animate) return;
  el.animate([{opacity: 0, transform: lado ? `translateX(${lado * 48}px)` : "scale(.94)"}, {opacity: 1, transform: "none"}], {duration: 380, easing: "cubic-bezier(.16,1,.3,1)"});
}
function arrasta(el, passo){
  let x0 = null, y0 = 0, dx = 0, lateral = false;
  const solta = () => { el.style.transform = ""; el.style.opacity = ""; x0 = null; dx = 0; lateral = false; };
  el.style.touchAction = "pan-y pinch-zoom";
  el.addEventListener("touchstart", e => { if (e.touches.length > 1) return solta(); x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, {passive: true});
  el.addEventListener("touchmove", e => {
    if (x0 === null) return;
    if (e.touches.length > 1) return solta();
    dx = e.touches[0].clientX - x0;
    if (!lateral && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(e.touches[0].clientY - y0)) lateral = true;
    if (lateral && !CALMO){ el.style.transform = `translateX(${dx}px)`; el.style.opacity = Math.max(.35, 1 - Math.abs(dx) / 400); }
  }, {passive: true});
  el.addEventListener("touchend", () => {
    const d = dx, vale = lateral && Math.abs(d) > 60;
    if (lateral && !vale && !CALMO && el.animate) el.animate([{transform: `translateX(${d}px)`}, {transform: "none"}], {duration: 300, easing: "cubic-bezier(.16,1,.3,1)"});
    solta(); if (vale) passo(d < 0 ? 1 : -1);
  });
  el.addEventListener("touchcancel", solta);
}

// visor de fotos: vale para qualquer .gallery; usa data-full da imagem para a versão grande
(function(){
  const lb = document.getElementById("lb");
  if (!lb) return;
  const img = lb.querySelector("img"), txt = lb.querySelector("p");
  let lista = [], i = 0;
  let vez = 0;
  const mostra = (lado = 0) => {
    const f = lista[i], im = f.querySelector("img"), n = ++vez;
    img.src = im.dataset.full || im.src; img.alt = im.alt;
    if (!CALMO && img.decode){ // espera a foto carregar para ela entrar inteira
      img.style.opacity = 0;
      Promise.race([img.decode().catch(() => {}), new Promise(r => setTimeout(r, 1200))]).then(() => { if (n === vez){ img.style.opacity = ""; entraImagem(img, lado); } });
    }
    txt.textContent = f.querySelector("figcaption")?.textContent || "";
  };
  const abrir = f => {
    lista = [...f.closest(".gallery").querySelectorAll("figure:not(.hide)")];
    i = lista.indexOf(f); mostra();
    lb.hidden = false; document.body.style.overflow = "hidden";
    lb.querySelector(".lb-x").focus();
  };
  const fechar = () => { lb.hidden = true; document.body.style.overflow = ""; };
  const passo = d => { i = (i + d + lista.length) % lista.length; mostra(d); };
  arrasta(img, passo);
  document.addEventListener("click", e => { const f = e.target.closest(".gallery figure"); if (f) abrir(f); });
  document.addEventListener("keydown", e => {
    const f = e.target.closest && e.target.closest(".gallery figure");
    if (f && (e.key === "Enter" || e.key === " ")){ e.preventDefault(); abrir(f); return; }
    if (lb.hidden) return;
    if (e.key === "Escape") fechar();
    if (e.key === "ArrowLeft") passo(-1);
    if (e.key === "ArrowRight") passo(1);
  });
  lb.querySelector(".lb-x").onclick = fechar;
  lb.querySelector(".lb-prev").onclick = () => passo(-1);
  lb.querySelector(".lb-next").onclick = () => passo(1);
  lb.addEventListener("click", e => { if (e.target === lb) fechar(); });
})();

// topo sólido ao rolar
const topo = document.getElementById("top");
if (topo){
  // topo retrátil: some ao descer e volta ao subir (pedido do Max, 21/12)
  let ultimo = scrollY;
  const preso = () => topo.classList.contains("aberto") || topo.matches(":hover") || topo.contains(document.activeElement) || !(document.getElementById("busca") || {hidden: true}).hidden;
  const aoRolar = () => {
    const y = scrollY, d = y - ultimo;
    topo.classList.toggle("sol", y > 40);
    if (y < 120 || preso()) topo.classList.remove("recolhido");
    else if (d > 6) topo.classList.add("recolhido");
    else if (d < -6) topo.classList.remove("recolhido");
    if (Math.abs(d) > 6) ultimo = y;
  };
  addEventListener("scroll", aoRolar, {passive:true}); aoRolar();
  topo.addEventListener("focusin", () => topo.classList.remove("recolhido"));
}

const ano = document.getElementById("ano");
if (ano) ano.textContent = new Date().getFullYear();

// vídeos com data-src: só baixam quando aparecem na tela e se a pessoa não pediu "reduzir movimento".
// data-src-movel = versão quadrada, sem distorcer, para celular em pé, menos de 900 px (opcional). data-min = largura mínima da tela (opcional). Quem ativou economia de dados ou está em rede 2G fica com a imagem parada.
// O vídeo só começa a baixar depois que a página terminou de carregar, para não atrasar a abertura.
(function(){
  // o vídeo da capa toca mesmo com "reduzir movimento" (pedido do Max): é um fundo lento, sem som
  const rede = navigator.connection;
  if (rede && (rede.saveData || /2g/.test(rede.effectiveType || ""))) return;
  const vids = [...document.querySelectorAll("video[data-src]")].filter(v => innerWidth >= (+v.dataset.min || 0));
  if (!vids.length) return;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const v = e.target; io.unobserve(v);
    const toca = () => { v.src = (matchMedia("(max-width:899px) and (orientation:portrait)").matches && v.dataset.srcMovel) || v.dataset.src; v.loop = true; v.play().catch(() => {}); manter(v); };
    // no celular o vídeo espera 2,5 s depois do carregamento (ou o primeiro toque/rolagem): até lá fica a foto e a página responde rápido
    const inicia = () => {
      if (!matchMedia("(max-width:899px)").matches) return toca();
      let foi = false; const vai = () => { if (foi) return; foi = true; ["touchstart", "scroll"].forEach(t => removeEventListener(t, vai)); toca(); };
      ["touchstart", "scroll"].forEach(t => addEventListener(t, vai, {passive: true})); setTimeout(vai, 2500);
    };
    document.readyState === "complete" ? inicia() : addEventListener("load", inicia, {once: true});
  }), {rootMargin: "200px"});
  vids.forEach(v => io.observe(v));

  // loop contínuo: se o navegador pausar (vídeo fora da tela, aba em segundo plano, economia de bateria),
  // volta a tocar quando a capa reaparece; se chegar ao fim sem repetir, recomeça.
  function manter(v){
    let visivel = true;
    const tenta = () => { if (visivel && !document.hidden && v.paused) v.play().catch(() => {}); };
    new IntersectionObserver(es => es.forEach(e => { visivel = e.isIntersecting; tenta(); })).observe(v);
    document.addEventListener("visibilitychange", tenta);
    v.addEventListener("ended", () => { v.currentTime = 0; tenta(); });
    v.addEventListener("pause", () => setTimeout(tenta, 300));
  }
})();

// menu do celular: abre e fecha pelo botão "Menu"; fecha ao escolher um link ou apertar Esc
(function(){
  const topo = document.getElementById("top"), bt = topo && topo.querySelector(".menu-btn");
  if (!bt) return;
  const muda = abrir => { topo.classList.toggle("aberto", abrir); bt.setAttribute("aria-expanded", abrir); };
  bt.addEventListener("click", () => muda(!topo.classList.contains("aberto")));
  topo.querySelectorAll(".menu a").forEach(a => a.addEventListener("click", () => muda(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && topo.classList.contains("aberto")){ muda(false); bt.focus(); } });
})();

// catálogo: "Ver mais fotos" abre o visor na primeira foto do modelo
document.addEventListener("click", e => {
  const b = e.target.closest("[data-abre]");
  if (b) b.closest(".modelo").querySelector(".gallery figure").click();
});

// lista suspensa "Modelos de portões": a setinha abre e fecha (no computador também abre ao passar o mouse)
document.querySelectorAll(".tem-sub").forEach(li => {
  const bt = li.querySelector(".sub-btn");
  const muda = abrir => { li.classList.toggle("aberto", abrir); bt.setAttribute("aria-expanded", abrir); };
  bt.addEventListener("click", e => { e.stopPropagation(); muda(!li.classList.contains("aberto")); });
  li.querySelectorAll(".sub a").forEach(a => a.addEventListener("click", () => muda(false)));
  document.addEventListener("click", e => { if (!li.contains(e.target)) muda(false); });
  li.addEventListener("keydown", e => { if (e.key === "Escape" && li.classList.contains("aberto")){ e.stopPropagation(); muda(false); bt.focus(); } });
});

// ===== "Veja ideias": desenhos por categoria, baixados de js/ideias/<id>.json só quando a pessoa abre =====
// modo "escolha" (Monte seu portão): cada desenho é uma opção do formulário; modo "link" (catálogo): o clique só amplia o desenho (pedido do Max, 20/12)
function ideiasInit(bloco){
  const btnI = bloco.querySelector(".ideias-btn"), painel = bloco.querySelector(".ideias-painel");
  const abas = bloco.querySelector(".ideias-abas"), grade = bloco.querySelector(".ideias-grade");
  let cat = bloco.dataset.para || "", carregado = false;
  const mostra = g => {
    abas.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.g === g));
    grade.querySelectorAll(".ideia").forEach(l => l.hidden = l.dataset.g !== g);
  };
  bloco.trocar = (nova, rotulo, n) => {
    if (nova === cat) return;
    cat = nova; carregado = false; grade.innerHTML = ""; abas.innerHTML = "";
    painel.hidden = true; btnI.setAttribute("aria-expanded", "false");
    bloco.dataset.rotulo = rotulo || "";
    if (cat) btnI.querySelector("small").textContent = n + " desenhos de " + rotulo + " para inspirar";
  };
  abas.addEventListener("click", e => { const b = e.target.closest("button"); if (b) mostra(b.dataset.g); });
  // estilo preferido (escolhido no passo 2 do Monte ou num botão de estilo do cartão): abre o painel nessa aba
  bloco.preferido = "";
  bloco.mostraEstilo = g => { bloco.preferido = g || ""; if (g && carregado && abas.children.length) mostra(g); };
  bloco.abreEstilo = g => { bloco.mostraEstilo(g); if (painel.hidden) btnI.click(); };
  btnI.addEventListener("click", async () => {
    const abrir = painel.hidden;
    painel.hidden = !abrir; btnI.setAttribute("aria-expanded", abrir);
    if (!abrir || carregado || !cat) return;
    carregado = true; const pedido = cat; grade.textContent = "Carregando os desenhos…";
    try {
      const d = await (await fetch("js/ideias/" + pedido + ".json")).json();
      if (pedido !== cat) return;
      abas.innerHTML = d.grupos.map(([g, t]) => `<button type="button" data-g="${g}" aria-pressed="false">${t} <small>${d.modelos.filter(m => m.g === g).length}</small></button>`).join("");
      grade.innerHTML = d.modelos.map(m => bloco.dataset.modo === "link"
        ? `<button type="button" class="ideia" data-g="${m.g}" data-d="${(m.d || "").replace(/"/g, "&quot;")}" hidden aria-label="Ampliar o desenho ${m.c}, ${m.n}">${m.s}<span><b>${m.c}</b>${m.n}<em>Ampliar</em></span></button>`
        : `<label class="ideia" data-g="${m.g}" hidden><input type="radio" name="desenho" value="${m.c} (${m.n})">${m.s}<span><b>${m.c}</b>${m.n}</span></label>`).join("");
      mostra(d.grupos.some(x => x[0] === bloco.preferido) ? bloco.preferido : d.grupos[0][0]);
    } catch (e) { carregado = false; grade.textContent = "Não deu para carregar os desenhos agora. Tente de novo."; }
  });
}
document.querySelectorAll('.ideias[data-modo="link"]').forEach(ideiasInit);

// visor de desenhos do catálogo: amplia o desenho clicado; setas passam pelos desenhos da aba aberta
(function(){
  if (!document.querySelector('.ideias[data-modo="link"]')) return;
  const v = document.createElement("div");
  v.className = "lb-des"; v.hidden = true;
  v.setAttribute("role", "dialog"); v.setAttribute("aria-modal", "true"); v.setAttribute("aria-label", "Desenho ampliado");
  v.innerHTML = '<div class="lb-des-caixa"><button type="button" class="lb-des-x" aria-label="Fechar">×</button><div class="lb-des-img"></div><div class="lb-des-txt"><b></b><span></span><p></p><small>Desenho ilustrativo: a gente ajusta ao tamanho do seu vão.</small><a class="btn btn-sol lb-des-wa" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wa"/></svg>Pedir orçamento deste desenho</a></div><button type="button" class="lb-des-ant" aria-label="Desenho anterior">‹</button><button type="button" class="lb-des-prox" aria-label="Próximo desenho">›</button></div>';
  document.body.appendChild(v);
  const wa = v.querySelector(".lb-des-wa"), caixa = v.querySelector(".lb-des-img"), cod = v.querySelector(".lb-des-txt b"), nome = v.querySelector(".lb-des-txt span"), desc = v.querySelector(".lb-des-txt p");
  let lista = [], i = 0, volta = null;
  const mostra = () => {
    const el = lista[i];
    // copia o desenho com ids novos, para os recortes (clipPath) não colidirem com os da grade
    caixa.innerHTML = el.querySelector("svg").outerHTML.replace(/id="([^"]+)"/g, 'id="z-$1"').replace(/url\(#([^)]+)\)/g, "url(#z-$1)");
    cod.textContent = el.querySelector("b").textContent;
    nome.textContent = el.querySelector("span").childNodes[1].textContent;
    desc.textContent = el.dataset.d || "";
    const rot = el.closest(".ideias").dataset.rotulo || "portão";
    wa.href = waUrl(["Tipo: " + maiuscula(rot), "Desenho: " + cod.textContent + " (" + nome.textContent + ")"]);
  };
  const fechar = () => { v.hidden = true; document.body.style.overflow = ""; if (volta) volta.focus(); };
  const passo = d => { i = (i + d + lista.length) % lista.length; mostra(); entraImagem(caixa.firstElementChild, d); };
  arrasta(caixa, passo);
  document.addEventListener("click", e => {
    const el = e.target.closest('.ideias[data-modo="link"] .ideia');
    if (!el) return;
    lista = [...el.parentNode.querySelectorAll(".ideia:not([hidden])")]; i = lista.indexOf(el); volta = el;
    mostra(); v.hidden = false; document.body.style.overflow = "hidden"; v.querySelector(".lb-des-x").focus();
  });
  v.querySelector(".lb-des-x").onclick = fechar;
  v.querySelector(".lb-des-ant").onclick = () => passo(-1);
  v.querySelector(".lb-des-prox").onclick = () => passo(1);
  v.addEventListener("click", e => { if (e.target === v) fechar(); });
  document.addEventListener("keydown", e => {
    if (v.hidden) return;
    if (e.key === "Escape") fechar();
    if (e.key === "ArrowLeft") passo(-1);
    if (e.key === "ArrowRight") passo(1);
  });
})();
// botões de estilo do cartão do catálogo
document.querySelectorAll(".estilos-tipo button").forEach(b => b.addEventListener("click", () => {
  const bl = b.closest(".modelo").querySelector(".ideias");
  bl.abreEstilo(b.dataset.estilo);
  bl.scrollIntoView({behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start"});
}));

// ===== "Monte seu portão": atualiza a ficha e monta a mensagem do WhatsApp =====
document.querySelectorAll(".montador").forEach(form => {
  const sec = form.closest(".monte"), ficha = sec.querySelector(".ficha");
  const dd = c => ficha.querySelector(`[data-campo="${c}"]`);
  const btn = ficha.querySelector(".ficha-btn"), barra = ficha.querySelector(".ficha-barra i");
  const ind = ficha.querySelector(".ficha-ind"), aviso = form.querySelector(".monte-aviso");
  const icAb = ficha.querySelector(".ficha-ab"), icEs = ficha.querySelector(".ficha-es");
  const icDe = input => { const s = input && input.parentElement.querySelector("svg"); return s ? s.outerHTML : ""; };
  // "Veja ideias": um bloco depois da abertura e outro depois do estilo (ideiasInit, mais abaixo)
  const blocos = [...form.querySelectorAll(".ideias")], desDd = ficha.querySelector('[data-linha="desenho"]'), desVis = ficha.querySelector(".ficha-des");
  blocos.forEach(ideiasInit);
  const num = v => { const n = parseFloat(String(v).replace(",", ".")); return n > 0 ? n.toLocaleString("pt-BR", {maximumFractionDigits: 2}) : ""; };
  const atualiza = () => {
    const ab = form.querySelector('[name="abertura"]:checked'), es = form.querySelector('[name="estilo"]:checked'), mo = form.querySelector('[name="motor"]:checked'), co = form.querySelector('[name="cor"]:checked');
    for (const b of blocos){
      const sel = form.querySelector(`[name="${b.dataset.campo}"]:checked`), tem = !!(sel && sel.dataset.ideias);
      b.hidden = !tem; b.trocar(tem ? sel.dataset.id : "", tem ? sel.dataset.rotulo : "", tem ? sel.dataset.ideias : 0);
      if (es) b.mostraEstilo(es.dataset.id);
    }
    const de = form.querySelector('[name="desenho"]:checked');
    if (desDd){
      desDd.hidden = !de; dd("desenho").textContent = de ? de.value : "—";
      desVis.innerHTML = de ? de.parentElement.querySelector("svg").outerHTML : "";
      ficha.classList.toggle("tem-des", !!de);
    }
    const L = num(form.largura.value), A = num(form.altura.value);
    const medida = L && A ? `${L} × ${A} m` : L ? `${L} m de largura` : A ? `${A} m de altura` : "";
    dd("abertura").textContent = ab ? ab.value : "—";
    dd("estilo").textContent = es ? es.value : "—";
    dd("motor").textContent = mo ? mo.value : "—";
    dd("cor").innerHTML = co ? (co.dataset.hex ? `<i class="cor-ponto" style="background:${co.dataset.hex}"></i>` : "") + co.value.replace(/</g, "&lt;") : "—";
    dd("medida").textContent = medida || "a medir na visita";
    icAb.innerHTML = icDe(ab); icEs.innerHTML = icDe(es);
    ficha.classList.toggle("tem-ab", !!ab); ficha.classList.toggle("tem-es", !!es);
    ind.hidden = !(ab && ab.dataset.indicado);
    if (ab) ind.querySelector("span").textContent = ab.dataset.indicado;
    aviso.hidden = !(ab && ab.dataset.motor === "0" && mo && mo.value.startsWith("Sim"));
    // o item que mudou na ficha dá um toque de cor
    ficha.querySelectorAll("dd").forEach(d => {
      const t = d.textContent;
      if (d._antes !== undefined && d._antes !== t && !CALMO && d.animate) d.animate([{color: "#ffb27a", transform: "translateY(6px)", opacity: .2}, {color: "#ffb27a", transform: "none", opacity: 1, offset: .5}, {}], {duration: 700, easing: "cubic-bezier(.16,1,.3,1)"});
      d._antes = t;
    });
    const feitos = [ab, es, mo].filter(Boolean).length + (medida ? 1 : 0);
    barra.style.transform = `scaleX(${feitos / 4})`;
    ESCOLHAS = [ab && `Tipo: ${ab.value}`, es && `Estilo: ${es.value}`, de && `Desenho: ${de.value}`, co && `Cor: ${co.value}`, mo && `Motor: ${mo.value}`, medida && `Medida aproximada: ${medida}`].filter(Boolean);
    btn.href = waUrl(ESCOLHAS);
    document.querySelectorAll(".js-wa").forEach(wire); // o botão flutuante e os outros da página levam as mesmas escolhas
  };
  // cartela: começa com 5 cores; "Ver mais cores" abre as outras (a cor escolhida nunca some)
  const maisBtn = form.querySelector(".cores-mais");
  if (maisBtn) maisBtn.addEventListener("click", () => {
    const abrir = maisBtn.getAttribute("aria-expanded") !== "true";
    form.querySelectorAll(".cor-mais").forEach(l => l.hidden = !abrir && !l.querySelector("input").checked);
    maisBtn.setAttribute("aria-expanded", abrir);
    maisBtn.firstChild.textContent = abrir ? "Ver menos cores " : "Ver mais cores ";
  });
  form.addEventListener("input", atualiza);
  form.addEventListener("change", atualiza);
  form.addEventListener("submit", e => e.preventDefault());
  atualiza();
});

// ===== animações (desligadas para quem prefere menos movimento) =====
(() => {
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // barra de progresso da leitura, no topo
  const prog = document.createElement("div"); prog.className = "progresso"; prog.setAttribute("aria-hidden", "true");
  document.body.appendChild(prog);
  const top = document.querySelector(".top");
  const rola = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    prog.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
    if (top) top.classList.toggle("rolado", scrollY > 40);
  };
  addEventListener("scroll", rola, {passive: true}); rola();
  // contador do selo 42 anos (roda sempre: só troca números, não mexe a página)
  document.querySelectorAll(".selo-num").forEach(el => {
    const alvo = parseInt(el.textContent, 10); if (!alvo) return;
    const txt = el.firstChild;
    // conta de 0 até o número do selo toda vez que o selo entra na tela (ao rolar para baixo ou para cima)
    let corrida = 0;
    new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting){ corrida++; txt.textContent = "0"; return; }
      const id = ++corrida, t0 = performance.now(), dur = 1400;
      const passo = t => { if (id !== corrida) return; const p = Math.min(1, (t - t0) / dur); txt.textContent = Math.round(alvo * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(passo); };
      requestAnimationFrame(passo);
      setTimeout(() => { if (id === corrida) txt.textContent = alvo; }, dur + 150); // garante que termina no número certo
    }), {threshold: .35}).observe(el);
  });

  if (calmo || !("IntersectionObserver" in window)) return;

  // entrada suave dos blocos ao rolar
  const alvos = document.querySelectorAll(".cena .sec-topo, .cena .monte-topo, .cena .wrap > .etiqueta, .cena .wrap > .h2, .cena .wrap > .lead, .card, .destaque, .modelo, .srv, .fluxo li, .opc, .ficha, .prazos, .motor-lista li, .gallery figure, .selo-30, .sobre-grid > *, .aval, .sobre-dados li, .info li, .faq details, .rodape-grade > *");
  document.documentElement.classList.add("anima");
  const vistos = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target; el.classList.add("in"); vistos.unobserve(el);
    // terminada a entrada, solta o bloco: o passar do mouse e o toque respondem na hora
    if (el.classList.contains("rv")) setTimeout(() => { el.classList.remove("rv", "in"); el.style.transitionDelay = ""; }, 1000 + (parseFloat(el.style.transitionDelay) || 0));
  }), {rootMargin: "0px 0px -8% 0px", threshold: .08});
  alvos.forEach(el => {
    const irmaos = [...el.parentElement.children].filter(x => x.matches && x.matches(".card,.destaque,.srv,.fluxo li,.opc,.motor-lista li,.gallery figure,.aval,.sobre-dados li,.info li,.faq details,.rodape-grade > *"));
    const i = irmaos.indexOf(el);
    if (i > 0) el.style.transitionDelay = Math.min(i, 8) * 70 + "ms";
    el.classList.add("rv"); vistos.observe(el);
  });
  // a linha do fluxograma se preenche quando ele aparece
  document.querySelectorAll(".fluxo").forEach(f => { f.classList.add("rv-fluxo"); vistos.observe(f); });

  // brilho que acompanha o mouse nos cartões (só com mouse)
  if (matchMedia("(hover: hover) and (pointer: fine)").matches){
    document.querySelectorAll(".card, .srv, .opc, .ficha").forEach(c => c.addEventListener("pointermove", e => {
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", (e.clientX - r.left) + "px"); c.style.setProperty("--my", (e.clientY - r.top) + "px");
    }));
  } else {
    // celular e tablet: o bloco que passa pelo meio da tela recebe o efeito que no computador vem do mouse
    document.documentElement.classList.add("toque");
    const meio = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("foco", e.isIntersecting)), {rootMargin: "-38% 0px -38% 0px"});
    // espera o conteudo.js montar os cartões de Serviços e as fotos do Portfólio
    document.addEventListener("DOMContentLoaded", () => document.querySelectorAll(".card, .srv, .ficha, .destaque, .gallery figure, .btn").forEach(el => meio.observe(el)));
  }
})();

// busca do topo: o índice (js/busca-indice.js) é gerado pelo gerar-paginas.js e só baixa quando a busca abre
(function(){
  const bt = document.querySelector(".busca-btn"), pn = document.getElementById("busca");
  if (!bt || !pn) return;
  const campo = pn.querySelector("input"), lista = pn.querySelector(".busca-res");
  const norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const escH = s => s.replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  let carregou = false, sel = -1;
  const carrega = () => { if (carregou) return; carregou = true;
    const s = document.createElement("script"); s.src = "js/busca-indice.js"; s.onload = () => mostra(); document.head.appendChild(s); };
  const abre = () => { pn.hidden = false; bt.setAttribute("aria-expanded", "true"); carrega(); campo.focus(); };
  const fecha = () => { pn.hidden = true; bt.setAttribute("aria-expanded", "false"); };
  bt.addEventListener("click", () => pn.hidden ? abre() : fecha());
  addEventListener("keydown", e => { if (e.key === "Escape" && !pn.hidden){ fecha(); bt.focus(); } });
  document.addEventListener("click", e => { if (!pn.hidden && !pn.contains(e.target) && !bt.contains(e.target)) fecha(); });
  function mostra(){
    const q = norm(campo.value.trim()), idx = window.INDICE_BUSCA || [];
    sel = -1;
    if (!q){ lista.innerHTML = ""; return; }
    const termos = q.split(/\s+/);
    const achados = idx.map(i => {
      const t = norm(i.t), tudo = t + " " + norm(i.d) + " " + norm(i.k);
      if (!termos.every(x => tudo.includes(x))) return null;
      return {i, p: termos.reduce((n, x) => n + (t.includes(x) ? 2 : 0) + (t.startsWith(x) ? 1 : 0), 0)};
    }).filter(Boolean).sort((a, b) => b.p - a.p).slice(0, 8);
    if (!achados.length){
      const wa = waUrl(["Procurei no site por: \u201c" + campo.value.trim() + "\u201d"]) || "./#contato";
      lista.innerHTML = `<li class="busca-vazio">Nada encontrado para “${escH(campo.value.trim())}”. <a href="${escH(wa)}" target="_blank" rel="noopener">Pergunte no WhatsApp</a>.</li>`;
      return;
    }
    const marca = s => { let h = escH(s); termos.forEach(x => { if (x.length > 1) h = h.replace(new RegExp("(" + x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi"), "<mark>$1</mark>"); }); return h; };
    lista.innerHTML = achados.map(({i}) => `<li><a href="${escH(i.u)}"><b>${marca(i.t)}</b><span>${escH(i.d)}</span></a></li>`).join("");
  }
  campo.addEventListener("input", mostra);
  campo.addEventListener("keydown", e => {
    const as = [...lista.querySelectorAll("a")];
    if (e.key === "ArrowDown" || e.key === "ArrowUp"){
      if (!as.length) return; e.preventDefault();
      sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + as.length) % as.length;
      as.forEach((a, n) => a.classList.toggle("ativo", n === sel)); as[sel].scrollIntoView({block: "nearest"});
    } else if (e.key === "Enter" && as.length){ e.preventDefault(); (as[sel] || as[0]).click(); }
  });
  lista.addEventListener("click", e => { if (e.target.closest("a")) fecha(); });
})();

// voltar ao topo (rodapé) e logo: na própria página, sobe suave em vez de recarregar (21/12)
(function(){
  const sobe = e => { e.preventDefault(); scrollTo({top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"}); };
  document.querySelectorAll(".voltar-topo").forEach(b => b.addEventListener("click", sobe));
  document.querySelectorAll("a.logo").forEach(a => a.addEventListener("click", e => {
    const u = new URL(a.href, location.href);
    if (u.pathname === location.pathname && !u.hash) sobe(e);
  }));
})();

// rolagem suave na rodinha do mouse (21/12, pedido do Max): só no computador, sem biblioteca.
// Trackpad e celular já rolam suave por conta própria e ficam como estão; Ctrl+rodinha (zoom),
// listas com rolagem própria, visores abertos e "reduzir movimento" também não são mexidos.
(function(){
  if (!matchMedia("(pointer: fine) and (hover: hover)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let alvo = scrollY, atual = scrollY, animando = false;
  const max = () => document.documentElement.scrollHeight - innerHeight;
  const rodaPropria = el => {
    for (; el && el !== document.body; el = el.parentElement){
      if (el.matches && el.matches(".lb:not([hidden]), .lb-des, .busca, dialog[open]")) return true;
      const s = getComputedStyle(el);
      if (/(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight + 1) return true;
    }
    return false;
  };
  const passo = () => {
    atual += (alvo - atual) * .12;
    if (Math.abs(alvo - atual) < .5){ atual = alvo; animando = false; }
    scrollTo({top: atual, behavior: "instant"});
    if (animando) requestAnimationFrame(passo);
  };
  addEventListener("wheel", e => {
    if (e.ctrlKey || e.defaultPrevented || e.deltaX && Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    const rodinha = e.deltaMode === 1 || (Math.abs(e.deltaY) >= 40 && Number.isInteger(e.deltaY)); // trackpad manda passos pequenos e quebrados
    if (!rodinha || rodaPropria(e.target) || document.body.style.overflow === "hidden") return;
    e.preventDefault();
    if (!animando){ alvo = atual = scrollY; }
    const d = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaY;
    alvo = Math.max(0, Math.min(max(), alvo + d * 1.1));
    if (!animando){ animando = true; requestAnimationFrame(passo); }
  }, {passive: false});
  // se a página rolar por outro caminho (teclado, link, barra), a rolagem suave acompanha
  addEventListener("scroll", () => { if (!animando) alvo = atual = scrollY; }, {passive: true});
})();

// home: libera as seções adiadas uma por vez, com o aparelho livre, para a rolagem não mudar de tamanho no meio
(function(){
  const fila = [...document.querySelectorAll(".adia > .cena")];
  if (!fila.length) return;
  const livre = s => { s.style.contentVisibility = "visible"; };
  if (location.hash) return fila.forEach(livre); // chegou por um link direto para uma seção
  const espera = window.requestIdleCallback ? f => requestIdleCallback(f, {timeout: 1500}) : f => setTimeout(f, 200);
  const proxima = () => { const s = fila.shift(); if (s){ livre(s); espera(proxima); } };
  // clicou num atalho antes de terminar: libera tudo já
  document.addEventListener("click", e => { if (e.target.closest && e.target.closest('a[href*="#"]')) fila.splice(0).forEach(livre); }, true);
  const comeca = () => espera(proxima);
  document.readyState === "complete" ? comeca() : addEventListener("load", comeca, {once: true});
})();

// motion do portão (home): toca uma vez quando aparece; se a pessoa sair e voltar, toca de novo
(function(){
  const m = document.querySelector(".mp");
  // roda também com "reduzir movimento" (pedido do Max, 22/12): é um desenho pequeno, que não mexe a página
  if (!m || !("IntersectionObserver" in window)) return;
  new IntersectionObserver(es => es.forEach(e => {
    if (e.intersectionRatio >= .5) m.classList.add("toca");
    else if (!e.isIntersecting) m.classList.remove("toca");
  }), {threshold: [0, .5]}).observe(m);
})();
