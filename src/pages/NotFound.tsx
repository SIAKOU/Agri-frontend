import { Link } from "react-router-dom";
import {
  Home,
  ArrowLeft,
  Search,
  AlertTriangle,
  Navigation,
  Ghost,
} from "lucide-react";
import "./not-found.css";

export default function NotFoundPage() {
  return (
    <div className="min-h-dvh bg-gradient-to-br from-slate-50 via-amber-50/20 to-rose-50/30 dark:from-neutral-900 dark:via-amber-900/5 dark:to-rose-900/10 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Carte principale */}
        <div className="bg-white/80 dark:bg-neutral-900/95 backdrop-blur-sm rounded-3xl shadow-2xl border border-neutral-200/60 dark:border-neutral-800 overflow-hidden">
          {/* En-tête avec dégradé */}
          <div className="relative bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 p-8 text-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
            <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3" />

            <div className="relative z-10">
              <div className="inline-flex p-4 bg-white/20 rounded-3xl backdrop-blur-sm mb-6 shadow-lg">
                <div className="relative">
                  <AlertTriangle className="h-12 w-12 text-white" />
                  <div className="absolute -inset-1 bg-white/30 rounded-full blur-sm" />
                </div>
              </div>
              <h1 className="text-4xl font-black text-white mb-4 tracking-tight">
                404
              </h1>
              <p className="text-amber-100/90 text-lg font-medium">
                Page introuvable
              </p>
            </div>
          </div>

          <div className="p-8 md:p-12">
            {/* Illustration et message principal */}
            <div className="text-center mb-8">
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <div className="p-6 bg-amber-100 dark:bg-amber-900/30 rounded-2xl shadow-lg">
                    <Ghost className="h-16 w-16 text-amber-600 dark:text-amber-400" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-rose-500 rounded-full animate-pulse" />
                  <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-orange-500 rounded-full animate-ping" />
                </div>
              </div>

              <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 dark:text-white mb-4">
                Oups ! Cette page s'est envolée
              </h2>
              <p className="text-neutral-600 dark:text-neutral-400 text-lg leading-relaxed max-w-md mx-auto">
                La page que vous recherchez semble avoir disparu dans les
                méandres du numérique. Elle a peut-être été déplacée ou n'existe
                simplement plus.
              </p>
            </div>

            {/* Suggestions de résolution */}
            <div className="bg-neutral-50/80 dark:bg-neutral-800/50 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-neutral-200/60 dark:border-neutral-700/50">
              <h3 className="font-semibold text-neutral-900 dark:text-white mb-4 flex items-center justify-center gap-2">
                <Search className="h-5 w-5 text-amber-600" />
                Que pouvons-nous faire ?
              </h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-white/60 dark:bg-neutral-700/30">
                  <div className="p-2 bg-blue-100 dark:bg-blue-800/30 rounded-lg flex-shrink-0">
                    <Navigation className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="font-medium text-neutral-900 dark:text-white mb-1">
                      Vérifiez l'URL
                    </p>
                    <p className="text-neutral-600 dark:text-neutral-400 text-xs">
                      Assurez-vous que l'adresse est correctement orthographiée
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-xl bg-white/60 dark:bg-neutral-700/30">
                  <div className="p-2 bg-emerald-100 dark:bg-emerald-800/30 rounded-lg flex-shrink-0">
                    <Home className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div>
                    <p className="font-medium text-neutral-900 dark:text-white mb-1">
                      Retour à l'accueil
                    </p>
                    <p className="text-neutral-600 dark:text-neutral-400 text-xs">
                      Retournez à la page principale et naviguez depuis là
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions principales */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/"
                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <Home className="h-5 w-5" />
                Retour à l'accueil
              </Link>

              <button
                onClick={() => window.history.back()}
                className="inline-flex items-center gap-3 px-8 py-4 border-2 border-neutral-300 dark:border-neutral-600 hover:border-neutral-400 dark:hover:border-neutral-500 text-neutral-700 dark:text-neutral-300 font-semibold rounded-2xl backdrop-blur-sm transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <ArrowLeft className="h-5 w-5" />
                Page précédente
              </button>
            </div>

            {/* Informations supplémentaires */}
            <div className="mt-8 pt-6 border-t border-neutral-200/60 dark:border-neutral-700/50">
              <div className="text-center">
                <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-3">
                  Vous pensez qu'il s'agit d'une erreur ?
                </p>
                <div className="flex flex-wrap justify-center gap-4 text-xs">
                  <a
                    href="/contact"
                    className="text-amber-600 hover:text-amber-500 dark:text-amber-400 dark:hover:text-amber-300 font-medium transition-colors"
                  >
                    📞 Contactez le support
                  </a>
                  <a
                    href="/help"
                    className="text-amber-600 hover:text-amber-500 dark:text-amber-400 dark:hover:text-amber-300 font-medium transition-colors"
                  >
                    ❓ Centre d'aide
                  </a>
                  <a
                    href="/sitemap"
                    className="text-amber-600 hover:text-amber-500 dark:text-amber-400 dark:hover:text-amber-300 font-medium transition-colors"
                  >
                    🗺️ Plan du site
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Éléments décoratifs */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 text-xs text-neutral-400 dark:text-neutral-500">
            <span>Code d'erreur : 404</span>
            <span>•</span>
            <span>Not Found</span>
            <span>•</span>
            <span>Page Not Found</span>
          </div>
        </div>

        {/* Animation de fond */}
        <div className="fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/4 w-96 h-96 bg-amber-200/20 dark:bg-amber-600/10 rounded-full blur-3xl animate-float" />
          <div className="absolute -bottom-1/2 -left-1/4 w-96 h-96 bg-rose-200/20 dark:bg-rose-600/10 rounded-full blur-3xl animate-float-delayed" />
        </div>
      </div>
    </div>
  );
}
