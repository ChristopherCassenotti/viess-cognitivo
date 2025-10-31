## Visão Geral

O projeto tem como objetivo apresentar o curso de forma envolvente e profissional, com foco em **conversão** e **urgência**, utilizando elementos como contador regressivo, popup de cadastro e design escuro com alto contraste.

A estrutura foi pensada para oferecer **desempenho, clareza visual e facilidade de manutenção**, seguindo boas práticas de desenvolvimento frontend.


## Funcionalidades

-  **Hero Section** com headline impactante e CTA de conversão  
-  **Popup de cadastro dinâmico** (carregado via JavaScript)
-  **Validação completa do formulário** com Regex e verificação real de CPF  
-  **Contador regressivo** com limite de tempo para as vagas  
-  **Animação 3D** com **Three.js** integrada (objeto rotacionando)  
-  **Design dark mode** moderno e elegante  
-  **TailwindCSS** otimizado via CDN  
-  **Totalmente responsivo**


---

## Tecnologias Utilizadas

**HTML5** | Estrutura semântica da landing page 
**TailwindCSS** | Estilização responsiva e moderna 
**JavaScript (ES6+)** | Funcionalidades e interatividade 
**Three.js** | Animação e renderização 3D 
**Regex** | Validação dos campos do formulário 
**Import Maps** | Organização e carregamento modular dos scripts 
**Fontes Google (Inter, Material Symbols)** | Tipografia e ícones 

---

## Detalhes Técnicos

### Popup de Cadastro Dinâmico
O formulário de cadastro é carregado dinamicamente via JavaScript quando o usuário clica no botão **"Garantir minha vaga agora"**, sendo injetado no DOM dentro do container `#popup-cadastro`.

A validação é feita **por delegação de evento**, garantindo que o script funcione mesmo após o form ser injetado.

### Validação de CPF
A função `validaCPF()` aplica o algoritmo oficial de validação de CPF, descartando entradas inválidas ou repetitivas.

### Countdown
O script `countdown.js` cria um cronômetro regressivo que reinicia automaticamente quando o tempo expira, gerando senso de urgência.

### Three.js
O arquivo `livro.js` inicializa um objeto 3D (livro ou caixa) renderizado com **Three.js**, usando `OrbitControls` e `RoundedBoxGeometry`.
