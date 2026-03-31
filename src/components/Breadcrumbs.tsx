import Link from "next/link";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

export default function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="py-3">
      <ol className="flex items-center gap-2 text-sm text-gray-400 flex-wrap">
        <li>
          <Link href="/" className="hover:text-amber-400 transition-colors">
            Início
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={index} className="flex items-center gap-2">
            <span className="text-gray-600">/</span>
            {item.href ? (
              <Link href={item.href} className="hover:text-amber-400 transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className="text-amber-400">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
