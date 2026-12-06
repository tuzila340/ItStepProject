import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { LoginForm } from "./LoginForm";
import { RegisterForm } from "./RegisterForm";
import type { AuthMode } from "./types";
import "./auth.css";

type Props = { initialMode: AuthMode; onClose: () => void; onSuccess: () => void };

export default function AuthDialog({ initialMode, onClose, onSuccess }: Props) {
  const [mode, setMode] = useState(initialMode);
  const isRegister = mode === "register";
  return <Dialog open onOpenChange={(open) => !open && onClose()}>
    <DialogContent className="auth-dialog" overlayClassName="auth-overlay" showCloseButton>
      <DialogHeader className="auth-header">
        <span className="auth-mark" aria-hidden="true">T</span>
        <DialogTitle className="auth-title">{isRegister ? "Create your account" : "Welcome back"}</DialogTitle>
        <DialogDescription className="auth-description">{isRegister ? "Join TraceBack and help reunite people with their lost belongings." : "Sign in to continue using TraceBack."}</DialogDescription>
      </DialogHeader>
      <div key={mode} className="auth-form-transition">{isRegister ? <RegisterForm onSuccess={onSuccess} /> : <LoginForm onSuccess={onSuccess} />}</div>
      <p className="auth-switch">{isRegister ? "Already have an account?" : "Don't have an account?"}{" "}<button type="button" onClick={() => setMode(isRegister ? "login" : "register")}>{isRegister ? "Sign in" : "Sign up"}</button></p>
    </DialogContent>
  </Dialog>;
}
