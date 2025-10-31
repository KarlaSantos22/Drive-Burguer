const cart = JSON.parse(localStorage.getItem('cart')) || [];
const pedidoItens = document.getElementById('pedido-itens');
const pedidoTotal = document.getElementById('pedido-total');

let total = 0;

cart.forEach(item => {
  const li = document.createElement('li');
  li.textContent = `${item.item} - € ${item.price.toFixed(2)}`;
  pedidoItens.appendChild(li);
  total += item.price;
});

pedidoTotal.textContent = total.toFixed(2);

document.getElementById('checkout-form').addEventListener('submit', (e) => {
  e.preventDefault();

  const nome = document.getElementById('nome').value;
  const endereco = document.getElementById('endereco').value;
  const telefone = document.getElementById('telefone').value;
  const pagamento = document.getElementById('pagamento').value;

  // Monta mensagem do pedido
  let mensagem = `🍔 *Novo Pedido - Drive Burguer*%0A`;
  mensagem += `👤 *Cliente:* ${nome}%0A`;
  mensagem += `🏠 *Endereço:* ${endereco}%0A`;
  mensagem += `📞 *Telefone:* ${telefone}%0A`;
  mensagem += `%0A*Itens do Pedido:*%0A`;

  cart.forEach(item => {
    mensagem += `- ${item.item} - € ${item.price.toFixed(2)}%0A`;
  });

  mensagem += `%0A💳 *Pagamento:* ${pagamento}%0A`;
  mensagem += `💰 *Total:* € ${total.toFixed(2)}%0A`;
  mensagem += `%0A🚚 Pedido realizado via site!`;

  // Número do WhatsApp (adicione o seu número com DDI e DDD)
  const numeroWhatsApp = "351923369446"; // Exemplo: 55 + DDD + número

  const link = `https://wa.me/${numeroWhatsApp}?text=${mensagem}`;

  alert("✅ Seu pedido foi confirmado! Você será redirecionado para o WhatsApp para enviar o pedido.");
  
  localStorage.removeItem('cart');
  window.open(link, '_blank');
  window.location.href = 'index.html';
});
