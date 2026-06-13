import Quiz, { QuestaoQuiz } from "@/components/Quiz";
import { BookOpen, AlertTriangle, Lightbulb } from "lucide-react";

const questoes: QuestaoQuiz[] = [
  {
    id: 1,
    enunciado: "Qual é o valor de log₂(32)?",
    opcoes: ["3", "4", "5", "6"],
    correta: 2,
    explicacao: "2⁵ = 32, portanto log₂(32) = 5.",
    nivel: "Fácil",
  },
  {
    id: 2,
    enunciado: "Qual das alternativas NÃO é uma condição de existência do logaritmo logₐ(x)?",
    opcoes: ["a > 0", "a ≠ 1", "x > 0", "x ≠ 1"],
    correta: 3,
    explicacao: "x só precisa ser positivo (x > 0). Não existe restrição x ≠ 1 — na verdade, log(1) = 0 é válido!",
    nivel: "Médio",
  },
  {
    id: 3,
    enunciado: "Se log₃(x) = 4, qual é o valor de x?",
    opcoes: ["12", "64", "81", "27"],
    correta: 2,
    explicacao: "log₃(x) = 4 → 3⁴ = x → x = 81.",
    nivel: "Fácil",
  },
  {
    id: 4,
    enunciado: "Qual é o valor de log₅(1)?",
    opcoes: ["5", "1", "0", "−1"],
    correta: 2,
    explicacao: "Qualquer logaritmo de 1 é zero: logₐ(1) = 0, pois a⁰ = 1 para qualquer base válida.",
    nivel: "Fácil",
  },
  {
    id: 5,
    enunciado: "O logaritmo log₋₂(8) existe?",
    opcoes: ["Sim, vale 3", "Sim, vale −3", "Não existe, pois a base é negativa", "Não existe, pois o logaritmando é negativo"],
    correta: 2,
    explicacao: "A base de um logaritmo deve ser positiva e diferente de 1. Como −2 < 0, o logaritmo não existe.",
    nivel: "Médio",
  },
];

export default function IntroducaoPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 animate-fade-in">
      {/* Breadcrumb */}
      <p className="text-xs text-[var(--muted)] mb-6">
        Início → <span className="text-brand-500 font-medium">Módulo 1 – Introdução aos Logaritmos</span>
      </p>

      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-brand-500 flex items-center justify-center text-white shrink-0">
          <BookOpen size={20} />
        </div>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl">Introdução aos Logaritmos</h1>
      </div>
      <p className="text-[var(--muted)] mb-10">
        Módulo 1 de 5 · Fundamentos que você precisa dominar antes de avançar.
      </p>

      {/* ─── Conversa Inicial ─── */}
      <section className="card p-6 sm:p-8 mb-8">
        <h2 className="font-display font-bold text-xl mb-4">Vamos entender isso juntos</h2>
        <p className="text-[var(--muted)] leading-relaxed mb-4">
          À primeira vista, logaritmos podem parecer assustadores por causa do nome complicado. Mas, na prática, eles servem para responder uma pergunta muito simples:
        </p>
        <blockquote className="border-l-4 border-brand-500 pl-4 py-2 text-lg font-medium text-brand-700 dark:text-brand-300 mb-4">
          "Qual expoente devo usar para obter determinado resultado?"
        </blockquote>
        <p className="text-[var(--muted)] leading-relaxed">
          Isso fica muito mais fácil quando enxergamos a relação com as potências. Perceba que logaritmo e potenciação são operações inversas — como adição e subtração, ou multiplicação e divisão.
        </p>
      </section>

      {/* ─── Ideia Principal ─── */}
      <section className="card p-6 sm:p-8 mb-8">
        <h2 className="font-display font-bold text-xl mb-4">A ideia central</h2>
        <p className="mb-4 leading-relaxed">
          Pense da seguinte maneira: se sabemos que <strong>2³ = 8</strong>, podemos fazer a pergunta inversa:
        </p>
        <div className="formula-block">
          "A que potência devemos elevar 2 para obter 8?"
        </div>
        <p className="mb-4 leading-relaxed">
          A resposta é <strong>3</strong>. E é exatamente isso que o logaritmo calcula! Em notação matemática:
        </p>
        <div className="formula-block text-xl font-bold text-center">
          log₂(8) = 3
        </div>
        <p className="text-[var(--muted)] mt-3 text-sm">
          Leia como: "o logaritmo de 8 na base 2 é igual a 3."
        </p>
      </section>

      {/* ─── Definição Formal ─── */}
      <section className="card p-6 sm:p-8 mb-8">
        <h2 className="font-display font-bold text-xl mb-4">Definição Formal</h2>
        <p className="mb-4 leading-relaxed">
          Não precisa decorar — vamos compreender. A definição formal do logaritmo é:
        </p>
        <div className="formula-block text-center text-lg">
          <strong>logₐ(x) = n  ↔  aⁿ = x</strong>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 mt-6">
          {[
            { label: "a", name: "Base", desc: "o número que será elevado a uma potência" },
            { label: "x", name: "Logaritmando", desc: "o resultado que queremos obter" },
            { label: "n", name: "Logaritmo", desc: "o expoente que procuramos" },
          ].map(({ label, name, desc }) => (
            <div key={label} className="bg-[var(--bg)] rounded-xl p-4 text-center border border-[var(--border)]">
              <p className="text-3xl font-black text-brand-500 font-mono mb-1">{label}</p>
              <p className="font-semibold text-sm">{name}</p>
              <p className="text-xs text-[var(--muted)] mt-1">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Condições de Existência ─── */}
      <section className="card p-6 sm:p-8 mb-8">
        <h2 className="font-display font-bold text-xl mb-4">Condições de Existência</h2>
        <p className="text-[var(--muted)] mb-5">
          Observe o que acontece: para que um logaritmo exista, três condições precisam ser respeitadas:
        </p>

        <div className="space-y-3">
          {[
            { cond: "a > 0", titulo: "A base deve ser positiva", ex: "log₂(8) ✓ | log₋₂(8) ✗" },
            { cond: "a ≠ 1", titulo: "A base deve ser diferente de 1", ex: "log₃(9) ✓ | log₁(9) ✗" },
            { cond: "x > 0", titulo: "O logaritmando deve ser positivo", ex: "log₂(4) ✓ | log₂(−4) ✗" },
          ].map(({ cond, titulo, ex }) => (
            <div key={cond} className="flex items-start gap-4 p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)]">
              <code className="text-brand-500 font-mono font-bold text-lg shrink-0">{cond}</code>
              <div>
                <p className="font-semibold text-sm">{titulo}</p>
                <p className="text-xs text-[var(--muted)] mt-0.5 font-mono">{ex}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Exemplos Resolvidos ─── */}
      <section className="card p-6 sm:p-8 mb-8">
        <h2 className="font-display font-bold text-xl mb-6">Exemplos Resolvidos — Passo a Passo</h2>

        {/* Exemplo 1 */}
        <div className="mb-8">
          <h3 className="font-semibold text-base mb-3 text-brand-600 dark:text-brand-400">Exemplo 1: Calcule log₃(81)</h3>
          <div className="space-y-2">
            {[
              ["1", "Pergunta: a que potência devemos elevar 3 para obter 81?"],
              ["2", "Testamos: 3¹ = 3 | 3² = 9 | 3³ = 27 | 3⁴ = 81 ✓"],
              ["3", "Portanto: log₃(81) = 4"],
            ].map(([n, t]) => (
              <div key={n} className="step-block">
                <span className="w-6 h-6 rounded-full bg-brand-500 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">{n}</span>
                <p className="text-sm leading-relaxed">{t}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Exemplo 2 */}
        <div>
          <h3 className="font-semibold text-base mb-3 text-brand-600 dark:text-brand-400">Exemplo 2: Calcule log₁₀(0,01)</h3>
          <div className="space-y-2">
            {[
              ["1", "Pergunta: 10 elevado a que expoente resulta em 0,01?"],
              ["2", "Note que 0,01 = 1/100 = 10⁻²"],
              ["3", "Portanto: log₁₀(0,01) = −2"],
            ].map(([n, t]) => (
              <div key={n} className="step-block">
                <span className="w-6 h-6 rounded-full bg-brand-500 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">{n}</span>
                <p className="text-sm leading-relaxed">{t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Aviso ─── */}
      <div className="alert-warning mb-8">
        <div className="flex items-start gap-3">
          <AlertTriangle className="text-amber-500 shrink-0 mt-0.5" size={20} />
          <div>
            <h3 className="font-semibold mb-1">⚠️ Cuidado! Erros mais comuns</h3>
            <ul className="text-sm space-y-1.5 text-[var(--muted)]">
              <li>• Muitos alunos tentam calcular log de número negativo — isso não existe!</li>
              <li>• Confundir base com logaritmando: em log₂(8), a base é 2 e o logaritmando é 8.</li>
              <li>• Esquecer que log₂(8) = 3, não 8/2 = 4. Logaritmo não é divisão!</li>
            </ul>
          </div>
        </div>
      </div>

      {/* ─── Dica ─── */}
      <div className="tip-block mb-8">
        <div className="flex items-start gap-3">
          <Lightbulb className="text-brand-500 shrink-0 mt-0.5" size={20} />
          <div>
            <p className="font-semibold text-brand-700 dark:text-brand-300 mb-1">💡 Dica do Cebolitos</p>
            <p className="text-sm">
              O segredo aqui é sempre transformar o logaritmo em potência. Se você encontrar log₃(x) = 4, converta imediatamente para 3⁴ = x. Essa troca simplifica praticamente qualquer problema!
            </p>
          </div>
        </div>
      </div>

      {/* ─── Quiz ─── */}
      <section id="exercicios" className="mb-8">
        <h2 className="font-display font-bold text-2xl mb-5">Exercícios do Módulo 1</h2>
        <Quiz questoes={questoes} titulo="Introdução aos Logaritmos" />
      </section>

      {/* Navegação */}
      <div className="flex justify-end">
        <a
          href="/propriedades"
          className="inline-flex items-center gap-2 px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white rounded-xl font-semibold transition-colors"
        >
          Próximo: Propriedades →
        </a>
      </div>
    </div>
  );
}
