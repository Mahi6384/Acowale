import { useState } from "react";
import { FiCheck, FiChevronDown } from "react-icons/fi";
import { CATEGORIES, CATEGORY_LABELS } from "./lib/types";
import Card from "./components/Card";

type Status = "idle" | "loading" | "success" | "error";

export default function FeedbackForm() {
    const [category, setCategory] = useState("GENERAL");
    const [comment, setComment] = useState("");
    const [email, setEmail] = useState("");
    const [rating, setRating] = useState("");
    const [status, setStatus] = useState<Status>("idle");
    const [error, setError] = useState("");
    const [ticket, setTicket] = useState("");

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError("");

        // client-side validation
        if (comment.trim().length === 0) {
            setError("Comment is required");
            return;
        }

        const body: Record<string, unknown> = { category, comment };
        if (email.trim()) body.email = email.trim();
        if (rating) body.rating = Number(rating);

        setStatus("loading");
        try {
            const res = await fetch(
                `${import.meta.env.VITE_API_URL}/api/feedback`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(body),
                },
            );
            if (!res.ok) throw new Error("Request failed");

            const created = await res.json();
            setTicket(created.id);
            setStatus("success");
            setComment("");
            setEmail("");
            setRating("");
            setCategory("GENERAL");
        } catch {
            setStatus("error");
            setError("Something went wrong. Please try again.");
        }
    }

    const field =
        "w-full rounded-2xl border border-line bg-surface p-2.5 text-sm";
    const label = "mb-1 block text-sm font-medium text-ink";

    if (status === "success") {
        return (
            <div className="flex min-h-screen items-center justify-center bg-canvas p-4">
                <Card className="w-full max-w-md text-center">
                    <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-brand/10">
                        <FiCheck className="text-2xl text-brand" />
                    </div>
                    <h1 className="text-3xl font-bold text-ink">Thank you</h1>
                    <p className="mx-auto mt-2 max-w-xs text-sm text-muted">
                        Your feedback has been received. Every note is read by
                        our product team.
                    </p>
                    {ticket && (
                        <p className="mt-5 inline-block rounded-lg bg-line/60 px-4 py-2 font-mono text-sm text-muted">
                            Ticket #ACO-{ticket.slice(0, 4).toUpperCase()}
                        </p>
                    )}
                    <div>
                        <button
                            onClick={() => setStatus("idle")}
                            className="mt-6 rounded-lg border border-brand px-5 py-2.5 text-sm font-medium text-brand hover:bg-brand/5"
                        >
                            Submit more feedback
                        </button>
                    </div>
                </Card>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen items-center justify-center rounded-4xl bg-canvas p-4">
            <Card className="w-full max-w-md">
                <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl">
                    <h1 className="text-2xl font-semibold text-ink">
                        Share your feedback
                    </h1>

                    <div>
                        <label className={label}>Category</label>
                        <div className="relative">
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className={`${field} appearance-none pr-9`}
                            >
                                {CATEGORIES.map((c) => (
                                    <option key={c} value={c}>
                                        {CATEGORY_LABELS[c]}
                                    </option>
                                ))}
                            </select>
                            <FiChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted" />
                        </div>
                    </div>

                    <div>
                        <label className={label}>Comment</label>
                        <textarea
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            maxLength={1000}
                            rows={4}
                            className={field}
                        />
                    </div>

                    <div>
                        <label className={label}>
                            Email <span className="text-muted">(optional)</span>
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className={field}
                        />
                    </div>

                    <div>
                        <label className={label}>
                            Rating{" "}
                            <span className="text-muted">(optional)</span>
                        </label>
                        <div className="relative">
                            <select
                                value={rating}
                                onChange={(e) => setRating(e.target.value)}
                                className={`${field} appearance-none pr-9`}
                            >
                                <option value="">No rating</option>
                                {[1, 2, 3, 4, 5].map((n) => (
                                    <option key={n} value={n}>
                                        {n}
                                    </option>
                                ))}
                            </select>
                            <FiChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted" />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={status === "loading"}
                        className="w-full rounded-lg bg-brand p-2.5 font-medium text-white hover:bg-brand-dark disabled:opacity-50"
                    >
                        {status === "loading" ? "Submitting…" : "Submit"}
                    </button>

                    {error && <p className="text-sm text-red-600">{error}</p>}
                </form>
            </Card>
        </div>
    );
}
