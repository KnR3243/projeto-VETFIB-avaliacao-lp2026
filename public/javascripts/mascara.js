const campoTelefone = document.querySelector('input[name="telefone"]');

campoTelefone.addEventListener('input', function () {
  const numeros = campoTelefone.value.replace(/\D/g, '').slice(0, 11);
  let formatado = numeros;

  if (numeros.length > 10) {
    formatado = `(${numeros.slice(0, 2)}) ${numeros.slice(2, 7)}-${numeros.slice(7)}`;
  } else if (numeros.length > 6) {
    formatado = `(${numeros.slice(0, 2)}) ${numeros.slice(2, 6)}-${numeros.slice(6)}`;
  } else if (numeros.length > 2) {
    formatado = `(${numeros.slice(0, 2)}) ${numeros.slice(2)}`;
  } else if (numeros.length > 0) {
    formatado = `(${numeros}`;
  }

  campoTelefone.value = formatado;
});