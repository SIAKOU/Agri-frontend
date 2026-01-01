import { useState, useRef } from "react";
import { 
  Workflow, 
  Play, 
  Plus, 
  Trash2, 
  Save, 
  Copy, 
  Clock, 
  AlertCircle, 
  CheckCircle, 
  Database, 
  Mail, 
  Bell, 
  FileText, 
  Zap, 
  Move, 
  Edit3,
  ZoomIn,
  ZoomOut
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AppLayout } from "@/components/layout/AppLayout";

export default function Workflows() {
  const [workflows, setWorkflows] = useState([
    {
      id: 1,
      name: "Import quotidien des données météo",
      status: "active",
      lastRun: "2023-10-15 08:00",
      nextRun: "2023-10-16 08:00",
      trigger: "schedule",
      nodes: 5,
      edges: 4
    },
    {
      id: 2,
      name: "Alerte sur seuil de précipitations",
      status: "active",
      lastRun: "2023-10-15 14:30",
      nextRun: "Sur déclenchement",
      trigger: "event",
      nodes: 3,
      edges: 2
    },
    {
      id: 3,
      name: "Rapport hebdomadaire de production",
      status: "inactive",
      lastRun: "2023-10-12 09:00",
      nextRun: "Jamais",
      trigger: "schedule",
      nodes: 7,
      edges: 6
    }
  ]);

  const [selectedWorkflow, setSelectedWorkflow] = useState(workflows[0]);
  const [isEditing, setIsEditing] = useState(false);
  const [workflowName, setWorkflowName] = useState(selectedWorkflow.name);
  const [nodes, setNodes] = useState([
    { id: "1", type: "trigger", position: { x: 100, y: 100 }, data: { label: "Déclencheur" } },
    { id: "2", type: "action", position: { x: 300, y: 100 }, data: { label: "Action 1" } },
    { id: "3", type: "action", position: { x: 500, y: 100 }, data: { label: "Action 2" } },
    { id: "4", type: "condition", position: { x: 300, y: 250 }, data: { label: "Condition" } },
    { id: "5", type: "action", position: { x: 500, y: 250 }, data: { label: "Action 3" } }
  ]);

  const [edges, setEdges] = useState([
    { id: "e1-2", source: "1", target: "2" },
    { id: "e2-3", source: "2", target: "3" },
    { id: "e2-4", source: "2", target: "4" },
    { id: "e4-5", source: "4", target: "5" }
  ]);

  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const workflowRef = useRef<HTMLDivElement>(null);

  const nodeTypes = [
    { id: "trigger", name: "Déclencheur", icon: Zap, color: "bg-blue-500" },
    { id: "action", name: "Action", icon: Play, color: "bg-green-500" },
    { id: "condition", name: "Condition", icon: AlertCircle, color: "bg-amber-500" },
    { id: "data", name: "Données", icon: Database, color: "bg-purple-500" },
    { id: "notification", name: "Notification", icon: Bell, color: "bg-red-500" }
  ];

  const triggers = [
    { id: "schedule", name: "Planifié", icon: Clock },
    { id: "event", name: "Événement", icon: AlertCircle },
    { id: "webhook", name: "Webhook", icon: Zap }
  ];

  const actions = [
    { id: "email", name: "Email", icon: Mail },
    { id: "notification", name: "Notification", icon: Bell },
    { id: "database", name: "Base de données", icon: Database },
    { id: "api", name: "Appel API", icon: Zap },
    { id: "report", name: "Rapport", icon: FileText }
  ];

  const handleAddNode = (type: string) => {
    const newNode = {
      id: `${nodes.length + 1}`,
      type,
      position: { x: 400, y: 300 },
      data: { label: `${type.charAt(0).toUpperCase() + type.slice(1)} ${nodes.length + 1}` }
    };
    setNodes([...nodes, newNode]);
  };

  const handleDeleteNode = (id: string) => {
    setNodes(nodes.filter(node => node.id !== id));
    setEdges(edges.filter(edge => edge.source !== id && edge.target !== id));
    if (selectedNode === id) setSelectedNode(null);
  };

  const handleNodeSelect = (id: string) => {
    setSelectedNode(id === selectedNode ? null : id);
  };

  const handleSaveWorkflow = () => {
    // In a real app, this would save to the backend
    setIsEditing(false);
    // Update the workflow in the list
    setWorkflows(workflows.map(w => 
      w.id === selectedWorkflow.id 
        ? { ...w, name: workflowName } 
        : w
    ));
    setSelectedWorkflow({ ...selectedWorkflow, name: workflowName });
  };

  const handleRunWorkflow = () => {
    // Simulate running workflow
    console.log("Running workflow:", selectedWorkflow.name);
  };

  return (
    <AppLayout>
      <div className="p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Workflows Automatisés</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Créez, gérez et surveillez vos processus automatisés avec notre constructeur visuel
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Workflow List */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 mb-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Workflows</h2>
                <Button variant="default">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="space-y-3">
                {workflows.map((workflow) => (
                  <div
                    key={workflow.id}
                    onClick={() => {
                      setSelectedWorkflow(workflow);
                      setWorkflowName(workflow.name);
                      setIsEditing(false);
                    }}
                    className={`p-4 rounded-xl cursor-pointer transition-all ${
                      selectedWorkflow.id === workflow.id
                        ? "bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800"
                        : "bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-600"
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-gray-900 dark:text-white truncate">
                        {workflow.name}
                      </h3>
                      <div className={`w-3 h-3 rounded-full ${
                        workflow.status === "active" ? "bg-green-500" : "bg-gray-400"
                      }`}></div>
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      {workflow.nodes} nœuds, {workflow.edges} connexions
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-500 dark:text-gray-400">
                        Dernier: {workflow.lastRun}
                      </span>
                      <span className={`${
                        workflow.status === "active" 
                          ? "text-green-600 dark:text-green-400" 
                          : "text-gray-500 dark:text-gray-400"
                      }`}>
                        {workflow.nextRun}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Workflow Stats */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Statistiques</h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                      <Play className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white">Actifs</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Workflows en cours</div>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    {workflows.filter(w => w.status === "active").length}
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                      <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white">Exécutés</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Aujourd'hui</div>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">24</div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                      <AlertCircle className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white">Erreurs</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Ce mois-ci</div>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">2</div>
                </div>
              </div>
            </div>
          </div>

          {/* Workflow Builder */}
          <div className="lg:col-span-3">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 mb-6">
              <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
                <div>
                  {isEditing ? (
                    <input
                      type="text"
                      value={workflowName}
                      onChange={(e) => setWorkflowName(e.target.value)}
                      className="text-2xl font-bold bg-transparent border-b border-gray-300 dark:border-gray-600 focus:outline-none focus:border-green-500 text-gray-900 dark:text-white"
                      autoFocus
                    />
                  ) : (
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {selectedWorkflow.name}
                    </h2>
                  )}
                  <div className="flex items-center gap-4 mt-2">
                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${
                      selectedWorkflow.status === "active"
                        ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                        : "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300"
                    }`}>
                      <div className={`w-2 h-2 rounded-full ${
                        selectedWorkflow.status === "active" ? "bg-green-500" : "bg-gray-400"
                      }`}></div>
                      {selectedWorkflow.status === "active" ? "Actif" : "Inactif"}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Dernier: {selectedWorkflow.lastRun}
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-3">
                  <Button 
                    variant="secondary" 
                    onClick={handleRunWorkflow}
                    className="flex items-center gap-2"
                  >
                    <Play className="h-4 w-4" />
                    Exécuter
                  </Button>
                  
                  {isEditing ? (
                    <Button 
                      variant="default" 
                      onClick={handleSaveWorkflow}
                      className="flex items-center gap-2"
                    >
                      <Save className="h-4 w-4" />
                      Sauvegarder
                    </Button>
                  ) : (
                    <Button 
                      variant="secondary" 
                      onClick={() => setIsEditing(true)}
                      className="flex items-center gap-2"
                    >
                      <Edit3 className="h-4 w-4" />
                      Éditer
                    </Button>
                  )}
                  
                  <Button variant="secondary" className="flex items-center gap-2">
                    <Copy className="h-4 w-4" />
                    Dupliquer
                  </Button>
                  
                  <Button variant="secondary" className="flex items-center gap-2">
                    <Trash2 className="h-4 w-4" />
                    Supprimer
                  </Button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Node Palette */}
                <div className="lg:col-span-1">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Composants</h3>
                  
                  <div className="space-y-3">
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Déclencheurs</h4>
                      <div className="space-y-2">
                        {triggers.map((trigger) => {
                          const Icon = trigger.icon;
                          return (
                            <div
                              key={trigger.id}
                              onClick={() => handleAddNode("trigger")}
                              className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                            >
                              <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                <Icon className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                              </div>
                              <span className="text-sm text-gray-900 dark:text-white">{trigger.name}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Actions</h4>
                      <div className="space-y-2">
                        {actions.map((action) => {
                          const Icon = action.icon;
                          return (
                            <div
                              key={action.id}
                              onClick={() => handleAddNode("action")}
                              className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                            >
                              <div className="w-8 h-8 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                                <Icon className="h-4 w-4 text-green-600 dark:text-green-400" />
                              </div>
                              <span className="text-sm text-gray-900 dark:text-white">{action.name}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Autres</h4>
                      <div className="space-y-2">
                        {nodeTypes.filter(nt => !["trigger", "action"].includes(nt.id)).map((nodeType) => {
                          const Icon = nodeType.icon;
                          return (
                            <div
                              key={nodeType.id}
                              onClick={() => handleAddNode(nodeType.id)}
                              className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                            >
                              <div className={`w-8 h-8 rounded-lg ${nodeType.color} flex items-center justify-center`}>
                                <Icon className="h-4 w-4 text-white" />
                              </div>
                              <span className="text-sm text-gray-900 dark:text-white">{nodeType.name}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Workflow Canvas */}
                <div className="lg:col-span-3">
                  <div className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
                    <div className="bg-gray-50 dark:bg-gray-700/50 px-4 py-3 border-b border-gray-200 dark:border-gray-700">
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium text-gray-900 dark:text-white">Constructeur Visuel</h3>
                        <div className="flex items-center gap-2">
                          <Button variant="secondary">
                            <Move className="h-4 w-4" />
                          </Button>
                          <Button variant="secondary">
                            <ZoomIn className="h-4 w-4" />
                          </Button>
                          <Button variant="secondary">
                            <ZoomOut className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                    
                    <div 
                      ref={workflowRef}
                      className="h-96 bg-gray-50 dark:bg-gray-800 relative overflow-hidden"
                      style={{ backgroundImage: 'radial-gradient(circle, #e5e7eb 1px, transparent 1px)', backgroundSize: '20px 20px' }}
                    >
                      {/* Workflow nodes would be rendered here */}
                      {nodes.map((node) => {
                        const nodeType = nodeTypes.find(nt => nt.id === node.type);
                        const Icon = nodeType?.icon || Workflow;
                        const isSelected = selectedNode === node.id;
                        
                        return (
                          <div
                            key={node.id}
                            onClick={() => handleNodeSelect(node.id)}
                            className={`absolute w-32 h-20 rounded-lg shadow-md cursor-move transition-all ${
                              isSelected 
                                ? "ring-2 ring-green-500 shadow-lg" 
                                : "ring-1 ring-gray-300 dark:ring-gray-600"
                            }`}
                            style={{
                              left: node.position.x,
                              top: node.position.y,
                              backgroundColor: nodeType?.color.replace("500", "400") || "#94a3b8"
                            }}
                          >
                            <div className="p-3 h-full flex flex-col">
                              <div className="flex items-center gap-2 mb-1">
                                <Icon className="h-4 w-4 text-white" />
                                <span className="text-xs font-medium text-white truncate">
                                  {node.data.label}
                                </span>
                              </div>
                              <div className="mt-auto flex justify-between">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleDeleteNode(node.id);
                                  }}
                                  className="text-white/80 hover:text-white"
                                >
                                  <Trash2 className="h-3 w-3" />
                                </button>
                                <div className="text-white/60 text-xs">
                                  {node.type}
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                      
                      {/* Edges would be rendered here */}
                      {edges.map((edge) => {
                        const sourceNode = nodes.find(n => n.id === edge.source);
                        const targetNode = nodes.find(n => n.id === edge.target);
                        
                        if (!sourceNode || !targetNode) return null;
                        
                        return (
                          <svg
                            key={edge.id}
                            className="absolute top-0 left-0 w-full h-full pointer-events-none"
                            style={{ zIndex: 1 }}
                          >
                            <line
                              x1={sourceNode.position.x + 64}
                              y1={sourceNode.position.y + 40}
                              x2={targetNode.position.x + 64}
                              y2={targetNode.position.y + 40}
                              stroke="#94a3b8"
                              strokeWidth="2"
                              markerEnd="url(#arrowhead)"
                            />
                          </svg>
                        );
                      })}
                      
                      <svg className="hidden">
                        <defs>
                          <marker
                            id="arrowhead"
                            markerWidth="10"
                            markerHeight="7"
                            refX="9"
                            refY="3.5"
                            orient="auto"
                          >
                            <polygon points="0 0, 10 3.5, 0 7" fill="#94a3b8" />
                          </marker>
                        </defs>
                      </svg>
                      
                      {nodes.length === 0 && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center text-gray-500 dark:text-gray-400">
                            <Workflow className="h-12 w-12 mx-auto mb-4" />
                            <p className="font-medium">Commencez par ajouter un composant</p>
                            <p className="text-sm mt-1">Sélectionnez un déclencheur dans la palette</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Node Properties Panel */}
                  {selectedNode && (
                    <div className="mt-6 bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                        Propriétés du Nœud
                      </h3>
                      
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Nom du nœud
                          </label>
                          <input
                            type="text"
                            defaultValue={nodes.find(n => n.id === selectedNode)?.data.label}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Type
                          </label>
                          <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-transparent">
                            <SelectItem value="Trigger">Trigger</SelectItem>
                            <SelectItem value="Action">Action</SelectItem>
                            <SelectItem value="Condition">Condition</SelectItem>
                            <SelectItem value="Data">Data</SelectItem>
                          </select>
                        </div>
                        
                        <div className="flex gap-3 pt-2">
                          <Button variant="default">
                            Appliquer
                          </Button>
                          <Button variant="secondary">
                            Annuler
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            {/* Workflow Execution History */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Historique d'Exécution</h2>
              
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                  <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Date & Heure
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Statut
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Durée
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">
                        2023-10-15 08:00:12
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Succès
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">
                        2.4s
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">
                        <Button variant="secondary">
                          Détails
                        </Button>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">
                        2023-10-14 08:00:08
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Succès
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">
                        2.1s
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">
                        <Button variant="secondary">
                          Détails
                        </Button>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">
                        2023-10-13 08:00:15
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400">
                          <AlertCircle className="h-3 w-3 mr-1" />
                          Avertissement
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">
                        3.7s
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">
                        <Button variant="secondary">
                          Détails
                        </Button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}