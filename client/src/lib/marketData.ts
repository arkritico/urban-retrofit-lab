// ============================================================
// DADOS DE MERCADO IMOBILIÁRIO - SÃO PAULO
// Fontes: FipeZAP (Jan-Fev/2026), SINDUSCON-SP, CUB/SP
// Preço de compra: imóveis antigos (20+ anos), abaixo do FipeZAP médio
// Preço de venda: imóveis reformados, acima do FipeZAP médio
// ============================================================

export interface BairroData {
  nome: string;
  zona: 'Sul' | 'Oeste' | 'Centro' | 'Norte' | 'Leste';
  precoCompraM2: number;    // R$/m² médio de compra (imóveis antigos, pré-reforma)
  precoVendaM2: number;     // R$/m² médio de venda (pós-reforma)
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

export const bairrosData: BairroData[] = [
  {
    nome: 'Pinheiros',
    zona: 'Oeste',
    precoCompraM2: 11200,
    precoVendaM2: 18350,
    spreadPercent: 63.8,
    custoReformaM2: 1500,
    margemEstimada: 10.5,
    potencial: 'Alto',
    liquidez: 'Alta',
    tempoVendaMeses: 4,
    lat: -23.5613,
    lng: -46.6920,
    observacao: 'Alta demanda, estoque baixo. Excelente para retrofit de apartamentos dos anos 70-80. Compra abaixo de R$ 12k/m² em imóveis originais.'
  },
  {
    nome: 'Vila Mariana',
    zona: 'Sul',
    precoCompraM2: 9200,
    precoVendaM2: 16100,
    spreadPercent: 75.0,
    custoReformaM2: 1400,
    margemEstimada: 14.2,
    potencial: 'Alto',
    liquidez: 'Alta',
    tempoVendaMeses: 5,
    lat: -23.5890,
    lng: -46.6388,
    observacao: 'Bairro consolidado com hospitais e universidades. Forte demanda de famílias. Spread alto para imóveis antigos.'
  },
  {
    nome: 'Perdizes',
    zona: 'Oeste',
    precoCompraM2: 8400,
    precoVendaM2: 13200,
    spreadPercent: 57.1,
    custoReformaM2: 1300,
    margemEstimada: 8.5,
    potencial: 'Médio',
    liquidez: 'Alta',
    tempoVendaMeses: 5,
    lat: -23.5328,
    lng: -46.6789,
    observacao: 'Valorização pela Linha 6-Laranja. Muitos apartamentos antigos com potencial de retrofit.'
  },
  {
    nome: 'Bela Vista',
    zona: 'Centro',
    precoCompraM2: 7400,
    precoVendaM2: 12500,
    spreadPercent: 68.9,
    custoReformaM2: 1200,
    margemEstimada: 11.8,
    potencial: 'Alto',
    liquidez: 'Alta',
    tempoVendaMeses: 4,
    lat: -23.5569,
    lng: -46.6481,
    observacao: 'Localização central privilegiada. Público jovem e investidores. Alto giro. Imóveis antigos com preços acessíveis.'
  },
  {
    nome: 'Consolação',
    zona: 'Centro',
    precoCompraM2: 7600,
    precoVendaM2: 12800,
    spreadPercent: 68.4,
    custoReformaM2: 1300,
    margemEstimada: 11.2,
    potencial: 'Alto',
    liquidez: 'Alta',
    tempoVendaMeses: 4,
    lat: -23.5510,
    lng: -46.6580,
    observacao: 'Proximidade com Paulista. Apartamentos compactos com alta demanda de jovens profissionais.'
  },
  {
    nome: 'Brooklin',
    zona: 'Sul',
    precoCompraM2: 9500,
    precoVendaM2: 14200,
    spreadPercent: 49.5,
    custoReformaM2: 1400,
    margemEstimada: 7.8,
    potencial: 'Médio',
    liquidez: 'Alta',
    tempoVendaMeses: 5,
    lat: -23.6070,
    lng: -46.6780,
    observacao: 'Polo corporativo Berrini. Demanda de executivos e expatriados. Spread menor mas liquidez alta.'
  },
  {
    nome: 'Moema',
    zona: 'Sul',
    precoCompraM2: 9800,
    precoVendaM2: 14800,
    spreadPercent: 51.0,
    custoReformaM2: 1500,
    margemEstimada: 7.2,
    potencial: 'Médio',
    liquidez: 'Alta',
    tempoVendaMeses: 5,
    lat: -23.6010,
    lng: -46.6630,
    observacao: 'Bairro nobre consolidado. Público exigente, reforma precisa ser de alto padrão.'
  },
  {
    nome: 'Higienópolis',
    zona: 'Centro',
    precoCompraM2: 8800,
    precoVendaM2: 14200,
    spreadPercent: 61.4,
    custoReformaM2: 1600,
    margemEstimada: 9.0,
    potencial: 'Alto',
    liquidez: 'Média',
    tempoVendaMeses: 6,
    lat: -23.5440,
    lng: -46.6570,
    observacao: 'Edifícios icônicos. Retrofit de alto padrão com grande valorização. Prazo de venda mais longo.'
  },
  {
    nome: 'Lapa',
    zona: 'Oeste',
    precoCompraM2: 6600,
    precoVendaM2: 10800,
    spreadPercent: 63.6,
    custoReformaM2: 1100,
    margemEstimada: 10.8,
    potencial: 'Alto',
    liquidez: 'Média',
    tempoVendaMeses: 5,
    lat: -23.5220,
    lng: -46.7010,
    observacao: 'Valorização acelerada. Custo de aquisição ainda acessível para incorporadoras. Bom para primeiro projeto.'
  },
  {
    nome: 'Santana',
    zona: 'Norte',
    precoCompraM2: 5400,
    precoVendaM2: 8900,
    spreadPercent: 64.8,
    custoReformaM2: 1000,
    margemEstimada: 10.5,
    potencial: 'Médio',
    liquidez: 'Média',
    tempoVendaMeses: 6,
    lat: -23.5050,
    lng: -46.6280,
    observacao: 'Metrô e comércio forte. Bom para apartamentos de 2-3 dormitórios. Ticket médio mais baixo.'
  },
  {
    nome: 'Tatuapé',
    zona: 'Leste',
    precoCompraM2: 5900,
    precoVendaM2: 9800,
    spreadPercent: 66.1,
    custoReformaM2: 1100,
    margemEstimada: 11.0,
    potencial: 'Alto',
    liquidez: 'Alta',
    tempoVendaMeses: 5,
    lat: -23.5390,
    lng: -46.5760,
    observacao: 'Polo corporativo Zona Leste. Novos empreendimentos elevam referência de preço. Boa liquidez.'
  },
  {
    nome: 'Vila Andrade',
    zona: 'Sul',
    precoCompraM2: 4800,
    precoVendaM2: 8400,
    spreadPercent: 75.0,
    custoReformaM2: 1000,
    margemEstimada: 13.5,
    potencial: 'Alto',
    liquidez: 'Alta',
    tempoVendaMeses: 4,
    lat: -23.6320,
    lng: -46.7340,
    observacao: 'Maior volume de transações da cidade. Reforma básica já gera retorno. Excelente para escala.'
  },
  {
    nome: 'Barra Funda',
    zona: 'Oeste',
    precoCompraM2: 5600,
    precoVendaM2: 9500,
    spreadPercent: 69.6,
    custoReformaM2: 1100,
    margemEstimada: 12.0,
    potencial: 'Alto',
    liquidez: 'Alta',
    tempoVendaMeses: 4,
    lat: -23.5250,
    lng: -46.6680,
    observacao: 'Verticalização intensa. Valorização de 130% na última década. Proximidade com metrô e terminal.'
  },
  {
    nome: 'Liberdade',
    zona: 'Centro',
    precoCompraM2: 6400,
    precoVendaM2: 11200,
    spreadPercent: 75.0,
    custoReformaM2: 1200,
    margemEstimada: 12.5,
    potencial: 'Alto',
    liquidez: 'Média',
    tempoVendaMeses: 5,
    lat: -23.5580,
    lng: -46.6340,
    observacao: 'Bairro cultural com demanda de estudantes e jovens profissionais. Apartamentos compactos.'
  },
  {
    nome: 'Saúde',
    zona: 'Sul',
    precoCompraM2: 5800,
    precoVendaM2: 10200,
    spreadPercent: 75.9,
    custoReformaM2: 1100,
    margemEstimada: 13.0,
    potencial: 'Alto',
    liquidez: 'Média',
    tempoVendaMeses: 5,
    lat: -23.6190,
    lng: -46.6380,
    observacao: 'Proximidade com metrô e hospitais. Boa relação custo-benefício. Imóveis antigos baratos.'
  },
  {
    nome: 'Campo Belo',
    zona: 'Sul',
    precoCompraM2: 8800,
    precoVendaM2: 13200,
    spreadPercent: 50.0,
    custoReformaM2: 1400,
    margemEstimada: 6.8,
    potencial: 'Médio',
    liquidez: 'Alta',
    tempoVendaMeses: 5,
    lat: -23.6170,
    lng: -46.6670,
    observacao: 'Próximo ao Aeroporto de Congonhas. Demanda corporativa. Spread menor, liquidez compensa.'
  },
  {
    nome: 'Butantã',
    zona: 'Oeste',
    precoCompraM2: 5000,
    precoVendaM2: 8800,
    spreadPercent: 76.0,
    custoReformaM2: 1000,
    margemEstimada: 13.2,
    potencial: 'Alto',
    liquidez: 'Média',
    tempoVendaMeses: 5,
    lat: -23.5720,
    lng: -46.7350,
    observacao: 'Proximidade com USP. Demanda estudantil e acadêmica. Ticket baixo, boa margem.'
  },
  {
    nome: 'Itaim Bibi',
    zona: 'Sul',
    precoCompraM2: 13500,
    precoVendaM2: 19500,
    spreadPercent: 44.4,
    custoReformaM2: 2000,
    margemEstimada: 5.5,
    potencial: 'Baixo',
    liquidez: 'Alta',
    tempoVendaMeses: 6,
    lat: -23.5850,
    lng: -46.6760,
    observacao: 'Preço de entrada muito alto. Margem apertada, mas alta liquidez. Apenas para projetos premium.'
  },
  {
    nome: 'Paraíso',
    zona: 'Sul',
    precoCompraM2: 8200,
    precoVendaM2: 14200,
    spreadPercent: 73.2,
    custoReformaM2: 1400,
    margemEstimada: 12.0,
    potencial: 'Alto',
    liquidez: 'Alta',
    tempoVendaMeses: 5,
    lat: -23.5740,
    lng: -46.6420,
    observacao: 'Excelente localização entre Paulista e Ibirapuera. Forte demanda. Bom spread.'
  },
  {
    nome: 'Anália Franco',
    zona: 'Leste',
    precoCompraM2: 6200,
    precoVendaM2: 10800,
    spreadPercent: 74.2,
    custoReformaM2: 1200,
    margemEstimada: 12.8,
    potencial: 'Alto',
    liquidez: 'Média',
    tempoVendaMeses: 5,
    lat: -23.5560,
    lng: -46.5560,
    observacao: 'Polo corporativo Zona Leste. Novos empreendimentos de alto padrão elevam referência.'
  },
];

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
    custoMaxM2: 1600,
    custoMedioM2: 1200,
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
