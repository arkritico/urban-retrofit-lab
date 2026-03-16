/*
 * SP Retrofit Analytics — Dashboard de Incorporação Imobiliária
 * Design: Architectural Blueprint — clean, geométrico, tipografia editorial
 * Paleta: off-white quente, terracota, azul-petróleo, grafite
 */
import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Building2, Calculator, BarChart3, Compass, TrendingUp } from 'lucide-react';
import HeroSection from '@/components/HeroSection';
import MapaBairros from '@/components/MapaBairros';
import Calculadora from '@/components/Calculadora';
import TabelaComparativa from '@/components/TabelaComparativa';
import ProjetosArquitetura from '@/components/ProjetosArquitetura';
import SimuladorCenarios from '@/components/SimuladorCenarios';

export default function Home() {
  const [activeTab, setActiveTab] = useState('mapa');

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-white sticky top-0 z-50">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary flex items-center justify-center">
              <Building2 className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-semibold leading-tight" style={{ fontFamily: 'var(--font-serif)' }}>
                SP Retrofit Analytics
              </h1>
              <p className="text-xs text-muted-foreground leading-tight">
                Dashboard de Incorporação Imobiliária
              </p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-success" />
              Dados QuintoAndar Mar/2026
            </span>
            <span className="border-l border-border pl-4">
              CUB/SP: R$ 2.131,81/m²
            </span>
          </div>
        </div>
      </header>

      {/* Hero */}
      <HeroSection />

      {/* Main Dashboard */}
      <main className="flex-1 grid-blueprint">
        <div className="container py-8">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="w-full justify-start bg-white border border-border rounded-none h-auto p-0 gap-0">
              <TabsTrigger
                value="mapa"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-5 py-3 text-sm gap-2"
              >
                <Compass className="w-4 h-4" />
                <span className="hidden sm:inline">Mapa de Bairros</span>
                <span className="sm:hidden">Mapa</span>
              </TabsTrigger>
              <TabsTrigger
                value="calculadora"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-5 py-3 text-sm gap-2"
              >
                <Calculator className="w-4 h-4" />
                <span className="hidden sm:inline">Calculadora de Viabilidade</span>
                <span className="sm:hidden">Viabilidade</span>
              </TabsTrigger>
              <TabsTrigger
                value="comparativo"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-5 py-3 text-sm gap-2"
              >
                <BarChart3 className="w-4 h-4" />
                <span className="hidden sm:inline">Tabela Comparativa</span>
                <span className="sm:hidden">Comparativo</span>
              </TabsTrigger>
              <TabsTrigger
                value="projetos"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-5 py-3 text-sm gap-2"
              >
                <Building2 className="w-4 h-4" />
                <span className="hidden sm:inline">Projetos de Arquitetura</span>
                <span className="sm:hidden">Projetos</span>
              </TabsTrigger>
              <TabsTrigger
                value="cenarios"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-5 py-3 text-sm gap-2"
              >
                <TrendingUp className="w-4 h-4" />
                <span className="hidden sm:inline">Simulador de Cenários</span>
                <span className="sm:hidden">Cenários</span>
              </TabsTrigger>
            </TabsList>

            <div className="mt-6">
              <TabsContent value="mapa" className="mt-0">
                <MapaBairros />
              </TabsContent>
              <TabsContent value="calculadora" className="mt-0">
                <Calculadora />
              </TabsContent>
              <TabsContent value="comparativo" className="mt-0">
                <TabelaComparativa />
              </TabsContent>
              <TabsContent value="projetos" className="mt-0">
                <ProjetosArquitetura />
              </TabsContent>
              <TabsContent value="cenarios" className="mt-0">
                <SimuladorCenarios />
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-white py-6">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
            <p>
              SP Retrofit Analytics — Dados de mercado baseados em 233 listagens reais do QuintoAndar (Mar/2026), CUB/SP SINDUSCON-SP e pesquisas de mercado.
            </p>
            <p>
              Valores são estimativas e não constituem recomendação de investimento.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
