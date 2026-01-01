import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";

export default function Accueil() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const observerRef = useRef<IntersectionObserver | null>(null);
  const submitTimeoutRef = useRef<number | undefined>(undefined);

  // Réinitialiser le statut après 5 secondes
  useEffect(() => {
    if (submitStatus !== "idle") {
      submitTimeoutRef.current = window.setTimeout(() => {
        setSubmitStatus("idle");
        setErrorMessage("");
      }, 5000);
    }
    return () => {
      if (submitTimeoutRef.current) {
        clearTimeout(submitTimeoutRef.current);
      }
    };
  }, [submitStatus]);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleNewsletterSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    // Réinitialiser les états
    setErrorMessage("");
    setSubmitStatus("idle");

    // Validation de l'email
    if (!validateEmail(email)) {
      setErrorMessage("Veuillez entrer une adresse email valide");
      setSubmitStatus("error");
      return;
    }

    // Débuter la soumission
    setIsSubmitting(true);

    try {
      // Simuler un appel API (à remplacer par votre véritable appel API)
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Succès
      setSubmitStatus("success");
      setEmail("");

      // Enregistrer l'email dans le localStorage pour la démo
      const subscribers = JSON.parse(
        localStorage.getItem("newsletter_subscribers") || "[]"
      );
      subscribers.push({ email, date: new Date().toISOString() });
      localStorage.setItem(
        "newsletter_subscribers",
        JSON.stringify(subscribers)
      );
    } catch (err) {
      // Erreur
      console.error("Erreur lors de la soumission:", err);
      setSubmitStatus("error");
      setErrorMessage("Une erreur est survenue. Veuillez réessayer plus tard.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Gestion du scroll avec throttling
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };

    // Observer pour la navigation active
    const sections = document.querySelectorAll("section[id]");

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5, rootMargin: "-20% 0px -20% 0px" }
    );

    sections.forEach((section) => observerRef.current?.observe(section));

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observerRef.current?.disconnect();
    };
  }, []);

  const smoothScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ): void => {
    e.preventDefault();
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
    setIsMenuOpen(false);
  };

  const navItems = [
    { id: "home", label: "Accueil" },
    { id: "features", label: "Fonctionnalités" },
    { id: "demo", label: "Démo" },
    { id: "how-it-works", label: "Comment ça marche" },
    { id: "pricing", label: "Tarifs" },
    { id: "about", label: "À propos" },
    { id: "contact", label: "Contact" },
  ];

  const features = [
    {
      icon: "fas fa-chart-line",
      title: "Analyses de marché",
      desc: "Suivez les tendances des prix, anticipez les fluctuations du marché et prenez des décisions éclairées.",
    },
    {
      icon: "fas fa-cloud-sun",
      title: "Météo intelligente",
      desc: "Recevez des prévisions hyperlocales et des alertes personnalisées pour protéger vos cultures.",
    },
    {
      icon: "fas fa-seedling",
      title: "Santé des cultures",
      desc: "Diagnostiquez les maladies et carences de vos plantes grâce à notre IA de reconnaissance d'images.",
    },
    {
      icon: "fas fa-comments",
      title: "Forum communautaire",
      desc: "Échangez avec d'autres agriculteurs, partagez vos expériences et obtenez des conseils personnalisés.",
    },
    {
      icon: "fas fa-file-alt",
      title: "Politiques agricoles",
      desc: "Simulez l'impact des politiques agricoles sur votre exploitation et identifiez les subventions.",
    },
    {
      icon: "fas fa-mobile-alt",
      title: "Application mobile",
      desc: "Accédez à toutes les fonctionnalités depuis votre smartphone, même hors connexion.",
    },
  ];

  const steps = [
    {
      number: "1",
      title: "Inscription",
      desc: "Créez votre compte et configurez votre exploitation en quelques minutes",
      icon: "fas fa-user-plus",
    },
    {
      number: "2",
      title: "Collecte de données",
      desc: "Importez vos données ou connectez vos capteurs IoT pour une analyse complète",
      icon: "fas fa-database",
    },
    {
      number: "3",
      title: "Analyse IA",
      desc: "Notre intelligence artificielle traite vos données pour générer des insights précieux",
      icon: "fas fa-brain",
    },
    {
      number: "4",
      title: "Recommandations",
      desc: "Recevez des recommandations personnalisées pour optimiser votre exploitation",
      icon: "fas fa-chart-pie",
    },
  ];

  const pricingPlans = [
    {
      icon: "fas fa-seedling",
      title: "Starter",
      desc: "Parfait pour les petites exploitations",
      price: "19€",
      period: "par mois",
      features: [
        "Analyse basique",
        "Prévisions météo 7 jours",
        "Support email",
        "1 exploitation",
      ],
      popular: false,
    },
    {
      icon: "fas fa-tree",
      title: "Pro",
      desc: "Idéal pour les exploitations moyennes",
      price: "49€",
      period: "par mois",
      features: [
        "Analyse avancée",
        "Prévisions météo 14 jours",
        "Support prioritaire",
        "3 exploitations",
        "IA santé des cultures",
      ],
      popular: true,
    },
    {
      icon: "fas fa-tractor",
      title: "Enterprise",
      desc: "Pour les grandes exploitations",
      price: "99€",
      period: "par mois",
      features: [
        "Analyse complète",
        "Prévisions météo 30 jours",
        "Support dédié",
        "Exploitations illimitées",
        "IA avancée",
        "Formation",
      ],
      popular: false,
    },
  ];

  const aboutItems = [
    {
      icon: "fas fa-rocket",
      title: "Notre mission",
      desc: "Révolutionner l'agriculture grâce à l'intelligence artificielle pour une production plus durable et rentable.",
    },
    {
      icon: "fas fa-users",
      title: "Notre équipe",
      desc: "Une équipe passionnée d'agronomes, data scientists et développeurs dédiés à l'innovation agricole.",
    },
    {
      icon: "fas fa-history",
      title: "Notre histoire",
      desc: "Fondée en 2025, Agri-Intel 360 aide déjà plus de 5000 agriculteurs à travers la France.",
    },
  ];

  const contactMethods = [
    {
      icon: "fas fa-envelope",
      title: "Email",
      desc: "contact@agri-intel360.fr",
      link: "mailto:contact@agri-intel360.fr",
    },
    {
      icon: "fas fa-phone",
      title: "Téléphone",
      desc: "+33 1 23 45 67 89",
      link: "tel:+33123456789",
    },
    {
      icon: "fas fa-map-marker-alt",
      title: "Adresse",
      desc: "123 Rue de l'Agriculture, 75000 Paris",
      link: "https://maps.google.com",
    },
  ];

  return (
    <div className="min-h-dvh bg-white dark:bg-neutral-950">
      {/* Header amélioré */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "py-3 bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200/50"
            : "py-4 bg-white/95 backdrop-blur-md"
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link
              to="/"
              className="logo flex items-center gap-3 no-underline group"
              onClick={(e) => smoothScroll(e, "#home")}
            >
              <div className="logo-icon w-12 h-12 bg-gradient-to-br from-green-600 to-green-800 text-white rounded-xl flex items-center justify-center font-bold text-lg shadow-lg transition-transform duration-300 group-hover:scale-105">
                <i className="fas fa-leaf"></i>
              </div>
              <div className="flex flex-col">
                <span className="logo-text text-xl font-bold text-green-700 leading-tight">
                  Agri-Intel 360
                </span>
                <span className="text-xs text-gray-600 font-medium">
                  Agriculture Intelligente
                </span>
              </div>
            </Link>

            {/* Navigation desktop améliorée */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav-link px-4 py-2 rounded-lg font-medium no-underline transition-all duration-300 ${
                    activeSection === item.id
                      ? "text-green-700 bg-green-50 shadow-sm"
                      : "text-gray-700 hover:text-green-700 hover:bg-gray-50"
                  }`}
                  onClick={(e) => smoothScroll(e, `#${item.id}`)}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Boutons d'authentification */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="/demo"
                className="px-6 py-2.5 border border-blue-600 text-blue-600 rounded-lg font-medium no-underline transition-all duration-300 hover:bg-blue-50 hover:shadow-sm hover:border-blue-500"
              >
                Voir la Démo
              </a>
              <Link
                to="/login"
                className="px-6 py-2.5 border border-green-700 text-green-700 rounded-lg font-medium no-underline transition-all duration-300 hover:bg-green-50 hover:shadow-sm hover:border-green-600"
              >
                Connexion
              </Link>
              <Link
                to="/register"
                className="px-6 py-2.5 bg-gradient-to-br from-green-600 to-green-800 text-white rounded-lg font-medium no-underline transition-all duration-300 hover:shadow-lg hover:from-green-700 hover:to-green-900 transform hover:-translate-y-0.5"
              >
                Essai gratuit
              </Link>
            </div>

            {/* Menu mobile */}
            <button
              className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Ouvrir le menu"
            >
              <i className="fas fa-bars text-xl"></i>
            </button>
          </div>
        </div>

        {/* Menu mobile amélioré */}
        {isMenuOpen && (
          <div className="lg:hidden">
            <div
              className="fixed inset-0 bg-black bg-opacity-50 z-50 backdrop-blur-sm"
              onClick={() => setIsMenuOpen(false)}
            />
            <div className="fixed right-0 top-0 bottom-0 w-80 max-w-full bg-white shadow-2xl z-50 transform transition-transform duration-300">
              <div className="p-6 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <div className="logo flex items-center gap-3">
                    <div className="logo-icon w-10 h-10 bg-gradient-to-br from-green-600 to-green-800 text-white rounded-lg flex items-center justify-center font-bold">
                      <i className="fas fa-leaf"></i>
                    </div>
                    <span className="logo-text text-lg font-bold text-green-700">
                      Agri-Intel 360
                    </span>
                  </div>
                  <button
                    className="p-2 rounded-lg text-gray-500 hover:bg-gray-100"
                    onClick={() => setIsMenuOpen(false)}
                    aria-label="Fermer le menu"
                  >
                    <i className="fas fa-times text-xl"></i>
                  </button>
                </div>
              </div>

              <nav className="flex flex-col p-6 space-y-2">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`px-4 py-3 rounded-lg font-medium no-underline transition-all duration-200 ${
                      activeSection === item.id
                        ? "text-green-700 bg-green-50 border-l-4 border-green-700"
                        : "text-gray-700 hover:text-green-700 hover:bg-gray-50"
                    }`}
                    onClick={(e) => smoothScroll(e, `#${item.id}`)}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-200 bg-gray-50">
                <div className="flex flex-col gap-3">
                  <a
                    href="/demo"
                    className="w-full py-3 text-center border border-blue-600 text-blue-600 rounded-lg font-medium no-underline transition-colors hover:bg-blue-50"
                  >
                    Voir la Démo
                  </a>
                  <Link
                    to="/login"
                    className="w-full py-3 text-center border border-green-700 text-green-700 rounded-lg font-medium no-underline transition-colors hover:bg-green-50"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Connexion
                  </Link>
                  <Link
                    to="/register"
                    className="w-full py-3 text-center bg-gradient-to-br from-green-600 to-green-800 text-white rounded-lg font-medium no-underline transition-all duration-300 hover:shadow-lg"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Essai gratuit
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section améliorée */}
      <section
        id="home"
        className="pt-32 pb-20 lg:pt-40 lg:pb-28 relative overflow-hidden bg-gradient-to-br from-green-50 via-white to-blue-50"
      >
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-3 px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                  <i className="fas fa-star"></i>
                  <span>Solution n°1 pour une agriculture intelligente</span>
                </div>

                <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight text-gray-900 text-center">
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-800">
                    AgriIntel-360
                  </span>
                  Les Données au Service de l'Agriculture  
                </h1>

                <p className="text-xl text-gray-600 leading-relaxed">
                  Agri-Intel 360 est la plateforme tout-en-un qui révolutionne
                  la gestion agricole grâce à l'analyse de données avancée, l'IA
                  prédictive et des outils collaboratifs performants.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/register"
                  className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-br from-green-600 to-green-800 text-white rounded-xl font-semibold no-underline transition-all duration-300 hover:shadow-2xl hover:from-green-700 hover:to-green-900 transform hover:-translate-y-1"
                >
                  <span>Commencer gratuitement</span>
                  <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
                </Link>
                <a
                  href="/demo"
                  className="group inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-xl font-semibold no-underline transition-all duration-300 hover:bg-blue-50 hover:border-blue-500"
                >
                  <i className="fas fa-play-circle"></i>
                  <span>Explorer la démo</span>
                </a>
              </div>

              <div className="flex items-center gap-6 pt-8">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full border-2 border-white bg-gradient-to-br from-green-400 to-green-600 shadow-lg"
                    ></div>
                  ))}
                </div>
                <div className="text-sm text-gray-600">
                  <span className="font-semibold text-green-700">5000+</span>{" "}
                  agriculteurs nous font confiance
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://www.agrimaroc.ma/wp-content/uploads/culture_mais.jpg"
                  alt="Dashboard Agri-Intel 360"
                  className="w-full h-auto transition-transform duration-1000 hover:scale-105"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>

              {/* Floating cards */}
              <div className="absolute -top-4 -left-4 bg-white rounded-2xl p-4 shadow-2xl animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <i className="fas fa-chart-bar text-green-600"></i>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">
                      +15%
                    </div>
                    <div className="text-xs text-gray-600">Rendement</div>
                  </div>
                </div>
              </div>

              <div
                className="absolute -bottom-4 -right-4 bg-white rounded-2xl p-4 shadow-2xl animate-float"
                style={{ animationDelay: "2s" }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <i className="fas fa-cloud-sun text-blue-600"></i>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">
                      100%
                    </div>
                    <div className="text-xs text-gray-600">Précis</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section améliorée */}
      <section id="features" className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center max-w-4xl mx-auto mb-16 lg:mb-20">
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold mb-6 text-gray-900">
              Une plateforme complète pour les{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-800">
                agriculteurs modernes
              </span>
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Découvrez toutes les fonctionnalités conçues pour optimiser votre
              exploitation et maximiser vos rendements avec une précision
              inégalée.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:border-green-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-100 to-green-50 text-green-600 flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  <i className={feature.icon}></i>
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-900 group-hover:text-green-700 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="inline-flex items-center gap-2 text-green-600 text-sm font-medium">
                    En savoir plus
                    <i className="fas fa-arrow-right text-xs"></i>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Pages Section */}
      <section
        id="demo"
        className="py-20 lg:py-28 bg-gradient-to-br from-blue-50 via-white to-green-50"
      >
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center max-w-4xl mx-auto mb-16 lg:mb-20">
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold mb-6 text-gray-900">
              Découvrez toutes les pages en{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-800">
                mode démo
              </span>
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Explorez toutes les fonctionnalités de notre plateforme avec des
              données de démonstration.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Main Pages */}
            {[
              {
                path: "/demo/dashboard",
                title: "Dashboard",
                desc: "Vue d'ensemble complète",
                icon: "fas fa-chart-pie",
                color: "blue",
              },
              {
                path: "/demo/analytics",
                title: "Analytics",
                desc: "Analyses avancées des données",
                icon: "fas fa-chart-bar",
                color: "purple",
              },
              {
                path: "/demo/predictions",
                title: "Prédictions IA",
                desc: "Intelligence artificielle",
                icon: "fas fa-brain",
                color: "indigo",
              },
              {
                path: "/demo/community",
                title: "Communauté",
                desc: "Groupes et discussions",
                icon: "fas fa-users",
                color: "green",
              },
              {
                path: "/demo/files",
                title: "Fichiers",
                desc: "Gestion documentaire",
                icon: "fas fa-folder-open",
                color: "orange",
              },
              {
                path: "/demo/notifications",
                title: "Notifications",
                desc: "Alertes temps réel",
                icon: "fas fa-bell",
                color: "red",
              },
              {
                path: "/demo/reports",
                title: "Rapports",
                desc: "Génération de rapports",
                icon: "fas fa-file-chart",
                color: "teal",
              },
              {
                path: "/demo/settings",
                title: "Paramètres",
                desc: "Configuration sécurisée",
                icon: "fas fa-cog",
                color: "gray",
              },
              {
                path: "/demo/alerts",
                title: "Alertes",
                desc: "Système d'alertes",
                icon: "fas fa-exclamation-triangle",
                color: "yellow",
              },
            ].map((page, index) => (
              <Link
                key={index}
                to={page.path}
                className="group bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:border-blue-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl no-underline"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-${page.color}-100 text-${page.color}-600 flex items-center justify-center text-lg mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <i className={page.icon}></i>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900 group-hover:text-blue-700 transition-colors">
                  {page.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {page.desc}
                </p>
                <div className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="inline-flex items-center gap-2 text-blue-600 text-sm font-medium">
                    Explorer en démo
                    <i className="fas fa-arrow-right text-xs"></i>
                  </span>
                </div>
              </Link>
            ))}

            {/* Admin Pages */}
            <div className="md:col-span-2 lg:col-span-3 mt-8">
              <h3 className="text-xl font-semibold mb-6 text-center text-gray-900">
                Pages Administration
                <span className="ml-2 px-2 py-1 bg-red-100 text-red-600 text-xs rounded-full">
                  Admin
                </span>
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    path: "/demo/admin/users",
                    title: "Admin Utilisateurs",
                    desc: "Gestion complète des utilisateurs",
                    icon: "fas fa-users-cog",
                    color: "red",
                  },
                  {
                    path: "/demo/admin/api-keys",
                    title: "Clés API",
                    desc: "Gestion des clés développeur",
                    icon: "fas fa-key",
                    color: "yellow",
                  },
                  {
                    path: "/demo/admin/monitoring",
                    title: "Monitoring",
                    desc: "Surveillance système temps réel",
                    icon: "fas fa-heartbeat",
                    color: "green",
                  },
                ].map((page, index) => (
                  <Link
                    key={index}
                    to={page.path}
                    className="group bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-6 shadow-lg border border-red-100 hover:border-red-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl no-underline"
                  >
                    <div
                      className={`w-12 h-12 rounded-xl bg-${page.color}-100 text-${page.color}-600 flex items-center justify-center text-lg mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <i className={page.icon}></i>
                    </div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-900 group-hover:text-red-700 transition-colors">
                      {page.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {page.desc}
                    </p>
                    <div className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="inline-flex items-center gap-2 text-red-600 text-sm font-medium">
                        Explorer en démo
                        <i className="fas fa-arrow-right text-xs"></i>
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
              <i className="fas fa-info-circle"></i>
              <span>Mode démo - Aucune authentification requise</span>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section améliorée */}
      <section
        id="how-it-works"
        className="py-20 lg:py-28 bg-gradient-to-br from-green-50/50 to-blue-50/50"
      >
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center max-w-4xl mx-auto mb-16 lg:mb-20">
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold mb-6 text-gray-900">
              Comment ça marche en{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-800">
                4 étapes simples
              </span>
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Agri-Intel 360 transforme vos données en insights actionnables
              rapidement et efficacement.
            </p>
          </div>

          <div className="relative">
            {/* Ligne de connexion */}
            <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-green-400 to-green-600 transform -translate-x-1/2 hidden lg:block"></div>

            <div className="grid lg:grid-cols-4 gap-8 relative">
              {steps.map((step, index) => (
                <div key={index} className="relative">
                  <div className="group bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-green-600 to-green-800 text-white flex items-center justify-center text-2xl mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                      <i className={step.icon}></i>
                    </div>
                    <div className="lg:hidden w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center text-sm font-bold mb-4 mx-auto">
                      {step.number}
                    </div>
                    <h3 className="text-xl font-semibold mb-4 text-gray-900">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">{step.desc}</p>
                  </div>

                  {/* Points de connexion pour desktop */}
                  <div className="absolute -right-4 top-1/2 w-4 h-1 bg-green-500 hidden lg:block"></div>
                  <div className="absolute -left-4 top-1/2 w-4 h-1 bg-green-500 hidden lg:block"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section améliorée */}
      <section id="pricing" className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center max-w-4xl mx-auto mb-16 lg:mb-20">
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold mb-6 text-gray-900">
              Des tarifs adaptés à{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-800">
                chaque exploitation
              </span>
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Choisissez l'offre qui correspond le mieux à vos besoins. Essai
              gratuit de 30 jours inclus.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`relative rounded-2xl p-8 shadow-lg border transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
                  plan.popular
                    ? "bg-gradient-to-br from-green-50 to-green-100 border-green-200 scale-105"
                    : "bg-white border-gray-100"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-green-600 to-green-800 text-white px-6 py-1 rounded-full text-sm font-semibold">
                      Populaire
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-600 to-green-800 text-white flex items-center justify-center text-2xl mb-4 mx-auto">
                    <i className={plan.icon}></i>
                  </div>
                  <h3 className="text-2xl font-bold mb-2 text-gray-900">
                    {plan.title}
                  </h3>
                  <p className="text-gray-600">{plan.desc}</p>
                </div>

                <div className="text-center mb-8">
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="text-4xl lg:text-5xl font-bold text-gray-900">
                      {plan.price}
                    </span>
                    <span className="text-gray-600">{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <i className="fas fa-check text-green-600"></i>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/register"
                  className={`w-full py-3 px-6 rounded-lg font-semibold no-underline text-center transition-all duration-300 ${
                    plan.popular
                      ? "bg-gradient-to-br from-green-600 to-green-800 text-white hover:shadow-lg hover:from-green-700 hover:to-green-900"
                      : "border-2 border-green-700 text-green-700 hover:bg-green-50"
                  }`}
                >
                  {plan.popular ? "Commencer l'essai" : "Choisir ce plan"}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section améliorée */}
      <section
        id="about"
        className="py-20 lg:py-28 bg-gradient-to-br from-gray-50 to-white"
      >
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center max-w-4xl mx-auto mb-16 lg:mb-20">
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold mb-6 text-gray-900">
              À propos de{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-800">
                Agri-Intel 360
              </span>
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Découvrez l'équipe passionnée et la vision derrière la révolution
              agricole intelligente.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {aboutItems.map((item, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-100 to-green-50 text-green-600 flex items-center justify-center text-2xl mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                  <i className={item.icon}></i>
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-900">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Statistiques */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-16 max-w-4xl mx-auto">
            {[
              { number: "5000+", label: "Agriculteurs" },
              { number: "15%", label: "Rendement moyen" },
              { number: "24/7", label: "Support" },
              { number: "99.9%", label: "Disponibilité" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-green-700 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section améliorée */}
      <section id="contact" className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center max-w-4xl mx-auto mb-16 lg:mb-20">
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold mb-6 text-gray-900">
              Contactez-nous
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Nous sommes à votre écoute pour toutes vos questions et demandes.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
            {contactMethods.map((contact, index) => (
              <a
                key={index}
                href={contact.link}
                className="group bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-green-200 no-underline"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-100 to-green-50 text-green-600 flex items-center justify-center text-2xl mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                  <i className={contact.icon}></i>
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-900">
                  {contact.title}
                </h3>
                <p className="text-gray-600 leading-relaxed group-hover:text-green-700 transition-colors">
                  {contact.desc}
                </p>
              </a>
            ))}
          </div>

          {/* Formulaire de contact simplifié */}
          <div className="max-w-2xl mx-auto bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold mb-6 text-center text-gray-900">
              Envoyez-nous un message
            </h3>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-colors"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-br from-green-600 to-green-800 text-white rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:from-green-700 hover:to-green-900"
              >
                Envoyer le message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* CTA Section améliorée */}
      <section className="py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-600 to-green-900"></div>
        <div className="absolute inset-0 bg-pattern opacity-10"></div>

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold mb-6">
              Prêt à révolutionner votre exploitation agricole ?
            </h2>
            <p className="text-xl opacity-90 mb-8 leading-relaxed">
              Rejoignez des milliers d'agriculteurs qui utilisent déjà
              Agri-Intel 360 pour optimiser leurs rendements et maximiser leurs
              profits.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-green-700 rounded-xl font-semibold no-underline transition-all duration-300 hover:shadow-2xl hover:bg-gray-50 transform hover:-translate-y-1"
              >
                <span>Commencer gratuitement</span>
                <i className="fas fa-arrow-right"></i>
              </Link>

              <a
                href="/demo"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-white text-white rounded-xl font-semibold no-underline transition-all duration-300 hover:bg-white/10"
              >
                <i className="fas fa-eye"></i>
                <span>Explorer la démo</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-white text-white rounded-xl font-semibold no-underline transition-all duration-300 hover:bg-white/10"
                onClick={(e) => smoothScroll(e, "#contact")}
              >
                <i className="fas fa-calendar"></i>
                <span>Démarrer une démo</span>
              </a>
            </div>

            <div className="mt-8 text-sm opacity-80">
              <i className="fas fa-shield-alt mr-2"></i>
              Essai gratuit de 30 jours • Aucune carte de crédit requise
            </div>
          </div>
        </div>
      </section>

      {/* Footer amélioré et optimisé */}
      <footer className="bg-gray-900 text-white relative overflow-hidden mt-0">
        {/* Fond décoratif */}
        <div className="absolute inset-0 bg-grid-white opacity-5"></div>
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-600 to-green-800"></div>

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          {/* Section principale */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-10 lg:gap-14 py-16 lg:py-20">
            {/* Logo & description */}
            <div className="lg:col-span-2 xl:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-green-800 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md">
                  <i className="fas fa-leaf"></i>
                </div>
                <div>
                  <span className="text-2xl font-bold block">
                    Agri-Intel 360
                  </span>
                  <span className="text-green-400 text-sm font-medium">
                    Agriculture Intelligente
                  </span>
                </div>
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed text-lg">
                La plateforme d'intelligence agricole qui transforme vos données
                en décisions rentables grâce à l'IA.
              </p>
              {/* Réseaux sociaux */}
              <div className="flex gap-3">
                {[
                  {
                    platform: "facebook-f",
                    color: "hover:bg-blue-600",
                    url: "#",
                  },
                  { platform: "twitter", color: "hover:bg-blue-400", url: "#" },
                  {
                    platform: "instagram",
                    color: "hover:bg-pink-600",
                    url: "#",
                  },
                  {
                    platform: "linkedin-in",
                    color: "hover:bg-blue-700",
                    url: "#",
                  },
                  { platform: "youtube", color: "hover:bg-red-600", url: "#" },
                ].map((item) => (
                  <a
                    key={item.platform}
                    href={item.url}
                    className={`w-12 h-12 rounded-xl bg-white/10 text-white flex items-center justify-center transition-all duration-300 ${item.color} hover:-translate-y-1 hover:shadow-lg`}
                    aria-label={`Suivez-nous sur ${item.platform}`}
                  >
                    <i className={`fab fa-${item.platform} text-lg`}></i>
                  </a>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h3 className="text-xl font-semibold mb-6 relative pb-3 after:absolute after:bottom-0 after:left-0 after:w-12 after:h-1 after:bg-gradient-to-r after:from-green-600 after:to-green-800">
                Navigation
              </h3>
              <ul className="space-y-3">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="flex items-center gap-2 text-gray-300 transition-all duration-300 hover:text-white hover:pl-3 group"
                      onClick={(e) => smoothScroll(e, `#${item.id}`)}
                    >
                      <i className="fas fa-chevron-right text-green-600 text-xs opacity-0 group-hover:opacity-100 transition-opacity"></i>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-xl font-semibold mb-6 relative pb-3 after:absolute after:bottom-0 after:left-0 after:w-12 after:h-1 after:bg-gradient-to-r after:from-green-600 after:to-green-800">
                Support
              </h3>
              <ul className="space-y-3">
                {[
                  { label: "Centre d'aide", icon: "fa-life-ring", url: "#" },
                  { label: "Documentation", icon: "fa-book", url: "#" },
                  { label: "Tutoriels vidéo", icon: "fa-video", url: "#" },
                  { label: "Forum communauté", icon: "fa-comments", url: "#" },
                  {
                    label: "Contact support",
                    icon: "fa-headset",
                    url: "#contact",
                  },
                ].map((link, i) => (
                  <li key={i}>
                    <a
                      href={link.url}
                      className="flex items-center gap-3 text-gray-300 transition-all duration-300 hover:text-white hover:pl-3 group"
                      onClick={
                        link.url === "#contact"
                          ? (e) => smoothScroll(e, link.url)
                          : undefined
                      }
                    >
                      <i
                        className={`fas ${link.icon} text-green-600 w-4 text-center`}
                      ></i>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div className="lg:col-span-2 xl:col-span-1">
              <h3 className="text-xl font-semibold mb-6 relative pb-3 after:absolute after:bottom-0 after:left-0 after:w-12 after:h-1 after:bg-gradient-to-r after:from-green-600 after:to-green-800">
                Restez informé
              </h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Recevez les dernières actualités agricoles, conseils experts et
                offres exclusives directement dans votre boîte mail.
              </p>
              <form onSubmit={handleNewsletterSubmit} className="space-y-4">
                <div className="relative">
                  <input
                    type="email"
                    placeholder="Votre adresse email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full py-4 px-6 pl-12 rounded-xl border 
                ${
                  submitStatus === "error"
                    ? "border-red-400 bg-red-900/10"
                    : "border-gray-600 bg-gray-800"
                } 
                ${
                  submitStatus === "success"
                    ? "border-green-400 bg-green-900/10"
                    : ""
                } 
                text-white placeholder-gray-400 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-300`}
                    disabled={isSubmitting}
                    required
                  />
                  <i className="fas fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>

                  {/* Loader & feedback */}
                  {isSubmitting && (
                    <div className="absolute right-4 top-1/2 -translate-y-1/2">
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-green-500 border-t-transparent"></div>
                    </div>
                  )}
                  {submitStatus === "success" && (
                    <i className="fas fa-check-circle absolute right-4 top-1/2 -translate-y-1/2 text-green-500 animate-bounce-once"></i>
                  )}
                  {submitStatus === "error" && (
                    <i className="fas fa-exclamation-circle absolute right-4 top-1/2 -translate-y-1/2 text-red-500 animate-shake"></i>
                  )}
                </div>

                {errorMessage && (
                  <div className="mt-2 text-red-400 text-sm flex items-center gap-2 animate-fade-in">
                    <i className="fas fa-exclamation-triangle"></i>
                    <span>{errorMessage}</span>
                  </div>
                )}
                {submitStatus === "success" && (
                  <div className="mt-2 text-green-400 text-sm flex items-center gap-2 animate-fade-in">
                    <i className="fas fa-check-circle"></i>
                    <span>Merci ! Vous recevrez bientôt nos actualités.</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2
              ${
                isSubmitting
                  ? "bg-gray-600 cursor-not-allowed"
                  : "bg-gradient-to-r from-green-600 to-green-800 hover:from-green-700 hover:to-green-900 hover:shadow-lg hover:-translate-y-0.5"
              }`}
                >
                  {isSubmitting ? (
                    <span>Inscription en cours...</span>
                  ) : (
                    <>
                      <i className="fas fa-paper-plane"></i>
                      <span>S'abonner à la newsletter</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Bas de page */}
          <div className="pt-8 border-t border-gray-700">
            <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
              {/* Légales */}
              <div className="flex flex-col sm:flex-row items-center gap-4 text-gray-400 text-sm">
                <span>&copy; 2024 Agri-Intel 360. Tous droits réservés.</span>
                <div className="hidden sm:block w-px h-4 bg-gray-600"></div>
                <div className="flex gap-4">
                  <a href="#" className="hover:text-white transition-colors">
                    Mentions légales
                  </a>
                  <a href="#" className="hover:text-white transition-colors">
                    Politique de confidentialité
                  </a>
                  <a href="#" className="hover:text-white transition-colors">
                    CGU
                  </a>
                </div>
              </div>

              {/* Confiance */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <i className="fas fa-check-circle text-green-600"></i>
                  <span>Service certifié</span>
                </div>
                <div className="w-px h-4 bg-gray-600"></div>
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <i className="fas fa-lock text-green-600"></i>
                  <span>Paiement sécurisé</span>
                </div>
              </div>

              {/* Retour haut */}
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-gray-300 rounded-lg hover:bg-gray-700 hover:text-white transition-all duration-300 group"
                aria-label="Retour en haut"
              >
                <i className="fas fa-arrow-up group-hover:-translate-y-0.5 transition-transform"></i>
                Haut de page
              </button>
            </div>

            <div className="mt-6 text-center">
              <p className="text-gray-500 text-sm">
                🌱 Rejoignez la révolution agricole intelligente avec plus de 5
                000 agriculteurs déjà satisfaits.
              </p>
            </div>
          </div>
        </div>

        {/* Style custom */}
        <style>{`
          .bg-grid-white {
            background-image: linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px);
            background-size: 50px 50px;
          }
          .footer-links a:hover { transform: translateX(4px); }
          @media (max-width: 768px) { .social-links { justify-content: center; } }
          @media (prefers-reduced-motion: reduce) {
            .footer-links a, .social-link { transition: none; }
          }
          @keyframes bounce-once {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.2); }
          }
          .animate-bounce-once {
            animation: bounce-once 0.5s ease-in-out;
          }
          @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
          }
          .animate-shake {
            animation: shake 0.5s ease-in-out;
          }
          @keyframes fade-in {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in {
            animation: fade-in 0.3s ease-out;
          }
        `}</style>
      </footer>

      {/* Floating Chatbot Button */}
      <Link
        to="/chatbot"
        className="fixed bottom-6 right-6 z-50 group"
        title="Ouvrir le chatbot IA"
      >
        <div className="relative">
          {/* Pulsing effect */}
          <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-20 group-hover:opacity-30"></div>

          {/* Main button */}
          <div className="relative w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 rounded-2xl flex items-center justify-center shadow-2xl shadow-green-500/25 transition-all duration-300 group-hover:scale-110 group-hover:shadow-green-500/40 group-hover:rounded-3xl">
            <i className="fas fa-robot text-white text-xl group-hover:scale-110 transition-transform"></i>

            {/* Notification badge */}
            <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-br from-amber-400 to-amber-500 rounded-full flex items-center justify-center text-xs text-white font-bold shadow-lg">
              <i className="fas fa-sparkles text-xs"></i>
            </div>
          </div>

          {/* Tooltip */}
          <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-2 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 text-xs font-medium rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-xl">
            Assistant IA AgriIntel
            <div className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-neutral-900 dark:border-l-neutral-100"></div>
          </div>
        </div>
      </Link>
    </div>
  );
}
