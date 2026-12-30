"use client";

import { useState, type FormEvent } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2, Mail } from "lucide-react";

interface ApiResponse {
  ok: boolean;
  delivered?: boolean;
  latencyMs?: number;
  status?: string;
  error?: string;
  issues?: Record<string, string[] | undefined>;
  receipt?: { id: string; name: string; mission: string };
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mission, setMission] = useState("Hardware × AI collaboration");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ApiResponse | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, mission, message }),
      });
      const data = (await res.json()) as ApiResponse;
      setResult(data);
      if (data.ok) {
        setName("");
        setEmail("");
        setMessage("");
      }
    } catch {
      setResult({
        ok: false,
        error: "Network error — unable to reach /api/contact.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto mt-6 w-full max-w-xl border border-[var(--ln)] bg-[rgba(4,8,20,0.84)] p-5 text-left backdrop-blur-md sm:p-7"
      noValidate
    >
      <div className="mb-4 flex items-center justify-between border-b border-[var(--ln)] pb-3 font-mono text-xs font-semibold tracking-[0.16em] text-[var(--cy)]">
        <span>UPLINK // KO-1 CHANNEL</span>
        <span className="text-[var(--dim)]">POST /api/contact</span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block font-mono text-xs font-semibold tracking-[0.16em] text-[#dce9ff] uppercase">
            Callsign / Name
          </span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ada Lovelace"
            className="w-full border border-[var(--ln)] bg-[#020512] px-3.5 py-3 font-mono text-base text-[var(--fg)] outline-none transition focus:border-[var(--cy)] sm:text-sm"
          />
          {result?.issues?.name && (
            <span className="mt-1 block font-mono text-xs text-[var(--or)]">
              {result.issues.name[0]}
            </span>
          )}
        </label>

        <label className="block">
          <span className="mb-1.5 block font-mono text-xs font-semibold tracking-[0.16em] text-[#dce9ff] uppercase">
            Return Frequency (Email)
          </span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@domain.com"
            className="w-full border border-[var(--ln)] bg-[#020512] px-3.5 py-3 font-mono text-base text-[var(--fg)] outline-none transition focus:border-[var(--cy)] sm:text-sm"
          />
          {result?.issues?.email && (
            <span className="mt-1 block font-mono text-xs text-[var(--or)]">
              {result.issues.email[0]}
            </span>
          )}
        </label>
      </div>

      <label className="mt-4 block">
        <span className="mb-1.5 block font-mono text-xs font-semibold tracking-[0.16em] text-[#dce9ff] uppercase">
          Mission Vector
        </span>
        <select
          value={mission}
          onChange={(e) => setMission(e.target.value)}
          className="w-full border border-[var(--ln)] bg-[#020512] px-3.5 py-3 font-mono text-base text-[var(--fg)] outline-none transition focus:border-[var(--cy)] sm:text-sm"
        >
          <option value="Hardware × AI collaboration">
            Hardware × AI collaboration
          </option>
          <option value="FPGA / RTL Architecture">FPGA / RTL Architecture</option>
          <option value="Edge AI / TinyML Deployment">
            Edge AI / TinyML Deployment
          </option>
          <option value="Advisory / Speaking">Advisory / Speaking</option>
        </select>
      </label>

      <label className="mt-4 block">
        <span className="mb-1.5 block font-mono text-xs font-semibold tracking-[0.16em] text-[#dce9ff] uppercase">
          Transmission Packet
        </span>
        <textarea
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about the board, model, or system you want to build..."
          className="w-full resize-y border border-[var(--ln)] bg-[#020512] px-3.5 py-3 font-mono text-base text-[var(--fg)] outline-none transition focus:border-[var(--cy)] sm:text-sm"
        />
        {result?.issues?.message && (
          <span className="mt-1 block font-mono text-[11px] text-[var(--or)]">
            {result.issues.message[0]}
          </span>
        )}
      </label>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <button type="submit" disabled={submitting} className="btn">
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Transmitting…
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Transmit message
            </>
          )}
        </button>

        <a
          href="mailto:nickmwaurakaranu@gmail.com"
          aria-label="Send email"
          title="Send email"
          className="inline-flex h-11 w-11 items-center justify-center border border-[var(--ln)] text-[var(--cy)] transition hover:border-[var(--cy)] hover:bg-[var(--cy)] hover:text-[#001015]"
        >
          <Mail className="h-4 w-4" />
        </a>
      </div>

      {result && (
        <div
          role="status"
          className={`mt-4 flex items-start gap-2.5 border p-3 font-mono text-xs leading-relaxed ${
            result.ok
              ? "border-[var(--cy)]/50 bg-[var(--cy)]/10 text-[var(--fg)]"
              : "border-[var(--or)]/60 bg-[var(--or)]/10 text-[var(--fg)]"
          }`}
        >
          {result.ok ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--cy)]" />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--or)]" />
          )}
          <div>
            <div>{result.ok ? result.status : result.error}</div>
            {result.receipt && (
              <div className="mt-1 text-[10px] tracking-[0.15em] text-[var(--cy)]">
                RECEIPT {result.receipt.id} · {result.latencyMs ?? 1} ms
              </div>
            )}
          </div>
        </div>
      )}
    </form>
  );
}
