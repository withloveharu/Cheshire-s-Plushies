/* ================================
   CHESHIRE'S PLUSHIES — carrinho.js
================================ */

const precos = {
  1: 189.90,
  2: 249.90,
  3: 219.90
};

function formatarPreco(valor) {
  return 'R$ ' + valor.toFixed(2).replace('.', ',');
}

function atualizarResumo() {
  let subtotal = 0;

  $('.carrinho-item:visible').each(function() {
    const item = $(this).data('item') ||
      $(this).find('.item-remover').data('item');
    const qtd  = parseInt($(this).find('.quantidade').text());
    subtotal  += precos[item] * qtd;
  });

  const frete = subtotal > 0 ? 25.00 : 0;
  const total = subtotal + frete;

  $('#subtotal').text(formatarPreco(subtotal));
  $('#frete').text(subtotal > 350 ? 'Grátis' : formatarPreco(frete));
  $('#total').text(subtotal > 350
    ? formatarPreco(subtotal)
    : formatarPreco(total)
  );
}

/* Aumentar/diminuir quantidade */
$('.btn-quantidade').on('click', function() {
  const acao = $(this).data('acao');
  const item = $(this).data('item');
  const qtdEl = $('#qtd-' + item);
  let qtd = parseInt(qtdEl.text());

  if (acao === 'aumentar') {
    qtd++;
  } else if (acao === 'diminuir' && qtd > 1) {
    qtd--;
  }

  qtdEl.text(qtd);
  $('#preco-' + item).text(formatarPreco(precos[item] * qtd));
  atualizarResumo();
});

/* Remover item */
$('.item-remover').on('click', function() {
  const item = $(this).data('item');

  $('#item-' + item).fadeOut(300, function() {
    $(this).remove();
    verificarCarrinhoVazio();
    atualizarResumo();
  });
});

function verificarCarrinhoVazio() {
  if ($('.carrinho-item').length === 0) {
    $('#carrinho-vazio').show();
  }
}

/* Inicializa o resumo */
atualizarResumo();