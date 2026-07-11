import type { Feedback } from "../lib/types";
import { CategoryBadge, StatusBadge } from "./Badges";

export default function FeedbackRow({ feedback: f }: { feedback: Feedback }) {
    return (
        <tr className="border-t border-line">
            <td className="py-3 pr-4 whitespace-nowrap">
                {f.email ?? "Anonymous"}
            </td>
            <td className="py-3 pr-4">
                <CategoryBadge category={f.category} />
            </td>
            <td className="max-w-xs truncate py-3 pr-4 text-brand">
                {f.comment}
            </td>
            <td className="py-3 pr-4 whitespace-nowrap text-muted">
                {new Date(f.createdAt).toLocaleDateString()}
            </td>
            <td className="py-3">
                <StatusBadge status={f.status} />
            </td>
        </tr>
    );
}
