 # ✈️ Calculadora de Importação Simplificada

> Ferramenta profissional para simulação de custos de importação, convertendo valores e calculando impostos em cascata automaticamente.

![Status Concluído](http://img.shields.io/static/v1?label=STATUS&message=CONCLUÍDO&color=BLUE&style=for-the-badge)
![Tech HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![Tech CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Tech JS](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![API Integration](https://img.shields.io/badge/API-AwesomeAPI-green?style=for-the-badge)

## 💻 Sobre o Projeto

Este projeto é uma aplicação web desenvolvida para automatizar o cálculo de custos de importação (DropShipping ou Importação Formal). 

O grande diferencial é a **integração via API**, que busca a cotação do Dólar Comercial em tempo real, eliminando a necessidade de preenchimento manual da taxa de câmbio.

### ✨ Funcionalidades Principais

* **🌐 Cotação Automática (API):** Conecta-se à `AwesomeAPI` ao iniciar para obter o valor atual do Dólar (USD/BRL).
* **🏛️ Tributação Realista:** Algoritmo preparado para cálculo de impostos em cascata, incluindo a lógica de **ICMS "por dentro"** (cálculo reverso sobre a base total).
* **🎨 Tema Profissional:** Interface "Dark Blue" inspirada em sistemas de comércio exterior, com alternância para modo claro.
* **💲 Máscaras Dinâmicas:** Formatação automática para Real (R$) e Dólar ($) enquanto o usuário digita.
* **📱 Responsividade:** Layout adaptável para desktop e mobile.

## 🛠️ Tecnologias Utilizadas

* **HTML5 & CSS3:** Design moderno com uso de Variáveis CSS (`var(--color)`) para gerenciamento de temas.
* **JavaScript (ES6+):**
    * `Async/Await` e `Fetch API` para consumo de dados externos.
    * Manipulação de DOM para cálculos em tempo real.
    * Regex para formatação de inputs monetários.

## 🧮 Lógica de Cálculo

O sistema segue a ordem tributária brasileira:
1.  **Base de Cálculo:** (Valor Produto + Frete) * Cotação.
2.  **Imposto de Importação (II):** 60% sobre a Base.
3.  **ICMS:** Calculado sobre o montante (Base + II) utilizando a fórmula de "cálculo por dentro": `(BaseTotal / (1 - Alíquota)) * Alíquota`.

## 🚀 Como acessar

Acesse a versão online:

🔗 **[CLIQUE AQUI PARA ABRIR A CALCULADORA DE IMPORTAÇÃO](https://santos1513lopes-lgtm.github.io/calculadora-importacao/)**

---

### 📂 Como rodar localmente

1. Clone o repositório:
```bash
git clone [https://github.com/SEU-USUARIO/calculadora-importacao.git](https://github.com/SEU-USUARIO/calculadora-importacao.git)
