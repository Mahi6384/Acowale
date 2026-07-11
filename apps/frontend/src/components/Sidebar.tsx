import { Link, useLocation } from "react-router-dom";
import { FiGrid, FiMessageSquare } from "react-icons/fi";

export default function Sidebar() {
    const { pathname } = useLocation();
    const base = "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm";
    const idle = "text-muted hover:bg-line/60";

    return (
        <aside className="w-full shrink-0 border-b border-line p-4 md:min-h-screen md:w-56 md:border-b-0 md:border-r">
            <div className="flex items-center gap-2 px-2 md:py-3">
                <div className="grid h-7 w-7 place-items-center rounded-md bg-brand text-sm font-bold text-white">
                    A
                </div>
                <span className="font-semibold text-ink">Acowale CRM</span>
            </div>
            <nav className="mt-4 flex gap-2 overflow-x-auto md:flex-col md:space-y-1 md:overflow-visible">
                <Link
                    to="/admin"
                    className={`${base} shrink-0 ${pathname === "/admin" ? "bg-brand text-white" : idle}`}
                >
                    <FiGrid /> Dashboard
                </Link>
                <Link to="/" className={`${base} shrink-0 ${idle}`}>
                    <FiMessageSquare /> Submit feedback
                </Link>
            </nav>
        </aside>
    );
}
