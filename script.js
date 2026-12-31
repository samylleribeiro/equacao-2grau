// VERIFICA SE TEM ITEM SALVO
// Executa assim que a página carrega para recuperar o histórico se tiver algo salvo
let resultadoEquacao2Salvo = localStorage.getItem("ultimaResultadoEquacao2");
if (resultadoEquacao2Salvo) {
    document.getElementById("resultado").innerHTML = resultadoEquacao2Salvo;
    // Garante que a caixinha branca aparece se houver histórico salvo
    document.querySelector('.container-resultado').style.display = 'block';
    // mostra o botão de limpar
    document.querySelector('.btn-limpar').style.display = 'inline-block';
}
let modoSalvo = localStorage.getItem("modoEscuro");
if (modoSalvo === "ativado") {
    document.body.classList.add("dark-mode");
    document.getElementById("btn-noturno").innerText = "☀️"; // Deixa o botão como Sol
}

// Função para calcular a equação
function resolverEquacao() {
    // Pegar os dados em formato de texto (String) que o usuário digitou
    let valorA = document.getElementById("a").value.trim();
    let valorB = document.getElementById("b").value.trim();
    let valorC = document.getElementById("c").value.trim();
    let resultado = document.getElementById("resultado"); 
    
    // Converte para números reais para fazer as validações matemáticas
    let numeroA = Number(valorA);
    let numeroB = Number(valorB);
    let numeroC = Number(valorC);

   // Conferir se os campos estão vazios ou se o usuário digitou algo que não é número ou se A é zero.
    if (valorA === "" || valorB === "" || valorC === "" || isNaN(numeroA) || isNaN(numeroB) || isNaN(numeroC) || numeroA === 0) {
     if (numeroA === 0 && valorA !== "") {
            resultado.innerHTML = "O coeficiente 'a' não pode ser zero em uma equação do 2º grau ❌.";
        } else {
            resultado.innerHTML = "Por favor, insira os números para calcular a equação ❌.";
        }

        if (document.body.classList.contains("dark-mode")) {
            document.body.style.backgroundColor = "#2d1a1a"; // Fundo vinho escuro
            resultado.style.color = "#ff8a80"; // Vermelho pastel
        } else {
            document.body.style.backgroundColor = "#ffebee"; // Fundo rosa claro
            resultado.style.color = "#c62828"; // Vermelho escuro
        } 
        
        // A caixinha aparece no resultado
        document.querySelector('.container-resultado').style.display = 'block';
         // mostra o botão de limpar
        document.querySelector('.btn-limpar').style.display = 'inline-block';
        // Foca o cursor no primeiro campo para facilitar a correção
        document.getElementById('a').focus(); 
        return; // Para o código aqui se houver erro
    }
    
    // Limpa qualquer estilo de erro antigo:
    document.body.style.backgroundColor = ""; 
    resultado.style.color = ""; 

    //Calcular a equação do segundo grau
    // formula de baskara: ax^2 + bx + c = 0
    // formula do delta = b² - 4ac
    let delta = (numeroB**2) - (4*numeroA*numeroC);
   // vereficar raizes reais
   if (delta < 0) {
    resultado.innerText = "DELTA NEGATIVO - a equação não possui raizes reais! ❌ ";

      if (document.body.classList.contains("dark-mode")) {
            document.body.style.backgroundColor = "#2d1a1a"; // Fundo vinho escuro
            resultado.style.color = "#ff8a80"; // Vermelho pastel
        } else {
            document.body.style.backgroundColor = "#ffebee"; // Fundo rosa claro
            resultado.style.color = "#c62828"; // Vermelho escuro
        } 
        
        // A caixinha aparece no resultado
        document.querySelector('.container-resultado').style.display = 'block';
         // mostra o botão de limpar
        document.querySelector('.btn-limpar').style.display = 'inline-block';
        // Foca o cursor no primeiro campo para facilitar a correção
        document.getElementById('a').focus();
        return;
   }
   // calcular x1 e x2
   // formula de baskara: x = (-b ± √delta) / 2a
   // para calcular x1 usamos o + e para x2 usamos o -
   // se delta for 0, x1 e x2 serão iguais, então não tem problema calcular os dois
   let X1 = (-numeroB + Math.sqrt(delta)) / (2*numeroA);
   let X2 = (-numeroB - Math.sqrt(delta)) / (2*numeroA);
    
    //limita a 2 casas se for quebrado, e deixa inteiro se for exato
    let resultadoDelta = parseFloat(delta.toFixed(2));
    let resultadoX1 = parseFloat(X1.toFixed(2));
    let resultadoX2 = parseFloat(X2.toFixed(2));

    // ========== A CARINHA DA EQUAÇÃO ==========
    // Monta a equação para exibir na tela, usando os valores originais que o usuário digitou
    let sinalB = numeroB >= 0 ? `+ ${numeroB}` : `${numeroB}`;
    let sinalC = numeroC >= 0 ? `+ ${numeroC}` : `${numeroC}`;
    let equacaoMontada = `${numeroA}x² ${sinalB}x ${sinalC} = 0`;

    // Exibir o resultado na tela
    resultado.innerHTML = `Equação: <strong>${equacaoMontada}</strong><br>Valor de A: <strong>${numeroA}</strong><br>Valor de B: <strong>${numeroB}</strong><br>Valor de C: <strong>${numeroC}</strong><br>Resultado do Delta Δ: <strong>${resultadoDelta}</strong><br>Resultado de X1: <strong>${resultadoX1}</strong><br>Resultado de X2: <strong>${resultadoX2}</strong>`;
    
    // Salva o texto exato do resultado na memória do navegador
    localStorage.setItem("ultimaResultadoEquacao2", resultado.innerHTML);

    // Caixinha branca aparece para mostrar o resultado de sucesso
    document.querySelector('.container-resultado').style.display = 'block';
     // mostra o botão de limpar
    document.querySelector('.btn-limpar').style.display = 'inline-block';
}

// Função de limpar campos
function limpar() {
   let resultado = document.getElementById("resultado");
   document.getElementById("a").value = "";
   document.getElementById("b").value = "";
   document.getElementById("c").value = "";
   resultado.innerHTML = "";
   document.body.style.backgroundColor = "";
   resultado.style.color = "";
   // Apaga o registro do navegador para não voltar ao atualizar a página
   localStorage.removeItem("ultimaResultadoEquacao2");
   document.getElementById('a').focus();
   document.querySelector('.container-resultado').style.display = 'none'; // Esconde caixinha branca
   document.querySelector('.btn-limpar').style.display = 'none';         // mostra o botão de limpar
}

// Função de modo noturno
function toggleDarkMode() {
    // Adiciona a transição apenas quando o botão é clicado!
    document.body.classList.add("com-transicao");
    // 1. Liga e desliga o botão noturno
    document.body.classList.toggle("dark-mode");
    
    // 2. Pega o botão e o resultado lá no HTML
    let botao = document.getElementById("btn-noturno");   
    let resultado = document.getElementById("resultado");

    // 3. Verifica se o body ESTÁ com o modo noturno ativado
    if (document.body.classList.contains("dark-mode")) {
        botao.innerText = "☀️"; // O botão vira Sol
        localStorage.setItem("modoEscuro", "ativado"); // Salva que está ativado
        
        // SE ESTIVER MOSTRANDO ERRO: Atualiza para as cores do erro no modo escuro
        if (resultado.innerText.includes("❌") || resultado.innerText.includes("Por favor")) {
            document.body.style.backgroundColor = "#2d1a1a"; // Fundo vinho escuro
            resultado.style.color = "#ff8a80"; // Vermelho pastel
        }
    } else {
        botao.innerText = "🌙"; // O botão vira Lua
        localStorage.setItem("modoEscuro", "desativado"); // Salva que foi desativado
        
        // SE ESTIVER MOSTRANDO ERRO: Atualiza para as cores do erro no modo claro
        if (resultado.innerText.includes("❌") || resultado.innerText.includes("Por favor")) {
            document.body.style.backgroundColor = "#ffebee"; // Fundo rosa claro
            resultado.style.color = "#c62828"; // Vermelho escuro
        }
    }
}