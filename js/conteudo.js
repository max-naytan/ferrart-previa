/* ==== CONTEÚDO DAS PÁGINAS: serviços, serviços de manutenção e portfólio (o número do WhatsApp fica em js/comum.js) ==== */
const SERVICOS = [
  {nome:"Portões", desc:"Basculante, deslizante, pivotante e social, com ou sem motor.", foto:"portao-meia-lua", pagina:"portoes.html"},
  {nome:"Portas, janelas e vitraux", desc:"Ferro e vidro sob medida, para casa e comércio.", foto:"portas-vidro-fachada", pagina:"portas-e-janelas.html"},
  {nome:"Grades", desc:"Para janelas, quadros de energia e fachadas, no desenho que você escolher.", foto:"grade-arabesco", pagina:"grades-e-corrimaos.html"},
  {nome:"Corrimãos e guarda-corpos", desc:"Sob medida para escadas, sacadas e varandas.", foto:"corrimao-escada", pagina:"grades-e-corrimaos.html"},
  {nome:"Móveis decorativos", desc:"Estantes, divisórias, araras e peças em ferro.", foto:"aparador-espelho-dourado", pagina:"moveis-de-ferro.html"}
];

// forma: "t" alta, "w" larga, "" normal. Fotos em fotos/<slug>-600.webp e -1400.webp
const TRABALHOS = [
  {slug:"portao-meia-lua-fachada", cat:"portoes", titulo:"Portão com detalhe em meia-lua", forma:"w"},
  {slug:"portao-ferro-madeira", cat:"portoes", titulo:"Portão de ferro com madeira", forma:"t"},
  {slug:"grade-arabesco", cat:"grades", titulo:"Grade decorativa com arabescos", forma:"t"},
  {slug:"portas-vidro-fachada", cat:"portas", titulo:"Portas de ferro e vidro na fachada", forma:""},
  {slug:"estante-divisoria-madeira", cat:"moveis", titulo:"Estante divisória com madeira", forma:"t"},
  {slug:"portao-laranja", cat:"portoes", titulo:"Portão com grade e chapa", forma:""},
  {slug:"porta-interna-quadriculada", cat:"portas", titulo:"Porta quadriculada de ferro e vidro", forma:"t"},
  {slug:"corrimao-escada", cat:"escadas", titulo:"Corrimão de ferro", forma:"t"},
  {slug:"portao-grafite-ripado", cat:"portoes", titulo:"Portão ripado grafite", forma:""},
  {slug:"divisoria-vazada", cat:"moveis", titulo:"Divisória vazada", forma:"t"},
  {slug:"portas-vidro-varanda", cat:"portas", titulo:"Portas de ferro e vidro", forma:"w"},
  {slug:"araras-loja", cat:"moveis", titulo:"Araras e estantes para loja", forma:""},
  {slug:"grade-quadro-energia", cat:"grades", titulo:"Grade de proteção para quadro de energia", forma:""},
  {slug:"divisoria-salao", cat:"moveis", titulo:"Divisória para salão de beleza", forma:""},
  {slug:"suporte-coluna-pedra", cat:"moveis", titulo:"Suporte de ferro sob medida", forma:""},
  {slug:"portao-correr-losangos", cat:"portoes", titulo:"Portão de correr com desenho em losangos", forma:"w"},
  {slug:"sacada-guarda-corpo", cat:"escadas", titulo:"Guarda-corpo de sacada e portão social", forma:"t"},
  {slug:"porta-madeira-ferro-vidro", cat:"portas", titulo:"Porta dupla de madeira com ferro e vidro", forma:"t"},
  {slug:"espelho-aparador", cat:"moveis", titulo:"Espelho com moldura e aparador de ferro", forma:"t"},
  {slug:"escada-guarda-corpo-vidro", cat:"escadas", titulo:"Guarda-corpo de ferro em escada interna", forma:""},
  {slug:"escada-corrimao", cat:"escadas", titulo:"Corrimão de ferro em escada", forma:""},
  {slug:"escada-guarda-corpo-externo", cat:"escadas", titulo:"Guarda-corpo e corrimão em área externa", forma:"w"},
  {slug:"portao-grade-preto", cat:"portoes", titulo:"Portão de grade preto", forma:""},
  {slug:"portao-ripado-marrom", cat:"portoes", titulo:"Portão ripado marrom com portão social", forma:"w"},
  {slug:"corrimao-branco-tubular", cat:"escadas", titulo:"Corrimão tubular branco", forma:"t"},
  {slug:"aparador-espelho-preto", cat:"moveis", titulo:"Aparador e espelho de ferro trabalhado", forma:"t"},
  {slug:"portao-terracota-recortes", cat:"portoes", titulo:"Portão de duas folhas com recortes e visores", forma:""},
  {slug:"guarda-corpo-arabesco-interno", cat:"escadas", titulo:"Guarda-corpo de escada com detalhes trabalhados", forma:""},
  {slug:"namoradeira-ferro", cat:"moveis", titulo:"Banco de ferro com encosto de coração", forma:"w"},
  {slug:"mesa-apoio-dourada", cat:"moveis", titulo:"Mesa de apoio dourada com tampo de vidro", forma:"t"},
  {slug:"fachada-portao-arabescos", cat:"portoes", titulo:"Portão de correr com arabescos e portão social", forma:"w"},
  {slug:"cadeiras-mesa-ferro", cat:"moveis", titulo:"Cadeiras, mesa de centro e espelho de ferro", forma:""},
  {slug:"corrimao-branco-tubular-2", cat:"escadas", titulo:"Corrimão e guarda-corpo tubular branco", forma:"w"},
  {slug:"aparador-dourado", cat:"moveis", titulo:"Aparador de ferro dourado", forma:"t"},
  {slug:"rosas-ferro-trepadeira", cat:"moveis", titulo:"Rosas de ferro em ramos", forma:"t"},
  {slug:"espelho-banco-ferro", cat:"moveis", titulo:"Espelho de ferro, banco e luminária", forma:"t"},
  {slug:"aparador-espelho-dourado", cat:"moveis", titulo:"Espelho, aparador e luminária de ferro", forma:""},
  {slug:"bicicleta-floreira", cat:"moveis", titulo:"Floreira de ferro em forma de bicicleta", forma:""}
];

// manutenção, automação e reparos (página Serviços). [CONFIRMAR COM A EMPRESA] quais destes ela faz.
const EXTRAS = [
  {nome:"Instalação de motores", desc:"Instalamos motor, central e acessórios no portão novo ou no que você já tem.", ic:"motor"},
  {nome:"Configuração de controles", desc:"Cadastramos os controles e ajustamos curso, velocidade e força do motor.", ic:"controle"},
  {nome:"Manutenção de portões", desc:"Revisamos, lubrificamos e ajustamos o portão que está pesado ou fazendo barulho.", ic:"chave"},
  {nome:"Pintura e repintura", desc:"Lixamos, tratamos a ferrugem e pintamos portões, grades e estruturas.", ic:"pincel"},
  {nome:"Reparos e solda", desc:"Consertamos peças quebradas, soldas soltas e partes amassadas.", ic:"solda"},
  {nome:"Troca de peças", desc:"Trocamos roldanas, trilhos, dobradiças, fechaduras e cremalheiras.", ic:"engrenagem"}
];
/* ==== FIM DO CONTEÚDO ==== */

const IC = {
  motor:'<rect x="3" y="7" width="13" height="10" rx="2"/><path d="M16 10h3l2 2-2 2h-3M7 7V5h5v2M6.5 12h6"/>',
  controle:'<rect x="7" y="2" width="10" height="20" rx="3"/><circle cx="12" cy="8" r="2"/><path d="M10 14h4M10 17h4"/>',
  chave:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8V21h3.2l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
  pincel:'<rect x="3" y="3" width="14" height="6" rx="1.5"/><path d="M17 6h3v5h-8v3"/><rect x="10.5" y="14" width="3" height="7" rx="1"/>',
  solda:'<path d="M4 20 14 10M12 8l4 4M15 5l4 4"/><path d="M19 15l1.5 1.5M17 18l1 2M21 12l1.5.5" />',
  engrenagem:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>'
};

// serviços: o nome leva à página do serviço
const srvs = document.getElementById("srvs");
if (srvs) srvs.innerHTML = SERVICOS.map(s =>
  `<article class="srv"><img src="fotos/${s.foto}-600.webp" alt="" loading="lazy" width="600" height="450">
   <h3 class="disp"><a href="${s.pagina}">${s.nome}</a></h3><p>${s.desc}</p>
   <a class="srv-link" href="${s.pagina}">Ver detalhes</a></article>`).join("") +
  `<article class="srv srv-cta"><h3 class="disp">Não achou o que precisa?</h3><p>Mande uma foto do local pelo WhatsApp. A gente avalia e diz o que dá para fazer.</p><a class="btn btn-sol js-wa" data-servico="" href="#contato"><svg viewBox="0 0 24 24"><use href="#i-wa"/></svg>Mandar uma foto</a></article>`;
const extras = document.getElementById("extras");
if (extras) extras.innerHTML = EXTRAS.map(s =>
  `<div class="card"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[s.ic]}</svg><h3>${s.nome}</h3><p>${s.desc}</p><a class="card-link js-wa" data-servico="${s.nome.toLowerCase()}" href="#contato">Pedir orçamento</a></div>`).join("");
const sel = document.getElementById("sel-servico");
if (sel) sel.innerHTML = [...SERVICOS, ...EXTRAS].map(s => `<option>${s.nome}</option>`).join("") + "<option>Outro</option>";

// galeria (o visor de fotos está em js/comum.js)
const gal = document.getElementById("gallery");
if (gal) gal.innerHTML = TRABALHOS.map(t => `<figure data-cat="${t.cat}" class="${t.forma}" tabindex="0">
  <img src="fotos/${t.slug}-600.webp" data-full="fotos/${t.slug}-1400.webp" alt="${t.titulo}, Serralheria Ferrart, Cerqueira César" loading="lazy">
  <figcaption>${t.titulo}</figcaption></figure>`).join("");
// ao filtrar, as fotos deslizam para o novo lugar (só as que estão na tela, para não pesar)
document.querySelectorAll(".filters button").forEach(b => b.addEventListener("click", () => {
  const figs = [...gal.querySelectorAll("figure")], raiz = document.documentElement;
  const muda = () => {
    document.querySelectorAll(".filters button").forEach(x => x.classList.toggle("on", x === b));
    figs.forEach(f => f.classList.toggle("hide", b.dataset.f !== "todos" && f.dataset.cat !== b.dataset.f));
  };
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return muda();
  const nomeia = () => figs.forEach((f, n) => { const r = f.getBoundingClientRect(); f.style.viewTransitionName = r.width && r.bottom > 0 && r.top < innerHeight ? "foto-" + n : ""; });
  raiz.classList.add("filtrando"); nomeia();
  const vt = document.startViewTransition(() => { muda(); figs.forEach(f => { f.classList.remove("rv", "in"); f.style.transitionDelay = ""; }); nomeia(); });
  vt.ready.catch(() => {});
  vt.finished.finally(() => { if (raiz._vt !== vt) return; raiz.classList.remove("filtrando"); figs.forEach(f => f.style.viewTransitionName = ""); });
  raiz._vt = vt;
}));

// formulário → WhatsApp
document.getElementById("form-orc")?.addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target;
  if (!f.nome.value.trim()){ f.nome.focus(); return; }
  const v = n => f[n].value.trim();
  const url = waUrl([`Nome: ${v("nome")}`, v("bairro") && `Bairro / cidade: ${v("bairro")}`, v("servico") && v("servico") !== "Outro" && `Serviço: ${v("servico")}`, v("msg") && `Mensagem: ${v("msg")}`]);
  if (url) window.open(url, "_blank", "noopener");
  else alert("O número do WhatsApp ainda não foi configurado no site.");
});
