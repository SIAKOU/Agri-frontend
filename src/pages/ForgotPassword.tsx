import { useState, useCallback, useEffect } from "react";
import { api } from "@/services/api";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  Mail,
  ArrowLeft,
  CheckCircle,
  Shield,
  Lock,
  Send,
  Clock,
  AlertCircle,
  RefreshCw,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [retryCount, setRetryCount] = useState(0);

  // Validation d'email
  const validateEmail = useCallback((email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }, []);

  // Compte à rebours
  const startCountdown = useCallback((duration: number = 60) => {
    setCountdown(duration);
  }, []);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMsg(null);

    // Validation
    if (!email.trim()) {
      setError("L'adresse email est requise");
      setLoading(false);
      return;
    }

    if (!validateEmail(email)) {
      setError("Format d'email invalide");
      setLoading(false);
      return;
    }

    try {
      const { data } = await api.post("/auth/forgot-password", { email });
      setMsg(
        data?.message ??
          "Si un compte existe avec cet email, un lien de réinitialisation a été envoyé."
      );
      setEmailSent(true);
      setRetryCount(0);
      startCountdown(60);
    } catch (error: unknown) {
      console.error("Failed to send forgot password email:", error);
      setMsg(
        "Si un compte existe avec cet email, un lien de réinitialisation a été envoyé."
      );
      setEmailSent(true);
      startCountdown(60);
    } finally {
      setLoading(false);
    }
  };

  const handleResendEmail = async () => {
    if (countdown > 0 || loading) return;

    setLoading(true);
    setError(null);
    setRetryCount((prev) => prev + 1);

    try {
      await api.post("/auth/forgot-password", { email });
      setMsg(
        retryCount >= 2
          ? "Lien renvoyé ! Vérifiez vos spams si nécessaire."
          : "Lien de réinitialisation renvoyé avec succès !"
      );
      startCountdown(60);
    } catch (error) {
      setMsg("Lien de réinitialisation renvoyé !");
      startCountdown(60);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setEmailSent(false);
    setEmail("");
    setMsg(null);
    setError(null);
    setRetryCount(0);
    setCountdown(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50/30 to-blue-50/50 dark:from-neutral-900 dark:via-emerald-900/5 dark:to-blue-900/10 py-8 px-4">
      <div className="max-w-md mx-auto">
        {/* Navigation */}
        <div className="mb-8">
          <Link
            to="/login"
            className="inline-flex items-center gap-3 text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200 transition-all duration-300 group"
          >
            <div className="p-2 rounded-lg bg-white dark:bg-neutral-800 shadow-sm border border-neutral-200 dark:border-neutral-700 group-hover:shadow-md transition-shadow">
              <ArrowLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />
            </div>
            Retour à la connexion
          </Link>
        </div>

        {/* Carte principale */}
        <div className="bg-white/80 dark:bg-neutral-900/95 backdrop-blur-sm rounded-3xl shadow-2xl border border-neutral-200/60 dark:border-neutral-800 overflow-hidden">
          {/* En-tête animée */}
          <div className="relative bg-gradient-to-br from-emerald-500 via-blue-500 to-purple-600 p-8 text-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
            <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-24 h-24 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3" />

            <div className="relative z-10">
              <div className="inline-flex p-4 bg-white/20 rounded-3xl backdrop-blur-sm mb-5 shadow-lg">
                <div className="relative">
                  <Lock className="h-8 w-8 text-white" />
                  <div className="absolute -inset-1 bg-white/30 rounded-full blur-sm" />
                </div>
              </div>
              <h1 className="text-3xl font-bold text-white mb-3 tracking-tight">
                Mot de passe oublié ?
              </h1>
              <p className="text-emerald-100/90 text-base font-light">
                Saisissez votre email pour recevoir un lien de réinitialisation
              </p>
            </div>
          </div>

          <div className="p-8">
            {/* Messages d'état */}
            {error && (
              <div className="mb-6 p-4 rounded-2xl border border-red-200/80 bg-red-50/80 dark:bg-red-900/20 dark:border-red-800/50 backdrop-blur-sm flex items-center gap-4 animate-fade-in">
                <div className="flex-shrink-0 p-2 bg-red-100 dark:bg-red-800/30 rounded-lg">
                  <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
                </div>
                <div>
                  <p className="text-red-800 dark:text-red-200 font-medium text-sm">
                    {error}
                  </p>
                </div>
              </div>
            )}

            {msg && !emailSent && (
              <div className="mb-6 p-4 rounded-2xl border border-blue-200/80 bg-blue-50/80 dark:bg-blue-900/20 dark:border-blue-800/50 backdrop-blur-sm flex items-center gap-4 animate-fade-in">
                <div className="flex-shrink-0 p-2 bg-blue-100 dark:bg-blue-800/30 rounded-lg">
                  <Shield className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="text-blue-800 dark:text-blue-200 font-medium text-sm">
                    {msg}
                  </p>
                </div>
              </div>
            )}

            {emailSent ? (
              // État succès
              <div className="text-center space-y-8 animate-fade-in">
                {/* Icône de succès animée */}
                <div className="flex justify-center">
                  <div className="relative">
                    <div className="p-5 bg-emerald-100 dark:bg-emerald-900/40 rounded-2xl shadow-lg">
                      <CheckCircle className="h-14 w-14 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <div className="absolute inset-0 rounded-2xl bg-emerald-400/20 animate-ping" />
                  </div>
                </div>

                {/* Message de succès */}
                <div className="space-y-4">
                  <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">
                    Email envoyé !
                  </h2>
                  <div className="space-y-3">
                    <p className="text-neutral-600 dark:text-neutral-400 text-base leading-relaxed">
                      Nous avons envoyé un lien de réinitialisation à
                    </p>
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-full border border-emerald-200 dark:border-emerald-800">
                      <Mail className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      <span className="font-semibold text-emerald-700 dark:text-emerald-300">
                        {email}
                      </span>
                    </div>
                    <p className="text-neutral-500 dark:text-neutral-500 text-sm">
                      Vérifiez votre boîte de réception et vos spams.
                    </p>
                  </div>
                </div>

                {/* Compte à rebours */}
                <div className="bg-neutral-50/80 dark:bg-neutral-800/50 backdrop-blur-sm rounded-2xl p-5 border border-neutral-200/60 dark:border-neutral-700/50">
                  <div className="flex items-center justify-center gap-3 text-sm">
                    <div
                      className={`p-2 rounded-lg ${
                        countdown > 0
                          ? "bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400"
                          : "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400"
                      }`}
                    >
                      <Clock className="h-4 w-4" />
                    </div>
                    <div>
                      {countdown > 0 ? (
                        <p className="text-neutral-700 dark:text-neutral-300">
                          Prochain envoi possible dans{" "}
                          <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
                            {countdown}s
                          </span>
                        </p>
                      ) : (
                        <p className="text-neutral-700 dark:text-neutral-300">
                          <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                            Prêt
                          </span>{" "}
                          à renvoyer l'email
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-4">
                  <Button
                    onClick={handleResendEmail}
                    disabled={loading || countdown > 0}
                    className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <div className="flex items-center gap-3">
                        <RefreshCw className="h-4 w-4 animate-spin" />
                        <span>Envoi en cours...</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-3">
                        <Send className="h-4 w-4" />
                        <span>Renvoyer l'email</span>
                      </div>
                    )}
                  </Button>

                  <Button
                    onClick={resetForm}
                    variant="outline"
                    className="w-full py-4 border-2 border-neutral-300 dark:border-neutral-600 hover:border-neutral-400 dark:hover:border-neutral-500 transition-colors"
                  >
                    Saisir une autre adresse email
                  </Button>
                </div>

                {/* Conseils de sécurité */}
                <div className="border-t border-neutral-200/60 dark:border-neutral-700/50 pt-6">
                  <div className="space-y-4">
                    <p className="font-semibold text-sm text-neutral-700 dark:text-neutral-300">
                      🔒 Conseils de sécurité
                    </p>
                    <div className="grid gap-2 text-xs text-neutral-600 dark:text-neutral-400">
                      <div className="flex items-center gap-3 p-3 rounded-xl bg-neutral-50/50 dark:bg-neutral-800/30">
                        <Shield className="h-3 w-3 text-emerald-500 flex-shrink-0" />
                        <span>
                          Le lien expire automatiquement après 1 heure
                        </span>
                      </div>
                      <div className="flex items-center gap-3 p-3 rounded-xl bg-neutral-50/50 dark:bg-neutral-800/30">
                        <Shield className="h-3 w-3 text-amber-500 flex-shrink-0" />
                        <span>Ne partagez jamais ce lien avec personne</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 rounded-xl bg-neutral-50/50 dark:bg-neutral-800/30">
                        <Shield className="h-3 w-3 text-blue-500 flex-shrink-0" />
                        <span>Vérifiez l'expéditeur avant de cliquer</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              // Formulaire initial
              <form
                onSubmit={handleSubmit}
                className="space-y-8 animate-fade-in"
              >
                <div className="space-y-6">
                  <Input
                    label="Adresse email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="votre@email.com"
                    icon={<Mail className="h-4 w-4" />}
                    helperText="Saisissez l'adresse email associée à votre compte"
                    autoComplete="email"
                    className="rounded-xl"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl"
                >
                  {loading ? (
                    <div className="flex items-center gap-3">
                      <RefreshCw className="h-4 w-4 animate-spin" />
                      <span>Envoi en cours...</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-3">
                      <Send className="h-4 w-4" />
                      <span>Envoyer le lien de réinitialisation</span>
                    </div>
                  )}
                </Button>
              </form>
            )}

            {/* Informations supplémentaires */}
            {!emailSent && (
              <div className="mt-8 space-y-6">
                <div className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/10 dark:to-orange-900/10 border border-amber-200/80 dark:border-amber-800/50 rounded-2xl p-5 backdrop-blur-sm">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 p-2 bg-amber-100 dark:bg-amber-800/30 rounded-lg">
                      <Shield className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm font-semibold text-amber-800 dark:text-amber-300">
                        Protection de la vie privée
                      </p>
                      <p className="text-xs text-amber-700/90 dark:text-amber-400/90 leading-relaxed">
                        Pour votre sécurité, nous ne confirmons pas si une
                        adresse email est associée à un compte. Si l'adresse
                        existe dans notre système, vous recevrez un lien de
                        réinitialisation sécurisé.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    Vous avez des problèmes ?{" "}
                    <button
                      type="button"
                      onClick={resetForm}
                      className="font-semibold text-emerald-600 hover:text-emerald-500 dark:text-emerald-400 dark:hover:text-emerald-300 transition-colors underline underline-offset-2"
                    >
                      Réinitialiser le formulaire
                    </button>
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-xs text-neutral-500/80 dark:text-neutral-400/80">
            Besoin d'assistance ?{" "}
            <a
              href="/contact"
              className="font-medium text-neutral-600 hover:text-neutral-800 dark:text-neutral-300 dark:hover:text-neutral-100 transition-colors underline underline-offset-2"
            >
              Contactez notre support
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
