import type { FormEvent } from "react";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "@/services/auth";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  ShieldCheck,
  Eye,
  EyeOff,
  Leaf,
  Globe,
  TrendingUp,
  Users,
  BarChart3,
  Apple,
  LayoutGrid,
  Lock,
  Zap,
} from "lucide-react";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  function validate(): boolean {
    if (!username.trim()) {
      setError("Le nom d'utilisateur est requis.");
      return false;
    }
    if (!password.trim()) {
      setError("Le mot de passe est requis.");
      return false;
    }
    if (password.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères.");
      return false;
    }
    setError(null);
    return true;
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setError(null);

    try {
      await login({ username, password, remember_me: rememberMe });
      navigate("/dashboard");
    } catch (err) {
      const anyErr = err as { response?: { data?: { detail?: unknown } } };
      const detail = anyErr.response?.data?.detail;
      const msg = Array.isArray(detail)
        ? (detail as { msg?: string }[])
            .map((d) => d?.msg ?? "Erreur")
            .join(", ")
        : typeof detail === "string"
        ? detail
        : "Identifiants invalides. Veuillez réessayer.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  // Fonction pour la connexion rapide de test
  const handleQuickLogin = () => {
    setUsername("demo@agriintel360.com");
    setPassword("demo123");
    setError(null);

    // Optionnel : déclencher automatiquement la connexion
    // setTimeout(() => {
    //   document.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    // }, 100);
  };

  // Fonction pour la connexion SSO
  const handleSSOLogin = (provider: string) => {
    console.log(`Connexion avec ${provider}`);
    // Implémentation future de la logique SSO
  };

  const features = [
    {
      icon: <BarChart3 className="h-6 w-6" />,
      text: "Analyses prédictives avancées",
      desc: "Prévisions précises basées sur l'IA",
    },
    {
      icon: <Globe className="h-6 w-6" />,
      text: "Données géospatiales",
      desc: "Cartographie et analyse territoriale",
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
      text: "Suivi des rendements",
      desc: "Optimisation de la productivité",
    },
    {
      icon: <Users className="h-6 w-6" />,
      text: "Gestion collaborative",
      desc: "Travail d'équipe simplifié",
    },
  ];

  return (
    <div className="min-h-dvh flex bg-white dark:bg-neutral-950 overflow-hidden">
      {/* Sidebar avec branding et features */}
      <div className="hidden lg:flex lg:w-2/5 flex-col justify-between bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700 text-white p-10 relative overflow-hidden">
        {/* Éléments décoratifs */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-white"></div>
          <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-white"></div>
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-12">
            <div className="p-2 bg-white/10 rounded-xl backdrop-blur-sm">
              <Leaf className="h-8 w-8 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-white to-emerald-100 bg-clip-text text-transparent">
              AgriIntel360
            </span>
          </div>

          <div className="mt-16 space-y-4">
            <h2 className="text-4xl font-bold leading-tight">
              L'intelligence agricole
              <span className="block bg-gradient-to-r from-emerald-200 to-green-100 bg-clip-text text-transparent">
                révolutionnaire
              </span>
            </h2>
            <p className="text-emerald-100 text-lg max-w-md leading-relaxed">
              Optimisez vos rendements avec notre plateforme d'analyse de
              données et d'IA de pointe
            </p>
          </div>
        </div>

        <div className="relative z-10 space-y-8">
          <div className="grid gap-5">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-3 rounded-xl bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-300"
              >
                <div className="p-2 bg-white/10 rounded-lg mt-1">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-white">{feature.text}</h3>
                  <p className="text-emerald-100 text-sm mt-1">
                    {feature.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-emerald-500/30 pt-6">
            <div className="flex items-center gap-2 text-emerald-200">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((item) => (
                  <div
                    key={item}
                    className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-green-500 border-2 border-emerald-600"
                  ></div>
                ))}
              </div>
              <p className="text-sm font-medium">
                Rejoignez{" "}
                <span className="text-white font-bold">+500 agriculteurs</span>{" "}
                qui optimisent déjà leur exploitation
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Formulaire de connexion */}
      <div className="flex-1 flex flex-col justify-center py-8 px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="mx-auto w-full max-w-md lg:max-w-lg">
          <div className="lg:hidden flex justify-center mb-10">
            <div className="flex items-center gap-3 p-4">
              <div className="p-3 bg-gradient-to-r from-emerald-600 to-green-600 rounded-xl">
                <Leaf className="h-8 w-8 text-white" />
              </div>
              <span className="text-2xl font-bold text-emerald-700 dark:text-emerald-500">
                AgriIntel360
              </span>
            </div>
          </div>

          <div className="bg-white dark:bg-neutral-900 rounded-2xl shadow-2xl border border-neutral-100 dark:border-neutral-800 p-8 lg:p-10 relative overflow-hidden">
            {/* Décoration de fond */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/10 dark:to-green-900/10 rounded-full -translate-y-16 translate-x-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-emerald-50 to-green-50 dark:from-emerald-900/10 dark:to-green-900/10 rounded-full translate-y-12 -translate-x-12"></div>

            <div className="relative z-10">
              <div className="text-center space-y-4 mb-8">
                <div className="flex justify-center">
                  <div className="p-4 bg-gradient-to-r from-emerald-100 to-green-100 dark:from-emerald-900/30 dark:to-green-900/30 rounded-2xl shadow-lg">
                    <Lock className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
                  </div>
                </div>
                <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">
                  Connexion sécurisée
                </h1>
                <p className="text-neutral-600 dark:text-neutral-400 text-sm max-w-xs mx-auto">
                  Accédez à votre tableau de bord agricole intelligent en toute
                  sécurité
                </p>
              </div>

              {/* Option de connexion rapide pour les tests */}
              <div className="mb-6 p-4 rounded-xl border border-amber-200 bg-amber-50 dark:bg-amber-900/20 dark:border-amber-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-1.5 bg-amber-100 dark:bg-amber-800/30 rounded-full">
                    <Zap className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                  </div>
                  <div>
                    <p className="text-amber-700 dark:text-amber-300 text-sm font-medium">
                      Mode démonstration
                    </p>
                    <p className="text-amber-600 dark:text-amber-400 text-xs">
                      Remplir automatiquement pour tester
                    </p>
                  </div>
                </div>
                <Button
                  onClick={handleQuickLogin}
                  variant="outline"
                  className="bg-white dark:bg-amber-900 border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-800 text-xs py-1.5 h-auto"
                >
                  Remplir
                </Button>
              </div>

              {error && (
                <div className="mb-6 p-4 rounded-xl border border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800 flex items-start gap-3 animate-fade-in">
                  <div className="p-1.5 bg-red-100 dark:bg-red-800/30 rounded-full mt-0.5">
                    <ShieldCheck className="h-4 w-4 text-red-600 dark:text-red-400" />
                  </div>
                  <div>
                    <p className="text-red-700 dark:text-red-300 text-sm font-medium">
                      {error}
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={onSubmit} className="space-y-6">
                <div className="space-y-5">
                  <Input
                    label="Nom d'utilisateur ou email"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    autoComplete="username"
                    required
                    placeholder="entrez votre identifiant"
                    disabled={loading}
                    className="rounded-xl"
                  />

                  <div className="relative">
                    <Input
                      label="Mot de passe"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoComplete="current-password"
                      required
                      placeholder="••••••••"
                      disabled={loading}
                      className="rounded-xl pr-12"
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-9 p-1.5 rounded-lg text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded border-neutral-300 text-emerald-600 focus:ring-emerald-500 dark:border-neutral-600"
                      disabled={loading}
                    />
                    Se souvenir de moi
                  </label>

                  <Link
                    to="/forgot-password"
                    className="text-sm text-emerald-600 hover:text-emerald-500 dark:text-emerald-400 dark:hover:text-emerald-300 font-medium transition-colors"
                  >
                    Mot de passe oublié ?
                  </Link>
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition-all duration-200 rounded-xl shadow-lg shadow-emerald-500/20 font-semibold"
                >
                  {loading ? (
                    <div className="flex items-center gap-2">
                      <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Connexion en cours...
                    </div>
                  ) : (
                    "Se connecter"
                  )}
                </Button>
              </form>

              {/* Séparateur */}
              <div className="my-8 flex items-center">
                <div className="flex-1 border-t border-neutral-200 dark:border-neutral-700"></div>
                <span className="px-4 text-sm text-neutral-500 dark:text-neutral-400">
                  Ou continuer avec
                </span>
                <div className="flex-1 border-t border-neutral-200 dark:border-neutral-700"></div>
              </div>

              {/* Boutons SSO */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <button
                  onClick={() => handleSSOLogin("google")}
                  className="flex items-center justify-center gap-2 p-3 border border-neutral-200 dark:border-neutral-700 rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
                  type="button"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                    Google
                  </span>
                </button>

                <button
                  onClick={() => handleSSOLogin("microsoft")}
                  className="flex items-center justify-center gap-2 p-3 border border-neutral-200 dark:border-neutral-700 rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
                  type="button"
                >
                  <LayoutGrid className="w-5 h-5 text-blue-600" />
                  <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                    Microsoft
                  </span>
                </button>

                <button
                  onClick={() => handleSSOLogin("apple")}
                  className="flex items-center justify-center gap-2 p-3 border border-neutral-200 dark:border-neutral-700 rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
                  type="button"
                >
                  <Apple className="w-5 h-5 text-neutral-800 dark:text-neutral-200" />
                  <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                    Apple
                  </span>
                </button>
              </div>

              <div className="text-center">
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  Nouveau sur AgriIntel360 ?{" "}
                  <Link
                    to="/register"
                    className="font-semibold text-emerald-600 hover:text-emerald-500 dark:text-emerald-400 dark:hover:text-emerald-300 transition-colors"
                  >
                    Créer un compte
                  </Link>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              © {new Date().getFullYear()} AgriIntel360. Tous droits réservés.
              <br />
              <a
                href="#"
                className="hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors"
              >
                Politique de confidentialité
              </a>{" "}
              •{" "}
              <a
                href="#"
                className="hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors"
              >
                Conditions d'utilisation
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
