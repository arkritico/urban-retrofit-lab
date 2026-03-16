/*
 * Hero Section — Architectural Blueprint style
 * Imagem hero do skyline de São Paulo com overlay e KPIs
 */
import { bairrosData, cubSP, fonteDados } from '@/lib/marketData';
import { formatCurrency } from '@/lib/format';

export default function HeroSection() {
  const avgPrice = Math.round(bairrosData.reduce((sum, b) => sum + b.precoCompraM2, 0) / bairrosData.length);
  const avgSpread = (bairrosData.reduce((sum, b) => sum + b.spreadPercent, 0) / bairrosData.length).toFixed(1);
  const topBairros = bairrosData.filter(b => b.potencial === 'Alto').length;

  return (
    <section className="relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310419663032501508/38GbsYtyMdKDhKQoEZfhgN/hero-sp-skyline-aTofmfaZMqgQeFBnizW33P.webp)`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1C1917]/90 via-[#1C1917]/75 to-[#1C1917]/50" />

      <div className="relative container py-12 md:py-16">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C2410C] font-medium mb-3">
            Análise de Viabilidade — São Paulo 2026
          </p>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl text-white leading-tight mb-4"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Retrofit de Apartamentos
          </h2>
          <p className="text-sm md:text-base text-white/70 leading-relaxed max-w-lg mb-8">
            Dashboard completo para incorporadoras analisarem oportunidades de compra,
            reforma e revenda de apartamentos na capital paulista. Dados reais de
            {' '}{fonteDados.totalAmostras} listagens do {fonteDados.nome} ({fonteDados.referencia}) e CUB/SP SINDUSCON.
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mt-4">
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-4">
            <p className="text-xs text-white/50 uppercase tracking-wider mb-1">Preço Médio Compra</p>
            <p className="text-2xl md:text-3xl text-white font-light" style={{ fontFamily: 'var(--font-serif)' }}>
              {formatCurrency(avgPrice)}
            </p>
            <p className="text-xs text-white/40 mt-1">por m² — {fonteDados.totalBairros} bairros ({fonteDados.nome})</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-4">
            <p className="text-xs text-white/50 uppercase tracking-wider mb-1">Spread Médio</p>
            <p className="text-2xl md:text-3xl text-white font-light" style={{ fontFamily: 'var(--font-serif)' }}>
              {avgSpread}%
            </p>
            <p className="text-xs text-white/40 mt-1">compra vs. venda pós-reforma</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-4">
            <p className="text-xs text-white/50 uppercase tracking-wider mb-1">CUB/SP</p>
            <p className="text-2xl md:text-3xl text-white font-light" style={{ fontFamily: 'var(--font-serif)' }}>
              R$ {cubSP.valor.toLocaleString('pt-BR')}
            </p>
            <p className="text-xs text-white/40 mt-1">{cubSP.referencia} — {cubSP.padrao.split(' ')[0]}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-4">
            <p className="text-xs text-white/50 uppercase tracking-wider mb-1">Bairros Alto Potencial</p>
            <p className="text-2xl md:text-3xl text-white font-light" style={{ fontFamily: 'var(--font-serif)' }}>
              {topBairros}
            </p>
            <p className="text-xs text-white/40 mt-1">de {bairrosData.length} analisados</p>
          </div>
        </div>
      </div>
    </section>
  );
}
