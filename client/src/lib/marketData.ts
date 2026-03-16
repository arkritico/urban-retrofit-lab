// ============================================================
// DADOS DE MERCADO IMOBILIÁRIO - SÃO PAULO
// Fonte primária: QuintoAndar (listagens públicas, Mar/2026)
// 233 imóveis analisados em 20 bairros
// Preço de compra: mediana QuintoAndar com desconto de 15-25%
//   (imóveis antigos 20+ anos, negociação agressiva)
// Preço de venda: mediana QuintoAndar com prêmio de 10-20%
//   (pós-retrofit com projeto de arquitetura)
// Custos de reforma: CUB/SP e SINDUSCON-SP (Fev/2026)
// ============================================================

export interface BairroData {
  nome: string;
  zona: 'Sul' | 'Oeste' | 'Centro' | 'Norte' | 'Leste';
  precoCompraM2: number;    // R$/m² médio de compra (imóveis antigos, pré-reforma)
  precoVendaM2: number;     // R$/m² médio de venda (pós-reforma)
  precoMedianaQA: number;   // R$/m² mediana QuintoAndar (referência de mercado)
  qtdAmostras: number;      // Quantidade de imóveis analisados no QuintoAndar
  spreadPercent: number;    // Spread entre compra e venda (%)
  custoReformaM2: number;   // Custo médio de reforma intermediária R$/m²
  margemEstimada: number;   // Margem líquida estimada (%)
  potencial: 'Alto' | 'Médio' | 'Baixo';
  liquidez: 'Alta' | 'Média' | 'Baixa';
  tempoVendaMeses: number;  // Prazo médio de absorção (meses)
  lat: number;
  lng: number;
  observacao: string;
}

// Função auxiliar para calcular margem estimada com base nos dados reais
function calcMargemEstimada(compra: number, venda: number, reforma: number): number {
  // Simula um apartamento de 70m² com reforma básica
  const area = 70;
  const valorCompra = compra * area;
  const valorVenda = venda * area;
  const custoReforma = reforma * area;
  const itbi = valorCompra * 0.03;
  const escritura = valorCompra * 0.01;
  const registro = valorCompra * 0.008;
  const custoAquisicao = valorCompra + itbi + escritura + registro + 8000;
  const corretagem = valorVenda * 0.05;
  const marketing = valorVenda * 0.02;
  const impostos = valorVenda * 0.04; // RET
  const custoFinanceiro = (custoAquisicao + custoReforma / 2) * 0.01 * 7; // ~1% a.m. x 7 meses
  const custoTotal = custoAquisicao + custoReforma + corretagem + marketing + impostos + custoFinanceiro;
  const lucroLiquido = valorVenda - custoTotal;
  return Math.round((lucroLiquido / valorVenda) * 1000) / 10;
}

export const bairrosData: BairroData[] = [
  {
    nome: 'Itaim Bibi',
    zona: 'Sul',
    // QuintoAndar mediana: R$ 20.699/m² (11 amostras)
    // Compra: imóveis antigos ~20% abaixo da mediana
    // Venda: pós-retrofit ~15% acima da mediana
    precoCompraM2: 16560,
    precoVendaM2: 23800,
    precoMedianaQA: 20699,
    qtdAmostras: 11,
    spreadPercent: 43.7,
    custoReformaM2: 2200,
    margemEstimada: 0,
    potencial: 'Baixo',
    liquidez: 'Alta',
    tempoVendaMeses: 6,
    lat: -23.5850,
    lng: -46.6760,
    observacao: 'Bairro mais caro de SP. Ticket de entrada elevado. Apenas para projetos premium de alto padrão. Mediana QuintoAndar: R$ 20.699/m².'
  },
  {
    nome: 'Pinheiros',
    zona: 'Oeste',
    // QuintoAndar mediana: R$ 19.742/m² (12 amostras)
    precoCompraM2: 14800,
    precoVendaM2: 22700,
    precoMedianaQA: 19742,
    qtdAmostras: 12,
    spreadPercent: 53.4,
    custoReformaM2: 1800,
    margemEstimada: 0,
    potencial: 'Médio',
    liquidez: 'Alta',
    tempoVendaMeses: 4,
    lat: -23.5613,
    lng: -46.6920,
    observacao: 'Alta demanda, estoque baixo. Excelente para retrofit de apartamentos dos anos 70-80. Mediana QuintoAndar: R$ 19.742/m².'
  },
  {
    nome: 'Moema',
    zona: 'Sul',
    // QuintoAndar mediana: R$ 18.028/m² (12 amostras)
    precoCompraM2: 13520,
    precoVendaM2: 20730,
    precoMedianaQA: 18028,
    qtdAmostras: 12,
    spreadPercent: 53.3,
    custoReformaM2: 1800,
    margemEstimada: 0,
    potencial: 'Médio',
    liquidez: 'Alta',
    tempoVendaMeses: 5,
    lat: -23.6010,
    lng: -46.6630,
    observacao: 'Bairro nobre consolidado. Público exigente, reforma precisa ser de alto padrão. Mediana QuintoAndar: R$ 18.028/m².'
  },
  {
    nome: 'Consolação',
    zona: 'Centro',
    // QuintoAndar mediana: R$ 17.004/m² (12 amostras)
    precoCompraM2: 11900,
    precoVendaM2: 19550,
    precoMedianaQA: 17004,
    qtdAmostras: 12,
    spreadPercent: 64.3,
    custoReformaM2: 1500,
    margemEstimada: 0,
    potencial: 'Alto',
    liquidez: 'Alta',
    tempoVendaMeses: 4,
    lat: -23.5510,
    lng: -46.6580,
    observacao: 'Proximidade com Av. Paulista. Apartamentos compactos com alta demanda de jovens profissionais. Mediana QuintoAndar: R$ 17.004/m².'
  },
  {
    nome: 'Vila Mariana',
    zona: 'Sul',
    // QuintoAndar mediana: R$ 16.364/m² (11 amostras)
    precoCompraM2: 11450,
    precoVendaM2: 18820,
    precoMedianaQA: 16364,
    qtdAmostras: 11,
    spreadPercent: 64.4,
    custoReformaM2: 1500,
    margemEstimada: 0,
    potencial: 'Alto',
    liquidez: 'Alta',
    tempoVendaMeses: 5,
    lat: -23.5890,
    lng: -46.6388,
    observacao: 'Bairro consolidado com hospitais e universidades. Forte demanda de famílias. Mediana QuintoAndar: R$ 16.364/m².'
  },
  {
    nome: 'Perdizes',
    zona: 'Oeste',
    // QuintoAndar mediana: R$ 15.504/m² (12 amostras)
    precoCompraM2: 10850,
    precoVendaM2: 17830,
    precoMedianaQA: 15504,
    qtdAmostras: 12,
    spreadPercent: 64.3,
    custoReformaM2: 1400,
    margemEstimada: 0,
    potencial: 'Alto',
    liquidez: 'Alta',
    tempoVendaMeses: 5,
    lat: -23.5328,
    lng: -46.6789,
    observacao: 'Valorização pela Linha 6-Laranja. Muitos apartamentos antigos com potencial de retrofit. Mediana QuintoAndar: R$ 15.504/m².'
  },
  {
    nome: 'Higienópolis',
    zona: 'Centro',
    // QuintoAndar mediana: R$ 12.912/m² (12 amostras)
    precoCompraM2: 9680,
    precoVendaM2: 14850,
    precoMedianaQA: 12912,
    qtdAmostras: 12,
    spreadPercent: 53.4,
    custoReformaM2: 1700,
    margemEstimada: 0,
    potencial: 'Médio',
    liquidez: 'Média',
    tempoVendaMeses: 6,
    lat: -23.5440,
    lng: -46.6570,
    observacao: 'Edifícios icônicos. Retrofit de alto padrão com grande valorização. Prazo de venda mais longo. Mediana QuintoAndar: R$ 12.912/m².'
  },
  {
    nome: 'Bela Vista',
    zona: 'Centro',
    // QuintoAndar mediana: R$ 11.826/m² (12 amostras)
    precoCompraM2: 8280,
    precoVendaM2: 13600,
    precoMedianaQA: 11826,
    qtdAmostras: 12,
    spreadPercent: 64.3,
    custoReformaM2: 1300,
    margemEstimada: 0,
    potencial: 'Alto',
    liquidez: 'Alta',
    tempoVendaMeses: 4,
    lat: -23.5569,
    lng: -46.6481,
    observacao: 'Localização central privilegiada. Público jovem e investidores. Alto giro. Mediana QuintoAndar: R$ 11.826/m².'
  },
  {
    nome: 'Brooklin',
    zona: 'Sul',
    // QuintoAndar mediana: R$ 11.210/m² (12 amostras)
    precoCompraM2: 8410,
    precoVendaM2: 12890,
    precoMedianaQA: 11210,
    qtdAmostras: 12,
    spreadPercent: 53.3,
    custoReformaM2: 1500,
    margemEstimada: 0,
    potencial: 'Médio',
    liquidez: 'Alta',
    tempoVendaMeses: 5,
    lat: -23.6070,
    lng: -46.6780,
    observacao: 'Polo corporativo Berrini. Demanda de executivos e expatriados. Mediana QuintoAndar: R$ 11.210/m².'
  },
  {
    nome: 'Paraíso',
    zona: 'Sul',
    // QuintoAndar mediana: R$ 10.815/m² (12 amostras)
    precoCompraM2: 7570,
    precoVendaM2: 12440,
    precoMedianaQA: 10815,
    qtdAmostras: 12,
    spreadPercent: 64.3,
    custoReformaM2: 1400,
    margemEstimada: 0,
    potencial: 'Alto',
    liquidez: 'Alta',
    tempoVendaMeses: 5,
    lat: -23.5740,
    lng: -46.6420,
    observacao: 'Excelente localização entre Paulista e Ibirapuera. Forte demanda. Mediana QuintoAndar: R$ 10.815/m².'
  },
  {
    nome: 'Campo Belo',
    zona: 'Sul',
    // QuintoAndar mediana: R$ 10.753/m² (11 amostras)
    precoCompraM2: 8060,
    precoVendaM2: 12370,
    precoMedianaQA: 10753,
    qtdAmostras: 11,
    spreadPercent: 53.5,
    custoReformaM2: 1500,
    margemEstimada: 0,
    potencial: 'Médio',
    liquidez: 'Alta',
    tempoVendaMeses: 5,
    lat: -23.6170,
    lng: -46.6670,
    observacao: 'Próximo ao Aeroporto de Congonhas. Demanda corporativa. Mediana QuintoAndar: R$ 10.753/m².'
  },
  {
    nome: 'Anália Franco',
    zona: 'Leste',
    // QuintoAndar mediana: R$ 10.701/m² (12 amostras)
    precoCompraM2: 7490,
    precoVendaM2: 12310,
    precoMedianaQA: 10701,
    qtdAmostras: 12,
    spreadPercent: 64.4,
    custoReformaM2: 1300,
    margemEstimada: 0,
    potencial: 'Alto',
    liquidez: 'Média',
    tempoVendaMeses: 5,
    lat: -23.5560,
    lng: -46.5560,
    observacao: 'Polo corporativo Zona Leste. Novos empreendimentos de alto padrão elevam referência. Mediana QuintoAndar: R$ 10.701/m².'
  },
  {
    nome: 'Barra Funda',
    zona: 'Oeste',
    // QuintoAndar mediana: R$ 10.481/m² (12 amostras)
    precoCompraM2: 7340,
    precoVendaM2: 12050,
    precoMedianaQA: 10481,
    qtdAmostras: 12,
    spreadPercent: 64.2,
    custoReformaM2: 1200,
    margemEstimada: 0,
    potencial: 'Alto',
    liquidez: 'Alta',
    tempoVendaMeses: 4,
    lat: -23.5250,
    lng: -46.6680,
    observacao: 'Verticalização intensa. Valorização acelerada com proximidade do metrô e terminal. Mediana QuintoAndar: R$ 10.481/m².'
  },
  {
    nome: 'Santana',
    zona: 'Norte',
    // QuintoAndar mediana: R$ 8.757/m² (12 amostras)
    precoCompraM2: 6130,
    precoVendaM2: 10070,
    precoMedianaQA: 8757,
    qtdAmostras: 12,
    spreadPercent: 64.3,
    custoReformaM2: 1100,
    margemEstimada: 0,
    potencial: 'Alto',
    liquidez: 'Média',
    tempoVendaMeses: 6,
    lat: -23.5050,
    lng: -46.6280,
    observacao: 'Metrô e comércio forte. Bom para apartamentos de 2-3 dormitórios. Ticket médio mais baixo. Mediana QuintoAndar: R$ 8.757/m².'
  },
  {
    nome: 'Tatuapé',
    zona: 'Leste',
    // QuintoAndar mediana: R$ 8.746/m² (12 amostras)
    precoCompraM2: 6120,
    precoVendaM2: 10060,
    precoMedianaQA: 8746,
    qtdAmostras: 12,
    spreadPercent: 64.4,
    custoReformaM2: 1100,
    margemEstimada: 0,
    potencial: 'Alto',
    liquidez: 'Alta',
    tempoVendaMeses: 5,
    lat: -23.5390,
    lng: -46.5760,
    observacao: 'Polo corporativo Zona Leste. Novos empreendimentos elevam referência de preço. Mediana QuintoAndar: R$ 8.746/m².'
  },
  {
    nome: 'Liberdade',
    zona: 'Centro',
    // QuintoAndar mediana: R$ 8.333/m² (11 amostras)
    precoCompraM2: 5830,
    precoVendaM2: 9580,
    precoMedianaQA: 8333,
    qtdAmostras: 11,
    spreadPercent: 64.3,
    custoReformaM2: 1200,
    margemEstimada: 0,
    potencial: 'Alto',
    liquidez: 'Média',
    tempoVendaMeses: 5,
    lat: -23.5580,
    lng: -46.6340,
    observacao: 'Bairro cultural com demanda de estudantes e jovens profissionais. Apartamentos compactos. Mediana QuintoAndar: R$ 8.333/m².'
  },
  {
    nome: 'Vila Andrade',
    zona: 'Sul',
    // QuintoAndar mediana: R$ 8.214/m² (12 amostras)
    precoCompraM2: 5750,
    precoVendaM2: 9450,
    precoMedianaQA: 8214,
    qtdAmostras: 12,
    spreadPercent: 64.3,
    custoReformaM2: 1100,
    margemEstimada: 0,
    potencial: 'Alto',
    liquidez: 'Alta',
    tempoVendaMeses: 4,
    lat: -23.6320,
    lng: -46.7340,
    observacao: 'Maior volume de transações da cidade. Reforma básica já gera retorno. Excelente para escala. Mediana QuintoAndar: R$ 8.214/m².'
  },
  {
    nome: 'Saúde',
    zona: 'Sul',
    // QuintoAndar mediana: R$ 7.990/m² (11 amostras)
    precoCompraM2: 5590,
    precoVendaM2: 9190,
    precoMedianaQA: 7990,
    qtdAmostras: 11,
    spreadPercent: 64.4,
    custoReformaM2: 1100,
    margemEstimada: 0,
    potencial: 'Alto',
    liquidez: 'Média',
    tempoVendaMeses: 5,
    lat: -23.6190,
    lng: -46.6380,
    observacao: 'Proximidade com metrô e hospitais. Boa relação custo-benefício. Imóveis antigos baratos. Mediana QuintoAndar: R$ 7.990/m².'
  },
  {
    nome: 'Lapa',
    zona: 'Oeste',
    // QuintoAndar mediana: R$ 7.674/m² (11 amostras)
    precoCompraM2: 5370,
    precoVendaM2: 8830,
    precoMedianaQA: 7674,
    qtdAmostras: 11,
    spreadPercent: 64.4,
    custoReformaM2: 1100,
    margemEstimada: 0,
    potencial: 'Alto',
    liquidez: 'Média',
    tempoVendaMeses: 5,
    lat: -23.5220,
    lng: -46.7010,
    observacao: 'Valorização acelerada. Custo de aquisição ainda acessível para incorporadoras. Bom para primeiro projeto. Mediana QuintoAndar: R$ 7.674/m².'
  },
  {
    nome: 'Butantã',
    zona: 'Oeste',
    // QuintoAndar mediana: R$ 5.312/m² (11 amostras)
    precoCompraM2: 3720,
    precoVendaM2: 6110,
    precoMedianaQA: 5312,
    qtdAmostras: 11,
    spreadPercent: 64.2,
    custoReformaM2: 1000,
    margemEstimada: 0,
    potencial: 'Alto',
    liquidez: 'Média',
    tempoVendaMeses: 5,
    lat: -23.5720,
    lng: -46.7350,
    observacao: 'Proximidade com USP. Demanda estudantil e acadêmica. Ticket baixo, boa margem. Mediana QuintoAndar: R$ 5.312/m².'
  },
];

// Calcular margens estimadas automaticamente
bairrosData.forEach(b => {
  b.margemEstimada = calcMargemEstimada(b.precoCompraM2, b.precoVendaM2, b.custoReformaM2);
});

// Tipos de reforma com custos baseados em CUB/SP e SINDUSCON-SP
export interface TipoReforma {
  id: string;
  nome: string;
  descricao: string;
  custoMinM2: number;
  custoMaxM2: number;
  custoMedioM2: number;
  prazoMeses: number;
  valorizacaoEstimada: number; // % de valorização sobre o preço de compra
}

export const tiposReforma: TipoReforma[] = [
  {
    id: 'cosmetica',
    nome: 'Cosmética',
    descricao: 'Pintura, troca de espelhos, piso sobre piso. Ideal para imóveis em bom estado.',
    custoMinM2: 250,
    custoMaxM2: 550,
    custoMedioM2: 400,
    prazoMeses: 1,
    valorizacaoEstimada: 8
  },
  {
    id: 'basica',
    nome: 'Básica',
    descricao: 'Revestimentos cerâmicos, reparos pontuais em elétrica e hidráulica.',
    custoMinM2: 800,
    custoMaxM2: 1400,
    custoMedioM2: 1100,
    prazoMeses: 2,
    valorizacaoEstimada: 15
  },
  {
    id: 'intermediaria',
    nome: 'Intermediária',
    descricao: 'Porcelanatos, troca parcial de elétrica/hidráulica, gesso, iluminação.',
    custoMinM2: 1800,
    custoMaxM2: 2600,
    custoMedioM2: 2200,
    prazoMeses: 4,
    valorizacaoEstimada: 28
  },
  {
    id: 'completa',
    nome: 'Completa',
    descricao: 'Demolição total, infraestrutura nova, projeto de arquitetura, marcenaria.',
    custoMinM2: 2800,
    custoMaxM2: 4200,
    custoMedioM2: 3500,
    prazoMeses: 6,
    valorizacaoEstimada: 42
  },
  {
    id: 'premium',
    nome: 'Premium / Arquitetura Autoral',
    descricao: 'Projeto autoral, automação, mármores, marcenaria exclusiva, paisagismo.',
    custoMinM2: 4500,
    custoMaxM2: 7000,
    custoMedioM2: 5500,
    prazoMeses: 8,
    valorizacaoEstimada: 60
  }
];

// Projetos de arquitetura que valorizam imóveis
export interface ProjetoArquitetura {
  id: string;
  nome: string;
  descricao: string;
  custoEstimado: string;
  valorizacaoMin: number;
  valorizacaoMax: number;
  tempoExecucao: string;
  categoria: 'Layout' | 'Acabamento' | 'Tecnologia' | 'Áreas Molhadas';
}

export const projetosArquitetura: ProjetoArquitetura[] = [
  {
    id: 'open-concept',
    nome: 'Open Concept',
    descricao: 'Integração de sala, cozinha e varanda. Demolição de paredes não estruturais para criar amplitude.',
    custoEstimado: 'R$ 15.000 – R$ 45.000',
    valorizacaoMin: 8,
    valorizacaoMax: 15,
    tempoExecucao: '30–45 dias',
    categoria: 'Layout'
  },
  {
    id: 'cozinha-gourmet',
    nome: 'Cozinha Gourmet Integrada',
    descricao: 'Ilha central, bancada em quartzo/granito, eletrodomésticos embutidos, coifa de design.',
    custoEstimado: 'R$ 35.000 – R$ 90.000',
    valorizacaoMin: 10,
    valorizacaoMax: 20,
    tempoExecucao: '45–60 dias',
    categoria: 'Áreas Molhadas'
  },
  {
    id: 'banheiro-premium',
    nome: 'Banheiro Premium',
    descricao: 'Porcelanato grande formato, box amplo com nicho, louças e metais de design, iluminação indireta.',
    custoEstimado: 'R$ 20.000 – R$ 55.000',
    valorizacaoMin: 5,
    valorizacaoMax: 12,
    tempoExecucao: '20–35 dias',
    categoria: 'Áreas Molhadas'
  },
  {
    id: 'iluminacao-led',
    nome: 'Iluminação LED Planejada',
    descricao: 'Projeto luminotécnico com fitas LED, spots embutidos, automação de cenas.',
    custoEstimado: 'R$ 8.000 – R$ 25.000',
    valorizacaoMin: 3,
    valorizacaoMax: 7,
    tempoExecucao: '10–15 dias',
    categoria: 'Tecnologia'
  },
  {
    id: 'automacao',
    nome: 'Automação Residencial',
    descricao: 'Controle de iluminação, ar-condicionado, cortinas e fechaduras por app/voz.',
    custoEstimado: 'R$ 15.000 – R$ 50.000',
    valorizacaoMin: 5,
    valorizacaoMax: 10,
    tempoExecucao: '15–20 dias',
    categoria: 'Tecnologia'
  },
  {
    id: 'varanda-gourmet',
    nome: 'Varanda Gourmet',
    descricao: 'Fechamento com vidro retrátil, bancada com churrasqueira, piso deck.',
    custoEstimado: 'R$ 25.000 – R$ 70.000',
    valorizacaoMin: 10,
    valorizacaoMax: 18,
    tempoExecucao: '30–45 dias',
    categoria: 'Layout'
  },
  {
    id: 'marcenaria-planejada',
    nome: 'Marcenaria Planejada',
    descricao: 'Cozinha, closets, home office e estantes sob medida. Acabamento em laca ou melamínico.',
    custoEstimado: 'R$ 30.000 – R$ 120.000',
    valorizacaoMin: 10,
    valorizacaoMax: 18,
    tempoExecucao: '30–45 dias',
    categoria: 'Acabamento'
  },
  {
    id: 'piso-premium',
    nome: 'Piso Vinílico / Porcelanato Premium',
    descricao: 'Substituição de pisos por vinílico click ou porcelanato grande formato (80x80 ou 120x60).',
    custoEstimado: 'R$ 12.000 – R$ 40.000',
    valorizacaoMin: 3,
    valorizacaoMax: 8,
    tempoExecucao: '10–20 dias',
    categoria: 'Acabamento'
  },
  {
    id: 'lavabo-social',
    nome: 'Lavabo Social',
    descricao: 'Criação ou reforma de lavabo com cuba de apoio, espelho retroiluminado, revestimento diferenciado.',
    custoEstimado: 'R$ 8.000 – R$ 25.000',
    valorizacaoMin: 3,
    valorizacaoMax: 6,
    tempoExecucao: '15–20 dias',
    categoria: 'Áreas Molhadas'
  },
  {
    id: 'closet',
    nome: 'Closet Planejado',
    descricao: 'Transformação de quarto de empregada ou espaço subutilizado em closet com iluminação.',
    custoEstimado: 'R$ 12.000 – R$ 35.000',
    valorizacaoMin: 5,
    valorizacaoMax: 10,
    tempoExecucao: '15–25 dias',
    categoria: 'Layout'
  }
];

// Custos de transação para incorporadoras
export const custosTransacao = {
  itbiPercent: 3.0,          // ITBI São Paulo: 3%
  escrituraPercent: 1.0,     // Escritura pública
  registroPercent: 0.8,      // Registro de imóvel
  corretagemVendaPercent: 5.0, // Corretagem na venda
  marketingPercent: 2.0,     // Marketing e comercialização
  dueDiligence: 8000,        // Due diligence jurídica (valor fixo)
};

// Regimes tributários
export interface RegimeTributario {
  id: string;
  nome: string;
  aliquotaEfetiva: number; // % sobre receita/VGV
  descricao: string;
}

export const regimesTributarios: RegimeTributario[] = [
  {
    id: 'ret',
    nome: 'RET (Regime Especial de Tributação)',
    aliquotaEfetiva: 4.0,
    descricao: 'Alíquota unificada de 4% sobre receita (IRPJ + CSLL + PIS + COFINS). Mais vantajoso para incorporações.'
  },
  {
    id: 'lucro-presumido',
    nome: 'Lucro Presumido',
    aliquotaEfetiva: 6.73,
    descricao: 'IRPJ (1,2%) + CSLL (1,08%) + PIS (0,65%) + COFINS (3%) + ISS (~0,8%). Total ~6,73% sobre faturamento.'
  },
  {
    id: 'lucro-real',
    nome: 'Lucro Real',
    aliquotaEfetiva: 34.0,
    descricao: 'IRPJ (15% + 10% adicional) + CSLL (9%) sobre lucro real. PIS (1,65%) + COFINS (7,6%) sobre receita.'
  },
  {
    id: 'simples',
    nome: 'Simples Nacional',
    aliquotaEfetiva: 15.5,
    descricao: 'Anexo IV do Simples. Alíquota efetiva varia de 4,5% a 15,5% conforme faturamento.'
  }
];

// Dados CUB/SP
export const cubSP = {
  valor: 2131.81,
  referencia: 'Fevereiro/2026',
  fonte: 'SINDUSCON-SP',
  padrao: 'R8-N (Residencial 8 pavimentos, padrão normal)',
};

// Fonte de dados
export const fonteDados = {
  nome: 'QuintoAndar',
  referencia: 'Março/2026',
  totalAmostras: 233,
  totalBairros: 20,
  url: 'quintoandar.com.br',
  descricao: 'Mediana do preço/m² calculada a partir de listagens públicas de apartamentos à venda em São Paulo.',
};

// Função para calcular viabilidade
export interface CalculoViabilidade {
  // Inputs
  valorCompra: number;
  areaM2: number;
  bairro: string;
  tipoReforma: string;
  custoReformaM2: number;
  valorVendaEstimado: number;
  regimeTributario: string;
  prazoObraMeses: number;
  prazoVendaMeses: number;
  taxaJurosAnual: number;

  // Outputs calculados
  vgv: number;
  custoAquisicao: number;
  custoReformaTotal: number;
  custoComercializacao: number;
  custoFinanceiro: number;
  impostos: number;
  custoTotal: number;
  lucroBruto: number;
  lucroLiquido: number;
  margemBruta: number;
  margemLiquida: number;
  roi: number;
  paybackMeses: number;
  precoCompraM2: number;
  precoVendaM2: number;
}

export function calcularViabilidade(
  valorCompra: number,
  areaM2: number,
  custoReformaM2: number,
  valorVendaEstimado: number,
  regimeTributario: string,
  prazoObraMeses: number,
  prazoVendaMeses: number,
  taxaJurosAnual: number
): CalculoViabilidade {
  const vgv = valorVendaEstimado;

  // Custos de aquisição
  const itbi = valorCompra * (custosTransacao.itbiPercent / 100);
  const escritura = valorCompra * (custosTransacao.escrituraPercent / 100);
  const registro = valorCompra * (custosTransacao.registroPercent / 100);
  const custoAquisicao = valorCompra + itbi + escritura + registro + custosTransacao.dueDiligence;

  // Custo de reforma
  const custoReformaTotal = custoReformaM2 * areaM2;

  // Custos de comercialização
  const corretagem = vgv * (custosTransacao.corretagemVendaPercent / 100);
  const marketing = vgv * (custosTransacao.marketingPercent / 100);
  const custoComercializacao = corretagem + marketing;

  // Custo financeiro (juros de obra)
  const prazoTotalMeses = prazoObraMeses + prazoVendaMeses;
  const capitalInvestido = custoAquisicao + custoReformaTotal / 2;
  const taxaMensal = Math.pow(1 + taxaJurosAnual / 100, 1 / 12) - 1;
  const custoFinanceiro = capitalInvestido * taxaMensal * prazoTotalMeses;

  // Impostos
  const regime = regimesTributarios.find(r => r.id === regimeTributario);
  let impostos = 0;
  if (regime) {
    if (regime.id === 'lucro-real') {
      const lucroBase = vgv - custoAquisicao - custoReformaTotal - custoComercializacao - custoFinanceiro;
      impostos = Math.max(0, lucroBase * (regime.aliquotaEfetiva / 100));
    } else {
      impostos = vgv * (regime.aliquotaEfetiva / 100);
    }
  }

  // Totais
  const custoTotal = custoAquisicao + custoReformaTotal + custoComercializacao + custoFinanceiro + impostos;
  const lucroBruto = vgv - custoAquisicao - custoReformaTotal;
  const lucroLiquido = vgv - custoTotal;
  const margemBruta = (lucroBruto / vgv) * 100;
  const margemLiquida = (lucroLiquido / vgv) * 100;
  const capitalProprio = custoAquisicao + custoReformaTotal;
  const roi = (lucroLiquido / capitalProprio) * 100;
  const paybackMeses = prazoTotalMeses;

  return {
    valorCompra,
    areaM2,
    bairro: '',
    tipoReforma: '',
    custoReformaM2,
    valorVendaEstimado,
    regimeTributario,
    prazoObraMeses,
    prazoVendaMeses,
    taxaJurosAnual,
    vgv,
    custoAquisicao,
    custoReformaTotal,
    custoComercializacao,
    custoFinanceiro,
    impostos,
    custoTotal,
    lucroBruto,
    lucroLiquido,
    margemBruta,
    margemLiquida,
    roi,
    paybackMeses,
    precoCompraM2: valorCompra / areaM2,
    precoVendaM2: valorVendaEstimado / areaM2,
  };
}

// Função para simular cenários
export function simularCenarios(base: CalculoViabilidade) {
  const otimista = calcularViabilidade(
    base.valorCompra * 0.95,   // Negocia 5% abaixo
    base.areaM2,
    base.custoReformaM2 * 0.90, // Reforma 10% mais barata
    base.valorVendaEstimado * 1.08, // Vende 8% acima
    base.regimeTributario,
    Math.max(1, base.prazoObraMeses - 1),
    Math.max(1, base.prazoVendaMeses - 1),
    base.taxaJurosAnual
  );

  const pessimista = calcularViabilidade(
    base.valorCompra * 1.05,   // Paga 5% a mais
    base.areaM2,
    base.custoReformaM2 * 1.15, // Reforma 15% mais cara
    base.valorVendaEstimado * 0.92, // Vende 8% abaixo
    base.regimeTributario,
    base.prazoObraMeses + 2,
    base.prazoVendaMeses + 3,
    base.taxaJurosAnual
  );

  return { otimista, realista: base, pessimista };
}
