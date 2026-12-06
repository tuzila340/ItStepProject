import { useState, type FormEvent } from "react";
import { Eye, EyeOff, LoaderCircle, CheckCircle2 } from "lucide-react";
import { getAuthErrorMessage, register } from "./authApi";
import type { RegistrationData } from "./types";

export function RegisterForm({ onSuccess }: { onSuccess: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string; confirmPassword?: string }>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: typeof errors = {};
    if (!email.trim()) next.email = "Enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = "Enter a valid email address.";
    if (password.length < 8) next.password = "Password must be at least 8 characters long.";
    if (!confirmPassword) next.confirmPassword = "Please confirm your password.";
    else if (password !== confirmPassword) next.confirmPassword = "Passwords do not match.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setStatus("loading");
    try { await register({ email: email.trim(), password, confirmPassword } satisfies RegistrationData); setStatus("success"); onSuccess(); }
    catch (error: unknown) { setStatus("idle"); setErrors({ email: getAuthErrorMessage(error, "Sign-up failed. Please try again.") }); }
  }

  return <form className="auth-form" onSubmit={submit} noValidate>
    <label className="auth-field">Email
      <input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "register-email-error" : undefined} placeholder="name@example.com" />
      {errors.email && <span className="auth-error" id="register-email-error">{errors.email}</span>}
    </label>
    <label className="auth-field">Password
      <span className="auth-password-wrap"><input type={showPassword ? "text" : "password"} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} aria-invalid={!!errors.password} aria-describedby={errors.password ? "register-password-error" : undefined} placeholder="At least 8 characters" />
        <button className="auth-eye" type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Hide Password" : "Show Password"}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
      </span>
      {errors.password && <span className="auth-error" id="register-password-error">{errors.password}</span>}
    </label>
    <label className="auth-field">Confirm Password
      <input type={showPassword ? "text" : "password"} autoComplete="new-password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} aria-invalid={!!errors.confirmPassword} aria-describedby={errors.confirmPassword ? "register-confirm-error" : undefined} placeholder="Re-enter your password" />
      {errors.confirmPassword && <span className="auth-error" id="register-confirm-error">{errors.confirmPassword}</span>}
    </label>
    {status === "success" && <p className="auth-success" role="status"><CheckCircle2 size={18} /> Account created successfully (demo).</p>}
    <button className="auth-submit" type="submit" disabled={status === "loading" || status === "success"}>{status === "loading" ? <><LoaderCircle className="auth-spinner" size={18} /> Creating your account…</> : status === "success" ? "Done" : "Create Account"}</button>
  </form>;
}
