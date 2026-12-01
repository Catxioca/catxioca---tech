/* ====== CONFIGURAÇÃO EDITÁVEL — altere aqui sem mexer no resto do código ====== */
window.DTP = {
  brand: "Catxioca Tech",
  slogan: "Soluções Informáticas ao teu alcance",
  email: "datatechpro.ao@gmail.com",
  whatsapp: [
    { label: "WhatsApp 1", number: "244921249476", display: "+244 921 249 476" },
    { label: "WhatsApp 2", number: "244952939802", display: "+244 952 939 802" }
  ],
  generalMessage: "Olá, Catxioca Tech! Gostaria de obter mais informações sobre os vossos produtos e serviços.",
  hours: "Por confirmar — edite em assets/js/config.js",
  location: "Por confirmar — edite em assets/js/config.js",
  // Promoções reais: adicione itens {title, text}. Lista vazia = secção escondida.
  promos: [],
  services: [
    { group: "Assistência técnica", icon: "tool", items: [
      "Manutenção preventiva e correctiva de computadores", "Instalação e configuração de sistemas operativos",
      "Instalação de programas", "Formatação e optimização de computadores",
      "Diagnóstico e resolução de problemas", "Recuperação e cópia de segurança de dados"] },
    { group: "Redes e infraestrutura", icon: "net", items: [
      "Instalação e configuração de redes informáticas", "Configuração de routers", "Configuração de redes Wi-Fi",
      "Partilha de recursos e impressoras", "Suporte técnico a empresas"] },
    { group: "Soluções tecnológicas", icon: "chip", items: [
      "Consultoria informática", "Configuração de equipamentos",
      "Apoio na implementação de soluções tecnológicas", "Suporte e assistência técnica"] }
  ],
  categories: ["Informática", "Acessórios para telemóveis", "Armazenamento e conectividade"],
  /* Produtos DEMONSTRATIVOS. price: número em Kz ou null ("Preço sob consulta").
     available: true | false | null ("Consultar disponibilidade").
     image: caminho de foto real, ex. "assets/img/p1.jpg" (sem foto, usa-se um ícone). */
  products: [
    { id: 1, name: "Computador portátil", cat: "Informática", icon: "laptop", desc: "Modelo de exemplo. Indique marca, processador, RAM e armazenamento.", price: null, available: null },
    { id: 2, name: "Computador de secretária", cat: "Informática", icon: "desktop", desc: "Modelo de exemplo para escritório ou casa.", price: null, available: null },
    { id: 3, name: "Monitor", cat: "Informática", icon: "desktop", desc: "Monitor de exemplo. Indique tamanho e resolução.", price: null, available: null },
    { id: 4, name: "Teclado e rato", cat: "Informática", icon: "kbd", desc: "Conjunto de periféricos de exemplo.", price: null, available: null },
    { id: 5, name: "Impressora", cat: "Informática", icon: "print", desc: "Impressora de exemplo. Indique tipo e consumíveis.", price: null, available: null },
    { id: 6, name: "Memória RAM", cat: "Informática", icon: "chip", desc: "Módulo de exemplo. Indique capacidade e tipo (DDR3/DDR4).", price: null, available: null },
    { id: 7, name: "Capa para telemóvel", cat: "Acessórios para telemóveis", icon: "phone", desc: "Capa de exemplo. Indique o modelo compatível.", price: null, available: null },
    { id: 8, name: "Carregador e cabo USB", cat: "Acessórios para telemóveis", icon: "plug", desc: "Carregador de exemplo. Indique potência e conector.", price: null, available: null },
    { id: 9, name: "Auriculares", cat: "Acessórios para telemóveis", icon: "head", desc: "Auriculares de exemplo.", price: null, available: null },
    { id: 10, name: "Power bank", cat: "Acessórios para telemóveis", icon: "plug", desc: "Bateria portátil de exemplo. Indique capacidade em mAh.", price: null, available: null },
    { id: 11, name: "Disco SSD / HDD", cat: "Armazenamento e conectividade", icon: "disk", desc: "Disco de exemplo. Indique capacidade e interface.", price: null, available: null },
    { id: 12, name: "Pen drive e cartão de memória", cat: "Armazenamento e conectividade", icon: "disk", desc: "Armazenamento portátil de exemplo.", price: null, available: null }
  ],
  faqs: [
    ["Como posso pedir um orçamento?", "Preencha o formulário de orçamento e envie-o por WhatsApp ou email. Responderemos com os detalhes."],
    ["Como sei se um produto está disponível?", "Use o botão «Consultar no WhatsApp» no produto. A disponibilidade é confirmada em contacto directo."],
    ["Posso comprar online e pagar no site?", "Ainda não. As encomendas são combinadas por WhatsApp. O pagamento digital está previsto para uma fase futura."],
    ["Prestam assistência a empresas?", "Sim, o suporte técnico a empresas faz parte dos serviços. Peça um orçamento com os detalhes do seu caso."]
  ]
};
