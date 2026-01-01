import { useState, useRef } from "react";
import { 
  Upload, 
  FileSpreadsheet, 
  FileJson, 
  FileText,
  Database,
  ArrowRight,
  CheckCircle,
  XCircle,
  Play,
  Pause,
  Eye,
  Plus,
  RotateCcw
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AppLayout } from "@/components/layout/AppLayout";

export default function DataImport() {
  const [activeTab, setActiveTab] = useState<"upload" | "preview" | "mapping" | "validation">("upload");
  const [file, setFile] = useState<File | null>(null);
  const [fileType, setFileType] = useState<"csv" | "excel" | "json" | null>(null);
  const [previewData, setPreviewData] = useState<any[]>([]);
  const [headers, setHeaders] = useState<string[]>([]);
  const [mapping, setMapping] = useState<Record<string, string>>({});
  const [importProgress, setImportProgress] = useState(0);
  const [isImporting, setIsImporting] = useState(false);
  const [importStatus, setImportStatus] = useState<"idle" | "success" | "error">("idle");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const acceptedFileTypes = {
    csv: ".csv,text/csv",
    excel: ".xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel",
    json: ".json,application/json"
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    setFile(selectedFile);
    
    // Determine file type
    if (selectedFile.name.endsWith(".csv")) {
      setFileType("csv");
    } else if (selectedFile.name.endsWith(".xlsx") || selectedFile.name.endsWith(".xls")) {
      setFileType("excel");
    } else if (selectedFile.name.endsWith(".json")) {
      setFileType("json");
    }

    // Generate preview data
    generatePreview(selectedFile);
  };

  const generatePreview = (file: File) => {
    const reader = new FileReader();
    
    if (fileType === "csv" || fileType === "excel") {
      reader.onload = (e) => {
        const content = e.target?.result as string;
        const lines = content.split('\n');
        const headerRow = lines[0].split(',');
        const dataRows = lines.slice(1, 6); // First 5 data rows
        
        setHeaders(headerRow);
        setPreviewData(dataRows.map(row => {
          const values = row.split(',');
          const obj: Record<string, string> = {};
          headerRow.forEach((header, index) => {
            obj[header] = values[index] || '';
          });
          return obj;
        }));
        
        // Initialize mapping
        const initialMapping: Record<string, string> = {};
        headerRow.forEach(header => {
          initialMapping[header] = '';
        });
        setMapping(initialMapping);
      };
      
      reader.readAsText(file);
    } else if (fileType === "json") {
      reader.onload = (e) => {
        try {
          const jsonData = JSON.parse(e.target?.result as string);
          const dataArray = Array.isArray(jsonData) ? jsonData : [jsonData];
          
          if (dataArray.length > 0) {
            const firstItem = dataArray[0];
            const jsonHeaders = Object.keys(firstItem);
            setHeaders(jsonHeaders);
            
            // Take first 5 items for preview
            setPreviewData(dataArray.slice(0, 5));
            
            // Initialize mapping
            const initialMapping: Record<string, string> = {};
            jsonHeaders.forEach(header => {
              initialMapping[header] = '';
            });
            setMapping(initialMapping);
          }
        } catch (error) {
          console.error("Error parsing JSON:", error);
        }
      };
      
      reader.readAsText(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) {
      setFile(droppedFile);
      
      // Determine file type
      if (droppedFile.name.endsWith(".csv")) {
        setFileType("csv");
      } else if (droppedFile.name.endsWith(".xlsx") || droppedFile.name.endsWith(".xls")) {
        setFileType("excel");
      } else if (droppedFile.name.endsWith(".json")) {
        setFileType("json");
      }
      
      generatePreview(droppedFile);
    }
  };

  const handleMappingChange = (column: string, target: string) => {
    setMapping(prev => ({
      ...prev,
      [column]: target
    }));
  };

  const startImport = () => {
    setIsImporting(true);
    setImportStatus("idle");
    
    // Simulate import progress
    const interval = setInterval(() => {
      setImportProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsImporting(false);
          setImportStatus("success");
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  const resetImport = () => {
    setFile(null);
    setFileType(null);
    setPreviewData([]);
    setHeaders([]);
    setMapping({});
    setImportProgress(0);
    setIsImporting(false);
    setImportStatus("idle");
    setActiveTab("upload");
    
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const getFileIcon = () => {
    switch (fileType) {
      case "csv": return <FileSpreadsheet className="h-8 w-8 text-green-500" />;
      case "excel": return <FileSpreadsheet className="h-8 w-8 text-green-600" />;
      case "json": return <FileJson className="h-8 w-8 text-amber-500" />;
      default: return <FileText className="h-8 w-8 text-blue-500" />;
    }
  };

  return (
    <AppLayout>
      <div className="p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Importation de Données</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Importez vos données depuis des fichiers CSV, Excel ou JSON avec validation et mapping automatique
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between relative">
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-200 dark:bg-gray-700 -z-10"></div>
            <div 
              className="absolute top-1/2 left-0 h-1 bg-green-500 -z-10 transition-all duration-500"
              style={{ width: `${activeTab === "upload" ? 0 : activeTab === "preview" ? 33 : activeTab === "mapping" ? 66 : 100}%` }}
            ></div>
            
            {["upload", "preview", "mapping", "validation"].map((step, index) => (
              <div key={step} className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                  (activeTab === "upload" && index === 0) || 
                  (activeTab === "preview" && index <= 1) || 
                  (activeTab === "mapping" && index <= 2) || 
                  (activeTab === "validation" && index <= 3)
                    ? "bg-green-500 text-white"
                    : "bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 text-gray-400"
                }`}>
                  {index + 1}
                </div>
                <span className="text-xs font-medium text-gray-600 dark:text-gray-400 capitalize">
                  {step === "upload" && "Fichier"}
                  {step === "preview" && "Aperçu"}
                  {step === "mapping" && "Mapping"}
                  {step === "validation" && "Validation"}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Upload Tab */}
        {activeTab === "upload" && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
            <div 
              className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-2xl p-12 text-center cursor-pointer transition-colors hover:border-green-500 hover:bg-green-50 dark:hover:bg-green-900/10"
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
            >
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept={`${acceptedFileTypes.csv},${acceptedFileTypes.excel},${acceptedFileTypes.json}`}
                onChange={handleFileChange}
              />
              
              <div className="flex flex-col items-center">
                <Upload className="h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Glissez-déposez votre fichier ici
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  ou cliquez pour parcourir vos fichiers
                </p>
                
                <div className="flex flex-wrap justify-center gap-4 mb-6">
                  <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <FileSpreadsheet className="h-5 w-5 text-green-500" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">CSV</span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <FileSpreadsheet className="h-5 w-5 text-green-600" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Excel</span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <FileJson className="h-5 w-5 text-amber-500" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">JSON</span>
                  </div>
                </div>
                
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Taille maximale: 50MB
                </p>
              </div>
            </div>
            
            {file && (
              <div className="mt-8 p-6 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    {getFileIcon()}
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white">{file.name}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                  <Button 
                    variant="default"
                    onClick={() => setActiveTab("preview")}
                    className="flex items-center gap-2"
                  >
                    Continuer
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Preview Tab */}
        {activeTab === "preview" && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Aperçu des Données</h2>
              <div className="flex gap-3">
                <Button 
                  variant="secondary"
                  onClick={() => setActiveTab("upload")}
                >
                  Retour
                </Button>
                <Button 
                  variant="default"
                  onClick={() => setActiveTab("mapping")}
                  disabled={!previewData.length}
                >
                  Continuer au Mapping
                </Button>
              </div>
            </div>
            
            {previewData.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                  <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                      {headers.map((header, index) => (
                        <th 
                          key={index} 
                          className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                    {previewData.map((row, rowIndex) => (
                      <tr key={rowIndex} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                        {headers.map((header, colIndex) => (
                          <td 
                            key={colIndex} 
                            className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300"
                          >
                            {row[header] || "-"}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                
                <div className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                  {previewData.length} lignes affichées sur {fileType === "json" ? "plusieurs" : "plusieurs"} lignes
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <Database className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Aucun aperçu disponible</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Veuillez importer un fichier pour voir un aperçu des données
                </p>
              </div>
            )}
          </div>
        )}

        {/* Mapping Tab */}
        {activeTab === "mapping" && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Mapping des Colonnes</h2>
              <div className="flex gap-3">
                <Button 
                  variant="secondary"
                  onClick={() => setActiveTab("preview")}
                >
                  Retour
                </Button>
                <Button 
                  variant="default"
                  onClick={() => setActiveTab("validation")}
                >
                  Valider et Importer
                </Button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Colonnes du Fichier</h3>
                <div className="space-y-4">
                  {headers.map((header, index) => (
                    <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                        <span className="font-semibold text-blue-600 dark:text-blue-400">{index + 1}</span>
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-gray-900 dark:text-white">{header}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Type: Texte</div>
                      </div>
                      <div className="flex-shrink-0">
                        <select
                          value={mapping[header] || ""}
                          onChange={(e) => handleMappingChange(header, e.target.value)}
                          className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        >
                          <option value="">Sélectionner un champ</option>
                          <option value="name">Nom</option>
                          <option value="email">Email</option>
                          <option value="phone">Téléphone</option>
                          <option value="address">Adresse</option>
                          <option value="date">Date</option>
                          <option value="amount">Montant</option>
                          <option value="status">Statut</option>
                        </select>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Champs Cibles</h3>
                <div className="space-y-4">
                  {[
                    { id: "name", label: "Nom", required: true },
                    { id: "email", label: "Email", required: true },
                    { id: "phone", label: "Téléphone", required: false },
                    { id: "address", label: "Adresse", required: false },
                    { id: "date", label: "Date", required: false },
                    { id: "amount", label: "Montant", required: false },
                    { id: "status", label: "Statut", required: false }
                  ].map((field) => (
                    <div 
                      key={field.id} 
                      className={`p-4 rounded-xl border ${
                        field.required 
                          ? "border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-900/10" 
                          : "border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">{field.label}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            {field.required ? "Requis" : "Optionnel"}
                          </div>
                        </div>
                        {Object.values(mapping).includes(field.id) ? (
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        ) : (
                          <XCircle className="h-5 w-5 text-gray-400" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Validation Tab */}
        {activeTab === "validation" && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Validation et Import</h2>
              <div className="flex gap-3">
                <Button 
                  variant="secondary"
                  onClick={() => setActiveTab("mapping")}
                >
                  Retour
                </Button>
                {!isImporting && importStatus === "idle" && (
                  <Button 
                    variant="default"
                    onClick={startImport}
                    className="flex items-center gap-2"
                  >
                    <Play className="h-4 w-4" />
                    Démarrer l'Import
                  </Button>
                )}
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Résumé de l'Import</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                      <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">1</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Fichier</div>
                      <div className="text-xs text-gray-500 dark:text-gray-500">{file?.name}</div>
                    </div>
                    <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
                      <div className="text-2xl font-bold text-green-600 dark:text-green-400">{headers.length}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Colonnes</div>
                      <div className="text-xs text-gray-500 dark:text-gray-500">Mapping terminé</div>
                    </div>
                    <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl">
                      <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">
                        {Object.values(mapping).filter(Boolean).length}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Champs mappés</div>
                      <div className="text-xs text-gray-500 dark:text-gray-500">sur {headers.length} disponibles</div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Aperçu des Données</h3>
                  {previewData.length > 0 ? (
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-700">
                          <tr>
                            {headers.map((header, index) => (
                              <th 
                                key={index} 
                                className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                              >
                                {mapping[header] || header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                          {previewData.map((row, rowIndex) => (
                            <tr key={rowIndex} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                              {headers.map((header, colIndex) => (
                                <td 
                                  key={colIndex} 
                                  className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300"
                                >
                                  {row[header] || "-"}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Database className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600 dark:text-gray-400">
                        Aucun aperçu disponible
                      </p>
                    </div>
                  )}
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Progression</h3>
                
                <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-6">
                  {isImporting ? (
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
                            strokeDasharray={`${importProgress}, 100`}
                          />
                          <text x="18" y="20.5" textAnchor="middle" fill="#10B981" fontSize="8" fontWeight="bold">
                            {importProgress}%
                          </text>
                        </svg>
                      </div>
                      
                      <div className="mb-4">
                        <div className="h-2 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-green-500 rounded-full transition-all duration-300"
                            style={{ width: `${importProgress}%` }}
                          ></div>
                        </div>
                      </div>
                      
                      <p className="text-gray-600 dark:text-gray-400 mb-6">
                        Importation en cours...
                      </p>
                      
                      <Button 
                        variant="secondary"
                        onClick={() => setIsImporting(false)}
                        className="flex items-center gap-2 mx-auto"
                      >
                        <Pause className="h-4 w-4" />
                        Interrompre
                      </Button>
                    </div>
                  ) : importStatus === "success" ? (
                    <div className="text-center">
                      <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                      <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Import Réussi!</h4>
                      <p className="text-gray-600 dark:text-gray-400 mb-6">
                        {previewData.length} enregistrements ont été importés avec succès
                      </p>
                      <div className="flex flex-col gap-3">
                        <Button 
                          variant="default"
                          onClick={resetImport}
                          className="flex items-center gap-2"
                        >
                          <Plus className="h-4 w-4" />
                          Nouvel Import
                        </Button>
                        <Button 
                          variant="secondary"
                          className="flex items-center gap-2"
                        >
                          <Eye className="h-4 w-4" />
                          Voir les Données
                        </Button>
                      </div>
                    </div>
                  ) : importStatus === "error" ? (
                    <div className="text-center">
                      <XCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
                      <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Erreur d'Import</h4>
                      <p className="text-gray-600 dark:text-gray-400 mb-6">
                        Une erreur s'est produite lors de l'importation
                      </p>
                      <Button 
                        variant="default"
                        onClick={resetImport}
                        className="flex items-center gap-2 mx-auto"
                      >
                        <RotateCcw className="h-4 w-4" />
                        Réessayer
                      </Button>
                    </div>
                  ) : (
                    <div className="text-center">
                      <Database className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                      <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Prêt à Importer</h4>
                      <p className="text-gray-600 dark:text-gray-400 mb-6">
                        Cliquez sur "Démarrer l'Import" pour commencer le processus
                      </p>
                    </div>
                  )}
                </div>
                
                <div className="mt-6">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Historique des Imports</h4>
                  <div className="space-y-3">
                    <div className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                      <div className="flex justify-between">
                        <span className="text-sm font-medium text-gray-900 dark:text-white">Données clients</span>
                        <span className="text-xs text-green-600 dark:text-green-400">Succès</span>
                      </div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">Il y a 2 heures</div>
                    </div>
                    <div className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                      <div className="flex justify-between">
                        <span className="text-sm font-medium text-gray-900 dark:text-white">Ventes mensuelles</span>
                        <span className="text-xs text-green-600 dark:text-green-400">Succès</span>
                      </div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">Hier</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}