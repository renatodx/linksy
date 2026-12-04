const formulario = document.querySelector('#formulario');
const campo = document.querySelector('#link');
const erro = document.querySelector('#erro');
const resultado = document.querySelector('#resultado');

qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8'];

function validar(link) {
  if (link === '') return 'Digite um link.';
  if (link.length > 300) return 'Use um link com até 300 caracteres.';
  if (!/^https?:\/\/\S+\.\S+$/.test(link)) return 'Use um link completo, como https://exemplo.com';
  return '';
}

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const link = campo.value.trim();
  const mensagem = validar(link);
  erro.textContent = mensagem;
  campo.setAttribute('aria-invalid', mensagem !== '');

  if (mensagem) {
    resultado.textContent = 'Seu QR code aparece aqui.';
    return;
  }

  const qr = qrcode(0, 'M');
  qr.addData(link);
  qr.make();

  const imagem = document.createElement('img');
  imagem.src = qr.createDataURL(6);
  imagem.alt = 'QR code do link ' + link;
  resultado.replaceChildren(imagem);
});

console.assert(validar('abc') && !validar('https://unama.br'), 'validar() falhou');


