/*
 * Projetos de Arquitetura que Valorizam Imóveis
 * Tipos de intervenção e impacto estimado na valorização
 */
import { useState } from 'react';
import { projetosArquitetura, type ProjetoArquitetura } from '@/lib/marketData';
import { formatPercent } from '@/lib/format';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Layers, Droplets, Cpu, PaintBucket } from 'lucide-react';

const categoriaIcons: Record<string, React.ReactNode> = {
  'Layout': <Layers className="w-4 h-4" />,
  'Áreas Molhadas': <Droplets className="w-4 h-4" />,
  'Tecnologia': <Cpu className="w-4 h-4" />,
  'Acabamento': <PaintBucket className="w-4 h-4" />,
};

const categoriaColors: Record<string, string> = {
  'Layout': '#C2410C',
  'Áreas Molhadas': '#0E7490',
  'Tecnologia': '#7C3AED',
  'Acabamento': '#D97706',
};

const categorias = ['Todas', 'Layout', 'Áreas Molhadas', 'Tecnologia', 'Acabamento'];

export default function ProjetosArquitetura() {
  const [catFilter, setCatFilter] = useState('Todas');
  const [selectedProjeto, setSelectedProjeto] = useState<ProjetoArquitetura | null>(null);

  const filtered = catFilter === 'Todas'
    ? projetosArquitetura
    : projetosArquitetura.filter(p => p.categoria === catFilter);

  const chartData = projetosArquitetura
    .sort((a, b) => b.valorizacaoMax - a.valorizacaoMax)
    .map(p => ({
      nome: p.nome.length > 18 ? p.nome.substring(0, 16) + '...' : p.nome,
      nomeCompleto: p.nome,
      min: p.valorizacaoMin,
      range: p.valorizacaoMax - p.valorizacaoMin,
      max: p.valorizacaoMax,
      categoria: p.categoria,
    }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h3 className="text-2xl" style={{ fontFamily: 'var(--font-serif)' }}>
            Projetos de Arquitetura
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Intervenções que valorizam imóveis — impacto estimado na valorização do preço de venda
          </p>
        </div>
      </div>

      {/* Hero Image */}
      <div className="relative overflow-hidden h-[200px] md:h-[280px]">
        <img
          src="https://d2xsxph8kpxj0f.cloudfront.net/310419663032501508/38GbsYtyMdKDhKQoEZfhgN/retrofit-before-after-cqe2aHgnCQzLMXiWrDdLbq.webp"
          alt="Antes e depois de retrofit de apartamento"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6">
          <p className="text-white text-xs uppercase tracking-wider mb-1">Transformação de Valor</p>
          <p className="text-white text-lg md:text-xl font-light" style={{ fontFamily: 'var(--font-serif)' }}>
            Antes e Depois — Retrofit Completo
          </p>
        </div>
      </div>

      {/* Chart: Valorização por Intervenção */}
      <div className="bg-white border border-border p-4 md:p-6">
        <h4 className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-4">
          Impacto na Valorização por Tipo de Intervenção (%)
        </h4>
        <div className="h-[320px] md:h-[380px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical" barSize={16}>
              <XAxis
                type="number"
                tick={{ fontSize: 11, fill: '#78716C' }}
                axisLine={{ stroke: '#E7E5E4' }}
                tickLine={false}
                tickFormatter={(v: number) => `${v}%`}
                domain={[0, 22]}
              />
              <YAxis
                type="category"
                dataKey="nome"
                tick={{ fontSize: 11, fill: '#78716C' }}
                axisLine={false}
                tickLine={false}
                width={140}
              />
              <Tooltip
                formatter={(value: number, name: string, props: any) => {
                  if (name === 'min') return [`${props.payload.min}%`, 'Valorização Mínima'];
                  return [`${props.payload.min + value}%`, 'Valorização Máxima'];
                }}
                contentStyle={{
                  border: '1px solid #E7E5E4',
                  borderRadius: 0,
                  fontSize: 12,
                  background: '#fff',
                }}
              />
              <Bar dataKey="min" stackId="a" fill="#0E7490" opacity={0.4} />
              <Bar dataKey="range" stackId="a">
                {chartData.map((entry, index) => (
                  <Cell key={index} fill={categoriaColors[entry.categoria] || '#C2410C'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex flex-wrap gap-4 mt-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-[#0E7490]/40" /> Valorização Mínima</span>
          {Object.entries(categoriaColors).map(([cat, color]) => (
            <span key={cat} className="flex items-center gap-1.5">
              <span className="w-3 h-3" style={{ background: color }} /> {cat}
            </span>
          ))}
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 flex-wrap">
        {categorias.map(cat => (
          <button
            key={cat}
            onClick={() => setCatFilter(cat)}
            className={`px-4 py-2 text-sm border transition-colors ${
              catFilter === cat
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-white text-foreground hover:border-primary/50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((projeto) => (
          <button
            key={projeto.id}
            onClick={() => setSelectedProjeto(selectedProjeto?.id === projeto.id ? null : projeto)}
            className={`text-left border p-5 transition-all hover:border-primary/50 ${
              selectedProjeto?.id === projeto.id
                ? 'border-primary bg-primary/5'
                : 'border-border bg-white'
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 flex items-center justify-center" style={{ color: categoriaColors[projeto.categoria] }}>
                  {categoriaIcons[projeto.categoria]}
                </div>
                <div>
                  <h4 className="font-semibold text-sm">{projeto.nome}</h4>
                  <p className="text-xs text-muted-foreground">{projeto.categoria}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-semibold text-success" style={{ fontFamily: 'var(--font-serif)' }}>
                  +{projeto.valorizacaoMin}–{projeto.valorizacaoMax}%
                </p>
                <p className="text-xs text-muted-foreground">valorização</p>
              </div>
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed mb-3">
              {projeto.descricao}
            </p>

            <div className="flex items-center gap-4 text-xs">
              <span>
                <span className="text-muted-foreground">Investimento: </span>
                <span className="font-medium">{projeto.custoEstimado}</span>
              </span>
              <span>
                <span className="text-muted-foreground">Prazo: </span>
                <span className="font-medium">{projeto.tempoExecucao}</span>
              </span>
            </div>

            {/* Valorization bar */}
            <div className="mt-3">
              <div className="h-1.5 bg-muted w-full">
                <div
                  className="h-full transition-all"
                  style={{
                    width: `${(projeto.valorizacaoMax / 20) * 100}%`,
                    background: categoriaColors[projeto.categoria],
                  }}
                />
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Architectural Plans Image */}
      <div className="relative overflow-hidden h-[180px] md:h-[240px]">
        <img
          src="https://d2xsxph8kpxj0f.cloudfront.net/310419663032501508/38GbsYtyMdKDhKQoEZfhgN/architectural-plans-BfXfZ68RfLiJXRaSFGW56C.webp"
          alt="Plantas arquitetônicas de reforma"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />
        <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 max-w-md">
          <p className="text-white text-xs uppercase tracking-wider mb-1">Referência CUB/SP</p>
          <p className="text-white text-sm leading-relaxed">
            Custos de reforma baseados no CUB/SP SINDUSCON (R$ 2.131,81/m² — Fev/2026) e pesquisas de mercado com construtoras e escritórios de arquitetura de São Paulo.
          </p>
        </div>
      </div>
    </div>
  );
}
