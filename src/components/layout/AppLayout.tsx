import type { PropsWithChildren } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useTheme } from "@/hooks/useTheme";
import { Button } from "@/components/ui/Button";
import { logout } from "@/services/auth";
import { useAuthStore } from "@/store/auth";
import {
  Sun,
  Moon,
  LogOut,
  Settings,
  User,
  Bot,
  ChevronDown,
  Home,
  Users,
  Bell,
  BarChart3,
  Leaf,
  Sparkles,
  UsersIcon,
  FolderOpen,
  Group,
  FileBarChart,
  Key,
  Activity,
  Menu,
  ChevronRight,
  Search,
  HelpCircle,
  Brain,
  Download,
  Upload,
  Workflow,
  Server,
  CheckCircle2,
  XCircle,
  X,
  MapPin,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";

export function AppLayout({ children }: PropsWithChildren) {
  const { isDark, setIsDark } = useTheme();
  const user = useAuthStore((s) => s.user);
  const location = useLocation();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [systemStatus, setSystemStatus] = useState({
    online: true,
    responseTime: 42,
    uptime: "99.98%",
  });
  const userMenuRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  // System status indicator
  useEffect(() => {
    const interval = setInterval(() => {
      setSystemStatus((prev) => ({
        ...prev,
        responseTime: Math.floor(Math.random() * 20) + 30,
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node)) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Navigation groups with enhanced organization
  const navigationGroups = [
    {
      title: "Principal",
      items: [
        {
          path: "/dashboard",
          label: "Tableau de Bord",
          icon: Home,
          badge: null,
          description: "Vue d'ensemble complète",
        },
        {
          path: "/analytics",
          label: "Analytics",
          icon: BarChart3,
          badge: "Nouveau",
          description: "Analyses détaillées",
        },
        {
          path: "/predictions",
          label: "Prédictions IA",
          icon: Brain,
          badge: "IA",
          description: "Machine Learning",
        },
        {
          path: "/reports",
          label: "Rapports",
          icon: FileBarChart,
          badge: null,
          description: "Rapports automatisés",
        },
      ],
    },
    {
      title: "Données & Gestion",
      items: [
        {
          path: "/users",
          label: "Utilisateurs",
          icon: Users,
          badge: "12",
          description: "Gestion des accès",
        },
        {
          path: "/files",
          label: "Gestionnaire Fichiers",
          icon: FolderOpen,
          badge: null,
          description: "Stockage cloud",
        },
        {
          path: "/community",
          label: "Communauté",
          icon: Group,
          badge: "3",
          description: "Réseau social",
        },
      ],
    },
    {
      title: "Communication",
      items: [
        {
          path: "/alerts",
          label: "Alertes",
          icon: Bell,
          badge: "3",
          description: "Alertes critiques",
        },
        {
          path: "/notifications",
          label: "Notifications",
          icon: Bell,
          badge: "12",
          description: "Notifications système",
        },
        {
          path: "/chatbot",
          label: "Assistant IA",
          icon: Bot,
          badge: "Nouveau",
          description: "Assistant intelligent",
        },
      ],
    },
  ];

  // Admin-only navigation group
  const adminNavigationGroup = {
    title: "Administration",
    items: [
      {
        path: "/admin/users",
        label: "Gestion Utilisateurs",
        icon: UsersIcon,
        badge: null,
        description: "Administration users",
      },
      {
        path: "/admin/api-keys",
        label: "Clés API",
        icon: Key,
        badge: null,
        description: "Gestion développeur",
      },
      {
        path: "/admin/monitoring",
        label: "Monitoring Système",
        icon: Activity,
        badge: "Live",
        description: "Surveillance temps réel",
      },
      {
        path: "/admin/system",
        label: "Système",
        icon: Server,
        badge: null,
        description: "Configuration système",
      },
    ],
  };

  // Tools navigation group
  const toolsNavigationGroup = {
    title: "Outils",
    items: [
      {
        path: "/tools/import",
        label: "Import de Données",
        icon: Download,
        badge: null,
        description: "Import massif",
      },
      {
        path: "/tools/export",
        label: "Export",
        icon: Upload,
        badge: null,
        description: "Export des données",
      },
      {
        path: "/tools/workflows",
        label: "Workflows",
        icon: Workflow,
        badge: "Beta",
        description: "Automatisation",
      },
      {
        path: "/tools/geolocation",
        label: "Géolocalisation",
        icon: MapPin,
        badge: "Nouveau",
        description: "Cartographie interactive",
      },
    ],
  };

  const isActivePath = (path: string) => {
    return (
      location.pathname === path || location.pathname.startsWith(path + "/")
    );
  };

  // Close mobile menu when clicking a link
  const handleNavLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-gray-900">
      {/* Mobile menu overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden" />
      )}

      {/* Sidebar - Fixed position */}
      <aside 
        className={`
          fixed inset-y-0 left-0 z-50
          transform transition-all duration-300 ease-in-out
          ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0
          flex flex-col
          bg-white dark:bg-gray-800
          border-r border-gray-200 dark:border-gray-700
          w-64
          shadow-xl
        `}
      >
        <div className="flex flex-col h-full">
          {/* Sidebar header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
            <Link to="/dashboard" className="flex items-center space-x-2" onClick={handleNavLinkClick}>
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center">
                  <Leaf className="h-5 w-5 text-white" />
                </div>
                <div className="absolute -top-1 -right-1">
                  <Sparkles className="h-3 w-3 text-amber-400 fill-amber-400 animate-pulse" />
                </div>
              </div>
              {!isSidebarCollapsed && (
                <div className="flex flex-col">
                  <span className="font-bold text-lg bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
                    AgriIntel 360
                  </span>
                </div>
              )}
            </Link>
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="lg:hidden p-1 rounded-md text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* System Status */}
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-emerald-900/20 dark:to-green-900/20 rounded-lg p-3 border border-green-200/50 dark:border-emerald-700/50">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-semibold text-green-700 dark:text-green-300">
                  Statut Système
                </span>
                {systemStatus.online ? (
                  <CheckCircle2 className="h-3 w-3 text-green-500" />
                ) : (
                  <XCircle className="h-3 w-3 text-red-500" />
                )}
              </div>
              <div className="space-y-1 text-xs text-green-600 dark:text-green-400">
                <div className="flex justify-between">
                  <span>Réponse:</span>
                  <span className="font-mono">{systemStatus.responseTime}ms</span>
                </div>
                <div className="flex justify-between">
                  <span>Disponibilité:</span>
                  <span className="font-mono">{systemStatus.uptime}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-4">
            <div className="space-y-6 px-2">
              {navigationGroups.map((group) => (
                <div key={group.title}>
                  <h3 className="px-4 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    {group.title}
                  </h3>
                  <div className="space-y-1">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const isActive = isActivePath(item.path);

                      return (
                        <NavLink
                          key={item.path}
                          to={item.path}
                          onClick={handleNavLinkClick}
                          className={`
                            flex items-center px-4 py-3 text-sm font-medium rounded-lg mx-2
                            transition-all duration-200 ease-in-out
                            ${
                              isActive
                                ? "bg-gradient-to-r from-emerald-500 to-green-500 text-white shadow-md"
                                : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                            }
                          `}
                        >
                          <Icon className="flex-shrink-0 h-5 w-5" />
                          <span className="ml-3">{item.label}</span>
                          {item.badge && (
                            <span className={`ml-auto inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold ${
                              item.badge === "IA"
                                ? "bg-blue-500/20 text-blue-600 dark:text-blue-400"
                                : item.badge === "Live"
                                ? "bg-red-500/20 text-red-600 dark:text-red-400"
                                : item.badge === "Nouveau"
                                ? "bg-purple-500/20 text-purple-600 dark:text-purple-400"
                                : item.badge === "Beta"
                                ? "bg-amber-500/20 text-amber-600 dark:text-amber-400"
                                : "bg-gray-500/20 text-gray-600 dark:text-gray-400"
                            }`}>
                              {item.badge}
                            </span>
                          )}
                        </NavLink>
                      );
                    })}
                  </div>
                </div>
              ))}

              {/* Tools Navigation */}
              <div>
                <h3 className="px-4 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  {toolsNavigationGroup.title}
                </h3>
                <div className="space-y-1">
                  {toolsNavigationGroup.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = isActivePath(item.path);

                    return (
                      <NavLink
                        key={item.path}
                        to={item.path}
                        onClick={handleNavLinkClick}
                        className={`
                          flex items-center px-4 py-3 text-sm font-medium rounded-lg mx-2
                          transition-all duration-200 ease-in-out
                          ${
                            isActive
                              ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-md"
                              : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                          }
                        `}
                      >
                        <Icon className="flex-shrink-0 h-5 w-5" />
                        <span className="ml-3">{item.label}</span>
                        {item.badge && (
                          <span className="ml-auto inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-600 dark:text-amber-400">
                            {item.badge}
                          </span>
                        )}
                      </NavLink>
                    );
                  })}
                </div>
              </div>

              {/* Admin Navigation */}
              {user?.role === "admin" && (
                <div>
                  <h3 className="px-4 py-2 text-xs font-semibold text-red-500 dark:text-red-400 uppercase tracking-wider">
                    {adminNavigationGroup.title}
                  </h3>
                  <div className="space-y-1">
                    {adminNavigationGroup.items.map((item) => {
                      const Icon = item.icon;
                      const isActive = isActivePath(item.path);

                      return (
                        <NavLink
                          key={item.path}
                          to={item.path}
                          onClick={handleNavLinkClick}
                          className={`
                            flex items-center px-4 py-3 text-sm font-medium rounded-lg mx-2
                            transition-all duration-200 ease-in-out
                            ${
                              isActive
                                ? "bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-md"
                                : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                            }
                          `}
                        >
                          <Icon className="flex-shrink-0 h-5 w-5" />
                          <span className="ml-3">{item.label}</span>
                          {item.badge && (
                            <span className="ml-auto inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-red-500/20 text-red-600 dark:text-red-400">
                              {item.badge}
                            </span>
                          )}
                        </NavLink>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Sidebar footer */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <div className={`flex items-center ${isSidebarCollapsed ? 'justify-center' : 'justify-between'}`}>
              <div className={`flex items-center space-x-2 px-2 py-1 rounded-full text-xs font-medium ${
                systemStatus.online
                  ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                  : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
              }`}>
                <div className={`w-2 h-2 rounded-full ${
                  systemStatus.online ? "bg-green-500 animate-pulse" : "bg-red-500"
                }`}></div>
                <span className={isSidebarCollapsed ? 'hidden' : ''}>
                  {systemStatus.online ? "En ligne" : "Hors ligne"}
                </span>
              </div>
              <button
                onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <ChevronRight className="h-4 w-4 text-gray-500" />
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content area */}
      <div className="flex flex-col flex-1 overflow-hidden lg:ml-64">
        {/* Top navbar - Fixed position */}
        <header className="sticky top-0 z-40 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center">
              {/* Mobile menu button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-md text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                <Menu className="h-6 w-6" />
              </button>
              
              {/* Breadcrumb */}
              <div className="hidden md:flex items-center space-x-2 ml-4 text-sm text-gray-500 dark:text-gray-400">
                <span className="font-medium">AgriIntel 360</span>
                <ChevronRight className="h-4 w-4" />
                <span className="text-gray-700 dark:text-gray-300 capitalize">
                  {location.pathname.split("/").filter(Boolean)[0] || "Dashboard"}
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              {/* Search Bar */}
              <div className="hidden md:block relative">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Rechercher..."
                    className="pl-10 pr-4 py-2 w-64 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Theme Toggle */}
              <button
                onClick={() => setIsDark(!isDark)}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                title={isDark ? "Passer en mode clair" : "Passer en mode sombre"}
              >
                {isDark ? (
                  <Sun className="h-5 w-5 text-amber-500" />
                ) : (
                  <Moon className="h-5 w-5 text-indigo-500" />
                )}
              </button>

              {/* Help */}
              <button
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                title="Centre d'aide"
              >
                <HelpCircle className="h-5 w-5 text-gray-600 dark:text-gray-400" />
              </button>

              {/* User Menu */}
              {user ? (
                <div className="relative" ref={userMenuRef}>
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    <div className="relative">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center text-white text-sm font-bold">
                        {user.name?.[0]?.toUpperCase() || user.email[0].toUpperCase()}
                      </div>
                      <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-400 border-2 border-white dark:border-gray-800 rounded-full"></div>
                    </div>
                    <div className="hidden md:block text-left">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {user.name || "Utilisateur"}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {user.role === "admin" ? "Administrateur" : "Utilisateur"}
                      </p>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${
                        isUserMenuOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* User Dropdown */}
                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 z-50">
                      {/* User Info */}
                      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center text-white font-bold text-lg">
                            {user.name?.[0]?.toUpperCase() || user.email[0].toUpperCase()}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-lg font-bold text-gray-900 dark:text-white truncate">
                              {user.name || "Utilisateur"}
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                              {user.email}
                            </p>
                            <div className="mt-1">
                              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold ${
                                user.role === "admin"
                                  ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                                  : "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                              }`}>
                                {user.role === "admin" ? "Administrateur" : "Utilisateur"}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Quick Actions */}
                      <div className="p-3 border-b border-gray-200 dark:border-gray-700">
                        <div className="grid grid-cols-2 gap-2">
                          <Link
                            to="/profile"
                            className="flex flex-col items-center p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                            onClick={() => setIsUserMenuOpen(false)}
                          >
                            <User className="h-5 w-5 text-gray-600 dark:text-gray-400 mb-1" />
                            <span className="text-xs font-medium text-gray-700 dark:text-gray-300">Profil</span>
                          </Link>
                          <Link
                            to="/settings"
                            className="flex flex-col items-center p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                            onClick={() => setIsUserMenuOpen(false)}
                          >
                            <Settings className="h-5 w-5 text-gray-600 dark:text-gray-400 mb-1" />
                            <span className="text-xs font-medium text-gray-700 dark:text-gray-300">Paramètres</span>
                          </Link>
                        </div>
                      </div>

                      {/* Menu Items */}
                      <div className="py-1">
                        <Link
                          to="/profile"
                          className="flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                          onClick={() => setIsUserMenuOpen(false)}
                        >
                          <User className="h-4 w-4" />
                          <span>Mon profil</span>
                        </Link>
                        <Link
                          to="/settings"
                          className="flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                          onClick={() => setIsUserMenuOpen(false)}
                        >
                          <Settings className="h-4 w-4" />
                          <span>Paramètres</span>
                        </Link>
                        <Link
                          to="/help"
                          className="flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                          onClick={() => setIsUserMenuOpen(false)}
                        >
                          <HelpCircle className="h-4 w-4" />
                          <span>Aide & Support</span>
                        </Link>
                      </div>

                      {/* Logout */}
                      <div className="py-1 border-t border-gray-200 dark:border-gray-700">
                        <button
                          onClick={() => {
                            logout();
                            setIsUserMenuOpen(false);
                          }}
                          className="flex items-center space-x-3 px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 w-full"
                        >
                          <LogOut className="h-4 w-4" />
                          <span>Déconnexion</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link to="/login">
                  <Button variant="primary" className="rounded-lg">
                    Se connecter
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </header>

        {/* Main content - Scrollable area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-gray-50 dark:bg-gray-900">
          <div className="mx-auto max-w-7xl">
            {children}
          </div>
        </main>

        {/* Floating Action Buttons */}
        <div className="fixed bottom-6 right-6 flex flex-col space-y-3 z-30">
          {/* Chatbot Button */}
          <Link
            to="/chatbot"
            className="group relative"
            title="Assistant IA AgriIntel"
          >
            <div className="absolute inset-0 bg-emerald-500 rounded-xl animate-ping opacity-20 group-hover:opacity-30" />
            <div className="relative w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/25 transition-all duration-300 group-hover:scale-110 group-hover:shadow-emerald-500/40">
              <Bot className="h-5 w-5 text-white" />
              <div className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-gradient-to-br from-amber-400 to-amber-500 rounded-full flex items-center justify-center shadow">
                <Sparkles className="h-2 w-2 text-white" />
              </div>
            </div>
          </Link>

          {/* Quick Help Button */}
          <button 
            className="group relative w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/25 transition-all duration-300 group-hover:scale-110 group-hover:shadow-blue-500/40"
            title="Aide rapide"
            aria-label="Aide rapide"
          >
            <HelpCircle className="h-5 w-5 text-white" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}