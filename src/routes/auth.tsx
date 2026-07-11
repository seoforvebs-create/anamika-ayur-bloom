import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";

export const Route = createFileRoute("/auth")({
  ssr: false,
  head: () => ({ meta: [{ title: "Sign In or Create Account | Anamika Ayurvedics" }, { name: "robots", content: "noindex, nofollow" }, { name: "description", content: "Sign in to your Anamika Ayurvedics account or create a new one." }] }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/" });
    });
  }, [navigate]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    setLoading(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: window.location.origin,
            data: { full_name: name, phone },
          },
        });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
      navigate({ to: "/" });
    } catch (e: any) {
      setErr(e.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const google = async () => {
    setErr(null);
    const res = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin });
    if (res.error) { setErr(res.error.message || "Google sign-in failed"); return; }
    if (res.redirected) return;
    navigate({ to: "/" });
  };

  return (
    <Layout>
      <div className="container-x py-14">
        <div className="mx-auto max-w-md rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h1 className="font-serif text-2xl text-primary">{mode === "login" ? "Welcome back" : "Create your account"}</h1>
          <p className="mt-1 text-sm text-muted-foreground">Save wishlists, track orders and check out faster.</p>

          <div className="mt-5 flex rounded-lg border border-border p-1 text-sm">
            <button onClick={() => setMode("login")} className={`flex-1 rounded-md py-1.5 ${mode === "login" ? "bg-primary text-primary-foreground" : ""}`}>Login</button>
            <button onClick={() => setMode("signup")} className={`flex-1 rounded-md py-1.5 ${mode === "signup" ? "bg-primary text-primary-foreground" : ""}`}>Sign Up</button>
          </div>

          <form className="mt-5 space-y-3" onSubmit={submit}>
            {mode === "signup" && (
              <>
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" required className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" />
                <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone (for WhatsApp orders)" className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" />
              </>
            )}
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" type="email" required className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" />
            <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" minLength={6} required className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" />
            {err && <div className="rounded-lg bg-destructive/10 p-2 text-xs text-destructive">{err}</div>}
            <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-60">{loading ? "Please wait…" : (mode === "login" ? "Sign In" : "Create Account")}</button>
          </form>

          <div className="my-4 flex items-center gap-2 text-xs text-muted-foreground"><div className="h-px flex-1 bg-border" />OR<div className="h-px flex-1 bg-border" /></div>
          <button onClick={google} className="w-full rounded-lg border border-border bg-background py-2 text-sm font-semibold hover:bg-muted">Continue with Google</button>
        </div>
      </div>
    </Layout>
  );
}
