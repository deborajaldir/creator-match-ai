# CreatorMatch AI

### Matching inteligente entre creators, produtos e oportunidades de conteúdo

O **CreatorMatch AI** é um protótipo de plataforma que propõe conectar creators aos produtos mais compatíveis com seu nicho, perfil de audiência e potencial de conversão.

A proposta é tornar as recomendações mais estratégicas e relevantes, ajudando creators a identificar oportunidades alinhadas ao seu público e marcas a encontrar parceiros com maior afinidade com seus produtos.

---

## Problema

Encontrar produtos adequados para divulgar é um desafio para muitos creators, especialmente para quem está começando.

A escolha baseada apenas em popularidade, quantidade de seguidores ou valor de comissão pode resultar em recomendações pouco alinhadas ao público, menor engajamento e oportunidades de venda desperdiçadas.

## Solução

O CreatorMatch AI propõe um sistema de recomendação que considera diferentes fatores para identificar oportunidades de parceria entre creators e produtos.

Em vez de priorizar apenas a comissão, o sistema busca equilibrar afinidade de nicho, interesses da audiência e desempenho dos produtos.

## Funcionalidades

- Perfis de creators com características e níveis de experiência distintos.
- Matching de produtos com base na compatibilidade entre creator e produto.
- Score de compatibilidade para comparar oportunidades.
- Justificativa dos fatores que influenciaram cada recomendação.
- Tendências e ideias de conteúdo ilustrativas.
- Favoritos para salvar produtos de interesse.
- Abordagem de cold start para creators iniciantes, sem histórico de vendas.

## Como funciona o matching?

O motor de recomendação utiliza uma pontuação ponderada, considerando quatro critérios:

| Critério | Peso |
|---|---:|
| Afinidade com o nicho | 45% |
| Compatibilidade com a audiência | 30% |
| Desempenho do produto | 15% |
| Comissão | 10% |

A lógica prioriza a relevância da recomendação, evitando que uma comissão mais alta seja o único fator determinante.

O resultado também apresenta justificativas para tornar o processo de recomendação mais transparente.

## Cold Start: creators iniciantes

Um dos desafios considerados no projeto é o *cold start*: como recomendar produtos para creators que ainda não possuem histórico de vendas ou desempenho?

Para isso, o protótipo considera informações do perfil e características declaradas no onboarding, permitindo simular recomendações mesmo sem dados históricos.

## Tecnologias utilizadas

- React
- JavaScript
- Vite
- CSS

## Estrutura do projeto

```text
creator-match-ai/
├── src/
│   ├── App.jsx
│   ├── data.js
│   ├── engine.js
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
└── README.md
```

### Principais arquivos

- `data.js`: dados utilizados na simulação.
- `engine.js`: lógica de cálculo do matching e explicação das recomendações.
- `App.jsx`: interface da aplicação e interações.
- `styles.css`: estilos e responsividade.

## Como executar localmente

### Pré-requisitos

- Node.js instalado.
- Git instalado.

### 1. Clone o repositório

```bash
git clone https://github.com/deborajaldir/creator-match-ai.git
```

### 2. Acesse a pasta do projeto

```bash
cd creator-match-ai
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Execute a aplicação

```bash
npm run dev
```

O Vite exibirá um endereço local no terminal, normalmente:

```text
http://localhost:5173
```

Abra esse endereço no navegador para visualizar o protótipo.

### 5. Gere a versão de produção

Para verificar se o projeto está pronto para publicação:

```bash
npm run build
```

Os arquivos de produção serão gerados na pasta `dist/`.

## Limitações e próximos passos

Esta versão é um MVP demonstrativo, desenvolvido com dados fictícios e um motor de recomendação baseado em regras ponderadas.

O protótipo não possui integração com APIs de redes sociais, coleta automatizada de métricas ou modelo de inteligência artificial treinado.

Entre as possibilidades de evolução estão:

- Integração com APIs de redes sociais e plataformas de afiliados.
- Utilização de IA generativa para interpretação de tendências e criação de sugestões contextualizadas.
- Aprimoramento das recomendações com dados reais de desempenho.
- Evolução do sistema de matching com aprendizado contínuo a partir das interações dos creators.

## Objetivo

Demonstrar como tecnologia, análise de dados e inteligência artificial podem contribuir para um ecossistema de creators mais estratégico, conectado e orientado à relevância das recomendações.

---

**Projeto desenvolvido como proposta de solução para o desafio YouShop 2027.**