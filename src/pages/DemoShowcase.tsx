import { Link } from "react-router-dom";
import {
  BarChart3,
  Users,
  Bell,
  TrendingUp,
  MessageCircle,
  Settings,
  Key,
  Activity,
  FolderOpen,
  FileText,
  Home,
  Sparkles,
  Rocket,
  CheckCircle2,
  Clock,
  Zap,
  Cpu,
  Brain,
  Database,
  Search,
  Grid,
  List,
  Play,
  Leaf,
  ChevronRight,
  ChevronDown,
  Menu,
  X,
  Moon,
  Sun,
  Download,
  Upload,
  MapPin,
} from "lucide-react";
import { useState, useEffect } from "react";

export default function DemoShowcase() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState<"all" | "working" | "fixing">("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  // Toggle dark mode class on body
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleCardExpansion = (id: string) => {
    setExpandedCards(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const workingPages = [
    {
      id: "dashboard",
      title: "Dashboard Intelligent",
      description:
        "Vue d'ensemble complète avec métriques en temps réel, graphiques interactifs et indicateurs de performance",
      path: "/demo/dashboard",
      icon: Home,
      color: "from-blue-500 to-cyan-500",
      status: "working",
      tags: ["Temps réel", "Analytics", "Performance"],
      progress: 100,
      features: [
        "Métriques live",
        "Graphiques interactifs",
        "Alertes intelligentes",
        "Widgets personnalisables",
        "Export de données",
        "Notifications en temps réel"
      ],
      technologies: ["React", "D3.js", "WebSocket", "Tailwind CSS"],
      previewImage: "/images/dashboard-preview.jpg"
    },
    {
      id: "analytics",
      title: "Analytics Avancées",
      description:
        "Analyses prédictives et statistiques détaillées avec visualisations 3D et rapports automatisés",
      path: "/demo/analytics",
      icon: BarChart3,
      color: "from-purple-500 to-pink-500",
      status: "working",
      tags: ["Prédictif", "3D", "Rapports"],
      progress: 100,
      features: [
        "Analyses prédictives",
        "Visualisations 3D",
        "Export automatique",
        "Comparaisons historiques",
        "Modèles personnalisés",
        "Alertes automatiques"
      ],
      technologies: ["TensorFlow.js", "Three.js", "Chart.js", "Python"],
      previewImage: "/images/analytics-preview.jpg"
    },
    {
      id: "predictions",
      title: "Prédictions IA Agricole",
      description:
        "Machine learning avancé pour les prévisions de récolte, optimisation des rendements et détection précoce",
      path: "/demo/predictions",
      icon: TrendingUp,
      color: "from-green-500 to-emerald-500",
      status: "working",
      tags: ["Machine Learning", "IA", "Optimisation"],
      progress: 100,
      features: [
        "Prévisions récoltes",
        "Optimisation rendements",
        "Détection précoce",
        "Recommandations personnalisées",
        "Scénarios de simulation",
        "Intégration météo"
      ],
      technologies: ["Python", "Scikit-learn", "Pandas", "NumPy"],
      previewImage: "/images/predictions-preview.jpg"
    },
    {
      id: "chatbot",
      title: "Chatbot Expert Agricole",
      description:
        "Assistant IA conversationnel spécialisé avec support multilingue et intégration connaissances",
      path: "/chatbot",
      icon: MessageCircle,
      color: "from-indigo-500 to-blue-500",
      status: "working",
      tags: ["Conversationnel", "Expertise", "Multilingue"],
      progress: 100,
      features: [
        "Support expert",
        "Multilingue",
        "Connaissances intégrées",
        "Contexte conversationnel",
        "Intégration documents",
        "Historique des conversations"
      ],
      technologies: ["NLP", "Transformers", "DialogFlow", "Node.js"],
      previewImage: "/images/chatbot-preview.jpg"
    },
    {
      id: "settings",
      title: "Paramètres & Sécurité",
      description:
        "Configuration avancée du système avec gestion des permissions et sécurité renforcée",
      path: "/demo/settings",
      icon: Settings,
      color: "from-gray-600 to-slate-600",
      status: "working",
      tags: ["Configuration", "Sécurité", "Permissions"],
      progress: 100,
      features: [
        "Gestion permissions",
        "Sécurité avancée",
        "Backup automatique",
        "Audit trail",
        "Authentification 2FA",
        "Contrôle d'accès"
      ],
      technologies: ["OAuth2", "JWT", "Encryption", "Firewall"],
      previewImage: "/images/settings-preview.jpg"
    },
    {
      id: "api-keys",
      title: "Gestion des Clés API",
      description:
        "Console développeur avec monitoring usage et sécurité renforcée",
      path: "/demo/admin/api-keys",
      icon: Key,
      color: "from-amber-500 to-yellow-500",
      status: "working",
      tags: ["Développeur", "Monitoring", "Sécurité"],
      progress: 100,
      features: [
        "Console développeur",
        "Monitoring usage",
        "Sécurité API",
        "Limites de requêtes",
        "Logs d'accès",
        "Documentation interactive"
      ],
      technologies: ["REST API", "GraphQL", "Rate Limiting", "Swagger"],
      previewImage: "/images/api-keys-preview.jpg"
    },
    {
      id: "monitoring",
      title: "Monitoring Système Temps Réel",
      description:
        "Surveillance complète des performances avec alertes prédictives et métriques détaillées",
      path: "/demo/admin/monitoring",
      icon: Activity,
      color: "from-emerald-500 to-green-500",
      status: "working",
      tags: ["Monitoring", "Performance", "Alertes"],
      progress: 100,
      features: [
        "Surveillance complète",
        "Alertes prédictives",
        "Métriques détaillées",
        "Tableaux de bord",
        "Historique des performances",
        "Notifications critiques"
      ],
      technologies: ["Prometheus", "Grafana", "WebSockets", "Microservices"],
      previewImage: "/images/monitoring-preview.jpg"
    },
    {
      id: "data-import",
      title: "Importation de Données",
      description:
        "Interface d'import CSV, Excel, JSON avec prévisualisation et mapping des colonnes",
      path: "/demo/tools/import",
      icon: Download,
      color: "from-blue-500 to-cyan-500",
      status: "working",
      tags: ["Import", "CSV", "Excel", "JSON"],
      progress: 100,
      features: [
        "Import multi-formats",
        "Prévisualisation données",
        "Mapping colonnes",
        "Validation",
        "Logs d'import",
        "Historique"
      ],
      technologies: ["File Processing", "Data Validation", "React", "TypeScript"],
      previewImage: "/images/data-import-preview.jpg"
    },
    {
      id: "data-export",
      title: "Exportation de Données",
      description:
        "Export de données dans plusieurs formats avec filtres et champs personnalisés",
      path: "/demo/tools/export",
      icon: Upload,
      color: "from-green-500 to-emerald-500",
      status: "working",
      tags: ["Export", "CSV", "Excel", "PDF"],
      progress: 100,
      features: [
        "Formats multiples",
        "Filtres personnalisés",
        "Champs sélectionnables",
        "Historique exports",
        "Templates",
        "Planification"
      ],
      technologies: ["File Export", "Data Processing", "React", "TypeScript"],
      previewImage: "/images/data-export-preview.jpg"
    },
    {
      id: "workflows",
      title: "Workflows Automatisés",
      description:
        "Création de workflows automatisés avec déclencheurs, actions et conditions",
      path: "/demo/tools/workflows",
      icon: Zap,
      color: "from-purple-500 to-pink-500",
      status: "working",
      tags: ["Automatisation", "Workflow", "IA"],
      progress: 100,
      features: [
        "Création visuelle",
        "Déclencheurs",
        "Actions",
        "Conditions",
        "Monitoring",
        "Historique exécution"
      ],
      technologies: ["Workflow Engine", "React", "D3.js", "TypeScript"],
      previewImage: "/images/workflows-preview.jpg"
    },
    {
      id: "system-config",
      title: "Configuration Système",
      description:
        "Paramètres globaux, sécurité, backups et intégrations système",
      path: "/demo/admin/system",
      icon: Cpu,
      color: "from-amber-500 to-orange-500",
      status: "working",
      tags: ["Configuration", "Sécurité", "Backups"],
      progress: 100,
      features: [
        "Paramètres globaux",
        "Sécurité",
        "Backups",
        "Intégrations",
        "Gestion environnements",
        "Redémarrage système"
      ],
      technologies: ["System Admin", "Configuration", "React", "TypeScript"],
      previewImage: "/images/system-config-preview.jpg"
    },
    {
      id: "websocket-test",
      title: "Test WebSocket",
      description:
        "Page de test pour vérifier le fonctionnement des connexions WebSocket en temps réel",
      path: "/demo/websocket-test",
      icon: Activity,
      color: "from-emerald-500 to-green-500",
      status: "working",
      tags: ["WebSocket", "Temps réel", "Test"],
      progress: 100,
      features: [
        "Connexion WebSocket",
        "Envoi de messages",
        "Réception de données",
        "Test de connectivité",
        "Diagnostic",
        "Monitoring"
      ],
      technologies: ["WebSockets", "Real-time", "React", "TypeScript"],
      previewImage: "/images/websocket-preview.jpg"
    },
    {
      id: "geolocation",
      title: "Géolocalisation Interactive",
      description:
        "Cartographie interactive avec géocodage, marqueurs et calcul de distances",
      path: "/demo/geolocation",
      icon: MapPin,
      color: "from-green-500 to-emerald-500",
      status: "working",
      tags: ["Cartographie", "Géolocalisation", "OpenStreetMap"],
      progress: 100,
      features: [
        "Cartes interactives",
        "Géocodage d'adresses",
        "Marqueurs personnalisés",
        "Calcul de distances",
        "Géolocalisation utilisateur",
        "Recherche d'emplacements"
      ],
      technologies: ["Leaflet.js", "OpenStreetMap", "React", "Geolocation API"],
      previewImage: "/images/geolocation-preview.svg"
    },
  ];

  const upcomingPages = [
    {
      id: "admin-users",
      title: "Administration Utilisateurs",
      description:
        "Gestion complète des utilisateurs avec rôles avancés et audit des activités",
      path: "/demo/admin/users",
      icon: Users,
      color: "from-red-500 to-orange-500",
      status: "fixing",
      tags: ["Gestion", "Rôles", "Audit"],
      progress: 85,
      features: [
        "Rôles avancés",
        "Audit activités",
        "Workflows",
        "Permissions granulaires",
        "Groupes d'utilisateurs",
        "Import/Export"
      ],
      technologies: ["RBAC", "LDAP", "Active Directory", "SSO"],
      previewImage: "/images/admin-users-preview.jpg"
    },
    {
      id: "community",
      title: "Communauté Agricole",
      description:
        "Plateforme collaborative avec groupes de discussion et partage d'expertise",
      path: "/demo/community",
      icon: Users,
      color: "from-orange-500 to-amber-500",
      status: "fixing",
      tags: ["Collaboration", "Réseau", "Expertise"],
      progress: 70,
      features: [
        "Groupes discussion",
        "Partage expertises",
        "Réseau social",
        "Événements agricoles",
        "Marketplace locale",
        "Blog communautaire"
      ],
      technologies: ["WebSockets", "Real-time", "Social Features", "Gamification"],
      previewImage: "/images/community-preview.jpg"
    },
    {
      id: "files",
      title: "Gestion de Fichiers Intelligente",
      description:
        "Système de stockage cloud avec IA de classification et recherche sémantique",
      path: "/demo/files",
      icon: FolderOpen,
      color: "from-yellow-500 to-amber-500",
      status: "fixing",
      tags: ["Cloud", "IA", "Recherche"],
      progress: 60,
      features: [
        "Classification IA",
        "Recherche sémantique",
        "Versioning",
        "Partage sécurisé",
        "Synchronisation",
        "Compression intelligente"
      ],
      technologies: ["Cloud Storage", "NLP", "Computer Vision", "AI Classification"],
      previewImage: "/images/files-preview.jpg"
    },
    {
      id: "notifications",
      title: "Système de Notifications",
      description:
        "Alertes temps réel multi-canaux avec personnalisation et historique",
      path: "/demo/notifications",
      icon: Bell,
      color: "from-pink-500 to-rose-500",
      status: "fixing",
      tags: ["Temps réel", "Multi-canaux", "Personnalisation"],
      progress: 75,
      features: [
        "Alertes temps réel",
        "Multi-canaux",
        "Historique",
        "Personnalisation avancée",
        "Planification",
        "Priorités"
      ],
      technologies: ["Push Notifications", "SMS", "Email", "Webhooks"],
      previewImage: "/images/notifications-preview.jpg"
    },
    {
      id: "reports",
      title: "Générateur de Rapports",
      description:
        "Création automatique de rapports détaillés avec export multiples et templates",
      path: "/demo/reports",
      icon: FileText,
      color: "from-teal-500 to-cyan-500",
      status: "fixing",
      tags: ["Automatisation", "Export", "Templates"],
      progress: 65,
      features: [
        "Génération auto",
        "Export multiples",
        "Templates",
        "Programmation",
        "Design personnalisé",
        "Intégration données"
      ],
      technologies: ["PDF Generator", "Excel Export", "Templates", "Automation"],
      previewImage: "/images/reports-preview.jpg"
    },
  ];

  const allPages = [...workingPages, ...upcomingPages];

  const filteredPages = allPages.filter((page) => {
    const matchesSearch =
      page.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      page.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      page.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase())
      );

    const matchesFilter =
      filter === "all" ||
      (filter === "working" && page.status === "working") ||
      (filter === "fixing" && page.status === "fixing");

    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: allPages.length,
    working: workingPages.length,
    fixing: upcomingPages.filter((p) => p.status === "fixing").length,
    progress: Math.round((workingPages.length / allPages.length) * 100),
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-emerald-50/20 dark:from-neutral-900 dark:via-blue-900/10 dark:to-emerald-900/10">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-lg border-b border-neutral-200 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center">
                <Leaf className="h-8 w-8 text-green-600 dark:text-green-400" />
                <span className="ml-2 text-xl font-bold text-neutral-900 dark:text-white">AgriIntel</span>
              </div>
              <nav className="hidden md:block ml-10">
                <div className="flex space-x-4">
                  <Link to="/" className="px-3 py-2 rounded-md text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800">
                    Accueil
                  </Link>
                  <Link to="/demo" className="px-3 py-2 rounded-md text-sm font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
                    Démo
                  </Link>
                  <Link to="/features" className="px-3 py-2 rounded-md text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800">
                    Fonctionnalités
                  </Link>
                  <Link to="/pricing" className="px-3 py-2 rounded-md text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800">
                    Tarifs
                  </Link>
                </div>
              </nav>
            </div>
            <div className="flex items-center">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-full text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800"
              >
                {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden ml-2 p-2 rounded-md text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link to="/" className="block px-3 py-2 rounded-md text-base font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800">
                Accueil
              </Link>
              <Link to="/demo" className="block px-3 py-2 rounded-md text-base font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
                Démo
              </Link>
              <Link to="/features" className="block px-3 py-2 rounded-md text-base font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800">
                Fonctionnalités
              </Link>
              <Link to="/pricing" className="block px-3 py-2 rounded-md text-base font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800">
                Tarifs
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/10" />
        <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3" />

        <div className="relative max-w-7xl mx-auto px-4 py-24 sm:py-32">
          <div className="text-center">
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/20 backdrop-blur-sm rounded-2xl border border-white/30 mb-6">
              <Sparkles className="h-5 w-5" />
              <span className="font-semibold">Démo Interactive</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black mb-6 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
              AgriIntel 360°
            </h1>
            <p className="text-xl md:text-2xl text-blue-100/90 max-w-4xl mx-auto leading-relaxed mb-10">
              Explorez la plateforme d'intelligence agricole la plus avancée.
              <span className="block font-semibold mt-2">
                Fonctionnalités IA, analytics temps réel et prédictions intelligentes.
              </span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-blue-600 font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 no-underline group"
              >
                <Home className="h-5 w-5 group-hover:scale-110 transition-transform" />
                Retour à l'accueil
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white/20 backdrop-blur-sm border border-white/30 text-white font-bold rounded-2xl hover:bg-white/30 transition-all duration-300 transform hover:-translate-y-1 no-underline group"
              >
                <MessageCircle className="h-5 w-5 group-hover:scale-110 transition-transform" />
                Demander une démo personnalisée
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 -mt-8 relative z-10">
        {/* Stats & Filters */}
        <div className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/20 dark:border-neutral-800 p-6 mb-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="text-center p-4 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-emerald-900/20 dark:to-green-900/20 rounded-2xl border border-green-200 dark:border-emerald-800">
              <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-400 mx-auto mb-2" />
              <div className="text-xl font-black text-green-600 dark:text-green-400">
                {stats.working}
              </div>
              <div className="text-xs text-green-700 dark:text-green-300 font-medium">
                Fonctionnel
              </div>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-2xl border border-amber-200 dark:border-amber-800">
              <Clock className="h-6 w-6 text-amber-600 dark:text-amber-400 mx-auto mb-2" />
              <div className="text-xl font-black text-amber-600 dark:text-amber-400">
                {stats.fixing}
              </div>
              <div className="text-xs text-amber-700 dark:text-amber-300 font-medium">
                En Cours
              </div>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-2xl border border-blue-200 dark:border-blue-800">
              <Database className="h-6 w-6 text-blue-600 dark:text-blue-400 mx-auto mb-2" />
              <div className="text-xl font-black text-blue-600 dark:text-blue-400">
                {stats.total}
              </div>
              <div className="text-xs text-blue-700 dark:text-blue-300 font-medium">
                Total Modules
              </div>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl border border-purple-200 dark:border-purple-800">
              <Rocket className="h-6 w-6 text-purple-600 dark:text-purple-400 mx-auto mb-2" />
              <div className="text-xl font-black text-purple-600 dark:text-purple-400">
                {stats.progress}%
              </div>
              <div className="text-xs text-purple-700 dark:text-purple-300 font-medium">
                Complété
              </div>
            </div>
          </div>

          {/* Search & Filter Controls */}
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-neutral-400" />
              </div>
              <input
                type="text"
                placeholder="Rechercher une fonctionnalité..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
              />
            </div>
            <div className="flex gap-2">
              <div className="flex bg-white dark:bg-neutral-800 rounded-2xl border border-neutral-200 dark:border-neutral-700 p-1">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-xl ${viewMode === "grid" ? "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400" : "text-neutral-500 dark:text-neutral-400"}`}
                >
                  <Grid className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-xl ${viewMode === "list" ? "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400" : "text-neutral-500 dark:text-neutral-400"}`}
                >
                  <List className="h-5 w-5" />
                </button>
              </div>
              <div className="flex bg-white dark:bg-neutral-800 rounded-2xl border border-neutral-200 dark:border-neutral-700">
                {[
                  { key: "all", label: "Tout", icon: Database },
                  { key: "working", label: "Fonctionnel", icon: CheckCircle2 },
                  { key: "fixing", label: "En cours", icon: Clock },
                ].map(({ key, label, icon: Icon }) => (
                  <button
                    key={key}
                    onClick={() => setFilter(key as any)}
                    className={`flex items-center gap-2 px-4 py-3 rounded-2xl font-medium transition-all duration-300 ${
                      filter === key
                        ? "bg-blue-600 text-white shadow-lg"
                        : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-700"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="hidden sm:inline">{label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid/List */}
        <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 gap-6" : "space-y-6"}>
          {filteredPages.map((page) => {
            const Icon = page.icon;
            const isWorking = page.status === "working";
            const isExpanded = expandedCards[page.id] || false;

            return (
              <div
                key={page.id}
                className={`group bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border transition-all duration-500 hover:shadow-3xl ${
                  isWorking
                    ? "border-green-200 dark:border-emerald-800 hover:border-green-300 dark:hover:border-emerald-600"
                    : "border-orange-200 dark:border-amber-800 hover:border-orange-300 dark:hover:border-amber-600"
                }`}
              >
                <div className={viewMode === "grid" ? "flex flex-col gap-6" : "flex flex-col lg:flex-row gap-6"}>
                  {/* Icon & Status */}
                  <div className="flex-shrink-0">
                    <div
                      className={`relative p-5 rounded-2xl bg-gradient-to-r ${page.color} shadow-lg group-hover:scale-105 transition-transform duration-300`}
                    >
                      <Icon className="h-8 w-8 text-white" />
                      {isWorking && (
                        <div className="absolute -top-2 -right-2">
                          <div className="p-1 bg-green-500 rounded-full shadow-lg">
                            <CheckCircle2 className="h-4 w-4 text-white" />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">
                          {page.title}
                        </h3>
                        <p className="text-neutral-600 dark:text-neutral-400">
                          {page.description}
                        </p>
                      </div>
                      <div className="flex-shrink-0">
                        <div
                          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold ${
                            isWorking
                              ? "bg-green-100 text-green-700 dark:bg-emerald-900/30 dark:text-emerald-300"
                              : "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300"
                          }`}
                        >
                          {isWorking ? (
                            <>
                              <CheckCircle2 className="h-3 w-3" />
                              Prêt à l'emploi
                            </>
                          ) : (
                            <>
                              <Clock className="h-3 w-3" />
                              {page.progress}% complété
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {page.tags.map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="px-2.5 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-xs font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Expandable Content */}
                    <div className={`transition-all duration-300 ${isExpanded ? 'max-h-[1000px]' : 'max-h-0'} overflow-hidden`}>
                      <div className="pt-4 border-t border-neutral-200 dark:border-neutral-700">
                        <div className="grid md:grid-cols-2 gap-6 mb-6">
                          <div>
                            <h4 className="font-semibold text-neutral-900 dark:text-white mb-3 flex items-center gap-2">
                              <Zap className="h-4 w-4 text-amber-500" />
                              Fonctionnalités clés
                            </h4>
                            <ul className="space-y-2">
                              {page.features.map((feature, featureIndex) => (
                                <li
                                  key={featureIndex}
                                  className="flex items-center gap-3 text-sm text-neutral-600 dark:text-neutral-400"
                                >
                                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0" />
                                  {feature}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h4 className="font-semibold text-neutral-900 dark:text-white mb-3 flex items-center gap-2">
                              <Cpu className="h-4 w-4 text-purple-500" />
                              Technologies
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {page.technologies.map((tech, techIndex) => (
                                <span
                                  key={techIndex}
                                  className="px-2.5 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-xs font-medium"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Progress */}
                        <div className="mb-6">
                          <h4 className="font-semibold text-neutral-900 dark:text-white mb-3 flex items-center gap-2">
                            <Activity className="h-4 w-4 text-green-500" />
                            Progression
                          </h4>
                          <div className="space-y-2">
                            <div className="w-full bg-neutral-200 dark:bg-neutral-700 rounded-full h-2.5">
                              <div
                                className={`h-2.5 rounded-full transition-all duration-1000 ${
                                  isWorking
                                    ? "bg-gradient-to-r from-green-500 to-emerald-500"
                                    : "bg-gradient-to-r from-amber-500 to-orange-500"
                                }`}
                                style={{ width: `${page.progress}%` }}
                              />
                            </div>
                            <div className="flex justify-between text-xs text-neutral-500 dark:text-neutral-400">
                              <span>Développement</span>
                              <span>{page.progress}%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-3 mt-4">
                      <button
                        onClick={() => toggleCardExpansion(page.id)}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 rounded-xl font-medium hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors"
                      >
                        {isExpanded ? (
                          <>
                            <ChevronDown className="h-4 w-4" />
                            Voir moins
                          </>
                        ) : (
                          <>
                            <ChevronRight className="h-4 w-4" />
                            Voir détails
                          </>
                        )}
                      </button>
                      
                      {isWorking ? (
                        <Link
                          to={page.path}
                          className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold rounded-xl shadow hover:shadow-lg transition-all duration-300 no-underline"
                        >
                          <Play className="h-4 w-4" />
                          Explorer
                        </Link>
                      ) : (
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 rounded-xl font-medium">
                          <Clock className="h-4 w-4" />
                          Bientôt disponible
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Final CTA */}
        <div className="text-center mt-16 mb-12">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 md:p-12 text-white shadow-2xl">
            <Brain className="h-12 w-12 md:h-16 md:w-16 mx-auto mb-6 text-white/90" />
            <h2 className="text-2xl md:text-4xl font-black mb-4">
              Prêt à révolutionner votre agriculture ?
            </h2>
            <p className="text-lg md:text-xl text-blue-100/90 mb-8 max-w-2xl mx-auto">
              Rejoignez la plateforme d'intelligence agricole la plus avancée
              et transformez vos données en décisions stratégiques.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-3 px-6 py-3 md:px-8 md:py-4 bg-white text-blue-600 font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 no-underline group"
              >
                <Home className="h-5 w-5 group-hover:scale-110 transition-transform" />
                Retour à l'accueil
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-3 px-6 py-3 md:px-8 md:py-4 bg-white/20 backdrop-blur-sm border border-white/30 text-white font-bold rounded-2xl hover:bg-white/30 transition-all duration-300 transform hover:-translate-y-1 no-underline group"
              >
                <MessageCircle className="h-5 w-5 group-hover:scale-110 transition-transform" />
                Demander une démo personnalisée
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Background Elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-64 h-64 bg-blue-200/20 dark:bg-blue-600/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-purple-200/20 dark:bg-purple-600/10 rounded-full blur-3xl animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-200/10 dark:bg-emerald-600/5 rounded-full blur-3xl" />
      </div>
      
      <style>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(180deg);
          }
        }
        @keyframes float-delayed {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(20px) rotate(-180deg);
          }
        }
        .animate-float {
          animation: float 25s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 30s ease-in-out infinite;
        }
        .bg-grid-white\/10 {
          background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32' fill='none' stroke='rgb(255 255 255 / 0.1)'%3e%3cpath d='M0 .5H31.5V32'/%3e%3c/svg%3e");
        }
      `}</style>
    </div>
  );
}