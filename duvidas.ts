// ============================================================
// CENTRAL DE DÚVIDAS — base de conhecimento programada
// Nenhuma IA externa é utilizada. Tudo funciona localmente.
// ============================================================

export interface RespostaDuvida {
  palavras: string[];
  titulo: string;
  explicacao: string;
  exemplo: string;
  dica: string;
  exercicio: string;
  linkModulo?: string;
  labelModulo?: string;
}

// Utilitário para remover acentos
export function removerAcentos(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export const respostas: RespostaDuvida[] = [
  {
    palavras: ["definicao", "o que e log", "o que e logaritmo", "conceito", "o que sao"],
    titulo: "O que é Logaritmo?",
    explicacao:
      "Logaritmo é a operação inversa da potenciação. Quando perguntamos 'a que potência devemos elevar a base b para obter x?', a resposta é o logaritmo.\n\nFormalmente: logₐ(x) = n  ↔  aⁿ = x\n\nA base 'a' deve ser positiva e diferente de 1. O logaritmando 'x' deve ser positivo.",
    exemplo:
      "log₂(8) = ?\n\nPergunta: a que potência devemos elevar 2 para obter 8?\n2¹ = 2\n2² = 4\n2³ = 8  ✓\n\nPortanto: log₂(8) = 3",
    dica: "Sempre transforme o logaritmo em potência! Se log₂(8) = n, então 2ⁿ = 8. Isso facilita muito.",
    exercicio: "Calcule: log₃(27) = ? (Pense: 3 elevado a que expoente resulta em 27?)",
    linkModulo: "/introducao",
    labelModulo: "Ir para Módulo 1 – Introdução",
  },
  {
    palavras: ["propriedade", "propriedades", "produto", "quociente", "potencia do log", "regras"],
    titulo: "Propriedades dos Logaritmos",
    explicacao:
      "As propriedades dos logaritmos facilitam cálculos complexos:\n\n1. Logaritmo do produto: logₐ(M·N) = logₐ(M) + logₐ(N)\n2. Logaritmo do quociente: logₐ(M/N) = logₐ(M) − logₐ(N)\n3. Logaritmo da potência: logₐ(Mⁿ) = n · logₐ(M)\n4. Logaritmo de 1: logₐ(1) = 0\n5. Logaritmo da base: logₐ(a) = 1",
    exemplo:
      "log₂(4 · 8) = ?\n\nUsando a propriedade do produto:\n= log₂(4) + log₂(8)\n= 2 + 3\n= 5\n\nVerificação: 2⁵ = 32 = 4 · 8  ✓",
    dica: "Memorize as cinco propriedades como ferramentas. Cada uma serve para um tipo de problema diferente.",
    exercicio: "Calcule usando propriedades: log₃(9³) = ?",
    linkModulo: "/propriedades",
    labelModulo: "Ir para Módulo 2 – Propriedades",
  },
  {
    palavras: ["mudanca de base", "mudança de base", "base diferente", "converter base", "formula da mudanca"],
    titulo: "Mudança de Base",
    explicacao:
      "A fórmula da mudança de base permite calcular logaritmos em qualquer base usando uma base conhecida (geralmente 10 ou e):\n\nlogₐ(x) = log_c(x) / log_c(a)\n\nOnde 'c' é a nova base (geralmente 10 — logaritmo comum).",
    exemplo:
      "Calcule log₃(7) usando base 10:\n\nlog₃(7) = log(7) / log(3)\n= 0,8451 / 0,4771\n≈ 1,77",
    dica: "Na calculadora, use sempre a base 10 (tecla 'log'). Divida o log do logaritmando pelo log da base original.",
    exercicio: "Use mudança de base para calcular log₅(25). (Dica: use log₅(25) = log(25)/log(5))",
    linkModulo: "/propriedades",
    labelModulo: "Ir para Módulo 2 – Propriedades",
  },
  {
    palavras: ["equacao", "equacao logaritmica", "resolver equacao", "equacoes", "resolucao"],
    titulo: "Equações Logarítmicas",
    explicacao:
      "Equações logarítmicas são aquelas em que a incógnita aparece no logaritmando, na base, ou em ambos.\n\nPasso a passo geral:\n1. Isole o logaritmo\n2. Transforme em potência: logₐ(x) = n → aⁿ = x\n3. Resolva para x\n4. SEMPRE verifique se x satisfaz as condições de existência (x > 0)",
    exemplo:
      "Resolva: log₂(x) = 4\n\n→ Transforme em potência: 2⁴ = x\n→ x = 16\n\nVerificação: log₂(16) = 4? → 2⁴ = 16 ✓\nCondição: 16 > 0 ✓",
    dica: "Nunca esqueça de verificar! Às vezes a equação gera valores negativos ou zero para x, que são inválidos.",
    exercicio: "Resolva: log₃(x) = 3. Não esqueça de verificar a condição de existência.",
    linkModulo: "/equacoes",
    labelModulo: "Ir para Módulo 3 – Equações",
  },
  {
    palavras: ["inequacao", "inequacao logaritmica", "desigualdade", "inequacoes"],
    titulo: "Inequações Logarítmicas",
    explicacao:
      "Nas inequações logarítmicas, a direção da desigualdade depende da base:\n\n• Se base > 1: o logaritmo é crescente → mantém o sinal\n  logₐ(f(x)) > logₐ(g(x)) → f(x) > g(x)\n\n• Se 0 < base < 1: o logaritmo é decrescente → inverte o sinal\n  logₐ(f(x)) > logₐ(g(x)) → f(x) < g(x)",
    exemplo:
      "Resolva: log₂(x) > 3\n\nBase = 2 > 1 → mantém o sinal\n→ x > 2³\n→ x > 8\n\nConjunto solução: x ∈ (8, +∞)\n(Lembrando que x > 0 sempre!)",
    dica: "SEMPRE verifique a base antes de resolver! Base > 1 mantém. Base entre 0 e 1 inverte. Essa é a regra de ouro.",
    exercicio: "Resolva: log₁/₂(x) > 2. Atenção à base!",
    linkModulo: "/inequacoes",
    labelModulo: "Ir para Módulo 4 – Inequações",
  },
  {
    palavras: ["aplicacao", "aplicacoes", "richter", "ph", "juros", "crescimento", "uso real", "para que serve"],
    titulo: "Aplicações dos Logaritmos",
    explicacao:
      "Os logaritmos aparecem em muitas situações do dia a dia:\n\n• Escala Richter: mede a intensidade dos terremotos\n• pH: mede a acidez de soluções (pH = -log[H⁺])\n• Juros compostos: tempo para dobrar capital\n• Crescimento populacional: biologia e economia\n• Computação: complexidade de algoritmos (log₂n)",
    exemplo:
      "pH de uma solução com [H⁺] = 10⁻⁷ mol/L:\n\npH = -log(10⁻⁷)\n= -(-7) · log(10)\n= 7\n\nSolução neutra (pH = 7)",
    dica: "Sempre que ver crescimento ou decaimento muito rápido, pense em logaritmos. Eles 'comprimem' escalas enormes para valores manejáveis.",
    exercicio: "Um terremoto de magnitude 6 tem 10 vezes mais energia do que um de magnitude 5. Por que os logaritmos fazem sentido para essa escala?",
    linkModulo: "/aplicacoes",
    labelModulo: "Ir para Módulo 5 – Aplicações",
  },
  {
    palavras: ["base", "base do log", "condicao", "condicoes de existencia", "quando existe"],
    titulo: "Condições de Existência do Logaritmo",
    explicacao:
      "Para que um logaritmo exista, três condições devem ser satisfeitas:\n\n1. A base deve ser positiva: a > 0\n2. A base deve ser diferente de 1: a ≠ 1\n3. O logaritmando deve ser positivo: x > 0\n\nSe qualquer condição for violada, o logaritmo NÃO existe.",
    exemplo:
      "log₋₂(8) → NÃO existe (base negativa)\nlog₁(5) → NÃO existe (base = 1)\nlog₂(-4) → NÃO existe (logaritmando negativo)\nlog₂(8) = 3 → EXISTE ✓",
    dica: "Antes de calcular qualquer logaritmo, cheque as três condições. É o primeiro passo em qualquer questão.",
    exercicio: "Quais dos logaritmos abaixo existem? log₃(9), log₁(4), log₀,₅(8), log₋₁(5)",
    linkModulo: "/introducao",
    labelModulo: "Ir para Módulo 1 – Introdução",
  },
  {
    palavras: ["log de 1", "logaritmo de 1", "log 1", "resultado zero"],
    titulo: "Logaritmo de 1",
    explicacao:
      "O logaritmo de 1 em qualquer base é sempre igual a zero!\n\nlogₐ(1) = 0  para qualquer base 'a' válida.\n\nPor quê? Porque qualquer número elevado a 0 é igual a 1: a⁰ = 1",
    exemplo:
      "log₂(1) = 0 → pois 2⁰ = 1 ✓\nlog₅(1) = 0 → pois 5⁰ = 1 ✓\nlog₁₀(1) = 0 → pois 10⁰ = 1 ✓",
    dica: "Se você ver log de 1, a resposta é sempre 0. Não precisa nem calcular!",
    exercicio: "Calcule: log₇(1) + log₂(2) = ?",
    linkModulo: "/propriedades",
    labelModulo: "Ir para Módulo 2 – Propriedades",
  },
  {
    palavras: ["exercicio", "exercicios", "pratica", "praticar", "questao", "questoes"],
    titulo: "Exercícios Disponíveis",
    explicacao:
      "O CEBOLITOS tem exercícios em todos os módulos, organizados por nível:\n\n• Fácil: conceitos básicos, cálculo direto\n• Médio: usando propriedades e equações\n• Difícil: combinação de conceitos\n• Desafio Vestibulares: questões do ENEM e vestibulares",
    exemplo:
      "Exemplo de exercício médio:\nResolva: log₂(x+1) = 3\n\n→ 2³ = x + 1\n→ 8 = x + 1\n→ x = 7\n\nVerificação: x + 1 = 8 > 0 ✓",
    dica: "Comece pelos exercícios fáceis de cada módulo antes de avançar. A progressão gradual é fundamental!",
    exercicio: "Acesse a seção de exercícios de qualquer módulo para praticar com correção automática.",
    linkModulo: "/introducao",
    labelModulo: "Começar pelo Módulo 1",
  },
  {
    palavras: ["simulado", "enem", "vestibular", "prova", "teste"],
    titulo: "Simulados",
    explicacao:
      "Os simulados do CEBOLITOS têm questões no estilo ENEM e vestibulares, com cronômetro e correção comentada.",
    exemplo:
      "Questão estilo ENEM:\n(ENEM 2019) O pH de uma solução é dado por pH = -log[H⁺]. Se uma solução tem pH = 3, a concentração de H⁺ é:\na) 10⁻³  b) 10³  c) 3  d) -3",
    dica: "Treine com o cronômetro ativado para simular as condições reais da prova!",
    exercicio: "Acesse a página de Simulados para iniciar um teste completo com correção.",
    linkModulo: "/simulados",
    labelModulo: "Ir para Simulados",
  },
];

// Função principal de busca
export function buscarResposta(pergunta: string): RespostaDuvida | null {
  const normalizada = removerAcentos(pergunta);

  for (const resposta of respostas) {
    for (const palavra of resposta.palavras) {
      if (normalizada.includes(removerAcentos(palavra))) {
        return resposta;
      }
    }
  }

  return null;
}
