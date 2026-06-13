import Quiz, { QuestaoQuiz } from "@/components/Quiz";
import { Sigma, AlertTriangle, Lightbulb } from "lucide-react";

const questoes: QuestaoQuiz[] = [
  {
    id: 1,
    enunciado: "Usando a propriedade do produto, calcule: log₂(4) + log₂(8) = ?",
    opcoes: ["4", "5", "12", "32"],
    correta: 1,
    explicacao: "log₂(4) + log₂(8) = log₂(4·8) = log₂(32) = 5, pois 2⁵ = 32.",
    nivel: "Fácil",
  },
  {
    id: 2,
    enunciado: "Simplifique: log₃(81) − log₃(9) = ?",
    opcoes: ["1", "2", "3", "9"],
    correta: 1,
    explicacao: "log₃(81) − log₃(9) = log₃(81/9) = log₃(9) = 2, pois 3² = 9.",
    nivel: "Fácil",
  },
  {
    id: 3,
    enunciado: "Calcule: log₂(8³) usando a propriedade da potência.",
    opcoes: ["3", "6", "9", "24"],
    correta: 2,
    explicacao: "log₂(8³) = 3 · log₂(8) = 3 · 3 = 9.",
    nivel: "Médio",
  },
  {
    id: 4,
    enunciado: "Qual é o valor de log₇(7)?",
    opcoes: ["0", "1", "7", "49"],
    correta: 1,
    explicacao: "logₐ(a) = 1 para qualquer base válida. Aqui, log₇(7) = 1 pois 7¹ = 7.",
    nivel: "Fácil",
  },
  {
    id: 5,
    enunciado: "Use mudança de base: log₄(64) = ? (Dica: 64 = 4³)",
    opcoes: ["2", "3", "4", "16"],
    correta: 1,
    explicacao: "Diretamente: 4³ = 64, então log₄(64) = 3. Pela mudança de base: log(64)/log(4) = log(4³)/log(4) = 3·log(4)/log(4) = 3.",
    nivel: "Médio",
  },
];

interface Propriedade {
  numero: string;
  nome: string;
  formula: string;
  demonstracao: string;
  exemplo: string;
}

const propriedades: Propriedade[] = [
  {
    numero: "1",
    nome: "Logaritmo do Produto",
    formula: "logₐ(M · N) = logₐ(M) + logₐ(N)",
    demonstracao: "Se logₐ(M) = p e logₐ(N) = q, então M = aᵖ e N = aᵠ.\nM · N = aᵖ · aᵠ = aᵖ⁺ᵠ\nPortanto: logₐ(M · N) = p + q",
    exemplo: "log₂(4 · 8) = log₂(4) + log₂(8) = 2 + 3 = 5\nVerif.: log₂(32) = 5 ✓ (2⁵ = 32)",
  },
  {
    numero: "2",
    nome: "Logaritmo do Quociente",
    formula: "logₐ(M / N) = logₐ(M) − logₐ(N)",
    demonstracao: "M / N = aᵖ / aᵠ = aᵖ⁻ᵠ\nPortanto: logₐ(M/N) = p − q",
    exemplo: "log₃(81 / 9) = log₃(81) − log₃(9) = 4 − 2 = 2\nVerif.: log₃(9) = 2 ✓ (3² = 9)",
  },
  {
    numero: "3",
    nome: "Logaritmo da Potência",
    formula: "logₐ(Mⁿ) = n · logₐ(M)",
    demonstracao: "Mⁿ = (aᵖ)ⁿ = aⁿᵖ\nPortanto: logₐ(Mⁿ) = n · p = n · logₐ(M)",
    exemplo: "log₂(8²) = 2 · log₂(8) = 2 · 3 = 6\nVerif.: 8² = 64 e log₂(64) = 6 ✓",
  },
  {
    numero: "4",
    nome: "Mudança de Base",
    formula: "logₐ(x) = log_c(x) / log_c(a)",
    demonstracao: "Muito útil quando a calculadora não tem a base desejada. Usamos base 10 (tecla 'log') ou base e (tecla 'ln').",
    exemplo: "log₃(7) = log(7) / log(3) ≈ 0,8451 / 0,4771 ≈ 1,77",
  },
  {
    numero: "5",
    nome: "Logaritmo de 1",
    formula: "logₐ(1) = 0",
    demonstracao: "Qualquer número a⁰ = 1.\nPortanto, o expoente que transforma 'a' em 1 é sempre 0.",
    exemplo: "log₂(1) = 0 | log₅(1) = 0 | log₁₀(1) = 0",
  },
  {
    numero: "6",
    nome: "Logaritmo da Própria Base",
    formula: "logₐ(a) = 1",
    demonstracao: "a¹ = a. O expoente que transforma 'a' em 'a' é sempre 1.",
    exemplo: "log₂(2) = 1 | log₃(3) = 1 | log₁₀(10) = 1",
  },
];

export default function PropriedadesPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 animate-fade-in">
      <p className="text-xs text-[var(--muted)] mb-6">
        Início → Módulo 1 → <span className="text-brand-500 font-medium">Módulo 2 – Propriedades</span>
      </p>

      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-brand-500 flex items-center justify-center text-white shrink-0">
          <Sigma size={20} />
        </div>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl">Propriedades dos Logaritmos</h1>
      </div>
      <p className="text-[var(--muted)] mb-10">Módulo 2 de 5 · As ferramentas para simplificar qualquer cálculo.</p>

      <div className="card p-6 mb-8">
        <p className="leading-relaxed">
          Vamos entender isso juntos: as propriedades dos logaritmos são como ferramentas numa caixa. Cada uma serve para um tipo de situação diferente. Quando você souber quando usar cada uma, resolver qualquer logaritmo vai parecer muito mais natural.
        </p>
        <p className="mt-3 text-[var(--muted)] leading-relaxed">
          O segredo aqui é perceber que essas propriedades surgem diretamente das regras de potenciação que você já conhece — como aᵐ · aⁿ = aᵐ⁺ⁿ.
        </p>
      </div>

      {/* Propriedades */}
      <div className="space-y-6 mb-8">
        {propriedades.map((p) => (
          <div key={p.numero} className="card p-6">
            <div className="flex items-start gap-4 mb-4">
              <span className="w-8 h-8 rounded-lg bg-brand-500 text-white text-sm font-black flex items-center justify-center shrink-0">
                {p.numero}
              </span>
              <h2 className="font-display font-bold text-lg">{p.nome}</h2>
            </div>

            <div className="formula-block mb-4 text-base">{p.formula}</div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <h4 className="text-xs font-semibold text-[var(--muted)] uppercase tracking-wide mb-2">Por quê funciona?</h4>
                <pre className="text-sm whitespace-pre-wrap text-[var(--muted)] leading-relaxed">{p.demonstracao}</pre>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-[var(--muted)] uppercase tracking-wide mb-2">Exemplo resolvido</h4>
                <pre className="text-sm whitespace-pre-wrap leading-relaxed font-mono bg-[var(--bg)] p-3 rounded-xl">{p.exemplo}</pre>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="alert-warning mb-6">
        <div className="flex items-start gap-3">
          <AlertTriangle className="text-amber-500 shrink-0 mt-0.5" size={18} />
          <div>
            <h3 className="font-semibold mb-1">⚠️ Cuidado!</h3>
            <ul className="text-sm space-y-1 text-[var(--muted)]">
              <li>• logₐ(M + N) ≠ logₐ(M) + logₐ(N). Não existe propriedade para soma!</li>
              <li>• Só misture logaritmos da mesma base. log₂(4) + log₃(9) não simplifica diretamente.</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="tip-block mb-8">
        <div className="flex items-start gap-3">
          <Lightbulb className="text-brand-500 shrink-0" size={18} />
          <p className="text-sm">
            <strong className="text-brand-700 dark:text-brand-300">Dica do Cebolitos:</strong> Em provas, sempre tente reescrever o logaritmando usando potências da base. Isso torna os cálculos imediatos!
          </p>
        </div>
      </div>

      <section className="mb-8">
        <h2 className="font-display font-bold text-2xl mb-5">Exercícios do Módulo 2</h2>
        <Quiz questoes={questoes} titulo="Propriedades dos Logaritmos" />
      </section>

      <div className="flex justify-between">
        <a href="/introducao" className="px-5 py-2.5 border border-[var(--border)] rounded-xl text-sm font-semibold hover:bg-[var(--surface)] transition-colors">
          ← Módulo 1
        </a>
        <a href="/equacoes" className="px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-white rounded-xl text-sm font-semibold transition-colors">
          Módulo 3: Equações →
        </a>
      </div>
    </div>
  );
}
