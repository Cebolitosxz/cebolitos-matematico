import Link from "next/link";
import { LucideIcon } from "lucide-react";

interface CardConteudoProps {
  href: string;
  icon: LucideIcon;
  title: string;
  description: string;
  badge?: string;
  badgeColor?: string;
}

export default function CardConteudo({
  href,
  icon: Icon,
  title,
  description,
  badge,
  badgeColor = "bg-brand-100 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300",
}: CardConteudoProps) {
  return (
    <Link href={href} className="group card p-6 hover:shadow-md hover:border-brand-300 dark:hover:border-brand-700 transition-all duration-200 block animate-slide-up">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-brand-100 dark:bg-brand-900/40 flex items-center justify-center shrink-0 group-hover:bg-brand-500 transition-colors">
          <Icon size={22} className="text-brand-600 dark:text-brand-400 group-hover:text-white transition-colors" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <h3 className="font-display font-bold text-base">{title}</h3>
            {badge && (
              <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${badgeColor}`}>
                {badge}
              </span>
            )}
          </div>
          <p className="text-sm text-[var(--muted)] leading-relaxed">{description}</p>
        </div>
      </div>
    </Link>
  );
}
