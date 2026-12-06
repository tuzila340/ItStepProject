import { useState, type FormEvent } from "react";
import { Eye, EyeOff, LoaderCircle, CheckCircle2 } from "lucide-react";
import { getAuthErrorMessage, login } from "./authApi";
import type { Credentials } from "./types";

export function LoginForm({ onSuccess }: { onSuccess: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: typeof errors = {};
    if (!email.trim()) next.email = "Enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = "Enter a valid email address.";
    if (!password) next.password = "Enter your password.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setStatus("loading");
    try { await login({ email: email.trim(), password } satisfies Credentials); setStatus("success"); onSuccess(); }
    catch (error: unknown) { setStatus("idle"); setErrors({ password: getAuthErrorMessage(error, "Sign-in failed. Please try again.") }); }
  }

  return <form className="auth-form" onSubmit={submit} noValidate>
    <label className="auth-field">Email
      <input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "login-email-error" : undefined} placeholder="name@example.com" />
      {errors.email && <span className="auth-error" id="login-email-error">{errors.email}</span>}
    </label>
    <label className="auth-field">Password
      <span className="auth-password-wrap"><input type={showPassword ? "text" : "password"} autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} aria-invalid={!!errors.password} aria-describedby={errors.password ? "login-password-error" : undefined} placeholder="Enter your password" />
        <button className="auth-eye" type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Hide Password" : "Show Password"}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
      </span>
      {errors.password && <span className="auth-error" id="login-password-error">{errors.password}</span>}
    </label>
    {status === "success" && <p className="auth-success" role="status"><CheckCircle2 size={18} /> Signed in successfully (demo).</p>}
    <button className="auth-submit" type="submit" disabled={status === "loading" || status === "success"}>{status === "loading" ? <><LoaderCircle className="auth-spinner" size={18} /> Signing in…</> : status === "success" ? "Done" : "Sign In"}</button>
  </form>;
}
