"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { ADMIN_DASHBOARD_PATH } from "@/lib/admin-routes";
import { createClient } from "@/lib/supabase/client";

/** Supabase returns English messages; surface French to the admin. */
function messageFor(error: { message: string; code?: string }): string {
  const raw = error.message.toLowerCase();

  if (raw.includes("invalid login credentials")) {
    return "Email ou mot de passe incorrect.";
  }
  if (raw.includes("email not confirmed")) {
    return "Cet email n’a pas encore été confirmé.";
  }
  if (raw.includes("too many requests") || error.code === "over_request_rate_limit") {
    return "Trop de tentatives. Veuillez réessayer dans quelques instants.";
  }
  if (raw.includes("failed to fetch") || raw.includes("network")) {
    return "Connexion au serveur impossible. Vérifiez votre réseau.";
  }
  return "La connexion a échoué. Veuillez réessayer.";
}

export function AdminLoginForm() {
  const router = useRouter();
  const id = useId();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!email.trim() || !password) {
      setError("Veuillez saisir votre email et votre mot de passe.");
      return;
    }

    setSubmitting(true);

    try {
      const supabase = createClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (signInError) {
        setError(messageFor(signInError));
        return;
      }

      /* refresh() lets the server re-read the freshly set auth cookie before
         the dashboard renders. */
      router.replace(ADMIN_DASHBOARD_PATH);
      router.refresh();
    } catch (caught) {
      setError(
        caught instanceof Error && caught.message.includes("not configured")
          ? "Supabase n’est pas configuré. Contactez l’administrateur technique."
          : "La connexion a échoué. Veuillez réessayer.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-email`} className="admin-label">
          Email
        </label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="username"
          className="admin-field"
          placeholder="admin@diamontinasmile.com"
          value={email}
          aria-invalid={error ? "true" : undefined}
          onChange={(event) => setEmail(event.target.value)}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-password`} className="admin-label">
          Mot de passe
        </label>
        <input
          id={`${id}-password`}
          name="password"
          type="password"
          autoComplete="current-password"
          className="admin-field"
          placeholder="••••••••"
          value={password}
          aria-invalid={error ? "true" : undefined}
          onChange={(event) => setPassword(event.target.value)}
        />
      </div>

      {error ? (
        <p role="alert" className="text-sm text-blush-300">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className="btn btn-on-dark btn-lg mt-1 w-full"
      >
        {submitting ? "Connexion…" : "Se connecter"}
      </button>
    </form>
  );
}
