# 🏙️ Urban Retrofit Lab — SP Retrofit Analytics

> **Dashboard de análise de flipping imobiliário (retrofit) de apartamentos em São Paulo para incorporadoras.**

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Recharts](https://img.shields.io/badge/Recharts-2.15-FF6384)](https://recharts.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## 📋 Sobre o Projeto

O **Urban Retrofit Lab** é uma plataforma web completa voltada para **incorporadoras** que atuam na estratégia de **comprar, reformar e revender** (flipping/retrofit) apartamentos em São Paulo. O dashboard centraliza análises financeiras, dados reais de mercado e simulações de cenários para apoiar decisões de investimento com terminologia e métricas profissionais de incorporação imobiliária.

### Contexto de Uso

A estratégia de **retrofit imobiliário** consiste em adquirir apartamentos antigos (geralmente 20+ anos) abaixo do valor de mercado, realizar uma reforma com projeto de arquitetura de qualidade e revendê-los com valorização significativa. Em São Paulo, essa estratégia tem se mostrado especialmente rentável em bairros consolidados com alta demanda e liquidez.

---

## ✨ Funcionalidades

### 1. 🗺️ Mapa de Preços por Bairro
- Seletor interativo de **20 bairros** de São Paulo com dados reais
- Indicadores de **preço médio de compra e venda por m²** baseados em listagens reais do QuintoAndar
- Gráfico comparativo de preços de compra vs. venda pós-reforma
- Filtros por **zona** (Sul, Oeste, Centro, Norte, Leste) e **potencial de investimento** (Alto, Médio, Baixo)
- Ordenação por margem estimada, menor preço de compra, maior spread ou menor tempo de venda
- Cards detalhados com quantidade de amostras, mediana QuintoAndar, custo de reforma e liquidez

### 2. 🧮 Calculadora de Viabilidade
Análise financeira completa com terminologia de incorporação imobiliária:

| Métrica | Descrição |
|---|---|
| **VGV** | Valor Geral de Vendas (receita bruta) |
| **Custo de Aquisição** | Valor de compra + ITBI (3%) + escritura (1%) + registro (0,8%) + due diligence |
| **Custo de Obra** | Baseado no CUB/SP SINDUSCON-SP por tipo de reforma |
| **Custo de Comercialização** | Corretagem (5%) + marketing (2%) |
| **Custo Financeiro** | Juros sobre capital imobilizado (taxa configurável, padrão Selic 15% a.a.) |
| **Impostos** | RET (4%), Lucro Presumido (6,73%) ou Lucro Real (34%) |
| **Margem Bruta** | (VGV − Custo de Aquisição − Custo de Obra) / VGV |
| **Margem Líquida** | Lucro líquido / VGV |
| **ROI** | Retorno sobre o capital investido total |
| **Payback** | Prazo de recuperação do investimento |

**Tipos de reforma disponíveis:**
- Básica (pintura, pisos, elétrica/hidráulica) — R$ 1.800–2.500/m²
- Média (cozinha, banheiros, marcenaria) — R$ 2.500–3.500/m²
- Completa (demolições, layout, acabamento premium) — R$ 3.500–5.000/m²
- Projeto Premium (arquitetura assinada, materiais nobres) — R$ 5.000–8.000/m²

### 3. 📊 Tabela Comparativa de Bairros
- Ranking completo dos 20 bairros por potencial de retrofit
- Colunas ordenáveis: spread, custo de reforma, margem líquida, tempo de absorção, liquidez
- **Lucro estimado** calculado automaticamente para apartamento-padrão de 80 m²
- Indicadores visuais de potencial (Alto / Médio / Baixo)

### 4. 🏛️ Projetos de Arquitetura
- Catálogo de **intervenções** que mais valorizam imóveis em São Paulo
- Impacto estimado na valorização do preço de venda (mín./máx.)
- Categorias: Layout, Áreas Molhadas, Tecnologia, Acabamento
- Custo estimado por m² e prazo de execução para cada intervenção
- Gráfico comparativo de valorização por tipo de intervenção

**Intervenções incluídas:**
- Open Concept (integração sala/cozinha)
- Cozinha Integrada Gourmet
- Banheiro Premium
- Iluminação Arquitetônica
- Home Office Integrado
- Automação Residencial
- Revestimentos e Acabamentos Premium
- Varanda Gourmet

### 5. 📈 Simulador de Cenários
- Comparação simultânea de **3 cenários**: Otimista, Realista e Pessimista
- Premissas ajustadas automaticamente por cenário (preço de compra/venda, custo de obra, prazo)
- Gráfico de barras comparativo (VGV, Custo Total, Lucro Líquido)
- Gráfico radar com múltiplas dimensões (margem, ROI, spread, liquidez, velocidade de venda)
- Análise de risco e recomendação por cenário

---

## 📊 Dados Utilizados

### Preços de Mercado
- **Fonte:** [QuintoAndar](https://www.quintoandar.com.br) — listagens públicas de apartamentos à venda em São Paulo
- **Referência:** Março/2026
- **Amostra:** 233 imóveis em 20 bairros
- **Metodologia:** Mediana do preço/m² por bairro, com ajuste de -15% a -25% para imóveis antigos (compra) e +10% a +20% para pós-retrofit (venda)

### Custos de Obra
- **Fonte:** CUB/SP — Custo Unitário Básico da Construção Civil (SINDUSCON-SP)
- **Referência:** Fevereiro/2026 — R$ 2.131,81/m² (padrão R8-N)
- **Aplicação:** Multiplicadores por tipo de reforma (0,85× a 3,75× o CUB)

### Custos de Transação
| Item | Taxa |
|---|---|
| ITBI | 3,0% sobre o valor de compra |
| Escritura | 1,0% sobre o valor de compra |
| Registro | 0,8% sobre o valor de compra |
| Due Diligence | R$ 8.000 (fixo) |
| Corretagem | 5,0% sobre o VGV |
| Marketing | 2,0% sobre o VGV |

### Regimes Tributários
| Regime | Alíquota Efetiva |
|---|---|
| RET (Patrimônio de Afetação) | 4,0% sobre a receita |
| Lucro Presumido | 6,73% sobre a receita |
| Lucro Real | 34% sobre o lucro |

---

## 🏘️ Bairros Analisados

| Bairro | Zona | Potencial |
|---|---|---|
| Pinheiros | Oeste | Alto |
| Vila Mariana | Sul | Alto |
| Moema | Sul | Alto |
| Itaim Bibi | Oeste | Alto |
| Jardins (Jardim Paulista) | Oeste | Alto |
| Perdizes | Oeste | Alto |
| Vila Madalena | Oeste | Alto |
| Brooklin | Sul | Alto |
| Campo Belo | Sul | Alto |
| Higienópolis | Centro | Alto |
| Consolação | Centro | Médio |
| Bela Vista | Centro | Médio |
| Aclimação | Sul | Médio |
| Santa Cecília | Centro | Médio |
| Lapa | Oeste | Médio |
| Tatuapé | Leste | Médio |
| Santana | Norte | Médio |
| Ipiranga | Sul | Baixo |
| Penha | Leste | Baixo |
| Tucuruvi | Norte | Baixo |

---

## 🚀 Como Executar Localmente

### Pré-requisitos
- [Node.js](https://nodejs.org) 18+ 
- [pnpm](https://pnpm.io) 8+

### Instalação

```bash
# 1. Clone o repositório
git clone https://github.com/arkritico/urban-retrofit-lab.git
cd urban-retrofit-lab

# 2. Instale as dependências
pnpm install

# 3. Inicie o servidor de desenvolvimento
pnpm dev
```

O dashboard estará disponível em `http://localhost:3000`.

### Build para Produção

```bash
# Gerar build otimizado
pnpm build

# Visualizar o build localmente
pnpm preview
```

---

## 🛠️ Stack Tecnológica

| Tecnologia | Versão | Uso |
|---|---|---|
| [React](https://react.dev) | 19 | Framework de UI |
| [TypeScript](https://www.typescriptlang.org) | 5.6 | Tipagem estática |
| [Vite](https://vitejs.dev) | 7 | Build tool e dev server |
| [Tailwind CSS](https://tailwindcss.com) | 4 | Estilização utilitária |
| [shadcn/ui](https://ui.shadcn.com) | — | Componentes de UI (Radix UI) |
| [Recharts](https://recharts.org) | 2.15 | Gráficos e visualizações |
| [Lucide React](https://lucide.dev) | 0.453 | Ícones |
| [Wouter](https://github.com/molefrog/wouter) | 3.3 | Roteamento |
| [Framer Motion](https://www.framer.com/motion) | 12 | Animações |

---

## 📁 Estrutura do Projeto

```
urban-retrofit-lab/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── HeroSection.tsx       # Banner com KPIs e skyline de SP
│   │   │   ├── MapaBairros.tsx        # Seletor de bairros com gráficos
│   │   │   ├── Calculadora.tsx        # Calculadora de viabilidade (DRE)
│   │   │   ├── TabelaComparativa.tsx  # Ranking de bairros
│   │   │   ├── ProjetosArquitetura.tsx # Catálogo de intervenções
│   │   │   └── SimuladorCenarios.tsx  # Simulador otimista/realista/pessimista
│   │   ├── lib/
│   │   │   ├── marketData.ts          # Dados de mercado e funções de cálculo
│   │   │   └── format.ts              # Utilitários de formatação (moeda, %)
│   │   ├── pages/
│   │   │   └── Home.tsx               # Página principal com navegação por abas
│   │   ├── App.tsx                    # Roteamento e providers
│   │   └── index.css                  # Design tokens e tema global
│   └── index.html
├── server/
│   └── index.ts                       # Servidor Express (produção)
├── package.json
└── README.md
```

---

## 🎨 Design

O dashboard segue a filosofia **"Architectural Blueprint"** — uma estética inspirada em pranchas de apresentação de escritórios de arquitetura:

- **Tipografia:** DM Serif Display (títulos e números) + DM Sans (corpo e labels)
- **Paleta:** Off-white quente (#FAFAF9) · Terracota (#C2410C) · Azul-petróleo (#0E7490) · Grafite (#1C1917)
- **Layout:** Grid lines sutis remetendo a papel milimetrado, bordas finas, cantos retos
- **Responsivo:** Mobile-first, funciona em smartphones, tablets e desktops

---

## ⚠️ Aviso Legal

Os valores apresentados neste dashboard são **estimativas baseadas em dados públicos** e não constituem recomendação de investimento. Consulte sempre um especialista imobiliário antes de tomar decisões financeiras. Os dados do QuintoAndar são utilizados exclusivamente para fins analíticos e educacionais.

---

## 📄 Licença

Este projeto está licenciado sob a [MIT License](LICENSE).

---

<p align="center">
  Desenvolvido com ❤️ para incorporadoras que transformam São Paulo
</p>
