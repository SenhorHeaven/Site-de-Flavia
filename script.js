/* =========================================================
   BIA SANTOS PONTO A PONTO
   Tudo o que você precisa editar está nesta primeira parte.
   ========================================================= */

/* 1) CONTATOS ------------------------------------------------
   whatsapp: só números, com 55 + DDD + número. Ex.: "5511987654321"  */
const CONTATO = {
  whatsapp: "5581920022029",
  instagram: "biasantospontoaponto",          // sem o @
};

/* 2) CATEGORIAS ---------------------------------------------- */
const CATEGORIAS = [
  { id: "tapetes",      nome: "Tapetes" },
  { id: "porta-copos",  nome: "Porta-copos" },
  { id: "centro-mesa",  nome: "Centros de mesa" },
  { id: "caminho-mesa", nome: "Caminhos de mesa" },
  { id: "sousplat",     nome: "Sousplats" },
  { id: "banheiro",     nome: "Jogos de banheiro" },
];

/* 3) PRODUTOS -------------------------------------------------
   foto:  caminho da imagem dentro da pasta img/produtos/
   preco: número (ex.: 89.9) ou null para mostrar "Preço sob consulta"
*/
const PRODUTOS = [
  { nome: "Tapete oval vinho com flores",      categoria: "tapetes",      preco: 65.00, foto: "img/produtos/tapete-oval-vinho.jpg",            descricao: "Vinho e cru, com flores rosas no centro." },
  { nome: "Jogo de banheiro vermelho",         categoria: "banheiro",     preco: 140.00, foto: "img/produtos/jogo-de-banheiro-vermelho.jpg",    descricao: "Três peças: tapete, contorno e tampa do vaso." },
  { nome: "Porta-copos branco e dourado",      categoria: "porta-copos",  preco: 7.00, foto: "img/produtos/porta-copos-branco-dourado.jpg",   descricao: "Pétalas em relevo com detalhe dourado." },
  { nome: "Centro de mesa natalino",           categoria: "centro-mesa",  preco: 49.00, foto: "img/produtos/centro-de-mesa-natal.jpg",         descricao: "Vermelho, verde e branco com acabamento dourado." },
  { nome: "Centro de mesa rosa",               categoria: "centro-mesa",  preco: 49.99, foto: "img/produtos/centro-de-mesa-rosa.jpg",          descricao: "Rosa e cru, com botões de flor em volta." },
  { nome: "Caminho de mesa com flor",          categoria: "caminho-mesa", preco: 99.90, foto: "img/produtos/caminho-de-mesa-flor.jpg",         descricao: "Cru, com flor vinho em relevo e folhas verdes." },
  { nome: "Caminho de mesa vinho",             categoria: "caminho-mesa", preco: 70.00, foto: "img/produtos/caminho-de-mesa-vinho.jpg",        descricao: "Vinho e branco, com miolo verde." },
  { nome: "Sousplat verde e dourado",          categoria: "sousplat",     preco: 34.90, foto: "img/produtos/sousplat-verde-dourado.jpg",       descricao: "Verde, branco e estrela dourada no centro." },
  { nome: "Sousplat ameixa e dourado",         categoria: "sousplat",     preco: 29.90, foto: "img/produtos/sousplat-ameixa-dourado.jpg",      descricao: "Cor ameixa com contorno dourado." },
];

/* 4) BANNERS DO TOPO -----------------------------------------
   Coloque as imagens em img/banners/. Sem imagem, aparece um fundo de cor. */
const BANNERS = [
  { titulo: "Tapetes",          texto: "Conforto para a sala, o quarto e a cozinha.", foto: "img/produtos/tapete-oval-vinho.jpg",          cor: "ameixa" },
  { titulo: "Caminhos de mesa", texto: "A peça que completa a decoração.",            foto: "img/produtos/caminho-de-mesa-flor.jpg",       cor: "salvia" },
  { titulo: "Porta-copos",      texto: "Charme e proteção para a sua mesa.",          foto: "img/produtos/porta-copos-branco-dourado.jpg", cor: "mostarda" },
  { titulo: "Sousplats",        texto: "Para receber com capricho em toda ocasião.",  foto: "img/produtos/sousplat-ameixa-dourado.jpg",    cor: "ameixa" },
];

/* =========================================================
   Daqui para baixo é o funcionamento do site.
   ========================================================= */

const reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const formatarPreco = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function linkWhats(mensagem) {
  const texto = mensagem || "Olá, Bia! Vim pelo site e gostaria de fazer uma encomenda.";
  return `https://wa.me/${CONTATO.whatsapp}?text=${encodeURIComponent(texto)}`;
}

function formatarTelefone(n) {
  const d = n.replace(/^55/, "");
  if (d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  if (d.length === 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return d;
}

/* Contatos em todos os links */
function preencherContatos() {
  document.querySelectorAll(".js-whats").forEach((a) => (a.href = linkWhats()));
  document.querySelectorAll(".js-insta").forEach((a) => (a.href = `https://instagram.com/${CONTATO.instagram}`));
  document.querySelectorAll(".js-whats-texto").forEach((el) => (el.textContent = formatarTelefone(CONTATO.whatsapp)));
  document.querySelectorAll(".js-insta-texto").forEach((el) => (el.textContent = `@${CONTATO.instagram}`));
  document.getElementById("ano").textContent = new Date().getFullYear();
}

/* Imagem com reserva: se a foto não existir, mostra um fundo de crochê */
function imagemComReserva(src, alt, classeReserva) {
  const img = document.createElement("img");
  img.src = src;
  img.alt = alt;
  img.loading = "lazy";
  img.addEventListener("error", () => {
    img.parentElement?.classList.add(classeReserva);
    img.remove();
  });
  return img;
}

/* ---------- Catálogo ---------- */
const textoPreco = (p) => (typeof p.preco === "number" ? formatarPreco(p.preco) : "Preço sob consulta");

/* Janela de detalhes da peça */
function abrirDetalhe(p) {
  const dlg = document.getElementById("detalhe");
  const cat = CATEGORIAS.find((c) => c.id === p.categoria);
  const img = dlg.querySelector(".detalhe__foto img");
  img.src = p.foto;
  img.alt = p.nome;
  dlg.querySelector(".detalhe__cat").textContent = cat ? cat.nome : "";
  dlg.querySelector(".detalhe__nome").textContent = p.nome;
  dlg.querySelector(".detalhe__desc").textContent = p.descricao || "";
  dlg.querySelector(".detalhe__preco").textContent = textoPreco(p);
  dlg.classList.remove("fechando");
  dlg.showModal();
  document.body.classList.add("sem-rolagem");
}

function fecharDetalhe() {
  const dlg = document.getElementById("detalhe");
  if (!dlg.open) return;
  if (reduzMovimento) { dlg.close(); return; }
  dlg.classList.add("fechando");
  dlg.addEventListener("animationend", () => dlg.close(), { once: true });
}

function montarDetalhe() {
  const dlg = document.getElementById("detalhe");
  dlg.querySelector(".detalhe__fechar").addEventListener("click", fecharDetalhe);
  dlg.addEventListener("click", (e) => { if (e.target === dlg) fecharDetalhe(); }); // clique fora fecha
  dlg.addEventListener("cancel", (e) => { e.preventDefault(); fecharDetalhe(); });  // tecla Esc
  dlg.addEventListener("close", () => {
    dlg.classList.remove("fechando");
    document.body.classList.remove("sem-rolagem");
  });
}

function montarGrade() {
  const grade = document.getElementById("grade");
  grade.innerHTML = "";

  PRODUTOS.forEach((p) => {
    const cat = CATEGORIAS.find((c) => c.id === p.categoria);
    const li = document.createElement("li");
    li.className = "peca";

    const foto = document.createElement("div");
    foto.className = "peca__foto";
    foto.dataset.nome = p.nome;
    foto.appendChild(imagemComReserva(p.foto, p.nome, "sem-foto"));
    const dica = document.createElement("span");
    dica.className = "peca__dica";
    dica.setAttribute("aria-hidden", "true");
    dica.textContent = "Ver detalhes";
    foto.appendChild(dica);

    const corpo = document.createElement("div");
    corpo.className = "peca__corpo";
    corpo.innerHTML = `
      <p class="peca__cat">${cat ? cat.nome : ""}</p>
      <h3 class="peca__nome"><button type="button" class="peca__abrir"></button></h3>
      ${p.descricao ? `<p class="peca__desc"></p>` : ""}
      <p class="peca__preco">${textoPreco(p)}</p>`;
    const abrir = corpo.querySelector(".peca__abrir");
    abrir.textContent = p.nome;
    abrir.setAttribute("aria-haspopup", "dialog");
    abrir.addEventListener("click", () => abrirDetalhe(p));
    if (p.descricao) corpo.querySelector(".peca__desc").textContent = p.descricao;

    li.append(foto, corpo);
    grade.appendChild(li);
  });
}

/* ---------- Banner do topo ---------- */
let slideAtual = 0;
let timer = null;

function montarBanner() {
  const trilho = document.getElementById("banner-trilho");
  const pontos = document.getElementById("banner-pontos");

  BANNERS.forEach((b, i) => {
    const slide = document.createElement("a");
    slide.href = "#catalogo";
    slide.className = `slide slide--${b.cor}`;
    slide.setAttribute("aria-roledescription", "slide");
    slide.setAttribute("aria-label", `${i + 1} de ${BANNERS.length}: ${b.titulo}`);
    slide.setAttribute("aria-hidden", i !== 0);
    slide.tabIndex = i === 0 ? 0 : -1;

    const img = imagemComReserva(b.foto, "", "sem-foto");
    img.loading = i === 0 ? "eager" : "lazy";
    slide.appendChild(img);

    const legenda = document.createElement("div");
    legenda.className = "slide__legenda";
    legenda.innerHTML = `<h2></h2><p></p><span>Ver peças</span>`;
    legenda.querySelector("h2").textContent = b.titulo;
    legenda.querySelector("p").textContent = b.texto;
    slide.appendChild(legenda);
    trilho.appendChild(slide);

    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "banner__ponto";
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", `Mostrar ${b.titulo}`);
    dot.setAttribute("aria-selected", i === 0);
    dot.addEventListener("click", () => { irPara(i); reiniciar(); });
    pontos.appendChild(dot);
  });

  irPara(0);
  if (!reduzMovimento && BANNERS.length > 1) {
    reiniciar();
    const banner = document.querySelector(".banner");
    banner.addEventListener("mouseenter", () => clearInterval(timer));
    banner.addEventListener("mouseleave", reiniciar);
    banner.addEventListener("focusin", () => clearInterval(timer));
  }
}

function irPara(i) {
  slideAtual = (i + BANNERS.length) % BANNERS.length;
  document.querySelectorAll(".slide").forEach((s, n) => {
    const ativo = n === slideAtual;
    s.classList.toggle("ativo", ativo);
    s.setAttribute("aria-hidden", !ativo);
    s.tabIndex = ativo ? 0 : -1;
  });
  document.querySelectorAll(".banner__ponto").forEach((d, n) => d.setAttribute("aria-selected", n === slideAtual));
}

function reiniciar() {
  clearInterval(timer);
  timer = setInterval(() => irPara(slideAtual + 1), 6000);
}

/* ---------- Menu no celular ---------- */
function montarMenu() {
  const btn = document.querySelector(".menu-btn");
  const menu = document.getElementById("menu");
  btn.addEventListener("click", () => {
    const aberto = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", !aberto);
    btn.setAttribute("aria-label", aberto ? "Abrir menu" : "Fechar menu");
    menu.classList.toggle("aberto", !aberto);
  });
  menu.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      btn.setAttribute("aria-expanded", "false");
      menu.classList.remove("aberto");
    })
  );
}

/* ---------- Cabeçalho: ganha borda e sombra ao rolar ---------- */
function montarBarra() {
  const barra = document.querySelector(".barra");
  const atualizar = () => barra.classList.toggle("rolou", window.scrollY > 8);
  window.addEventListener("scroll", atualizar, { passive: true });
  atualizar();
}

preencherContatos();
montarBarra();
montarGrade();
montarDetalhe();
montarBanner();
montarMenu();
