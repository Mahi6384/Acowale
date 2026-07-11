import { Link, useLocation } from "react-router-dom";
import { FiGrid, FiList, FiMessageSquare } from "react-icons/fi";

export default function Sidebar() {
    const { pathname } = useLocation();
    const base = "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm";
    const idle = "text-muted hover:bg-line/60";

    return (
        <aside className="w-56 shrink-0 border-r border-line p-4">
            <div className="flex items-center gap-2 px-2 py-3">
                <div className="grid h-7 w-7 place-items-center rounded-md bg-brand text-sm font-bold text-white">
                    A
                </div>
                <span className="font-semibold text-ink">Acowale CRM</span>
            </div>
            <nav className="mt-4 space-y-1">
                <Link
                    to="/admin"
                    className={`${base} ${pathname === "/admin" ? "bg-brand text-white" : idle}`}
                >
                    <FiGrid /> Dashboard
                </Link>
                <Link to="/" className={`${base} ${idle}`}>
                    <FiMessageSquare /> Submit feedback
                </Link>
            </nav>
        </aside>
    );
}
