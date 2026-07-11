import type { Category } from "../lib/types";
import { CATEGORY_LABELS, CATEGORY_COLORS, STATUS_META } from "../lib/types";

export function CategoryBadge({ category }: { category: Category }) {
    return (
        <span
            className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${CATEGORY_COLORS[category]}`}
        >
            {CATEGORY_LABELS[category]}
        </span>
    );
}

export function StatusBadge({ status }: { status: string }) {
    const meta = STATUS_META[status] ?? { label: status, dot: "bg-gray-400" };
    return (
        <span className="inline-flex items-center gap-1.5 text-xs text-muted">
            <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
            {meta.label}
        </span>
    );
}
