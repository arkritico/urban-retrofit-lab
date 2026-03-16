/*
 * Calculadora de Viabilidade de Investimento
 * Métricas de incorporação: VGV, margem bruta/líquida, ROI, payback
 * Custos: aquisição (ITBI, escritura), reforma, comercialização, financeiro, impostos
 */
import { useState, useMemo } from 'react';
import { bairrosData, tiposReforma, regimesTributarios, calcularViabilidade, custosTransacao, fonteDados, type CalculoViabilidade } from '@/lib/marketData';
import { formatCurrency, formatPercent, formatM2Price } from '@/lib/format';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { AlertCircle, CheckCircle2, TrendingUp, DollarSign, Clock, Percent } from 'lucide-react';

export default function Calculadora() {
  const [bairroNome, setBairroNome] = useState('Vila Mariana');
  const [areaM2, setAreaM2] = useState(70);
  const [tipoReformaId, setTipoReformaId] = useState('basica');
  const [custoReformaM2Custom, setCustoReformaM2Custom] = useState<number | null>(null);
  const [regimeTribId, setRegimeTribId] = useState('ret');
  const [prazoObraMeses, setPrazoObraMeses] = useState(2);
  const [prazoVendaMeses, setPrazoVendaMeses] = useState(5);
  const [taxaJuros, setTaxaJuros] = useState(15);
  const [valorCompraCustom, setValorCompraCustom] = useState<number | null>(null);
  const [valorVendaCustom, setValorVendaCustom] = useState<number | null>(null);

  const bairro = useMemo(() => bairrosData.find(b => b.nome === bairroNome), [bairroNome]);
  const tipoReforma = useMemo(() => tiposReforma.find(t => t.id === tipoReformaId), [tipoReformaId]);

  const valorCompra = valorCompraCustom ?? (bairro ? bairro.precoCompraM2 * areaM2 : 0);
  const custoReformaM2 = custoReformaM2Custom ?? (tipoReforma?.custoMedioM2 ?? 2200);
  const valorVendaEstimado = valorVendaCustom ?? (bairro ? bairro.precoVendaM2 * areaM2 : 0);

  const resultado: CalculoViabilidade | null = useMemo(() => {
    if (!bairro || !tipoReforma) return null;
    return calcularViabilidade(
      valorCompra,
      areaM2,
      custoReformaM2,
      valorVendaEstimado,
      regimeTribId,
      prazoObraMeses,
      prazoVendaMeses,
      taxaJuros
    );
  }, [valorCompra, areaM2, custoReformaM2, valorVendaEstimado, regimeTribId, prazoObraMeses, prazoVendaMeses, taxaJuros, bairro, tipoReforma]);

  const isViavel = resultado ? resultado.lucroLiquido > 0 && resultado.margemLiquida > 5 : false;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-2xl" style={{ fontFamily: 'var(--font-serif)' }}>
          Calculadora de Viabilidade
        </h3>
        <p className="text-sm text-muted-foreground mt-1">
          Análise completa de viabilidade — Dados: {fonteDados.nome} ({fonteDados.referencia}) · Custos: CUB/SP SINDUSCON
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Input Form — 2 columns */}
        <div className="lg:col-span-2 space-y-5 bg-white border border-border p-5">
          <h4 className="text-xs font-medium uppercase tracking-wider text-muted-foreground border-b border-border pb-2">
            Parâmetros do Investimento
          </h4>

          {/* Bairro */}
          <div className="space-y-1.5">
            <Label className="text-xs font-medium">Bairro / Região</Label>
            <Select value={bairroNome} onValueChange={(v) => { setBairroNome(v); setValorCompraCustom(null); setValorVendaCustom(null); const b = bairrosData.find(x => x.nome === v); if (b) setPrazoVendaMeses(b.tempoVendaMeses); }}>
              <SelectTrigger className="rounded-none h-9 text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-none max-h-[300px]">
                {bairrosData.map(b => (
                  <SelectItem key={b.nome} value={b.nome} className="rounded-none text-sm">
                    {b.nome} — {formatM2Price(b.precoCompraM2)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Área */}
          <div className="space-y-1.5">
            <Label className="text-xs font-medium">Área Privativa (m²)</Label>
            <div className="flex items-center gap-3">
              <Slider
                value={[areaM2]}
                onValueChange={([v]) => { setAreaM2(v); setValorCompraCustom(null); setValorVendaCustom(null); }}
                min={25}
                max={300}
                step={5}
                className="flex-1"
              />
              <span className="text-sm font-medium w-14 text-right">{areaM2} m²</span>
            </div>
          </div>

          {/* Valor de Compra */}
          <div className="space-y-1.5">
            <Label className="text-xs font-medium">Valor de Compra (R$)</Label>
            <Input
              type="number"
              value={valorCompra}
              onChange={(e) => setValorCompraCustom(Number(e.target.value) || null)}
              className="rounded-none h-9 text-sm"
              placeholder="Calculado automaticamente"
            />
            <p className="text-xs text-muted-foreground">
              Referência: {bairro ? formatM2Price(bairro.precoCompraM2) : '—'}
            </p>
          </div>

          {/* Tipo de Reforma */}
          <div className="space-y-1.5">
            <Label className="text-xs font-medium">Tipo de Reforma</Label>
            <Select value={tipoReformaId} onValueChange={(v) => { setTipoReformaId(v); setCustoReformaM2Custom(null); const tr = tiposReforma.find(t => t.id === v); if (tr) setPrazoObraMeses(tr.prazoMeses); }}>
              <SelectTrigger className="rounded-none h-9 text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-none">
                {tiposReforma.map(t => (
                  <SelectItem key={t.id} value={t.id} className="rounded-none text-sm">
                    {t.nome} — {formatM2Price(t.custoMedioM2)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {tipoReforma && (
              <p className="text-xs text-muted-foreground">{tipoReforma.descricao}</p>
            )}
          </div>

          {/* Custo Reforma/m² */}
          <div className="space-y-1.5">
            <Label className="text-xs font-medium">Custo de Reforma (R$/m²)</Label>
            <Input
              type="number"
              value={custoReformaM2}
              onChange={(e) => setCustoReformaM2Custom(Number(e.target.value) || null)}
              className="rounded-none h-9 text-sm"
            />
            <p className="text-xs text-muted-foreground">
              Ref. CUB/SP: R$ 2.131,81/m² | Faixa: {tipoReforma ? `R$ ${tipoReforma.custoMinM2} – R$ ${tipoReforma.custoMaxM2}/m²` : '—'}
            </p>
          </div>

          {/* Valor de Venda */}
          <div className="space-y-1.5">
            <Label className="text-xs font-medium">VGV — Valor Estimado de Venda (R$)</Label>
            <Input
              type="number"
              value={valorVendaEstimado}
              onChange={(e) => setValorVendaCustom(Number(e.target.value) || null)}
              className="rounded-none h-9 text-sm"
            />
            <p className="text-xs text-muted-foreground">
              Referência pós-reforma: {bairro ? formatM2Price(bairro.precoVendaM2) : '—'}
            </p>
          </div>

          {/* Regime Tributário */}
          <div className="space-y-1.5">
            <Label className="text-xs font-medium">Regime Tributário</Label>
            <Select value={regimeTribId} onValueChange={setRegimeTribId}>
              <SelectTrigger className="rounded-none h-9 text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-none">
                {regimesTributarios.map(r => (
                  <SelectItem key={r.id} value={r.id} className="rounded-none text-sm">
                    {r.nome} ({formatPercent(r.aliquotaEfetiva)})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Prazos */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-xs font-medium">Prazo de Obra (meses)</Label>
              <Input
                type="number"
                value={prazoObraMeses}
                onChange={(e) => setPrazoObraMeses(Number(e.target.value) || 1)}
                className="rounded-none h-9 text-sm"
                min={1}
                max={24}
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-medium">Prazo de Venda (meses)</Label>
              <Input
                type="number"
                value={prazoVendaMeses}
                onChange={(e) => setPrazoVendaMeses(Number(e.target.value) || 1)}
                className="rounded-none h-9 text-sm"
                min={1}
                max={24}
              />
            </div>
          </div>

          {/* Taxa de Juros */}
          <div className="space-y-1.5">
            <Label className="text-xs font-medium">Custo Financeiro — Taxa de Juros (% a.a.)</Label>
            <div className="flex items-center gap-3">
              <Slider
                value={[taxaJuros]}
                onValueChange={([v]) => setTaxaJuros(v)}
                min={0}
                max={25}
                step={0.5}
                className="flex-1"
              />
              <span className="text-sm font-medium w-14 text-right">{taxaJuros}%</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Selic atual: 15% a.a. | Use 0% se capital próprio sem custo de oportunidade.
            </p>
          </div>
        </div>

        {/* Results — 3 columns */}
        <div className="lg:col-span-3 space-y-4">
          {resultado && (
            <>
              {/* Viabilidade Badge */}
              <div className={`flex items-center gap-3 p-4 border ${isViavel ? 'border-success/30 bg-success/5' : 'border-danger/30 bg-danger/5'}`}>
                {isViavel ? (
                  <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-danger flex-shrink-0" />
                )}
                <div>
                  <p className="text-sm font-semibold">
                    {isViavel ? 'Operação Viável' : 'Atenção — Margem Insuficiente'}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {isViavel
                      ? `Margem líquida de ${formatPercent(resultado.margemLiquida)} com ROI de ${formatPercent(resultado.roi)} em ${resultado.paybackMeses} meses.`
                      : `Margem líquida de ${formatPercent(resultado.margemLiquida)}. Considere renegociar o valor de compra ou reduzir custos de reforma.`
                    }
                  </p>
                </div>
              </div>

              {/* KPI Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div className="kpi-card">
                  <DollarSign className="w-4 h-4 text-primary mb-1" />
                  <p className="text-xs text-muted-foreground">VGV</p>
                  <p className="text-xl font-semibold" style={{ fontFamily: 'var(--font-serif)' }}>
                    {formatCurrency(resultado.vgv)}
                  </p>
                </div>
                <div className="kpi-card">
                  <TrendingUp className="w-4 h-4 text-success mb-1" />
                  <p className="text-xs text-muted-foreground">Lucro Líquido</p>
                  <p className={`text-xl font-semibold ${resultado.lucroLiquido >= 0 ? 'text-success' : 'text-danger'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                    {formatCurrency(resultado.lucroLiquido)}
                  </p>
                </div>
                <div className="kpi-card">
                  <Percent className="w-4 h-4 text-accent mb-1" />
                  <p className="text-xs text-muted-foreground">ROI</p>
                  <p className={`text-xl font-semibold ${resultado.roi >= 0 ? 'text-success' : 'text-danger'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                    {formatPercent(resultado.roi)}
                  </p>
                </div>
                <div className="kpi-card">
                  <Clock className="w-4 h-4 text-muted-foreground mb-1" />
                  <p className="text-xs text-muted-foreground">Payback</p>
                  <p className="text-xl font-semibold" style={{ fontFamily: 'var(--font-serif)' }}>
                    {resultado.paybackMeses} meses
                  </p>
                </div>
              </div>

              {/* Detailed Breakdown */}
              <div className="bg-white border border-border">
                <div className="p-4 border-b border-border">
                  <h4 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Demonstrativo de Resultado da Operação
                  </h4>
                </div>
                <div className="divide-y divide-border">
                  {/* Receita */}
                  <div className="flex justify-between items-center px-4 py-2.5 bg-muted/30">
                    <span className="text-sm font-semibold">Receita (VGV)</span>
                    <span className="text-sm font-semibold">{formatCurrency(resultado.vgv)}</span>
                  </div>

                  {/* Custos */}
                  <div className="px-4 py-2.5">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">(-) Custo de Aquisição</span>
                      <span className="text-sm">{formatCurrency(resultado.custoAquisicao)}</span>
                    </div>
                    <div className="ml-4 mt-1 space-y-0.5 text-xs text-muted-foreground">
                      <div className="flex justify-between">
                        <span>Valor do imóvel</span>
                        <span>{formatCurrency(resultado.valorCompra)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>ITBI ({custosTransacao.itbiPercent}%)</span>
                        <span>{formatCurrency(resultado.valorCompra * custosTransacao.itbiPercent / 100)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Escritura + Registro</span>
                        <span>{formatCurrency(resultado.valorCompra * (custosTransacao.escrituraPercent + custosTransacao.registroPercent) / 100)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Due Diligence</span>
                        <span>{formatCurrency(custosTransacao.dueDiligence)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center px-4 py-2.5">
                    <span className="text-sm text-muted-foreground">(-) Custo de Obra</span>
                    <span className="text-sm">{formatCurrency(resultado.custoReformaTotal)}</span>
                  </div>

                  {/* Lucro Bruto */}
                  <div className="flex justify-between items-center px-4 py-2.5 bg-muted/30">
                    <span className="text-sm font-semibold">= Lucro Bruto</span>
                    <div className="text-right">
                      <span className={`text-sm font-semibold ${resultado.lucroBruto >= 0 ? 'text-success' : 'text-danger'}`}>
                        {formatCurrency(resultado.lucroBruto)}
                      </span>
                      <span className="text-xs text-muted-foreground ml-2">
                        ({formatPercent(resultado.margemBruta)} margem)
                      </span>
                    </div>
                  </div>

                  <div className="px-4 py-2.5">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">(-) Comercialização</span>
                      <span className="text-sm">{formatCurrency(resultado.custoComercializacao)}</span>
                    </div>
                    <div className="ml-4 mt-1 space-y-0.5 text-xs text-muted-foreground">
                      <div className="flex justify-between">
                        <span>Corretagem ({custosTransacao.corretagemVendaPercent}%)</span>
                        <span>{formatCurrency(resultado.vgv * custosTransacao.corretagemVendaPercent / 100)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Marketing ({custosTransacao.marketingPercent}%)</span>
                        <span>{formatCurrency(resultado.vgv * custosTransacao.marketingPercent / 100)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center px-4 py-2.5">
                    <span className="text-sm text-muted-foreground">(-) Custo Financeiro (juros de obra)</span>
                    <span className="text-sm">{formatCurrency(resultado.custoFinanceiro)}</span>
                  </div>

                  <div className="flex justify-between items-center px-4 py-2.5">
                    <span className="text-sm text-muted-foreground">
                      (-) Impostos ({regimesTributarios.find(r => r.id === regimeTribId)?.nome})
                    </span>
                    <span className="text-sm">{formatCurrency(resultado.impostos)}</span>
                  </div>

                  {/* Lucro Líquido */}
                  <div className="flex justify-between items-center px-4 py-3 bg-primary/5 border-t-2 border-primary">
                    <span className="text-sm font-bold">= Lucro Líquido</span>
                    <div className="text-right">
                      <span className={`text-lg font-bold ${resultado.lucroLiquido >= 0 ? 'text-success' : 'text-danger'}`} style={{ fontFamily: 'var(--font-serif)' }}>
                        {formatCurrency(resultado.lucroLiquido)}
                      </span>
                      <span className="text-xs text-muted-foreground ml-2">
                        ({formatPercent(resultado.margemLiquida)} margem)
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Price per m² comparison */}
              <div className="bg-white border border-border p-4">
                <h4 className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-3">
                  Análise por m²
                </h4>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Compra/m²</p>
                    <p className="text-lg font-semibold" style={{ fontFamily: 'var(--font-serif)' }}>
                      {formatM2Price(resultado.precoCompraM2)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Custo Total/m²</p>
                    <p className="text-lg font-semibold" style={{ fontFamily: 'var(--font-serif)' }}>
                      {formatM2Price(resultado.custoTotal / areaM2)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Venda/m²</p>
                    <p className="text-lg font-semibold" style={{ fontFamily: 'var(--font-serif)' }}>
                      {formatM2Price(resultado.precoVendaM2)}
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
