/* --- Filtros do Catálogo --- */
function filtrarProdutos() {
  const categoria     = $('#filtro-categoria').val();
  const preco         = $('#filtro-preco').val();
  const disponibilidade = $('#filtro-disponibilidade').val();
  const busca         = $('#busca').val().toLowerCase();

  let visiveis = 0;

  $('.card-produto').each(function() {
    const cardCategoria      = $(this).data('categoria');
    const cardPreco          = $(this).data('preco');
    const cardDisponibilidade = $(this).data('disponibilidade');
    const cardNome           = $(this).find('h3').text().toLowerCase();

    const bateCategoria      = !categoria      || cardCategoria === categoria;
    const batePreco          = !preco          || cardPreco === preco;
    const bateDisponibilidade = !disponibilidade || cardDisponibilidade === disponibilidade;
    const bateBusca          = !busca          || cardNome.includes(busca);

    if (bateCategoria && batePreco && bateDisponibilidade && bateBusca) {
      $(this).show();
      visiveis++;
    } else {
      $(this).hide();
    }
  });

  /* Mostra mensagem se nenhum produto for encontrado */
  if (visiveis === 0) {
    $('#sem-resultados').show();
  } else {
    $('#sem-resultados').hide();
  }
}

/* Escuta mudanças nos filtros */
$('#filtro-categoria, #filtro-preco, #filtro-disponibilidade').on('change', filtrarProdutos);

/* Escuta digitação no campo de busca */
$('#busca').on('input', filtrarProdutos);