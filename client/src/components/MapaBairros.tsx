/*
 * Mapa de Bairros — Seletor interativo com dados de preço por m²
 * Design: Architectural Blueprint — cards com bordas finas, cantos retos
 */
import { useState, useMemo } from 'react';
import { bairrosData, fonteDados, type BairroData } from '@/lib/marketData';
import { formatCurrency, formatM2Price, formatPercent } from '@/lib/format';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin, TrendingUp, Clock, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const zonas = ['Todas', 'Sul', 'Oeste', 'Centro', 'Norte', 'Leste'] as const;
const potenciais = ['Todos', 'Alto', 'Médio', 'Baixo'] as const;

const zonaColors: Record<string, string> = {
  Sul: '#C2410C',
  Oeste: '#0E7490',
  Centro: '#7C3AED',
  Norte: '#059669',
  Leste: '#D97706',
};

export default function MapaBairros() {
  const [zonaFilter, setZonaFilter] = useState<string>('Todas');
  const [potencialFilter, setPotencialFilter] = useState<string>('Todos');
  const [selectedBairro, setSelectedBairro] = useState<BairroData | null>(null);
  const [sortBy, setSortBy] = useState<string>('margemEstimada');

  const filteredBairros = useMemo(() => {
    let result = [...bairrosData];
    if (zonaFilter !== 'Todas') result = result.filter(b => b.zona === zonaFilter);
    if (potencialFilter !== 'Todos') result = result.filter(b => b.potencial === potencialFilter);

    result.sort((a, b) => {
      if (sortBy === 'margemEstimada') return b.margemEstimada - a.margemEstimada;
      if (sortBy === 'precoCompraM2') return a.precoCompraM2 - b.precoCompraM2;
      if (sortBy === 'spreadPercent') return b.spreadPercent - a.spreadPercent;
      if (sortBy === 'tempoVendaMeses') return a.tempoVendaMeses - b.tempoVendaMeses;
      return 0;
    });
    return result;
  }, [zonaFilter, potencialFilter, sortBy]);

  const chartData = useMemo(() =>
    filteredBairros.map(b => ({
      nome: b.nome,
      compra: b.precoCompraM2,
      venda: b.precoVendaM2,
      zona: b.zona,
    })),
    [filteredBairros]
  );

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h3 className="text-2xl" style={{ fontFamily: 'var(--font-serif)' }}>
            Mapa de Preços por Bairro
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Preço médio de compra e venda por m² — Fonte: {fonteDados.nome} ({fonteDados.referencia}) · {fonteDados.totalAmostras} imóveis analisados
          </p>
        </div>
        <div className="flex gap-3 flex-wrap">
          <Select value={zonaFilter} onValueChange={setZonaFilter}>
            <SelectTrigger className="w-[140px] rounded-none text-sm h-9">
              <SelectValue placeholder="Zona" />
            </SelectTrigger>
            <SelectContent className="rounded-none">
              {zonas.map(z => (
                <SelectItem key={z} value={z} className="rounded-none">{z === 'Todas' ? 'Todas as Zonas' : `Zona ${z}`}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={potencialFilter} onValueChange={setPotencialFilter}>
            <SelectTrigger className="w-[160px] rounded-none text-sm h-9">
              <SelectValue placeholder="Potencial" />
            </SelectTrigger>
            <SelectContent className="rounded-none">
              {potenciais.map(p => (
                <SelectItem key={p} value={p} className="rounded-none">{p === 'Todos' ? 'Todos os Potenciais' : `Potencial ${p}`}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[180px] rounded-none text-sm h-9">
              <SelectValue placeholder="Ordenar por" />
            </SelectTrigger>
            <SelectContent className="rounded-none">
              <SelectItem value="margemEstimada" className="rounded-none">Maior Margem</SelectItem>
              <SelectItem value="precoCompraM2" className="rounded-none">Menor Preço Compra</SelectItem>
              <SelectItem value="spreadPercent" className="rounded-none">Maior Spread</SelectItem>
              <SelectItem value="tempoVendaMeses" className="rounded-none">Menor Tempo Venda</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white border border-border p-4 md:p-6">
        <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
          Preço de Compra vs. Venda Pós-Reforma (R$/m²)
        </h4>
        <div className="h-[300px] md:h-[360px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} barGap={2} barCategoryGap="20%">
              <XAxis
                dataKey="nome"
                tick={{ fontSize: 11, fill: '#78716C' }}
                axisLine={{ stroke: '#E7E5E4' }}
                tickLine={false}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis
                tick={{ fontSize: 11, fill: '#78716C' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v: number) => `${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip
                formatter={(value: number, name: string) => [
                  formatM2Price(value),
                  name === 'compra' ? 'Compra (pré-reforma)' : 'Venda (pós-reforma)'
                ]}
                contentStyle={{
                  border: '1px solid #E7E5E4',
                  borderRadius: 0,
                  fontSize: 12,
                  background: '#fff',
                }}
              />
              <Bar dataKey="compra" name="compra" fill="#0E7490" opacity={0.5} />
              <Bar dataKey="venda" name="venda">
                {chartData.map((entry, index) => (
                  <Cell key={index} fill={zonaColors[entry.zona] || '#C2410C'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex flex-wrap gap-4 mt-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-[#0E7490]/50" /> Preço de Compra</span>
          {Object.entries(zonaColors).map(([zona, color]) => (
            <span key={zona} className="flex items-center gap-1.5">
              <span className="w-3 h-3" style={{ background: color }} /> Venda — Zona {zona}
            </span>
          ))}
        </div>
      </div>

      {/* Bairro Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredBairros.map((bairro) => (
          <button
            key={bairro.nome}
            onClick={() => setSelectedBairro(selectedBairro?.nome === bairro.nome ? null : bairro)}
            className={`text-left border p-4 transition-all hover:border-primary/50 ${
              selectedBairro?.nome === bairro.nome
                ? 'border-primary bg-primary/5'
                : 'border-border bg-white'
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-primary" />
                  <h4 className="font-semibold text-sm">{bairro.nome}</h4>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">Zona {bairro.zona} · {bairro.qtdAmostras} amostras</p>
              </div>
              <span className={`text-xs px-2 py-0.5 font-medium ${
                bairro.potencial === 'Alto'
                  ? 'bg-success/10 text-success'
                  : bairro.potencial === 'Médio'
                  ? 'bg-warning/10 text-warning'
                  : 'bg-danger/10 text-danger'
              }`}>
                {bairro.potencial}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-3">
              <div>
                <p className="text-xs text-muted-foreground">Compra/m²</p>
                <p className="text-base font-semibold" style={{ fontFamily: 'var(--font-serif)' }}>
                  {formatM2Price(bairro.precoCompraM2)}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Venda/m²</p>
                <p className="text-base font-semibold" style={{ fontFamily: 'var(--font-serif)' }}>
                  {formatM2Price(bairro.precoVendaM2)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1">
                <TrendingUp className="w-3 h-3 text-success" />
                Spread {formatPercent(bairro.spreadPercent)}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3 text-muted-foreground" />
                {bairro.tempoVendaMeses} meses
              </span>
              <span className="flex items-center gap-1">
                {bairro.margemEstimada >= 12 ? (
                  <ArrowUpRight className="w-3 h-3 text-success" />
                ) : (
                  <ArrowDownRight className="w-3 h-3 text-warning" />
                )}
                Margem {formatPercent(bairro.margemEstimada)}
              </span>
            </div>

            {selectedBairro?.nome === bairro.nome && (
              <div className="mt-3 pt-3 border-t border-border">
                <p className="text-xs text-muted-foreground leading-relaxed">{bairro.observacao}</p>
                <div className="grid grid-cols-3 gap-2 mt-2">
                  <div className="text-xs">
                    <span className="text-muted-foreground">Mediana QA: </span>
                    <span className="font-medium">{formatM2Price(bairro.precoMedianaQA)}</span>
                  </div>
                  <div className="text-xs">
                    <span className="text-muted-foreground">Reforma média: </span>
                    <span className="font-medium">{formatM2Price(bairro.custoReformaM2)}</span>
                  </div>
                  <div className="text-xs">
                    <span className="text-muted-foreground">Liquidez: </span>
                    <span className="font-medium">{bairro.liquidez}</span>
                  </div>
                </div>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
