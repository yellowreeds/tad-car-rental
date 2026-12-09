import type { Dictionary } from "@/i18n/dictionaries";

const items = [["basic", "info"], ["options", "options"], ["spec", "spec"], ["care", "care"], ["inspection", "inspection"], ["insurance", "insurance"], ["contract", "contract"], ["record", "record"], ["similar", "similar"]] as const;

// In-page jump links (Amazoncar's tabs, done as anchors so every section stays readable and linkable).
export function SectionNav({ dict, only }: { dict: Dictionary; only?: readonly string[] }) {
  return (
    <nav aria-label={dict.detail.specs} className="sticky top-16 z-20 -mx-4 mb-8 overflow-x-auto border-b border-border bg-background px-4 lg:mx-0 lg:px-0">
      <ul className="flex min-w-max gap-1 text-sm font-semibold">
        {items.filter(([id]) => !only || only.includes(id)).map(([id, key]) => (
          <li key={id}>
            <a href={`#${id}`} className="block px-3 py-3.5 text-muted-foreground transition-colors hover:text-primary">{dict.detail.nav[key]}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
