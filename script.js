const senhaInput = document.getElementById('senha');
const copiarBtn = document.getElementById('copiar');
const gerarBtn = document.getElementById('gerar');
const tamanhoInput = document.getElementById('tamanho');
const valorTamanho = document.getElementById('valorTamanho');
const mensagem = document.getElementById('mensagem');
const textoForca = document.getElementById('textoForca');
const barraForca = document.getElementById('barraForca');
const dicaForca = document.getElementById('dicaForca');

const opcoes = {
  maiusculas: document.getElementById('maiusculas'),
  minusculas: document.getElementById('minusculas'),
  numeros: document.getElementById('numeros'),
  simbolos: document.getElementById('simbolos')
};

const caracteres = {
  maiusculas: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  minusculas: 'abcdefghijklmnopqrstuvwxyz',
  numeros: '0123456789',
  simbolos: '!@#$%&*()-_=+[]{}?'
};

function gerarSenha() {
  const tamanho = Number(tamanhoInput.value);
  let conjunto = '';
  let senha = '';

  Object.keys(opcoes).forEach((opcao) => {
    if (opcoes[opcao].checked) {
      conjunto += caracteres[opcao];
    }
  });

  if (conjunto === '') {
    senhaInput.value = '';
    mensagem.textContent = 'Selecione pelo menos uma opção de caractere.';
    atualizarForca('');
    return;
  }

  for (let i = 0; i < tamanho; i++) {
    const indice = Math.floor(Math.random() * conjunto.length);
    senha += conjunto[indice];
  }

  senhaInput.value = senha;
  mensagem.textContent = 'Senha gerada com sucesso.';
  atualizarForca(senha);
}

function atualizarForca(senha) {
  let pontos = 0;

  if (senha.length >= 8) pontos++;
  if (senha.length >= 12) pontos++;
  if (/[A-Z]/.test(senha)) pontos++;
  if (/[a-z]/.test(senha)) pontos++;
  if (/[0-9]/.test(senha)) pontos++;
  if (/[^A-Za-z0-9]/.test(senha)) pontos++;

  barraForca.classList.remove('fraca', 'media', 'forte');

  if (pontos <= 3) {
    textoForca.textContent = 'Fraca';
    barraForca.classList.add('fraca');
    dicaForca.textContent = 'Aumente o tamanho da senha e use mais tipos de caracteres.';
  } else if (pontos <= 5) {
    textoForca.textContent = 'Média';
    barraForca.classList.add('media');
    dicaForca.textContent = 'A senha é razoável, mas pode melhorar com símbolos e mais caracteres.';
  } else {
    textoForca.textContent = 'Forte';
    barraForca.classList.add('forte');
    dicaForca.textContent = 'Boa escolha. A senha possui boa variedade e tamanho adequado.';
  }
}

async function copiarSenha() {
  const senha = senhaInput.value;

  if (!senha) {
    mensagem.textContent = 'Gere uma senha antes de copiar.';
    return;
  }

  try {
    await navigator.clipboard.writeText(senha);
    mensagem.textContent = 'Senha copiada para a área de transferência.';
  } catch (erro) {
    mensagem.textContent = 'Não foi possível copiar automaticamente. Copie manualmente.';
  }
}

tamanhoInput.addEventListener('input', () => {
  valorTamanho.textContent = tamanhoInput.value;
  gerarSenha();
});

Object.values(opcoes).forEach((checkbox) => {
  checkbox.addEventListener('change', gerarSenha);
});

gerarBtn.addEventListener('click', gerarSenha);
copiarBtn.addEventListener('click', copiarSenha);

// Gera uma senha automaticamente ao abrir a página.
gerarSenha();
