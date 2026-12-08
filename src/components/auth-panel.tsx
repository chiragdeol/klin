"use client";

import { useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const countries = ["India", "United States", "United Kingdom", "Germany", "France", "United Arab Emirates", "Singapore", "Australia", "Canada", "Brazil"];

export function AuthPanel({ mode, packageId }: { mode: "signup" | "login"; packageId?: string }) {
  const router = useRouter();
  const [current, setCurrent] = useState<"login" | "signup">(mode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [country, setCountry] = useState("India");
  const [terms, setTerms] = useState(false);
  const [newsletter, setNewsletter] = useState(true);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const next = packageId ? `/packages?package=${encodeURIComponent(packageId)}` : "/packages";

  const rules = useMemo(
    () => [
      ["One lowercase character", /[a-z]/.test(password)],
      ["One uppercase character", /[A-Z]/.test(password)],
      ["8 characters minimum", password.length >= 8],
      ["One number", /\d/.test(password)],
      ["One special character", /[^A-Za-z0-9]/.test(password)],
      ["Passwords match", password.length > 0 && password === confirm],
    ],
    [confirm, password],
  );
  const passwordReady = rules.every(([, ok]) => ok);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setNotice(null);
    if (current === "signup" && !terms) {
      setError("Confirm the country selection and the account terms.");
      return;
    }
    if (current === "signup" && !passwordReady) {
      setError("The password still misses a rule.");
      return;
    }
    setPending(true);
    const path = current === "signup" ? "/api/auth/signup" : "/api/auth/login";
    const body =
      current === "login"
        ? { email, password, remember }
        : { email, password, confirm, country, terms, newsletter };
    const response = await fetch(path, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = (await response.json().catch(() => null)) as { error?: string } | null;
    setPending(false);
    if (!response.ok) {
      setError(data?.error ?? "The account request failed.");
      return;
    }
    router.push(next);
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#f4efe6] lg:grid lg:grid-cols-[minmax(280px,0.85fr)_minmax(440px,1.15fr)]">
      <aside className="relative overflow-hidden bg-[#12100e] text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,#c47a2c_0%,#3a2412_42%,transparent_72%)]" />
        <div className="relative flex h-full flex-col justify-between gap-10 px-6 py-8 sm:px-10 lg:py-12">
          <Link href="/" className="inline-flex w-fit items-center gap-2 text-lg font-extrabold">
            <LoginMark compact />
            Kiln
          </Link>
          <div>
            <p className="font-display text-3xl italic text-[#f6e3b4] sm:text-4xl">{current === "login" ? "Welcome back" : "Open an account"}</p>
            <div className="mt-4 h-[3px] w-16 bg-[#e8b84a]" />
            <p className="mt-5 max-w-sm text-sm leading-6 text-white/70">
              Sign in to choose a mining package and save it on your account.
            </p>
          </div>
          <p className="text-xs text-white/45">One account. Email and password only.</p>
        </div>
      </aside>
      <div className="flex items-center justify-center px-4 py-8 sm:px-8">
        <div className="w-full max-w-[460px] rounded-[28px] border border-[#e6dcc8] bg-[#fffdf8] px-6 py-8 shadow-[0_24px_60px_rgba(80,50,10,0.08)] sm:px-10 sm:py-10">
          <h1 className="text-[28px] leading-tight font-semibold tracking-normal text-[#1c1915]">
            {current === "login" ? "Log in" : "Create your account"}
          </h1>
          {current === "login" ? (
            <p className="mt-3 text-sm text-[#6f675e]">
              New to Kiln?{" "}
              <button type="button" className="font-semibold text-[#8d5a1c]" onClick={() => switchTo("signup")}>
                Register
              </button>
            </p>
          ) : (
            <p className="mt-3 text-sm text-[#6f675e]">
              Already registered?{" "}
              <button type="button" className="font-semibold text-[#8d5a1c]" onClick={() => switchTo("login")}>
                Log in
              </button>
            </p>
          )}

          <form className="mt-6 grid gap-3" onSubmit={submit}>
            <Field icon="user">
              <input
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Email address"
                autoComplete="email"
                className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-[#b5b5b5]"
              />
            </Field>
            <Field icon="lock">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setError(null);
                }}
                placeholder="Password"
                autoComplete={current === "login" ? "current-password" : "new-password"}
                className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-[#b5b5b5]"
              />
              <button type="button" className="shrink-0 text-sm font-semibold text-[#c8963e]" onClick={() => setShowPassword((value) => !value)}>
                {showPassword ? "Hide" : "Show"}
              </button>
            </Field>
            {current !== "login" ? (
              <Field icon="lock">
                <input
                  type={showConfirm ? "text" : "password"}
                  required
                  value={confirm}
                  onChange={(event) => {
                    setConfirm(event.target.value);
                    setError(null);
                  }}
                  placeholder="Password again"
                  autoComplete="new-password"
                  className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-[#b5b5b5]"
                />
                <button type="button" className="shrink-0 text-sm font-semibold text-[#c8963e]" onClick={() => setShowConfirm((value) => !value)}>
                  {showConfirm ? "Hide" : "Show"}
                </button>
              </Field>
            ) : null}

            {current !== "login" ? (
              <ul className="grid gap-1.5 py-1 text-sm text-[#b0b0b0]">
                {rules.map(([label, ok]) => (
                  <li key={String(label)} className={ok ? "text-[#68b641]" : undefined}>
                    <span className="mr-2 inline-block size-3 rounded-full border border-current align-middle" />
                    {label}
                  </li>
                ))}
              </ul>
            ) : null}

            {current === "signup" ? (
              <>
                <label className="grid gap-1 text-sm text-[#8d8d8d]">
                  Choose your country
                  <select
                    value={country}
                    onChange={(event) => setCountry(event.target.value)}
                    className="h-12 rounded-xl border border-[#e6dcc8] bg-white px-3 text-[#1c1915] outline-none focus:border-[#c8963e]"
                  >
                    {countries.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </label>
                <label className="flex items-start gap-2 text-sm leading-5 text-[#6b6b6b]">
                  <input type="checkbox" checked={terms} onChange={(event) => setTerms(event.target.checked)} className="mt-1 size-4 accent-[#c8963e]" />
                  <span>
                    I confirm that the country selection is correct, agree to the{" "}
                    <span className="text-[#8d5a1c]">Terms of Service</span> and give consent to collect, use and store my data according to your{" "}
                    <span className="text-[#8d5a1c]">Privacy Policy</span>.
                  </span>
                </label>
                <label className="flex items-center gap-2 text-sm text-[#c8963e]">
                  <input type="checkbox" checked={newsletter} onChange={(event) => setNewsletter(event.target.checked)} className="size-4 accent-[#c8963e]" />
                  Subscribe to our news and blog updates
                </label>
              </>
            ) : null}

            {current === "login" ? (
              <label className="flex items-center gap-2 text-sm text-[#6b6b6b]">
                <input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} className="size-4 accent-[#c8963e]" />
                Keep me signed in on this computer
              </label>
            ) : null}

            {error ? <p className="text-sm text-[#e92424]">{error}</p> : null}
            {notice ? <p className="text-sm text-[#68b641]">{notice}</p> : null}

            <button type="submit" disabled={pending} className="mt-1 h-12 rounded-full bg-[#e8b84a] text-sm font-semibold text-[#1a140c] disabled:opacity-50">
              {pending ? "Please wait…" : current === "login" ? "Log in" : current === "signup" ? "Create account" : "Update password"}
            </button>
          </form>

          {current === "signup" ? (
            <p className="mt-4 rounded-xl bg-[#f6f1e8] px-3 py-3 text-center text-sm text-[#6f675e]">
              Please note that each user may hold only one verified account.
            </p>
          ) : null}

          {current === "signup" ? (
            <>
              <Divider label="Or sign up with" />
              <div className="grid gap-3">
                <SocialButton label="Sign in with Google" mark="G" onClick={() => setError("Google sign-in is not connected on this server. Use email and password.")} />
                <SocialButton label="Sign in with Apple" mark="" onClick={() => setError("Apple sign-in is not connected on this server. Use email and password.")} />
              </div>
              <Divider label="Already have an account?" />
              <button type="button" onClick={() => switchTo("login")} className="h-12 w-full rounded-full border border-[#1c1915] text-sm font-semibold text-[#1c1915]">
                Log in
              </button>
            </>
          ) : null}

          <p className="mt-6 text-center text-xs text-[#8d8478]">
            <Link href="/" className="hover:text-[#1c1915]">
              Back to Kiln
            </Link>
          </p>
        </div>
      </div>
    </div>
  );

  function switchTo(nextMode: "login" | "signup") {
    setCurrent(nextMode);
    setError(null);
    setNotice(null);
  }
}

function LoginMark({ compact }: { compact?: boolean }) {
  return (
    <svg width={compact ? 22 : 36} height={compact ? 22 : 36} viewBox="0 0 22 22" aria-hidden="true">
      <path d="M3.5 17.5h15L16 11H6L3.5 17.5Z" fill="currentColor" />
      <path d="M7.2 10.5 9.1 4.5h3.8l1.9 6" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M11 6.2c.9 1 .9 2 0 3.1-.9-1.1-.9-2.1 0-3.1Z" fill="#e8b84a" />
    </svg>
  );
}

function Field({ icon, children }: { icon: "user" | "lock"; children: ReactNode }) {
  return (
    <label className="flex h-12 items-center gap-2 rounded-xl border border-[#e6dcc8] bg-white px-3 focus-within:border-[#c8963e]">
      <span className="text-[#c8c8c8]" aria-hidden="true">
        {icon === "user" ? (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="5" r="2.4" stroke="currentColor" strokeWidth="1.4" />
            <path d="M3.2 13.2c.7-2.2 2.4-3.2 4.8-3.2s4.1 1 4.8 3.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <rect x="3.2" y="7" width="9.6" height="6.2" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
            <path d="M5.2 7V5.2a2.8 2.8 0 0 1 5.6 0V7" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        )}
      </span>
      {children}
    </label>
  );
}

function Divider({ label }: { label: string }) {
  return (
    <div className="my-5 flex items-center gap-3 text-[11px] tracking-[0.14em] text-[#c5c5c5] uppercase">
      <span className="h-px flex-1 bg-[#eee]" />
      {label}
      <span className="h-px flex-1 bg-[#eee]" />
    </div>
  );
}

function SocialButton({ label, mark, onClick }: { label: string; mark: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="flex h-12 items-center justify-center gap-2 rounded-full border border-[#e6dcc8] bg-white text-sm font-semibold text-[#1c1915]">
      {mark === "G" ? (
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <path fill="#4285F4" d="M15 8.2c0-.5 0-1-.1-1.5H8v2.8h3.9a3.3 3.3 0 0 1-1.4 2.2v1.8h2.3A6.9 6.9 0 0 0 15 8.2Z" />
          <path fill="#34A853" d="M8 15.2a6.7 6.7 0 0 0 4.7-1.7l-2.3-1.8a4.2 4.2 0 0 1-6.3-2.2H1.7v1.9A7.2 7.2 0 0 0 8 15.2Z" />
          <path fill="#FBBC05" d="M4.1 9.5a4.3 4.3 0 0 1 0-2.8V4.8H1.7a7.2 7.2 0 0 0 0 6.6l2.4-1.9Z" />
          <path fill="#EA4335" d="M8 3.8a3.9 3.9 0 0 1 2.7 1.1L12.7 3A7.2 7.2 0 0 0 1.7 4.8l2.4 1.9A4.2 4.2 0 0 1 8 3.8Z" />
        </svg>
      ) : (
        <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true">
          <path fill="#111" d="M11.4 8.5c0-1.8 1.5-2.7 1.5-2.7s-1.2-1.7-3-1.8c-1.3-.1-2.5.7-3.1.7s-1.6-.7-2.7-.7C2.1 4 0 5.6 0 8.6c0 1.8.7 3.7 1.5 4.9.7 1 1.5 2.1 2.6 2.1 1 0 1.4-.7 2.8-.7s1.7.7 2.8.7 1.8-1 2.5-2c.8-1.1 1.1-2.2 1.1-2.3-.1 0-2-.8-1.9-3.8ZM9.4 2.7c.6-.7 1-1.7.9-2.7-1 .1-2.1.6-2.7 1.4-.6.7-1.1 1.7-.9 2.6 1 .1 2.1-.5 2.7-1.3Z" />
        </svg>
      )}
      {label}
    </button>
  );
}
