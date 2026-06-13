"use client";

import { useState } from "react";
import { Search, MessageCircle, Lightbulb, BookOpen, AlertCircle, ChevronRight } from "lucide-react";
import { buscarResposta, RespostaDuvida } from "@/lib/duvidas";
import Link from "next/link";

const sugestoes = [
  "O que é logaritmo?",
  "Como resolver uma equação logarítmica?",
  "O que é mudança de base?",
  "Quais são as propriedades?",
  "Para que serve o logaritmo?",
];

export default function CentralDuvidas() {
  const [pergunta, setPergunta] = useState("");
  const [resultado, setResultado] = useState<RespostaDuvida | null | "nao-encontrado">(null);
  const [loading, setLoading] = useState(false);

  const buscar = (q?: string) => {
    const texto = q ?? pergunta;
    if (!texto.trim()) return;

    setLoading(true);
    setTimeout(() => {
      const r = buscarResposta(texto);
      setResultado(r ?? "nao-encontrado");
      setLoading(false);
    }, 400);
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Input de busca */}
      <div className="card p-6 mb-6">
        <h2 className="font-display font-bold text-xl mb-1 flex items-center gap-2">
          <MessageCircle className="text-brand-500" size={22} />
          Central de Dúvidas
        </h2>
        <p className="text-sm text-[var(--muted)] mb-4">
          Digite sua dúvida sobre logaritmos abaixo. O sistema vai encontrar a explicação correspondente.
        </p>

        <div className="flex gap-2">
          <input
            type="text"
            value={pergunta}
            onChange={(e) => setPergunta(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && buscar()}
            placeholder="Ex: Como resolver log₂(8)?"
            className="flex-1 px-4 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-sm focus:outline-none focus:border-brand-400 transition-colors"
          />
          <button
            onClick={() => buscar()}
            disabled={loading}
            className="px-4 py-2.5 bg-brand-500 hover:bg-brand-600 text-white rounded-xl font-semibold text-sm transition-colors disabled:opacity-60"
          >
            {loading ? "..." : <Search size={18} />}
          </button>
        </div>

        {/* Sugestões */}
        <div className="mt-4">
          <p className="text-xs text-[var(--muted)] mb-2">Sugestões rápidas:</p>
          <div className="flex flex-wrap gap-2">
            {sugestoes.map((s) => (
              <button
                key={s}
                onClick={() => { setPergunta(s); buscar(s); }}
                className="text-xs px-3 py-1.5 rounded-full border border-[var(--border)] text-[var(--muted)] hover:border-brand-400 hover:text-brand-600 dark:hover:text-brand-400 transition-all"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Resultado */}
      {resultado === "nao-encontrado" && (
        <div className="card p-6 border-amber-200 dark:border-amber-700 animate-fade-in">
          <div className="flex items-start gap-3">
            <AlertCircle className="text-amber-500 shrink-0 mt-0.5" size={20} />
            <div>
              <h3 className="font-semibold mb-1">Dúvida não encontrada</h3>
              <p className="text-sm text-[var(--muted)]">
                Essa dúvida ainda não está cadastrada na Central de Dúvidas. Consulte os módulos de estudo correspondentes ou peça ao administrador para adicionar novos conteúdos.
              </p>
              <Link href="/introducao" className="inline-flex items-center gap-1 mt-3 text-sm text-brand-600 dark:text-brand-400 font-medium hover:underline">
                Ver módulos de estudo <ChevronRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      )}

      {resultado && resultado !== "nao-encontrado" && (
        <div className="space-y-4 animate-fade-in">
          <div className="card p-6">
            <h3 className="font-display font-bold text-lg text-brand-600 dark:text-brand-400 mb-4 flex items-center gap-2">
              <BookOpen size={20} /> {resultado.titulo}
            </h3>

            {/* Explicação */}
            <div className="mb-4">
              <h4 className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)] mb-2">Explicação</h4>
              <div className="text-sm leading-relaxed whitespace-pre-line">{resultado.explicacao}</div>
            </div>

            {/* Exemplo */}
            <div className="formula-block mb-4">
              <h4 className="text-xs font-semibold uppercase tracking-wide text-brand-700 dark:text-brand-300 mb-2">Exemplo Resolvido</h4>
              <pre className="text-sm whitespace-pre-wrap font-mono leading-relaxed">{resultado.exemplo}</pre>
            </div>

            {/* Dica */}
            <div className="tip-block mb-4">
              <div className="flex items-start gap-2">
                <Lightbulb className="text-brand-500 shrink-0 mt-0.5" size={16} />
                <div>
                  <span className="text-xs font-semibold text-brand-700 dark:text-brand-300">Dica do Cebolitos: </span>
                  <span className="text-sm">{resultado.dica}</span>
                </div>
              </div>
            </div>

            {/* Exercício */}
            <div className="alert-warning">
              <h4 className="text-xs font-semibold text-amber-700 dark:text-amber-300 mb-1">Exercício Relacionado</h4>
              <p className="text-sm">{resultado.exercicio}</p>
            </div>

            {resultado.linkModulo && (
              <Link
                href={resultado.linkModulo}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 dark:text-brand-400 hover:underline"
              >
                {resultado.labelModulo} <ChevronRight size={14} />
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
