/* ===== CARDÁPIO — o estabelecimento edita só este arquivo =====
   preco: número (ex.: 6.5) mostra o valor e soma o total. null = "a consultar".
   alcool: true exige confirmação de maioridade.
   Itens abaixo são EXEMPLOS: confirme com o dono.                      */
const F = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=500&q=70`;
const CARDAPIO = [
  { categoria: 'Cervejas', alcool: true, foto: F('1767023447884-e809b3620c16'), itens: [
    { id: 'lata', nome: 'Cerveja lata', detalhe: '350 ml, gelada', preco: null },
    { id: 'long', nome: 'Long neck', detalhe: '330 ml', preco: null },
    { id: 'litrao', nome: 'Litrão', detalhe: '1 litro, retornável', preco: null },
    { id: 'fardo', nome: 'Fardo de latas', detalhe: '12 unidades', preco: null } ] },
  { categoria: 'Sem álcool', foto: F('1568657624422-1b8713e79461'), itens: [
    { id: 'refri2', nome: 'Refrigerante 2 L', detalhe: 'Pergunte os sabores', preco: null },
    { id: 'refrilata', nome: 'Refrigerante lata', detalhe: '350 ml', preco: null },
    { id: 'agua', nome: 'Água mineral', detalhe: '500 ml', preco: null },
    { id: 'energetico', nome: 'Energético', detalhe: 'Lata', preco: null } ] },
  { categoria: 'Petiscos', foto: F('1701341964637-94945a277fe0'), itens: [
    { id: 'amendoim', nome: 'Amendoim', detalhe: 'Pacote', preco: null },
    { id: 'salgadinho', nome: 'Salgadinho', detalhe: 'Pacote', preco: null },
    { id: 'torresmo', nome: 'Torresmo', detalhe: 'Pacote', preco: null } ] },
  { categoria: 'Para o churrasco', foto: F('1621851709622-e19c9a4f0cc5'), itens: [
    { id: 'gelo', nome: 'Gelo', detalhe: 'Saco', preco: null },
    { id: 'carvao', nome: 'Carvão', detalhe: 'Saco', preco: null },
    { id: 'copos', nome: 'Copos descartáveis', detalhe: 'Pacote', preco: null } ] },
];
