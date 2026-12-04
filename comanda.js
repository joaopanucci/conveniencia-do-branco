/* Cardápio e comanda */
(() => {
  const qty = new Map();
  const money = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const el = (tag, props = {}, ...kids) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...kids);
    return node;
  };
  const all = CARDAPIO.flatMap((c) => c.itens.map((i) => ({ ...i, alcool: !!c.alcool })));
  const board = document.querySelector('#cardapio-lista');
  const lines = document.querySelector('#comanda-linhas');
  const total = document.querySelector('#comanda-total');
  const age = document.querySelector('#maior');
  const warn = document.querySelector('#comanda-aviso');
  const bar = document.querySelector('#barra');

  CARDAPIO.forEach((cat) => {
    const list = el('ul');
    cat.itens.forEach((item) => {
      const count = el('output', { textContent: '0' });
      const change = (step) => {
        const n = Math.max(0, Math.min(99, (qty.get(item.id) || 0) + step));
        n ? qty.set(item.id, n) : qty.delete(item.id);
        count.textContent = n;
        row.classList.toggle('picked', n > 0);
        update();
      };
      const less = el('button', { type: 'button', textContent: '−', ariaLabel: `Tirar ${item.nome}` });
      const more = el('button', { type: 'button', textContent: '+', ariaLabel: `Adicionar ${item.nome}` });
      less.addEventListener('click', () => change(-1));
      more.addEventListener('click', () => change(1));
      const row = el('li', {},
        el('div', { className: 'info' }, el('strong', { textContent: item.nome }), el('small', { textContent: item.detalhe })),
        el('span', { className: 'price', textContent: item.preco == null ? 'a consultar' : money(item.preco) }),
        el('div', { className: 'step' }, less, count, more));
      list.append(row);
    });
    board.append(el('section', { className: 'cat' },
      el('div', { className: 'cat-head' }, el('img', { src: cat.foto, alt: '', loading: 'lazy' }), el('h3', { textContent: cat.categoria })), list));
  });

  const picked = () => all.filter((i) => qty.has(i.id));
  function update() {
    const items = picked();
    lines.replaceChildren(...(items.length
      ? items.map((i) => el('li', {}, el('span', { textContent: `${qty.get(i.id)}x ${i.nome}` }),
          el('span', { textContent: i.preco == null ? '—' : money(i.preco * qty.get(i.id)) })))
      : [el('li', { textContent: 'Nada anotado ainda.' })]));
    const known = items.reduce((s, i) => s + (i.preco || 0) * qty.get(i.id), 0);
    const missing = items.some((i) => i.preco == null);
    total.textContent = !items.length ? '' : missing ? 'Total: confirmado pelo atendente' : `Total: ${money(known)}`;
    document.querySelector('#maior-linha').hidden = !items.some((i) => i.alcool);
    const count = items.reduce((s, i) => s + qty.get(i.id), 0);
    bar.hidden = !count;
    bar.textContent = `Ver comanda (${count} ${count === 1 ? 'item' : 'itens'})`;
    warn.textContent = '';
  }

  document.querySelector('#comanda').addEventListener('submit', (event) => {
    event.preventDefault();
    const items = picked();
    if (!items.length) { warn.textContent = 'Escolha pelo menos um item.'; return; }
    if (items.some((i) => i.alcool) && !age.checked) { warn.textContent = 'Confirme que você tem 18 anos ou mais.'; return; }
    const data = new FormData(event.target);
    const url = whatsLink([
      `Olá! Quero fazer um pedido na ${NOME}.`, '',
      ...items.map((i) => `${qty.get(i.id)}x ${i.nome} (${i.detalhe})`), '',
      `Nome: ${data.get('cliente').trim()}`,
      `Como receber: ${data.get('modo')}`,
      `Observação: ${data.get('obs').trim() || 'nenhuma'}`, '',
      total.textContent.startsWith('Total: confirmado') ? 'Pode me passar o valor total?' : total.textContent,
    ].join('\n'));
    window.open(url, '_blank', 'noopener');
    warn.textContent = 'Agora é só enviar a mensagem no WhatsApp. ';
    warn.append(el('a', { href: url, target: '_blank', rel: 'noopener', textContent: 'Não abriu? Toque aqui.' }));
  });
  bar.addEventListener('click', () => document.querySelector('#comanda').scrollIntoView());
  update();
})();
