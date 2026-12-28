// Este é o arquivo que muda de um cliente para outro.
// Preços em centavos: 2890 = R$ 28,90.
const LOJA = {
  nome: "Dois Andares",
  // Só dígitos: 55 + DDD + telefone. Vazio (demonstração): o WhatsApp pede para escolher um contato.
  whatsapp: "",
  taxaEntrega: 700,
  // Horário por dia, em horas. 24.5 = 0h30 do dia seguinte. null = fechado.
  horarios: {
    0: [18, 23],   // domingo
    1: null,       // segunda
    2: [18, 23],
    3: [18, 23],
    4: [18, 23],
    5: [18, 24.5],
    6: [18, 24.5], // sábado
  },
};

// "camadas" desenha o hambúrguer, de baixo para cima.
const ADICIONAIS = [
  { id: "carne", nome: "Mais uma carne", preco: 900, camada: "carne" },
  { id: "queijo", nome: "Queijo prato", preco: 400, camada: "queijo" },
  { id: "bacon", nome: "Bacon", preco: 600, camada: "bacon" },
  { id: "ovo", nome: "Ovo", preco: 350, camada: "ovo" },
  { id: "picles", nome: "Picles", preco: 250, camada: "picles" },
];

const CARDAPIO = [
  { id: "burgers", titulo: "Hambúrgueres", itens: [
    { id: "terreo", nome: "Térreo", preco: 2290, descricao: "Carne de 120 g, queijo prato e molho da casa.", camadas: ["carne", "queijo", "molho"] },
    { id: "dois-andares", nome: "Dois Andares", preco: 3290, descricao: "Duas carnes de 120 g, queijo em dobro, cebola roxa e picles.", camadas: ["carne", "queijo", "carne", "queijo", "cebola", "picles"] },
    { id: "cobertura", nome: "Cobertura", preco: 3690, descricao: "Carne de 120 g, queijo, bacon, ovo, alface e tomate.", camadas: ["alface", "tomate", "carne", "queijo", "bacon", "ovo"] },
    { id: "varanda", nome: "Varanda", preco: 2890, descricao: "Frango empanado, alface, tomate e molho da casa.", camadas: ["alface", "frango", "tomate", "molho"] },
    { id: "quintal", nome: "Quintal", preco: 2790, descricao: "Hambúrguer de grão-de-bico, alface, tomate e cebola roxa. Sem carne.", camadas: ["alface", "vegetal", "tomate", "cebola"] },
  ]},
  { id: "porcoes", titulo: "Porções", itens: [
    { id: "batata", nome: "Batata frita", preco: 1690, descricao: "300 g, com sal e páprica." },
    { id: "batata-bacon", nome: "Batata com queijo e bacon", preco: 2490, descricao: "300 g, para dividir." },
    { id: "aneis", nome: "Anéis de cebola", preco: 1890, descricao: "10 unidades, com molho da casa." },
  ]},
  { id: "bebidas", titulo: "Bebidas e doces", itens: [
    { id: "refri", nome: "Refrigerante em lata", preco: 700, descricao: "350 ml. Diga o sabor na observação do pedido." },
    { id: "agua", nome: "Água", preco: 400, descricao: "500 ml, com ou sem gás." },
    { id: "milkshake", nome: "Milk-shake de morango", preco: 1790, descricao: "400 ml." },
    { id: "brownie", nome: "Brownie", preco: 1290, descricao: "Chocolate meio amargo, servido morno." },
  ]},
];
