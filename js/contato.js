/* ================================
   CHESHIRE'S PLUSHIES — contato.js
================================ */

/* --- Validação do formulário --- */
function validarCampo(id, erroId, mensagem) {
  const campo = $('#' + id);
  const valor = campo.val().trim();

  if (!valor) {
    campo.addClass('invalido');
    $('#' + erroId).text(mensagem);
    return false;
  }

  campo.removeClass('invalido');
  $('#' + erroId).text('');
  return true;
}

function validarEmail(id, erroId) {
  const campo = $('#' + id);
  const valor = campo.val().trim();
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!valor) {
    campo.addClass('invalido');
    $('#' + erroId).text('E-mail é obrigatório.');
    return false;
  }

  if (!regex.test(valor)) {
    campo.addClass('invalido');
    $('#' + erroId).text('Digite um e-mail válido.');
    return false;
  }

  campo.removeClass('invalido');
  $('#' + erroId).text('');
  return true;
}

/* Remove erro ao digitar */
$('.campo-grupo input, .campo-grupo select, .campo-grupo textarea').on('input change', function() {
  $(this).removeClass('invalido');
  $(this).siblings('.campo-erro').text('');
});

/* Envio do formulário */
$('#form-contato').on('submit', function(e) {
  e.preventDefault();

  const nomeValido      = validarCampo('nome', 'erro-nome', 'Nome é obrigatório.');
  const emailValido     = validarEmail('email', 'erro-email');
  const cidadeValida    = validarCampo('cidade', 'erro-cidade', 'Cidade é obrigatória.');
  const categoriaValida = validarCampo('categoria', 'erro-categoria', 'Selecione uma categoria.');
  const precoValido     = validarCampo('faixa-preco', 'erro-faixa-preco', 'Selecione uma faixa de preço.');
  const mensagemValida  = validarCampo('mensagem', 'erro-mensagem', 'Mensagem é obrigatória.');

  const tudoValido = nomeValido && emailValido && cidadeValida
    && categoriaValida && precoValido && mensagemValida;

  if (tudoValido) {
    Swal.fire({
      icon: 'success',
      title: 'Mensagem enviada! 💜',
      text: 'Nossa equipe responderá em até 24 horas.',
      confirmButtonColor: '#7B2FBE'
    });
    $('#form-contato')[0].reset();
  }
});