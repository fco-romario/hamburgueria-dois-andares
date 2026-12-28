const $ = (id) => document.getElementById(id);
const dinheiro = (centavos) => (centavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }).replace(/\u00a0/g, " ");
const PRODUTOS = {};
CARDAPIO.forEach((c) => c.itens.forEach((i) => { PRODUTOS[i.id] = i; }));

/* ---------- Horário ---------- */
const DIAS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
const hora = (h) => { const m = Math.round((h % 1) * 60); return `${Math.floor(h) % 24}h${m ? String(m).padStart(2, "0") : ""}`; };

function agoraNaLoja(data) {
  const p = {};
  new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
    .formatToParts(data).forEach((x) => { p[x.type] = x.value; });
  return { dia: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday), h: Number(p.hour) + Number(p.minute) / 60 };
}

function estadoDaLoja(data) {
  const { dia, h } = agoraNaLoja(data || new Date());
  const ontem = LOJA.horarios[(dia + 6) % 7], hoje = LOJA.horarios[dia];
  if (ontem && h + 24 < ontem[1]) return { aberto: true, texto: `Aberto até ${hora(ontem[1])}` };
  if (hoje && h >= hoje[0] && h < hoje[1]) return { aberto: true, texto: `Aberto até ${hora(hoje[1])}` };
  for (let i = 0; i <= 7; i++) {
    const d = (dia + i) % 7, f = LOJA.horarios[d];
    if (!f || (i === 0 && h >= f[0])) continue;
    return { aberto: false, texto: `Fechado. Abre ${i === 0 ? "hoje" : i === 1 ? "amanhã" : DIAS[d]} às ${hora(f[0])}` };
  }
  return { aberto: false, texto: "Fechado" };
}

function mostrarEstado() {
  const e = estadoDaLoja();
  $("estado").textContent = e.texto;
  $("estado").classList.toggle("aberto", e.aberto);
  $("aviso-fechado").textContent = e.aberto ? "" : `${e.texto}. O pedido será respondido quando a loja abrir.`;
}

/* ---------- Carrinho ---------- */
let carrinho = [];
try {
  carrinho = JSON.parse(localStorage.getItem("carrinho-dois-andares") || "[]").filter((l) => PRODUTOS[l.id] && l.qtd > 0 && Array.isArray(l.extras));
} catch (e) { carrinho = []; }

const precoUnitario = (l) => PRODUTOS[l.id].preco + ADICIONAIS.filter((a) => l.extras.includes(a.id)).reduce((s, a) => s + a.preco, 0);
const subtotal = () => carrinho.reduce((s, l) => s + precoUnitario(l) * l.qtd, 0);
const tipoEntrega = () => document.querySelector('input[name="tipo"]:checked').value;
const taxa = () => (tipoEntrega() === "Entrega" ? LOJA.taxaEntrega : 0);
const nomesExtras = (l) => ADICIONAIS.filter((a) => l.extras.includes(a.id)).map((a) => a.nome);

function adicionar(id, extras, obs, qtd) {
  const igual = carrinho.find((l) => l.id === id && l.obs === obs && l.extras.join() === extras.join());
  if (igual) igual.qtd += qtd; else carrinho.push({ id, extras, obs, qtd });
  $("anuncio").textContent = `${PRODUTOS[id].nome} adicionado ao pedido.`;
  atualizar();
}

function el(tag, classe, texto) {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texto !== undefined) e.textContent = texto;
  return e;
}

function atualizar() {
  try { localStorage.setItem("carrinho-dois-andares", JSON.stringify(carrinho)); } catch (e) { /* segue sem salvar */ }
  const qtd = carrinho.reduce((s, l) => s + l.qtd, 0);
  $("abrir-carrinho").hidden = qtd === 0;
  document.body.classList.toggle("com-barra", qtd > 0);
  $("barra-qtd").textContent = qtd === 1 ? "1 item" : `${qtd} itens`;
  $("barra-total").textContent = dinheiro(subtotal());
  $("carrinho-vazio").hidden = qtd > 0;
  $("dados").hidden = $("carrinho-pe").hidden = qtd === 0;

  const lista = $("carrinho-itens");
  lista.textContent = "";
  carrinho.forEach((l, i) => {
    const li = el("li"), texto = el("div"), nome = PRODUTOS[l.id].nome;
    texto.append(el("strong", "", nome));
    const detalhe = nomesExtras(l).concat(l.obs || []).join(", ");
    if (detalhe) texto.append(el("small", "", detalhe));
    const grupo = el("div", "qtd");
    [[-1, "−", "Diminuir"], [1, "+", "Aumentar"]].forEach(([d, sinal, acao]) => {
      const b = el("button", "", sinal);
      b.type = "button";
      b.setAttribute("aria-label", `${acao} ${nome}`);
      b.onclick = () => {
        l.qtd += d;
        if (l.qtd < 1) carrinho.splice(i, 1);
        atualizar();
        const botoes = lista.querySelectorAll("button");
        const alvo = botoes[Math.min(i * 2 + (d > 0 ? 1 : 0), botoes.length - 1)];
        (alvo || $("janela-carrinho").querySelector("[data-fechar]")).focus();
      };
      grupo.append(b);
      if (d < 0) grupo.append(el("output", "", l.qtd));
    });
    li.append(texto, grupo, el("span", "preco", dinheiro(precoUnitario(l) * l.qtd)));
    lista.append(li);
  });

  const contas = $("contas");
  contas.textContent = "";
  const linhas = [["Itens", dinheiro(subtotal())]];
  if (taxa()) linhas.push(["Entrega", dinheiro(taxa())]);
  linhas.push(["Total", dinheiro(subtotal() + taxa())]);
  linhas.forEach(([a, b]) => { const d = el("div"); d.append(el("dt", "", a), el("dd", "", b)); contas.append(d); });
}

function montarMensagem(d) {
  const linhas = [`*Pedido: ${LOJA.nome}*`, ""];
  carrinho.forEach((l) => {
    linhas.push(`${l.qtd}x ${PRODUTOS[l.id].nome}: ${dinheiro(precoUnitario(l) * l.qtd)}`);
    nomesExtras(l).forEach((n) => linhas.push(`   + ${n}`));
    if (l.obs) linhas.push(`   Obs.: ${l.obs}`);
  });
  linhas.push("", `Itens: ${dinheiro(subtotal())}`);
  if (taxa()) linhas.push(`Entrega: ${dinheiro(taxa())}`);
  linhas.push(`*Total: ${dinheiro(subtotal() + taxa())}*`, "", `Nome: ${d.nome}`);
  linhas.push(d.tipo === "Entrega" ? `Entregar em: ${d.endereco}` : "Retirada no balcão");
  linhas.push(`Pagamento: ${d.pagamento}${d.pagamento === "Dinheiro" && d.troco ? ` (troco para ${d.troco})` : ""}`);
  if (d.obs) linhas.push(`Observação: ${d.obs}`);
  return linhas.join("\n");
}

/* ---------- Janela do item ---------- */
let escolha = null;
const extrasMarcados = () => Array.from(document.querySelectorAll("#item-adicionais input:checked")).map((c) => c.value);

function atualizarItem() {
  const extras = extrasMarcados();
  const camadas = escolha.produto.camadas.concat(ADICIONAIS.filter((a) => extras.includes(a.id)).map((a) => a.camada));
  $("item-desenho").innerHTML = desenharBurger(camadas, 200);
  $("item-qtd").textContent = escolha.qtd;
  $("item-total").textContent = dinheiro(precoUnitario({ id: escolha.produto.id, extras }) * escolha.qtd);
}

function abrirItem(produto) {
  escolha = { produto, qtd: 1 };
  $("item-nome").textContent = produto.nome;
  $("item-descricao").textContent = produto.descricao;
  $("item-obs").value = "";
  $("item-adicionais").innerHTML = ADICIONAIS.map((a) => `<label><input type="checkbox" value="${a.id}"> <span>${a.nome}</span> <span>+ ${dinheiro(a.preco)}</span></label>`).join("");
  atualizarItem();
  $("janela-item").showModal();
}

$("item-adicionais").addEventListener("change", atualizarItem);
$("item-menos").onclick = () => { escolha.qtd = Math.max(1, escolha.qtd - 1); atualizarItem(); };
$("item-mais").onclick = () => { escolha.qtd += 1; atualizarItem(); };
$("form-item").addEventListener("submit", (e) => {
  e.preventDefault();
  adicionar(escolha.produto.id, extrasMarcados(), $("item-obs").value.trim(), escolha.qtd);
  $("janela-item").close();
});

/* ---------- Janela do pedido ---------- */
$("abrir-carrinho").onclick = () => { mostrarEstado(); $("janela-carrinho").showModal(); };
$("form-pedido").addEventListener("change", () => {
  const entrega = tipoEntrega() === "Entrega";
  $("campo-endereco").hidden = !entrega;
  $("endereco").disabled = !entrega;
  $("campo-troco").hidden = $("pagamento").value !== "Dinheiro";
  atualizar();
});
$("form-pedido").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!carrinho.length) return;
  const f = new FormData(e.target), d = {};
  ["tipo", "nome", "endereco", "pagamento", "troco", "obs"].forEach((c) => { d[c] = (f.get(c) || "").trim(); });
  window.open(`https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(montarMensagem(d))}`, "_blank", "noopener");
});
document.querySelectorAll("dialog").forEach((j) => {
  j.addEventListener("click", (e) => { if (e.target === j || e.target.closest("[data-fechar]")) j.close(); });
});

/* ---------- Página ---------- */
CARDAPIO.forEach((c) => {
  const link = el("a", "", c.titulo);
  link.href = `#${c.id}`;
  $("categorias").append(link);
  const secao = el("section"), lista = el("ul", c.id === "burgers" ? "burgers" : "simples");
  secao.id = c.id;
  secao.append(el("h2", "", c.titulo), lista);
  c.itens.forEach((p) => {
    const li = el("li"), texto = el("div", "texto"), botao = el("button", "botao botao-menor", p.camadas ? "Escolher" : "Adicionar");
    if (p.camadas) { const d = el("div", "desenho"); d.setAttribute("aria-hidden", "true"); d.innerHTML = desenharBurger(p.camadas, 190); li.append(d); }
    texto.append(el("h3", "", p.nome), el("p", "", p.descricao));
    botao.type = "button";
    botao.setAttribute("aria-label", `${botao.textContent} ${p.nome}`);
    botao.onclick = () => (p.camadas ? abrirItem(p) : adicionar(p.id, [], "", 1));
    const pe = el("div", "pe");
    pe.append(el("span", "preco", dinheiro(p.preco)), botao);
    li.append(texto, pe);
    lista.append(li);
  });
  $("cardapio").append(secao);
});
[1, 2, 3, 4, 5, 6, 0].forEach((d) => {
  const f = LOJA.horarios[d], linha = el("div");
  linha.append(el("dt", "", DIAS[d][0].toUpperCase() + DIAS[d].slice(1)), el("dd", "", f ? `${hora(f[0])} às ${hora(f[1])}` : "Fechado"));
  $("horarios").append(linha);
});
$("torre").innerHTML = desenharBurger(["alface", "tomate", "carne", "queijo", "bacon", "carne", "queijo", "cebola", "picles", "ovo"]);
mostrarEstado();
setInterval(mostrarEstado, 60000);
atualizar();
