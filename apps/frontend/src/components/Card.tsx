import type { ReactNode } from "react";

type CardProps = {
    children: ReactNode;
    className?: string;
};

export default function Card({ children, className = "" }: CardProps) {
    return (
        <div
            className={`bg-surface rounded-xl shadow-sm border border-line p-6 ${className}`}
        >
            {children}
        </div>
    );
}
