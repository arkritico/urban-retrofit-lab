/*
 * Tabela Comparativa de Bairros — potencial de valorização
 * Spread compra/venda, custo reforma, margem estimada
 */
import { useState, useMemo } from 'react';
import { bairrosData, fonteDados } from '@/lib/marketData';
import { formatM2Price, formatPercent, formatCurrency } from '@/lib/format';
import { ArrowUpDown, ArrowUp, ArrowDown, Info } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

type SortKey = 'nome' | 'zona' | 'precoCompraM2' | 'precoVendaM2' | 'spreadPercent' | 'custoReformaM2' | 'margemEstimada' | 'tempoVendaMeses' | 'liquidez';

export default function TabelaComparativa() {
  const [sortKey, setSortKey] = useState<SortKey>('margemEstimada');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir(key === 'nome' || key === 'zona' || key === 'liquidez' ? 'asc' : 'desc');
    }
  };

  const sorted = useMemo(() => {
    const arr = [...bairrosData];
    arr.sort((a, b) => {
      let cmp = 0;
      if (sortKey === 'nome' || sortKey === 'zona' || sortKey === 'liquidez') {
        cmp = a[sortKey].localeCompare(b[sortKey]);
      } else {
        cmp = (a[sortKey] as number) - (b[sortKey] as number);
      }
      return sortDir === 'asc' ? cmp : -cmp;
    });
    return arr;
  }, [sortKey, sortDir]);

  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col) return <ArrowUpDown className="w-3 h-3 text-muted-foreground/50" />;
    return sortDir === 'asc' ? <ArrowUp className="w-3 h-3 text-primary" /> : <ArrowDown className="w-3 h-3 text-primary" />;
  };

  // Simulação de investimento padrão: 80m², reforma básica (cenário conservador)
  const areaRef = 80;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h3 className="text-2xl" style={{ fontFamily: 'var(--font-serif)' }}>
            Tabela Comparativa de Bairros
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Ranking de potencial para retrofit — Fonte: {fonteDados.nome} ({fonteDados.referencia}) · {fonteDados.totalAmostras} imóveis
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground bg-white border border-border px-3 py-2">
          <Info className="w-3.5 h-3.5" />
          <span>Simulação base: apartamento de {areaRef}m² com reforma no custo médio do bairro</span>
        </div>
      </div>

      <div className="bg-white border border-border overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              {([
                ['nome', 'Bairro'],
                ['zona', 'Zona'],
                ['precoCompraM2', 'Compra/m²'],
                ['precoVendaM2', 'Venda/m²'],
                ['spreadPercent', 'Spread'],
                ['custoReformaM2', 'Reforma/m²'],
                ['margemEstimada', 'Margem Liq.'],
                ['tempoVendaMeses', 'Absorção'],
                ['liquidez', 'Liquidez'],
              ] as [SortKey, string][]).map(([key, label]) => (
                <th
                  key={key}
                  className="px-3 py-2.5 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground cursor-pointer hover:text-foreground transition-colors whitespace-nowrap"
                  onClick={() => handleSort(key)}
                >
                  <div className="flex items-center gap-1">
                    {label}
                    <SortIcon col={key} />
                  </div>
                </th>
              ))}
              <th className="px-3 py-2.5 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground whitespace-nowrap">
                <Tooltip>
                  <TooltipTrigger className="flex items-center gap-1">
                    Lucro Est.
                    <Info className="w-3 h-3" />
                  </TooltipTrigger>
                  <TooltipContent className="rounded-none text-xs max-w-[200px]">
                    Lucro líquido estimado para um apartamento de {areaRef}m² com reforma no custo médio do bairro, regime RET (4%), juros Selic 15% a.a.
                  </TooltipContent>
                </Tooltip>
              </th>
              <th className="px-3 py-2.5 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Potencial
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {sorted.map((b, i) => {
              const investimento = b.precoCompraM2 * areaRef;
              const reforma = b.custoReformaM2 * areaRef;
              const venda = b.precoVendaM2 * areaRef;
              const custoAq = investimento * 1.048 + 8000; // ITBI+escritura+registro+DD
              const custoComercial = venda * 0.07; // corretagem + marketing
              const taxaMensal = Math.pow(1.15, 1/12) - 1; // Selic 15% a.a.
              const custoFinanceiro = (custoAq + reforma / 2) * taxaMensal * (4 + b.tempoVendaMeses);
              const impostos = venda * 0.04; // RET
              const lucroLiq = venda - custoAq - reforma - custoComercial - custoFinanceiro - impostos;

              return (
                <tr
                  key={b.nome}
                  className={`hover:bg-muted/20 transition-colors ${i % 2 === 0 ? '' : 'bg-muted/10'}`}
                >
                  <td className="px-3 py-2.5 font-medium whitespace-nowrap">{b.nome}</td>
                  <td className="px-3 py-2.5 text-muted-foreground whitespace-nowrap">{b.zona}</td>
                  <td className="px-3 py-2.5 whitespace-nowrap">{formatM2Price(b.precoCompraM2)}</td>
                  <td className="px-3 py-2.5 whitespace-nowrap">{formatM2Price(b.precoVendaM2)}</td>
                  <td className="px-3 py-2.5 whitespace-nowrap">
                    <span className={`font-medium ${b.spreadPercent >= 33 ? 'text-success' : b.spreadPercent >= 28 ? 'text-foreground' : 'text-warning'}`}>
                      {formatPercent(b.spreadPercent)}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 whitespace-nowrap">{formatM2Price(b.custoReformaM2)}</td>
                  <td className="px-3 py-2.5 whitespace-nowrap">
                    <span className={`font-semibold ${b.margemEstimada >= 14 ? 'text-success' : b.margemEstimada >= 10 ? 'text-foreground' : 'text-danger'}`}>
                      {formatPercent(b.margemEstimada)}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 whitespace-nowrap">{b.tempoVendaMeses} meses</td>
                  <td className="px-3 py-2.5 whitespace-nowrap">
                    <span className={`text-xs px-1.5 py-0.5 ${
                      b.liquidez === 'Alta' ? 'bg-success/10 text-success' :
                      b.liquidez === 'Média' ? 'bg-warning/10 text-warning' :
                      'bg-danger/10 text-danger'
                    }`}>
                      {b.liquidez}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 whitespace-nowrap">
                    <span className={`font-medium ${lucroLiq >= 0 ? 'text-success' : 'text-danger'}`}>
                      {formatCurrency(lucroLiq)}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 whitespace-nowrap">
                    <span className={`text-xs font-medium px-2 py-0.5 ${
                      b.potencial === 'Alto' ? 'bg-success/10 text-success' :
                      b.potencial === 'Médio' ? 'bg-warning/10 text-warning' :
                      'bg-danger/10 text-danger'
                    }`}>
                      {b.potencial}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Legenda */}
      <div className="bg-white border border-border p-4">
        <h4 className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-3">Metodologia</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-muted-foreground">
          <div>
            <p><strong className="text-foreground">Preço de Compra:</strong> Mediana QuintoAndar com desconto de 15-25% (imóveis antigos 20+ anos, negociação agressiva).</p>
            <p className="mt-1"><strong className="text-foreground">Preço de Venda:</strong> Mediana QuintoAndar com prêmio de 10-20% (pós-retrofit com projeto de arquitetura).</p>
          </div>
          <div>
            <p><strong className="text-foreground">Spread:</strong> Diferença percentual entre preço de venda e compra, antes dos custos de reforma e transação.</p>
            <p className="mt-1"><strong className="text-foreground">Margem Líquida:</strong> Lucro líquido / VGV, considerando todos os custos (aquisição, reforma, comercialização, financeiro e impostos RET 4%).</p>
          </div>
        </div>
      </div>
    </div>
  );
}
