import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)] mt-20">
      <div className="max-w-7xl mx-auto px-4 py-10 grid sm:grid-cols-3 gap-8">
        <div>
          <h3 className="font-display font-extrabold text-brand-600 dark:text-brand-400 mb-2">CEBOLITOS MATEMÁTICO IA</h3>
          <p className="text-sm text-[var(--muted)]">Domine os Logaritmos de forma simples e prática — para estudantes do 2º ano do Ensino Médio.</p>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-sm">Módulos</h4>
          <ul className="space-y-1.5 text-sm text-[var(--muted)]">
            {[
              ["/introducao", "Introdução aos Logaritmos"],
              ["/propriedades", "Propriedades"],
              ["/equacoes", "Equações Logarítmicas"],
              ["/inequacoes", "Inequações Logarítmicas"],
              ["/aplicacoes", "Aplicações Reais"],
            ].map(([href, label]) => (
              <li key={href}><Link href={href} className="hover:text-brand-500 transition-colors">{label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-sm">Ferramentas</h4>
          <ul className="space-y-1.5 text-sm text-[var(--muted)]">
            {[
              ["/formulas", "Página de Fórmulas"],
              ["/simulados", "Simulados"],
              ["/duvidas", "Central de Dúvidas"],
              ["/sobre", "Sobre o Projeto"],
            ].map(([href, label]) => (
              <li key={href}><Link href={href} className="hover:text-brand-500 transition-colors">{label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-[var(--border)] py-4 text-center text-xs text-[var(--muted)]">
        © {new Date().getFullYear()} CEBOLITOS MATEMÁTICO IA — Projeto educacional sem fins lucrativos.
      </div>
    </footer>
  );
}
