 // ARQUIVO: script.js

// --- INICIALIZAÇÃO ---
window.onload = function() {
    carregarTema();
    buscarCotacaoDolar(); // <--- A MÁGICA ACONTECE AQUI
};

// --- API DE COTAÇÃO (NOVIDADE) ---
async function buscarCotacaoDolar() {
    const inputCambio = document.getElementById('taxaCambio');
    
    // Mostra "..." enquanto carrega para o usuário saber que algo está acontecendo
    inputCambio.placeholder = "Buscando...";

    try {
        // Vai buscar os dados na internet (AwesomeAPI)
        const resposta = await fetch('https://economia.awesomeapi.com.br/last/USD-BRL');
        const dados = await resposta.json();
        
        // Pega o valor de "Venda" (ask) que é o mais correto para importação
        let valorDolar = parseFloat(dados.USDBRL.ask);
        
        // Formata para o padrão brasileiro (ex: 5.30 virar 5,30)
        let valorFormatado = valorDolar.toFixed(2).replace('.', ',');
        
        // Preenche o input
        inputCambio.value = "R$ " + valorFormatado;
        
        // Já roda o cálculo com esse valor novo
        calcular();
        
    } catch (erro) {
        console.error("Erro ao buscar cotação:", erro);
        inputCambio.placeholder = "R$ 0,00";
        alert("Não foi possível pegar a cotação automática. Insira manualmente.");
    }
}

// --- TEMA (DARK/LIGHT) ---
function alternarTema() {
    let html = document.documentElement;
    let temaAtual = html.getAttribute('data-theme');
    let btnIcon = document.getElementById('iconTema');
    
    if (temaAtual === 'dark') {
        html.setAttribute('data-theme', 'light');
        btnIcon.innerText = '🌙';
    } else {
        html.setAttribute('data-theme', 'dark');
        btnIcon.innerText = '☀️';
    }
}

function carregarTema() {
    document.documentElement.setAttribute('data-theme', 'light');
}

// --- MÁSCARAS E LEITURA ---
function formatarMoedaInput(input) {
    let valor = input.value.replace(/\D/g, "");
    valor = (valor / 100).toFixed(2) + "";
    valor = valor.replace(".", ",");
    valor = valor.replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1.");
    input.value = "R$ " + valor;
}

function formatarDolarInput(input) {
    let valor = input.value.replace(/\D/g, "");
    valor = (valor / 100).toFixed(2) + "";
    input.value = "$ " + valor;
}

function lerValor(valorString, tipo) {
    if (!valorString) return 0;
    if (tipo === 'BRL') {
        let limpo = valorString.replace("R$", "").replace(/\./g, "").replace(",", ".");
        return parseFloat(limpo) || 0;
    } else {
        let limpo = valorString.replace("$", "").trim();
        return parseFloat(limpo) || 0;
    }
}

// --- CÁLCULOS MATEMÁTICOS ---
function calcular() {
    let cambio = lerValor(document.getElementById('taxaCambio').value, 'BRL');
    let qtd = parseFloat(document.getElementById('qtdProduto').value) || 1;
    let precoUnit = lerValor(document.getElementById('precoUnitario').value, 'USD');
    let pesoTotal = parseFloat(document.getElementById('pesoCarga').value) || 0;
    let custoFretePorKg = lerValor(document.getElementById('custoFrete').value, 'USD');
    
    let taxaII = parseFloat(document.getElementById('taxaII').value) || 60;
    let taxaICMS = parseFloat(document.getElementById('taxaICMS').value) || 18;

    if (cambio === 0) cambio = 1; 

    // Cálculos em USD
    let valTotalPedidoUSD = qtd * precoUnit;
    let valTotalFreteUSD = pesoTotal * custoFretePorKg;
    let baseCalculoUSD = valTotalPedidoUSD + valTotalFreteUSD;
    
    let valImpostoImportacaoUSD = baseCalculoUSD * (taxaII / 100);
    
    let subtotalParaICMS = baseCalculoUSD + valImpostoImportacaoUSD;

    let taxaICMSDecimal = taxaICMS / 100;
    let valICMSUSD = (subtotalParaICMS / (1 - taxaICMSDecimal)) * taxaICMSDecimal;

    let totalImportacaoUSD = baseCalculoUSD + valImpostoImportacaoUSD + valICMSUSD;
    let custoUnitarioUSD = totalImportacaoUSD / qtd;

    // Conversão BRL
    let valTotalPedidoBRL = valTotalPedidoUSD * cambio;
    let valTotalFreteBRL = valTotalFreteUSD * cambio;
    let baseCalculoBRL = baseCalculoUSD * cambio;
    let valImpostoImportacaoBRL = valImpostoImportacaoUSD * cambio;
    let valICMSBRL = valICMSUSD * cambio;
    let totalImportacaoBRL = totalImportacaoUSD * cambio;
    let custoUnitarioBRL = custoUnitarioUSD * cambio;

    // Exibição
    const fmtUSD = {style: 'currency', currency: 'USD'};
    const fmtBRL = {style: 'currency', currency: 'BRL'};

    document.getElementById('resPedidoUSD').innerText = valTotalPedidoUSD.toLocaleString('en-US', fmtUSD);
    document.getElementById('resPedidoBRL').innerText = valTotalPedidoBRL.toLocaleString('pt-BR', fmtBRL);

    document.getElementById('resFreteUSD').innerText = valTotalFreteUSD.toLocaleString('en-US', fmtUSD);
    document.getElementById('resFreteBRL').innerText = valTotalFreteBRL.toLocaleString('pt-BR', fmtBRL);

    document.getElementById('resBaseUSD').innerText = baseCalculoUSD.toLocaleString('en-US', fmtUSD);
    document.getElementById('resBaseBRL').innerText = baseCalculoBRL.toLocaleString('pt-BR', fmtBRL);

    document.getElementById('resIIUSD').innerText = valImpostoImportacaoUSD.toLocaleString('en-US', fmtUSD);
    document.getElementById('resIIBRL').innerText = valImpostoImportacaoBRL.toLocaleString('pt-BR', fmtBRL);

    document.getElementById('resICMSUSD').innerText = valICMSUSD.toLocaleString('en-US', fmtUSD);
    document.getElementById('resICMSBRL').innerText = valICMSBRL.toLocaleString('pt-BR', fmtBRL);

    document.getElementById('resTotalUSD').innerText = totalImportacaoUSD.toLocaleString('en-US', fmtUSD);
    document.getElementById('resTotalBRL').innerText = totalImportacaoBRL.toLocaleString('pt-BR', fmtBRL);

    document.getElementById('resUnitUSD').innerText = custoUnitarioUSD.toLocaleString('en-US', fmtUSD);
    document.getElementById('resUnitBRL').innerText = custoUnitarioBRL.toLocaleString('pt-BR', fmtBRL);
}

function limpar() {
    document.querySelectorAll('input').forEach(input => {
        if(input.id !== 'taxaII' && input.id !== 'taxaICMS' && input.id !== 'taxaCambio') input.value = "";
    });
    // Ao limpar, podemos buscar o dólar de novo para garantir que está atualizado
    buscarCotacaoDolar();
    calcular();
}