import { useState } from "react";
import { 
  Download, 
  FileSpreadsheet, 
  FileJson, 
  FileText,
  Filter,
  Calendar,
  Settings,
  Eye,
  Save,
  RefreshCw,
  CheckCircle
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { AppLayout } from "@/components/layout/AppLayout";

export default function DataExport() {
  const [selectedFormat, setSelectedFormat] = useState<"csv" | "excel" | "pdf" | "json">("csv");
  const [selectedData, setSelectedData] = useState<string[]>(["users", "products"]);
  const [dateRange, setDateRange] = useState({ start: "", end: "" });
  const [exportName, setExportName] = useState("export-donnees-agricoles");
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [exportStatus, setExportStatus] = useState<"idle" | "success" | "error">("idle");

  const dataSources = [
    { id: "users", name: "Utilisateurs", count: 1242, icon: "👥" },
    { id: "products", name: "Produits Agricoles", count: 856, icon: "🌱" },
    { id: "orders", name: "Commandes", count: 3421, icon: "📦" },
    { id: "analytics", name: "Données Analytics", count: 15642, icon: "📊" },
    { id: "predictions", name: "Prédictions IA", count: 789, icon: "🤖" },
    { id: "alerts", name: "Alertes", count: 156, icon: "🔔" },
    { id: "reports", name: "Rapports", count: 89, icon: "📈" },
    { id: "community", name: "Données Communauté", count: 2341, icon: "👥" }
  ];

  const exportHistory = [
    { id: 1, name: "export-utilisateurs-2023", date: "2023-10-15", format: "csv", status: "success", size: "2.4 MB" },
    { id: 2, name: "rapport-ventes-octobre", date: "2023-10-10", format: "pdf", status: "success", size: "5.1 MB" },
    { id: 3, name: "donnees-complets-octobre", date: "2023-10-05", format: "excel", status: "success", size: "12.3 MB" },
    { id: 4, name: "export-predictions-sept", date: "2023-09-28", format: "json", status: "failed", size: "-" }
  ];

  const formatOptions = [
    { id: "csv", name: "CSV", description: "Format texte universel", icon: FileSpreadsheet },
    { id: "excel", name: "Excel", description: "Feuille de calcul", icon: FileSpreadsheet },
    { id: "pdf", name: "PDF", description: "Document imprimable", icon: FileText },
    { id: "json", name: "JSON", description: "Format pour développeurs", icon: FileJson }
  ];

  const handleDataSourceToggle = (id: string) => {
    setSelectedData(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id) 
        : [...prev, id]
    );
  };

  const startExport = () => {
    if (selectedData.length === 0) return;
    
    setIsExporting(true);
    setExportStatus("idle");
    
    // Simulate export progress
    const interval = setInterval(() => {
      setExportProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsExporting(false);
          setExportStatus("success");
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const resetExport = () => {
    setIsExporting(false);
    setExportProgress(0);
    setExportStatus("idle");
  };

  const getSelectedDataInfo = () => {
    return dataSources.filter(source => selectedData.includes(source.id));
  };

  return (
    <AppLayout>
      <div className="p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Exportation de Données</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Exportez vos données dans différents formats avec des filtres personnalisés
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Export Configuration */}
          <div className="lg:col-span-2 space-y-8">
            {/* Format Selection */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <Download className="h-5 w-5" />
                Format d'Export
              </h2>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {formatOptions.map((format) => {
                  const Icon = format.icon;
                  return (
                    <button
                      key={format.id}
                      onClick={() => setSelectedFormat(format.id as any)}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        selectedFormat === format.id
                          ? "border-green-500 bg-green-50 dark:bg-green-900/20"
                          : "border-gray-200 dark:border-gray-700 hover:border-green-300 dark:hover:border-green-700"
                      }`}
                    >
                      <Icon className={`h-8 w-8 mx-auto mb-2 ${
                        selectedFormat === format.id 
                          ? "text-green-600 dark:text-green-400" 
                          : "text-gray-400"
                      }`} />
                      <div className="font-semibold text-gray-900 dark:text-white">{format.name}</div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">{format.description}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Data Selection */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Sélection des Données
              </h2>
              
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-medium text-gray-900 dark:text-white">Sources de Données</h3>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {selectedData.length} sélectionnées
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {dataSources.map((source) => (
                    <div
                      key={source.id}
                      onClick={() => handleDataSourceToggle(source.id)}
                      className={`p-4 rounded-xl border cursor-pointer transition-all ${
                        selectedData.includes(source.id)
                          ? "border-green-500 bg-green-50 dark:bg-green-900/20"
                          : "border-gray-200 dark:border-gray-700 hover:border-green-300 dark:hover:border-green-700"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-xl">{source.icon}</span>
                          <div>
                            <div className="font-medium text-gray-900 dark:text-white">{source.name}</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">{source.count} enregistrements</div>
                          </div>
                        </div>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          selectedData.includes(source.id)
                            ? "border-green-500 bg-green-500"
                            : "border-gray-300 dark:border-gray-600"
                        }`}>
                          {selectedData.includes(source.id) && (
                            <div className="w-2 h-2 rounded-full bg-white"></div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Filters */}
              <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                <h3 className="font-medium text-gray-900 dark:text-white mb-4">Filtres</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Date de début
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="date"
                        value={dateRange.start}
                        onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Date de fin
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="date"
                        value={dateRange.end}
                        onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>
                
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Nom de l'export
                  </label>
                  <div className="relative">
                    <Settings className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      value={exportName}
                      onChange={(e) => setExportName(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Nom de votre export"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Export Preview & History */}
          <div className="space-y-8">
            {/* Export Preview */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <Eye className="h-5 w-5" />
                Aperçu de l'Export
              </h2>
              
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Format</div>
                  <div className="font-medium text-gray-900 dark:text-white capitalize">
                    {selectedFormat.toUpperCase()}
                  </div>
                </div>
                
                <div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Sources de données</div>
                  <div className="space-y-2">
                    {getSelectedDataInfo().map((source) => (
                      <div key={source.id} className="flex items-center justify-between text-sm">
                        <span className="text-gray-900 dark:text-white">{source.name}</span>
                        <span className="text-gray-600 dark:text-gray-400">{source.count} éléments</span>
                      </div>
                    ))}
                    {selectedData.length === 0 && (
                      <div className="text-gray-500 dark:text-gray-400 text-sm">Aucune source sélectionnée</div>
                    )}
                  </div>
                </div>
                
                <div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Période</div>
                  <div className="text-sm text-gray-900 dark:text-white">
                    {dateRange.start ? new Date(dateRange.start).toLocaleDateString('fr-FR') : 'Début'} 
                    {" - "}
                    {dateRange.end ? new Date(dateRange.end).toLocaleDateString('fr-FR') : 'Maintenant'}
                  </div>
                </div>
                
                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <Button
                    variant="primary"
                    onClick={startExport}
                    disabled={selectedData.length === 0 || isExporting}
                    className="w-full flex items-center justify-center gap-2"
                  >
                    {isExporting ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin" />
                        Export en cours...
                      </>
                    ) : (
                      <>
                        <Download className="h-4 w-4" />
                        Exporter les Données
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>

            {/* Export Progress */}
            {isExporting && (
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Progression</h2>
                
                <div className="text-center">
                  <div className="relative w-24 h-24 mx-auto mb-6">
                    <svg className="w-full h-full" viewBox="0 0 36 36">
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="#eee"
                        strokeWidth="3"
                      />
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="#10B981"
                        strokeWidth="3"
                        strokeDasharray={`${exportProgress}, 100`}
                      />
                      <text x="18" y="20.5" textAnchor="middle" fill="#10B981" fontSize="8" fontWeight="bold">
                        {exportProgress}%
                      </text>
                    </svg>
                  </div>
                  
                  <div className="mb-4">
                    <div className="h-2 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-green-500 rounded-full transition-all duration-300"
                        style={{ width: `${exportProgress}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 dark:text-gray-400">
                    Exportation en cours...
                  </p>
                </div>
              </div>
            )}

            {/* Export Success */}
            {exportStatus === "success" && !isExporting && (
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
                <div className="text-center">
                  <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Export Réussi!</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Vos données ont été exportées avec succès
                  </p>
                  <div className="flex flex-col gap-3">
                    <Button 
                      variant="primary"
                      className="flex items-center justify-center gap-2"
                    >
                      <Download className="h-4 w-4" />
                      Télécharger le Fichier
                    </Button>
                    <Button 
                      variant="secondary"
                      onClick={resetExport}
                      className="flex items-center justify-center gap-2"
                    >
                      <RefreshCw className="h-4 w-4" />
                      Nouvel Export
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Export History */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <Save className="h-5 w-5" />
                  Historique des Exports
                </h2>
                <Button variant="secondary">
                  <RefreshCw className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="space-y-4">
                {exportHistory.map((exportItem) => (
                  <div 
                    key={exportItem.id} 
                    className="p-4 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <div className="font-medium text-gray-900 dark:text-white truncate max-w-[180px]">
                          {exportItem.name}
                        </div>
                        <div className="text-xs text-gray-600 dark:text-gray-400">
                          {new Date(exportItem.date).toLocaleDateString('fr-FR')}
                        </div>
                      </div>
                      <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                        exportItem.status === "success" 
                          ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" 
                          : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                      }`}>
                        {exportItem.status === "success" ? "Succès" : "Échec"}
                      </div>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400 capitalize">
                        {exportItem.format}
                      </span>
                      <span className="text-gray-600 dark:text-gray-400">
                        {exportItem.size}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}