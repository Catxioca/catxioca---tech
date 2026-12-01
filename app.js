(function () {
  "use strict";
  var C = window.DTP, $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var P = { // ícones simples (stroke)
    laptop: "M4 6h16v10H4zM2 19h20", desktop: "M3 4h18v12H3zM8 20h8M12 16v4", kbd: "M2 7h20v10H2zM6 11h1M10 11h1M14 11h1M18 11h1M7 14h10",
    print: "M7 9V3h10v6M5 17H3V9h18v8h-2M7 14h10v7H7z", chip: "M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4",
    phone: "M8 2h8v20H8zM11 19h2", plug: "M9 2v5M15 2v5M6 7h12v4a6 6 0 01-12 0zM12 17v5", head: "M4 15v-3a8 8 0 0116 0v3M4 14h3v6H4zM17 14h3v6h-3z",
    disk: "M3 6h18v12H3zM7 14h.01M11 14h6", tool: "M14 6a4 4 0 005 5l-9 9a2.5 2.5 0 01-4-4l9-9a4 4 0 00-1-1z", net: "M12 3v6M12 9H5v6M12 9h7v6M3 15h4v5H3zM17 15h4v5h-4zM10 3h4v4h-4z"
  };
  var icon = function (k) { return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + (P[k] || P.chip) + '"/></svg>'; };
  var wa = function (n, msg) { return "https://wa.me/" + n + "?text=" + encodeURIComponent(msg); };

  // Selecção do número de WhatsApp
  var dlg = $("#dlg");
  function pick(msg, label) {
    $("#dlgP").textContent = label;
    $("#dlgL").innerHTML = C.whatsapp.map(function (w) {
      return '<a class="btn btn-wa" target="_blank" rel="noopener" href="' + wa(w.number, msg) + '">' + esc(w.display) + "</a>";
    }).join("");
    if (dlg.showModal) dlg.showModal(); else window.open(wa(C.whatsapp[0].number, msg), "_blank", "noopener");
  }
  $("#dlgL").addEventListener("click", function (e) { if (e.target.closest("a") && dlg.close) dlg.close(); });
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-wa]"); if (!b) return;
    if (b.dataset.wa === "general") pick(C.generalMessage, "Escolha o número para falar connosco.");
    else if (b.dataset.wa === "svc") pick("Olá, Catxioca Tech! Gostaria de pedir orçamento para: " + b.dataset.name + ".", "Serviço: " + b.dataset.name);
    else { var p = C.products.filter(function (x) { return x.id == b.dataset.wa; })[0];
      if (p) pick("Olá, Catxioca Tech! Gostaria de saber o preço e a disponibilidade de: " + p.name + ".", "Produto: " + p.name); }
  });

  // Números nos botões, contactos e selects
  $("#heroWa").innerHTML = C.whatsapp.map(function (w) { return '<a class="btn btn-wa" target="_blank" rel="noopener" href="' + wa(w.number, C.generalMessage) + '">' + esc(w.label) + ": " + esc(w.display) + "</a>"; }).join("");
  $("#ctWa").innerHTML = C.whatsapp.map(function (w) { return '<a target="_blank" rel="noopener" href="' + wa(w.number, C.generalMessage) + '">' + esc(w.display) + "</a>"; }).join("");
  var ml = $("#ctMail"); ml.textContent = C.email; ml.href = "mailto:" + C.email;
  $("#ctHours").textContent = C.hours; $("#ctLoc").textContent = C.location;
  $("#ftC").innerHTML = esc(C.email) + " | " + C.whatsapp.map(function (w) { return esc(w.display); }).join(" | ");
  $("#yr").textContent = new Date().getFullYear();
  ["#numSel", "#numSel2"].forEach(function (s) { $(s).innerHTML = C.whatsapp.map(function (w, i) { return '<option value="' + i + '">' + esc(w.display) + "</option>"; }).join(""); });

  // Serviços
  $("#svc").innerHTML = C.services.map(function (g) {
    return '<article class="card">' + icon(g.icon) + "<h3>" + esc(g.group) + "</h3><ul>" + g.items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") +
      '</ul><button class="btn btn-pri" data-wa="svc" data-name="' + esc(g.group) + '">Pedir orçamento</button></article>';
  }).join("");

  // Promoções
  if (C.promos && C.promos.length) {
    $("#promos").hidden = false;
    $("#promoList").innerHTML = C.promos.map(function (p) { return '<div class="card"><h3>' + esc(p.title) + "</h3><p>" + esc(p.text) + "</p></div>"; }).join("");
  }

  // Loja: filtros + pesquisa
  var cat = "Todos", q = "";
  var kz = new Intl.NumberFormat("pt-AO");
  function chips() {
    $("#chips").innerHTML = ["Todos"].concat(C.categories).map(function (c) { return '<button class="chip" type="button" aria-pressed="' + (c === cat) + '" data-c="' + esc(c) + '">' + esc(c) + "</button>"; }).join("");
  }
  function render() {
    var n = q.trim().toLowerCase();
    var list = C.products.filter(function (p) { return (cat === "Todos" || p.cat === cat) && (!n || (p.name + " " + p.desc + " " + p.cat).toLowerCase().indexOf(n) > -1); });
    $("#count").textContent = list.length + (list.length === 1 ? " produto" : " produtos");
    $("#grid").innerHTML = list.length ? list.map(function (p) {
      var av = p.available === true ? ['ok', 'Disponível'] : p.available === false ? ['no', 'Indisponível'] : ['', 'Consultar disponibilidade'];
      return '<article class="prod"><div class="pimg">' + (p.image ? '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy" width="400" height="300">' : icon(p.icon)) +
        (p.demo === false ? "" : '<span class="demo">Exemplo</span>') + '</div><div class="pb"><span class="pcat">' + esc(p.cat) + "</span><h3>" + esc(p.name) + '</h3><p class="pd">' + esc(p.desc) + "</p>" +
        '<span class="price">' + (p.price == null ? "Preço sob consulta" : kz.format(p.price) + " Kz") + '</span><span class="av ' + av[0] + '">' + av[1] + "</span>" +
        '<button class="btn btn-wa" data-wa="' + p.id + '">Consultar no WhatsApp</button></div></article>';
    }).join("") : '<div class="empty">Nenhum produto encontrado. Experimente outra pesquisa ou <button class="btn btn-wa" data-wa="general">fale connosco</button>.</div>';
  }
  $("#chips").addEventListener("click", function (e) { var b = e.target.closest("[data-c]"); if (b) { cat = b.dataset.c; chips(); render(); } });
  $("#q").addEventListener("input", function (e) { q = e.target.value; render(); });
  chips(); render();
  if (C.products.some(function (p) { return p.demo !== false; })) $("#demoNote").hidden = false;

  // FAQ
  $("#faqList").innerHTML = C.faqs.map(function (f) { return "<details><summary>" + esc(f[0]) + "</summary><p>" + esc(f[1]) + "</p></details>"; }).join("");

  // Menu móvel
  var bg = $("#burger"), nav = $("#nav");
  bg.addEventListener("click", function () { var o = nav.classList.toggle("open"); bg.setAttribute("aria-expanded", o); bg.setAttribute("aria-label", o ? "Fechar menu" : "Abrir menu"); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) { nav.classList.remove("open"); bg.setAttribute("aria-expanded", "false"); } });

  // Formulários: validação, honeypot, limite de envios; sem envio simulado (WhatsApp/email)
  var last = 0;
  function form(id, errId, build) {
    var f = $(id), er = $(errId);
    f.addEventListener("submit", function (e) {
      e.preventDefault(); er.textContent = ""; er.className = "err";
      var d = new FormData(f), v = function (k) { return String(d.get(k) || "").trim(); };
      if (v("website")) return; // honeypot
      if (Date.now() - last < 15000) { er.textContent = "Aguarde alguns segundos antes de enviar de novo."; return; }
      if (v("nome").length < 2) { er.textContent = "Indique o seu nome."; return; }
      if (d.has("tel") && !/^\+?[\d\s-]{7,20}$/.test(v("tel"))) { er.textContent = "Indique um telefone válido."; return; }
      if (v("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) { er.textContent = "Indique um email válido."; return; }
      if (d.has("servico") && !v("servico")) { er.textContent = "Indique o serviço ou equipamento."; return; }
      if (v("msg").length < 10) { er.textContent = "Escreva uma mensagem com pelo menos 10 caracteres."; return; }
      var m = build(v), mail = e.submitter && e.submitter.value === "mail"; last = Date.now();
      if (mail) { var ml2 = document.createElement("a"); ml2.href = "mailto:" + C.email + "?subject=" + encodeURIComponent(m.s) + "&body=" + encodeURIComponent(m.t); document.body.appendChild(ml2); ml2.click(); ml2.remove(); }
      else window.open(wa(C.whatsapp[+v("num")].number, m.t), "_blank", "noopener");
      er.className = "err ok"; er.textContent = "Abrimos a aplicação escolhida. O pedido só fica enviado depois de o confirmar lá.";
    });
  }
  form("#fq", "#fqErr", function (v) { return { s: v("tipo") + " - " + v("nome"), t: "Olá, Catxioca Tech!\nPedido: " + v("tipo") + "\nNome: " + v("nome") + "\nTelefone: " + v("tel") + (v("email") ? "\nEmail: " + v("email") : "") + "\nServiço/equipamento: " + v("servico") + "\nDescrição: " + v("msg") }; });
  form("#fc", "#fcErr", function (v) { return { s: "Contacto - " + v("nome"), t: "Olá, Catxioca Tech! Sou " + v("nome") + ".\n" + v("msg") }; });
})();
