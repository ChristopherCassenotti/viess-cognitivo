// Delegação: captura submit de QUALQUER form que aparecer depois
document.addEventListener('submit', function (event) {
    const form = event.target;
    if (!(form instanceof HTMLFormElement) || form.id !== 'formCadastro') return;

    event.preventDefault();

    // Pega os campos de dentro do próprio form
    const nome = form.querySelector('#name')?.value.trim() ?? '';
    const email = form.querySelector('#email')?.value.trim() ?? '';
    const senha = form.querySelector('#password')?.value.trim() ?? '';
    const confirmarSenha = form.querySelector('#confirm-password')?.value.trim() ?? '';
    const cpfRaw = form.querySelector('#cpf')?.value ?? '';

    const cpf = cpfRaw.replace(/[^\d]/g, '');

    // REGEX
    const regexNome = /^[A-Za-zÀ-ÿ]+(\s+[A-Za-zÀ-ÿ]+)+$/;          // nome + sobrenome
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;                // e-mail
    const regexSenha = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{6,}$/; // 6+ com letras e números
    const regexCPF = /^\d{11}$/;                                  // 11 dígitos (sem pontuação)

    if (!regexNome.test(nome)) 
      return alert('Digite seu nome completo (nome e sobrenome).');

    if (!regexEmail.test(email)) 
      return alert('Digite um e-mail válido.');

    if (!regexSenha.test(senha)) 
      return alert('A senha deve ter pelo menos 6 caracteres, incluindo letras e números.');
    
    if (senha !== confirmarSenha) 
      return alert('As senhas não conferem.');
    
    if (!regexCPF.test(cpf)) 
      return alert('Digite um CPF válido com 11 dígitos.');
    
    if (!validaCPF(cpf)) return alert('CPF inválido.');

    alert('Cadastro realizado com sucesso!');
});

// Máscara para CPF
document.addEventListener('input', (e) => {

    //Garante que o evento partiu de um input de texto
    if (!(e.target instanceof HTMLInputElement)) return;

    //Evita formatar outros inputs
    if (e.target.id !== 'cpf') return;

    //corta tudo que não é número e números a mais
    const onlyDigits = e.target.value.replace(/\D/g, '').slice(0, 11);
    e.target.value = onlyDigits

        .replace(/(\d{3})(\d)/, '$1.$2'/*insere um ponto entre o número*/) 
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
});

// Algoritmo do CPF
function validaCPF(cpf) {

  cpf = cpf.replace(/[^\d]+/g, '');

  // Verifica se tem 11 dígitos e se não é uma sequência repetida (ex: 11111111111)
  if (!cpf || cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) {
    return false;
  }

  let soma = 0;
  let resto;

  // Verifica o primeiro digito
  for (let i = 1; i <= 9; i++) {
    soma += parseInt(cpf[i - 1]) * (11 - i);
  }

  resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;

  if (resto !== parseInt(cpf[9])) {
    return false;
  }

  // Verifica o segundo digito
  soma = 0;
  for (let i = 1; i <= 10; i++) {
    soma += parseInt(cpf[i - 1]) * (12 - i);
  }

  resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;

  return resto === parseInt(cpf[10]);
}
