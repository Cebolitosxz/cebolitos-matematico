"use client";

import { useState } from "react";
import { CheckCircle, XCircle, ChevronRight, RotateCcw, Trophy } from "lucide-react";
import ProgressBar from "./ProgressBar";

export interface QuestaoQuiz {
  id: number;
  enunciado: string;
  opcoes: string[];
  correta: number; // índice 0-based
  explicacao: string;
  nivel?: "Fácil" | "Médio" | "Difícil" | "Desafio";
}

interface QuizProps {
  questoes: QuestaoQuiz[];
  titulo?: string;
}

export default function Quiz({ questoes, titulo = "Exercícios Interativos" }: QuizProps) {
  const [atual, setAtual] = useState(0);
  const [selecionado, setSelecionado] = useState<number | null>(null);
  const [acertos, setAcertos] = useState(0);
  const [finalizado, setFinalizado] = useState(false);
  const [respondidas, setRespondidas] = useState<boolean[]>([]);

  const questao = questoes[atual];
  const progresso = ((atual) / questoes.length) * 100;

  const selecionar = (idx: number) => {
    if (selecionado !== null) return;
    setSelecionado(idx);
    const correto = idx === questao.correta;
    if (correto) setAcertos((a) => a + 1);
    setRespondidas((r) => [...r, correto]);
  };

  const proxima = () => {
    if (atual + 1 >= questoes.length) {
      setFinalizado(true);
    } else {
      setAtual((a) => a + 1);
      setSelecionado(null);
    }
  };

  const reiniciar = () => {
    setAtual(0);
    setSelecionado(null);
    setAcertos(0);
    setFinalizado(false);
    setRespondidas([]);
  };

  const porcentagem = Math.round((acertos / questoes.length) * 100);

  if (finalizado) {
    return (
      <div className="card p-8 text-center animate-fade-in">
        <Trophy size={48} className={`mx-auto mb-4 ${porcentagem >= 70 ? "text-yellow-500" : "text-[var(--muted)]"}`} />
        <h3 className="font-display font-extrabold text-2xl mb-2">Resultado Final</h3>
        <p className="text-4xl font-black text-brand-500 mb-1">{porcentagem}%</p>
        <p className="text-[var(--muted)] mb-6">
          {acertos} de {questoes.length} acertos
        </p>

        <div className="mb-6 max-w-xs mx-auto">
          <ProgressBar value={porcentagem} color={porcentagem >= 70 ? "bg-brand-500" : "bg-red-400"} />
        </div>

        <p className="text-sm text-[var(--muted)] mb-6">
          {porcentagem >= 90
            ? "🏆 Excelente! Você domina logaritmos!"
            : porcentagem >= 70
            ? "✅ Muito bom! Continue praticando."
            : porcentagem >= 50
            ? "📚 Revise os módulos e tente novamente."
            : "💪 Não desista! Releia as explicações e tente de novo."}
        </p>

        <button
          onClick={reiniciar}
          className="inline-flex items-center gap-2 px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white rounded-xl font-semibold transition-colors"
        >
          <RotateCcw size={16} /> Tentar Novamente
        </button>
      </div>
    );
  }

  return (
    <div className="card p-6 animate-slide-up">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-bold text-lg">{titulo}</h3>
        <div className="flex items-center gap-3 text-sm text-[var(--muted)]">
          {questao.nivel && (
            <span className={`px-2 py-0.5 rounded-full text-xs font-semibold
              ${questao.nivel === "Fácil" ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300" :
                questao.nivel === "Médio" ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300" :
                questao.nivel === "Difícil" ? "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300" :
                "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300"}`}
            >
              {questao.nivel}
            </span>
          )}
          <span>{atual + 1}/{questoes.length}</span>
        </div>
      </div>

      {/* Progresso */}
      <div className="mb-5">
        <ProgressBar value={progresso} />
      </div>

      {/* Enunciado */}
      <p className="font-medium text-base mb-5 leading-relaxed">{questao.enunciado}</p>

      {/* Opções */}
      <div className="space-y-2.5 mb-5">
        {questao.opcoes.map((opcao, idx) => {
          let cls = "quiz-option";
          if (selecionado !== null) {
            if (idx === questao.correta) cls += " correct";
            else if (idx === selecionado) cls += " incorrect";
          }
          return (
            <button key={idx} className={cls} onClick={() => selecionar(idx)}>
              <span className="inline-flex items-center gap-3">
                <span className="w-6 h-6 rounded-full border-2 border-current flex items-center justify-center text-xs font-bold shrink-0">
                  {["A", "B", "C", "D", "E"][idx]}
                </span>
                {opcao}
              </span>
              {selecionado !== null && idx === questao.correta && (
                <CheckCircle size={18} className="inline ml-2 text-brand-500" />
              )}
              {selecionado !== null && idx === selecionado && idx !== questao.correta && (
                <XCircle size={18} className="inline ml-2 text-red-500" />
              )}
            </button>
          );
        })}
      </div>

      {/* Explicação */}
      {selecionado !== null && (
        <div className={`rounded-xl p-4 mb-4 text-sm animate-fade-in ${
          selecionado === questao.correta
            ? "bg-brand-50 dark:bg-brand-900/20 border border-brand-200 dark:border-brand-700"
            : "bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700"
        }`}>
          <strong>{selecionado === questao.correta ? "✅ Correto! " : "❌ Não foi dessa vez. "}</strong>
          {questao.explicacao}
        </div>
      )}

      {selecionado !== null && (
        <button
          onClick={proxima}
          className="w-full flex items-center justify-center gap-2 py-3 bg-brand-500 hover:bg-brand-600 text-white rounded-xl font-semibold transition-colors"
        >
          {atual + 1 >= questoes.length ? "Ver Resultado" : "Próxima Questão"}
          <ChevronRight size={16} />
        </button>
      )}
    </div>
  );
}
