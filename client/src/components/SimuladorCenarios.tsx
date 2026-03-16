/*
 * Simulador de Cenários — Otimista, Realista, Pessimista
 * Compara resultados financeiros em diferentes condições de mercado
 */
import { useState, useMemo } from 'react';
import { bairrosData, tiposReforma, regimesTributarios, calcularViabilidade, simularCenarios, fonteDados } from '@/lib/marketData';
import { formatCurrency, formatPercent, formatM2Price } from '@/lib/format';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, RadarChart, PolarGrid, PolarAngleAxis, Radar, Legend } from 'recharts';
import { TrendingUp, TrendingDown, Minus, AlertTriangle, CheckCircle2, XCircle } from 'lucide-react';

export default function SimuladorCenarios() {
  const [bairroNome, setBairroNome] = useState('Vila Mariana');
  const [areaM2, setAreaM2] = useState(80);
  const [tipoReformaId, setTipoReformaId] = useState('basica');
  const [regimeTribId, setRegimeTribId] = useState('ret');
  const [taxaJuros, setTaxaJuros] = useState(15);

  const bairro = useMemo(() => bairrosData.find(b => b.nome === bairroNome), [bairroNome]);
  const tipoReforma = useMemo(() => tiposReforma.find(t => t.id === tipoReformaId), [tipoReformaId]);

  const cenarios = useMemo(() => {
    if (!bairro || !tipoReforma) return null;
    const base = calcularViabilidade(
      bairro.precoCompraM2 * areaM2,
      areaM2,
      tipoReforma.custoMedioM2,
      bairro.precoVendaM2 * areaM2,
      regimeTribId,
      tipoReforma.prazoMeses,
      bairro.tempoVendaMeses,
      taxaJuros
    );
    return simularCenarios(base);
  }, [bairro, tipoReforma, areaM2, regimeTribId, taxaJuros]);

  if (!cenarios) return null;

  const { otimista, realista, pessimista } = cenarios;

  const comparisonData = [
    { metrica: 'VGV', otimista: otimista.vgv, realista: realista.vgv, pessimista: pessimista.vgv },
    { metrica: 'Custo Total', otimista: otimista.custoTotal, realista: realista.custoTotal, pessimista: pessimista.custoTotal },
    { metrica: 'Lucro Líquido', otimista: otimista.lucroLiquido, realista: realista.lucroLiquido, pessimista: pessimista.lucroLiquido },
  ];

  const radarData = [
    { metrica: 'Margem Líq.', otimista: Math.max(0, otimista.margemLiquida), realista: Math.max(0, realista.margemLiquida), pessimista: Math.max(0, pessimista.margemLiquida) },
    { metrica: 'ROI', otimista: Math.max(0, otimista.roi), realista: Math.max(0, realista.roi), pessimista: Math.max(0, pessimista.roi) },
    { metrica: 'Spread', otimista: 38, realista: bairro?.spreadPercent || 30, pessimista: 22 },
    { metrica: 'Liquidez', otimista: 90, realista: 70, pessimista: 40 },
    { metrica: 'Velocidade', otimista: 85, realista: 60, pessimista: 30 },
  ];

  const cenarioConfigs = [
    {
      key: 'otimista' as const,
      label: 'Otimista',
      icon: <TrendingUp className="w-4 h-4" />,
      color: '#059669',
      bgColor: 'bg-success/5',
      borderColor: 'border-success/30',
      data: otimista,
      premissas: [
        'Compra negociada 5% abaixo do preço base',
        'Venda 8% acima do preço de referência',
        'Custo de reforma 10% abaixo do orçado',
        'Prazo de obra 1 mês menor',
        'Absorção 1 mês mais rápida',
      ]
    },
    {
      key: 'realista' as const,
      label: 'Realista',
      icon: <Minus className="w-4 h-4" />,
      color: '#0E7490',
      bgColor: 'bg-accent/5',
      borderColor: 'border-accent/30',
      data: realista,
      premissas: [
        'Venda no preço médio FipeZAP',
        'Custo de reforma no orçamento',
        'Prazo de obra conforme cronograma',
        'Absorção no prazo médio do bairro',
      ]
    },
    {
      key: 'pessimista' as const,
      label: 'Pessimista',
      icon: <TrendingDown className="w-4 h-4" />,
      color: '#DC2626',
      bgColor: 'bg-danger/5',
      borderColor: 'border-danger/30',
      data: pessimista,
      premissas: [
        'Compra 5% acima do preço base',
        'Venda 8% abaixo do preço de referência',
        'Custo de reforma 15% acima do orçado',
        'Prazo de obra 2 meses maior',
        'Absorção 3 meses mais lenta',
      ]
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-2xl" style={{ fontFamily: 'var(--font-serif)' }}>
          Simulador de Cenários
        </h3>
        <p className="text-sm text-muted-foreground mt-1">
          Compare resultados financeiros em cenários otimista, realista e pessimista — Fonte: {fonteDados.nome}
        </p>
      </div>

      {/* Parameters */}
      <div className="bg-white border border-border p-5">
        <h4 className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-4">
          Parâmetros Base
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="space-y-1.5">
            <Label className="text-xs font-medium">Bairro</Label>
            <Select value={bairroNome} onValueChange={setBairroNome}>
              <SelectTrigger className="rounded-none h-9 text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-none max-h-[300px]">
                {bairrosData.map(b => (
                  <SelectItem key={b.nome} value={b.nome} className="rounded-none text-sm">{b.nome}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs font-medium">Área (m²)</Label>
            <div className="flex items-center gap-2">
              <Slider value={[areaM2]} onValueChange={([v]) => setAreaM2(v)} min={25} max={300} step={5} className="flex-1" />
              <span className="text-sm font-medium w-12 text-right">{areaM2}</span>
            </div>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs font-medium">Tipo de Reforma</Label>
            <Select value={tipoReformaId} onValueChange={setTipoReformaId}>
              <SelectTrigger className="rounded-none h-9 text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-none">
                {tiposReforma.map(t => (
                  <SelectItem key={t.id} value={t.id} className="rounded-none text-sm">{t.nome}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs font-medium">Regime Tributário</Label>
            <Select value={regimeTribId} onValueChange={setRegimeTribId}>
              <SelectTrigger className="rounded-none h-9 text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-none">
                {regimesTributarios.map(r => (
                  <SelectItem key={r.id} value={r.id} className="rounded-none text-sm">{r.nome}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs font-medium">Juros (% a.a.)</Label>
            <div className="flex items-center gap-2">
              <Slider value={[taxaJuros]} onValueChange={([v]) => setTaxaJuros(v)} min={0} max={25} step={0.5} className="flex-1" />
              <span className="text-sm font-medium w-12 text-right">{taxaJuros}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scenario Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {cenarioConfigs.map(({ key, label, icon, color, bgColor, borderColor, data, premissas }) => (
          <div key={key} className={`border ${borderColor} ${bgColor} p-5`}>
            <div className="flex items-center gap-2 mb-4">
              <div style={{ color }}>{icon}</div>
              <h4 className="font-semibold text-sm">{label}</h4>
              {data.lucroLiquido > 0 ? (
                <CheckCircle2 className="w-4 h-4 text-success ml-auto" />
              ) : (
                <XCircle className="w-4 h-4 text-danger ml-auto" />
              )}
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-xs text-muted-foreground">VGV</p>
                <p className="text-xl font-semibold" style={{ fontFamily: 'var(--font-serif)' }}>
                  {formatCurrency(data.vgv)}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Custo Total</p>
                <p className="text-base font-medium">{formatCurrency(data.custoTotal)}</p>
              </div>
              <div className="border-t border-border pt-3">
                <p className="text-xs text-muted-foreground">Lucro Líquido</p>
                <p className={`text-2xl font-semibold ${data.lucroLiquido >= 0 ? 'text-success' : 'text-danger'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                  {formatCurrency(data.lucroLiquido)}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="text-xs text-muted-foreground">Margem Líq.</p>
                  <p className={`text-sm font-semibold ${data.margemLiquida >= 0 ? '' : 'text-danger'}`}>
                    {formatPercent(data.margemLiquida)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">ROI</p>
                  <p className={`text-sm font-semibold ${data.roi >= 0 ? '' : 'text-danger'}`}>
                    {formatPercent(data.roi)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Payback</p>
                  <p className="text-sm font-semibold">{data.paybackMeses} meses</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Custo Fin.</p>
                  <p className="text-sm font-semibold">{formatCurrency(data.custoFinanceiro)}</p>
                </div>
              </div>

              <div className="border-t border-border pt-3">
                <p className="text-xs font-medium text-muted-foreground mb-1.5">Premissas:</p>
                <ul className="space-y-1">
                  {premissas.map((p, i) => (
                    <li key={i} className="text-xs text-muted-foreground flex items-start gap-1.5">
                      <span className="w-1 h-1 rounded-full mt-1.5 flex-shrink-0" style={{ background: color }} />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Comparison Chart */}
      <div className="bg-white border border-border p-4 md:p-6">
        <h4 className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-4">
          Comparação de Cenários — Valores Absolutos
        </h4>
        <div className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={comparisonData} barGap={4} barCategoryGap="25%">
              <XAxis
                dataKey="metrica"
                tick={{ fontSize: 12, fill: '#78716C' }}
                axisLine={{ stroke: '#E7E5E4' }}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: '#78716C' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v: number) => `${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip
                formatter={(value: number, name: string) => [formatCurrency(value), name === 'otimista' ? 'Otimista' : name === 'realista' ? 'Realista' : 'Pessimista']}
                contentStyle={{ border: '1px solid #E7E5E4', borderRadius: 0, fontSize: 12, background: '#fff' }}
              />
              <Bar dataKey="otimista" fill="#059669" />
              <Bar dataKey="realista" fill="#0E7490" />
              <Bar dataKey="pessimista" fill="#DC2626" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex gap-6 mt-3 text-xs text-muted-foreground justify-center">
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-[#059669]" /> Otimista</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-[#0E7490]" /> Realista</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-[#DC2626]" /> Pessimista</span>
        </div>
      </div>

      {/* Risk Warning */}
      <div className="flex items-start gap-3 bg-warning/5 border border-warning/30 p-4">
        <AlertTriangle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold mb-1">Aviso de Risco</p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Os cenários apresentados são estimativas baseadas em dados de mercado e premissas simplificadas.
            Fatores como condições macroeconômicas, mudanças regulatórias, problemas estruturais ocultos no imóvel,
            variações no custo de materiais e mão de obra podem impactar significativamente os resultados.
            Recomenda-se a contratação de profissionais especializados (engenheiros, arquitetos e advogados imobiliários)
            para validação antes de qualquer decisão de investimento.
          </p>
        </div>
      </div>

      {/* Neighborhood aerial image */}
      <div className="relative overflow-hidden h-[160px] md:h-[200px]">
        <img
          src="https://d2xsxph8kpxj0f.cloudfront.net/310419663032501508/38GbsYtyMdKDhKQoEZfhgN/sp-neighborhood-aerial-nTdbK9yJ7VpgMkxQSLcaso.webp"
          alt="Vista aérea de bairro residencial de São Paulo"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6">
          <p className="text-white text-xs">
            Dados de mercado: FipeZAP Fev/2026 | CUB/SP SINDUSCON-SP | Pesquisas de mercado
          </p>
        </div>
      </div>
    </div>
  );
}
