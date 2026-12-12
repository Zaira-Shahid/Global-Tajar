import Link from "next/link";
import clsx from "clsx";

type Variant = "gold" | "navy-outline" | "light-outline" | "whatsapp";

const styles: Record<Variant, string> = {
  gold: "bg-gold text-navy-deep hover:bg-gold-soft",
  "navy-outline": "border border-navy text-navy hover:bg-navy hover:text-cream",
  "light-outline": "border border-cream/60 text-cream hover:bg-cream hover:text-navy",
  whatsapp: "bg-whatsapp text-navy-deep hover:brightness-110",
};

type Props = {
  href: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
  external?: boolean;
  onClick?: () => void;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">;

export function Button({ href, variant = "gold", className, children, external, ...rest }: Props) {
  const cls = clsx(
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-300",
    styles[variant],
    className,
  );
  if (external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}
