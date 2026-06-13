import Link from "next/link";
import CardConteudo from "@/components/CardConteudo";
import { BookOpen, Sigma, GitMerge, TrendingUp, FlaskConical, Table2, Trophy, HelpCircle, ArrowRight, Star, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="animate-fade-in">
      {/* ─── Hero ─── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-600 via-brand-500 to-brand-700 text-white">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/5" />
          <div className="absolute -bottom-10 -left-10 w-60 h-60 rounded-full bg-white/5" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[18rem] font-black text-white/5 select-none pointer-events-none">
            log
          </div>
        </div>

        <div className="relative max-w-5xl mx-auto px-4 py-20 sm:py-28 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-sm font-medium mb-6">
            <Star size={14} className="text-yellow-300" />
            2º ano do Ensino Médio · ENEM · Vestibulares
          </div>

          <h1 className="font-display font-black text-4xl sm:text-6xl mb-4 leading-tight">
            CEBOLITOS<br />
            <span className="text-brand-200">MATEMÁTICO IA</span>
          </h1>

          <p className="text-xl sm:text-2xl text-brand-100 mb-3 font-light">
            Domine os Logaritmos de forma simples e prática.
          </p>
          <p className="text-brand-200 max-w-xl mx-auto mb-10 text-sm sm:text-base">
            Módulos completos, exercícios interativos, simulados e Central de Dúvidas — tudo o que você precisa para arrasar na prova.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/introducao"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white text-brand-700 font-bold rounded-xl hover:bg-brand-50 transition-all shadow-lg shadow-brand-900/20"
            >
              Começar a Estudar <ArrowRight size={18} />
            </Link>
            <Link
              href="/duvidas"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold rounded-xl hover:bg-white/20 transition-all"
            >
              Central de Dúvidas
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Stats ─── */}
      <section className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="max-w-5xl mx-auto px-4 py-8 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {[
            { value: "5", label: "Módulos completos" },
            { value: "40+", label: "Exercícios interativos" },
            { value: "20+", label: "Exemplos resolvidos" },
            { value: "100%", label: "Gratuito e sem IA" },
          ].map(({ value, label }) => (
            <div key={label}>
              <p className="text-3xl font-black text-brand-500 font-display">{value}</p>
              <p className="text-xs text-[var(--muted)] mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Conteúdos ─── */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h2 className="font-display font-extrabold text-3xl mb-2">O que você vai aprender</h2>
          <p className="text-[var(--muted)]">Conteúdo organizado do básico ao avançado, no ritmo do 2º ano do Ensino Médio.</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <CardConteudo
            href="/introducao"
            icon={BookOpen}
            title="Módulo 1 — Introdução"
            description="O que é logaritmo, relação com potências, definição formal e condições de existência."
            badge="Comece aqui"
            badgeColor="bg-brand-100 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300"
          />
          <CardConteudo
            href="/propriedades"
            icon={Sigma}
            title="Módulo 2 — Propriedades"
            description="Produto, quociente, potência, mudança de base e as propriedades especiais."
            badge="Essencial"
          />
          <CardConteudo
            href="/equacoes"
            icon={GitMerge}
            title="Módulo 3 — Equações"
            description="Resolução de equações logarítmicas simples e com propriedades, verificando condições."
          />
          <CardConteudo
            href="/inequacoes"
            icon={TrendingUp}
            title="Módulo 4 — Inequações"
            description="Inequações com base > 1 e com 0 < base < 1. Análise do sinal da desigualdade."
          />
          <CardConteudo
            href="/aplicacoes"
            icon={FlaskConical}
            title="Módulo 5 — Aplicações"
            description="Escala Richter, pH, crescimento populacional, juros compostos e computação."
          />
          <CardConteudo
            href="/formulas"
            icon={Table2}
            title="Página de Fórmulas"
            description="Todas as definições, propriedades e fórmulas em um só lugar para consulta rápida."
            badge="Referência"
            badgeColor="bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300"
          />
        </div>
      </section>

      {/* ─── Destaques ─── */}
      <section className="bg-[var(--surface)] border-y border-[var(--border)] py-16">
        <div className="max-w-5xl mx-auto px-4 grid sm:grid-cols-3 gap-6 text-center">
          <div className="card p-8 hover:shadow-md transition-shadow">
            <div className="w-14 h-14 rounded-2xl bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center mx-auto mb-4">
              <Trophy size={28} className="text-yellow-600 dark:text-yellow-400" />
            </div>
            <h3 className="font-display font-bold text-lg mb-2">Simulados Completos</h3>
            <p className="text-sm text-[var(--muted)]">Questões estilo ENEM e vestibulares com cronômetro, pontuação e correção comentada.</p>
            <Link href="/simulados" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 dark:text-brand-400 hover:underline">
              Iniciar simulado <ArrowRight size={14} />
            </Link>
          </div>

          <div className="card p-8 hover:shadow-md transition-shadow">
            <div className="w-14 h-14 rounded-2xl bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center mx-auto mb-4">
              <Zap size={28} className="text-brand-600 dark:text-brand-400" />
            </div>
            <h3 className="font-display font-bold text-lg mb-2">Exercícios Interativos</h3>
            <p className="text-sm text-[var(--muted)]">Correção automática, barra de progresso e níveis: Fácil, Médio, Difícil e Desafio.</p>
            <Link href="/introducao#exercicios" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 dark:text-brand-400 hover:underline">
              Praticar agora <ArrowRight size={14} />
            </Link>
          </div>

          <div className="card p-8 hover:shadow-md transition-shadow">
            <div className="w-14 h-14 rounded-2xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center mx-auto mb-4">
              <HelpCircle size={28} className="text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="font-display font-bold text-lg mb-2">Central de Dúvidas</h3>
            <p className="text-sm text-[var(--muted)]">Digite sua dúvida e receba explicação, exemplo resolvido e dica — sem IA externa.</p>
            <Link href="/duvidas" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-purple-600 dark:text-purple-400 hover:underline">
              Tirar dúvidas <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl mb-4">
          Pronto para começar?
        </h2>
        <p className="text-[var(--muted)] mb-8">
          Vamos entender logaritmos juntos, do jeito mais claro possível.
        </p>
        <Link
          href="/introducao"
          className="inline-flex items-center gap-2 px-8 py-4 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl transition-all shadow-lg shadow-brand-500/30 text-lg"
        >
          Começar pelo Módulo 1 <ArrowRight size={20} />
        </Link>
      </section>
    </div>
  );
}
