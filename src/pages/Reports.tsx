import { useState, useEffect } from 'react'
import { AppLayout } from '@/components/layout/AppLayout'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Modal } from '@/components/ui/Modal'
import { Select } from '@/components/ui/Select'
import { Loader } from '@/components/ui/Loader'
import { api } from '@/services/api'
import { downloadBlob } from '@/utils/download'
import {
  BarChart as DocumentChartBarIcon,
  Download as ArrowDownTrayIcon,
  Calendar as CalendarDaysIcon,
  BarChart2 as ChartBarIcon,
  FileText as DocumentTextIcon,
  Table as TableCellsIcon,
  Image as PhotoIcon,
  Clock as ClockIcon,
  CheckCircle as CheckCircleIcon,
  AlertTriangle as ExclamationTriangleIcon,
  Eye as EyeIcon,
  Trash2 as TrashIcon,
  Filter as FunnelIcon,
  RefreshCw as RefreshIcon,
  Share2 as ShareIcon,
  Save as SaveIcon
} from 'lucide-react'

interface Report {
  id: string
  name: string
  description: string
  type: string
  format: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  created_at: string
  completed_at?: string
  file_size?: number
  download_url?: string
  parameters: Record<string, any>
  created_by: string
  shared_with?: string[]
}

interface ReportTemplate {
  id: string
  name: string
  description: string
  type: string
  fields: string[]
  filters: string[]
  formats: string[]
}

interface ReportFilter {
  field: string
  operator: string
  value: string
}

export default function ReportsPage() {
  const [reports, setReports] = useState<Report[]>([])
  const [templates, setTemplates] = useState<ReportTemplate[]>([])
  const [loading, setLoading] = useState(false)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showScheduleModal, setShowScheduleModal] = useState(false)
  const [showShareModal, setShowShareModal] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [selectedTemplate, setSelectedTemplate] = useState<ReportTemplate | null>(null)
  const [selectedReport, setSelectedReport] = useState<Report | null>(null)
  const [filter, setFilter] = useState('all')
  const [customFilters, setCustomFilters] = useState<ReportFilter[]>([
    { field: '', operator: '=', value: '' }
  ])

  const [reportForm, setReportForm] = useState({
    name: '',
    description: '',
    template_id: '',
    format: 'pdf',
    date_range: '30d',
    start_date: '',
    end_date: '',
    filters: {} as Record<string, any>,
    include_charts: true,
    include_summary: true,
    include_raw_data: false
  })

  const [scheduleForm, setScheduleForm] = useState({
    name: '',
    template_id: '',
    frequency: 'weekly',
    time: '09:00',
    recipients: '',
    format: 'pdf'
  })

  const [shareForm, setShareForm] = useState({
    report_id: '',
    emails: '',
    message: ''
  })

  useEffect(() => {
    loadReports()
    loadTemplates()
  }, [filter])

  const loadReports = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        per_page: '50',
        ...(filter !== 'all' && { status: filter })
      })
      const response = await api.get(`/reports?${params}`)
      setReports(response.data.reports || [])
    } catch (error) {
      console.error('Error loading reports:', error)
      // Mock data
      setReports([
        {
          id: '1',
          name: 'Rapport de Production Mensuel',
          description: 'Analyse de la production agricole du mois',
          type: 'production',
          format: 'pdf',
          status: 'completed',
          created_at: new Date().toISOString(),
          completed_at: new Date().toISOString(),
          file_size: 2048576,
          download_url: '/reports/1/download',
          parameters: { date_range: '30d', countries: ['Togo', 'Ghana'] },
          created_by: 'Utilisateur',
          shared_with: ['admin@example.com', 'manager@example.com']
        },
        {
          id: '2',
          name: 'Analyse des Prix',
          description: 'Évolution des prix des principales cultures',
          type: 'price_analysis',
          format: 'excel',
          status: 'processing',
          created_at: new Date(Date.now() - 300000).toISOString(),
          parameters: { crops: ['maïs', 'riz'], period: '6m' },
          created_by: 'Utilisateur'
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  const loadTemplates = async () => {
    try {
      const response = await api.get('/reports/templates')
      // Ensure templates is always an array
      setTemplates(Array.isArray(response.data) ? response.data : [])
    } catch (error) {
      console.error('Error loading templates:', error)
      // Mock templates
      setTemplates([
        {
          id: '1',
          name: 'Rapport de Production',
          description: 'Analyse détaillée de la production agricole',
          type: 'production',
          fields: ['production_tonnes', 'yield_per_hectare', 'surface_area'],
          filters: ['country', 'crop', 'date_range'],
          formats: ['pdf', 'excel', 'csv']
        },
        {
          id: '2',
          name: 'Analyse des Prix',
          description: 'Évolution des prix et tendances du marché',
          type: 'price_analysis',
          fields: ['price_usd', 'price_local', 'volume', 'volatility'],
          filters: ['crop', 'market', 'date_range'],
          formats: ['pdf', 'excel', 'csv']
        },
        {
          id: '3',
          name: 'Prédictions et Alertes',
          description: 'Rapport sur les prédictions et alertes émises',
          type: 'predictions',
          fields: ['prediction_accuracy', 'alert_count', 'response_time'],
          filters: ['type', 'severity', 'date_range'],
          formats: ['pdf', 'csv']
        },
        {
          id: '4',
          name: 'Rapport Météorologique',
          description: 'Conditions météorologiques et prévisions',
          type: 'weather',
          fields: ['temperature', 'humidity', 'precipitation', 'wind_speed'],
          filters: ['location', 'date_range'],
          formats: ['pdf', 'excel']
        },
        {
          id: '5',
          name: 'Rapport Financier',
          description: 'Analyse des coûts et des revenus agricoles',
          type: 'financial',
          fields: ['costs', 'revenue', 'profit_margin', 'roi'],
          filters: ['crop', 'period', 'region'],
          formats: ['pdf', 'excel']
        }
      ])
    }
  }

  const createReport = async () => {
    try {
      setLoading(true)
      // Safety check
      if (!Array.isArray(templates)) {
        alert('Modèles non disponibles')
        return
      }
      
      const template = templates.find(t => t.id === reportForm.template_id)
      const reportData = {
        ...reportForm,
        template_name: template?.name
      }
      await api.post('/reports', reportData)
      setShowCreateModal(false)
      resetForm()
      loadReports()
    } catch (error: any) {
      alert(error.response?.data?.detail || 'Erreur lors de la création du rapport')
    } finally {
      setLoading(false)
    }
  }

  const scheduleReport = async () => {
    try {
      // Safety check
      if (!Array.isArray(templates)) {
        alert('Modèles non disponibles')
        return
      }
      
      await api.post('/reports/schedule', scheduleForm)
      setShowScheduleModal(false)
      setScheduleForm({
        name: '',
        template_id: '',
        frequency: 'weekly',
        time: '09:00',
        recipients: '',
        format: 'pdf'
      })
      alert('Rapport planifié avec succès')
    } catch (error: any) {
      alert(error.response?.data?.detail || 'Erreur lors de la planification')
    }
  }

  const downloadReport = async (report: Report) => {
    try {
      const response = await api.get(`/reports/${report.id}/download`, {
        responseType: 'blob'
      })
      const contentType = response.headers['content-type'] || 'application/octet-stream'
      const extension = report.format === 'excel' ? 'xlsx' : report.format
      downloadBlob(response.data, `${report.name}.${extension}`, contentType)
    } catch (error) {
      alert('Erreur lors du téléchargement')
    }
  }

  const deleteReport = async (reportId: string) => {
    if (confirm('Supprimer ce rapport ?')) {
      try {
        await api.delete(`/reports/${reportId}`)
        loadReports()
      } catch (error) {
        alert('Erreur lors de la suppression')
      }
    }
  }

  const generateQuickReport = async (_type: string) => {
    try {
      setLoading(true)
      // Since the backend endpoint doesn't exist, we'll show a friendly message
      alert('La fonction de génération de rapports rapides n\'est pas encore disponible.')
      
      // If you want to implement this later, the correct endpoint would be:
      // await api.post('/reports/quick', {
      //   type,
      //   format: 'pdf',
      //   date_range: '30d'
      // })
      
      // Auto-download or show success message
      // alert('Rapport généré avec succès')
      // loadReports()
    } catch (error: any) {
      alert('Erreur lors de la génération')
    } finally {
      setLoading(false)
    }
  }

  const shareReport = async () => {
    try {
      await api.post(`/reports/${shareForm.report_id}/share`, shareForm)
      setShowShareModal(false)
      setShareForm({
        report_id: '',
        emails: '',
        message: ''
      })
      alert('Rapport partagé avec succès')
    } catch (error: any) {
      alert('Erreur lors du partage')
    }
  }

  const resetForm = () => {
    setReportForm({
      name: '',
      description: '',
      template_id: '',
      format: 'pdf',
      date_range: '30d',
      start_date: '',
      end_date: '',
      filters: {},
      include_charts: true,
      include_summary: true,
      include_raw_data: false
    })
    setSelectedTemplate(null)
  }

  const addFilter = () => {
    setCustomFilters([...customFilters, { field: '', operator: '=', value: '' }])
  }

  const updateFilter = (index: number, field: keyof ReportFilter, value: string) => {
    const newFilters = [...customFilters]
    newFilters[index][field] = value
    setCustomFilters(newFilters)
  }

  const removeFilter = (index: number) => {
    if (customFilters.length > 1) {
      const newFilters = [...customFilters]
      newFilters.splice(index, 1)
      setCustomFilters(newFilters)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircleIcon className="w-5 h-5 text-green-500" />
      case 'processing': return <ClockIcon className="w-5 h-5 text-yellow-500" />
      case 'failed': return <ExclamationTriangleIcon className="w-5 h-5 text-red-500" />
      default: return <ClockIcon className="w-5 h-5 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800'
      case 'processing': return 'bg-yellow-100 text-yellow-800'
      case 'failed': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const formatFileSize = (bytes?: number) => {
    if (!bytes) return '-'
    const k = 1024
    const sizes = ['B', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const getFormatIcon = (format: string) => {
    switch (format) {
      case 'pdf': return <DocumentTextIcon className="w-5 h-5 text-red-500" />
      case 'excel': return <TableCellsIcon className="w-5 h-5 text-green-500" />
      case 'csv': return <TableCellsIcon className="w-5 h-5 text-blue-500" />
      default: return <DocumentChartBarIcon className="w-5 h-5 text-gray-500" />
    }
  }

  return (
    <AppLayout>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Rapports et Exports</h1>
                <p className="text-gray-600 mt-1">
                  Générez et gérez vos rapports d'analyse agricole
                </p>
              </div>
              <div className="flex space-x-4">
                <Button onClick={() => setShowScheduleModal(true)}>
                  <CalendarDaysIcon className="w-5 h-5 mr-2" />
                  Planifier
                </Button>
                <Button variant="primary" onClick={() => setShowCreateModal(true)}>
                  <DocumentChartBarIcon className="w-5 h-5 mr-2" />
                  Nouveau Rapport
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
            <Button
              onClick={() => generateQuickReport('production')}
              className="p-6 h-auto flex-col space-y-2"
              variant="secondary"
            >
              <ChartBarIcon className="w-8 h-8 text-blue-600" />
              <span className="font-medium">Rapport Production</span>
              <span className="text-sm text-gray-500">Données du mois</span>
            </Button>
            
            <Button
              onClick={() => generateQuickReport('prices')}
              className="p-6 h-auto flex-col space-y-2"
              variant="secondary"
            >
              <DocumentTextIcon className="w-8 h-8 text-green-600" />
              <span className="font-medium">Analyse Prix</span>
              <span className="text-sm text-gray-500">Tendances récentes</span>
            </Button>
            
            <Button
              onClick={() => generateQuickReport('weather')}
              className="p-6 h-auto flex-col space-y-2"
              variant="secondary"
            >
              <PhotoIcon className="w-8 h-8 text-yellow-600" />
              <span className="font-medium">Rapport Météo</span>
              <span className="text-sm text-gray-500">Conditions actuelles</span>
            </Button>
            
            <Button
              onClick={() => generateQuickReport('alerts')}
              className="p-6 h-auto flex-col space-y-2"
              variant="secondary"
            >
              <ExclamationTriangleIcon className="w-8 h-8 text-red-600" />
              <span className="font-medium">Alertes</span>
              <span className="text-sm text-gray-500">Dernières 30 jours</span>
            </Button>
            
            <Button
              onClick={() => generateQuickReport('financial')}
              className="p-6 h-auto flex-col space-y-2"
              variant="secondary"
            >
              <SaveIcon className="w-8 h-8 text-purple-600" />
              <span className="font-medium">Rapport Financier</span>
              <span className="text-sm text-gray-500">Coûts et revenus</span>
            </Button>
          </div>

          {/* Filters */}
          <div className="mb-6 flex flex-wrap justify-between items-center gap-4">
            <div className="flex flex-wrap gap-4">
              <Select value={filter} onChange={(e) => setFilter(e.target.value)}
                options={[
                  { value: 'all', label: 'Tous les rapports' },
                  { value: 'completed', label: 'Terminés' },
                  { value: 'processing', label: 'En cours' },
                  { value: 'failed', label: 'Échoués' }
                ]}
              />
              
              <Button 
                variant="secondary" 
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center"
              >
                <FunnelIcon className="w-4 h-4 mr-2" />
                Filtres avancés
              </Button>
              
              <Button 
                variant="secondary" 
                onClick={loadReports}
                className="flex items-center"
              >
                <RefreshIcon className="w-4 h-4 mr-2" />
                Actualiser
              </Button>
            </div>
            
            <div className="text-sm text-gray-500">
              {reports.length} rapport{reports.length !== 1 ? 's' : ''} trouvé{reports.length !== 1 ? 's' : ''}
            </div>
          </div>
          
          {/* Advanced Filters */}
          {showFilters && (
            <div className="mb-6 bg-white p-4 rounded-lg shadow">
              <h3 className="font-medium text-gray-900 mb-3">Filtres avancés</h3>
              <div className="space-y-3">
                {customFilters.map((filter, index) => (
                  <div key={index} className="flex flex-wrap gap-2 items-end">
                    <div className="flex-1 min-w-[150px]">
                      <label className="block text-xs font-medium text-gray-700 mb-1">Champ</label>
                      <Input
                        value={filter.field}
                        onChange={(e) => updateFilter(index, 'field', e.target.value)}
                        placeholder="Nom du champ"
                      />
                    </div>
                    
                    <div className="flex-1 min-w-[100px]">
                      <label className="block text-xs font-medium text-gray-700 mb-1">Opérateur</label>
                      <Select
                        value={filter.operator}
                        onChange={(e) => updateFilter(index, 'operator', e.target.value)}
                        options={[
                          { value: '=', label: '=' },
                          { value: '!=', label: '!=' },
                          { value: '>', label: '>' },
                          { value: '<', label: '<' },
                          { value: '>=', label: '>=' },
                          { value: '<=', label: '<=' },
                          { value: 'contains', label: 'contient' },
                          { value: 'starts_with', label: 'commence par' }
                        ]}
                      />
                    </div>
                    
                    <div className="flex-1 min-w-[150px]">
                      <label className="block text-xs font-medium text-gray-700 mb-1">Valeur</label>
                      <Input
                        value={filter.value}
                        onChange={(e) => updateFilter(index, 'value', e.target.value)}
                        placeholder="Valeur"
                      />
                    </div>
                    
                    <div className="flex gap-1">
                      <Button 
                        variant="secondary" 
                        onClick={addFilter}
                        className="p-2"
                      >
                        +
                      </Button>
                      {customFilters.length > 1 && (
                        <Button 
                          variant="secondary" 
                          onClick={() => removeFilter(index)}
                          className="p-2 text-red-600"
                        >
                          -
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="flex justify-end mt-4">
                <Button variant="primary" onClick={loadReports}>
                  Appliquer les filtres
                </Button>
              </div>
            </div>
          )}

          {/* Reports List */}
          {loading ? (
            <div className="flex justify-center py-12">
              <Loader />
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b">
                <h2 className="text-lg font-medium text-gray-900">Mes Rapports</h2>
              </div>
              
              <div className="divide-y divide-gray-200">
                {reports.length === 0 ? (
                  <div className="text-center py-12">
                    <DocumentChartBarIcon className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-2 text-sm font-medium text-gray-900">Aucun rapport</h3>
                    <p className="mt-1 text-sm text-gray-500">
                      Commencez par créer votre premier rapport.
                    </p>
                  </div>
                ) : (
                  reports.map(report => (
                    <div key={report.id} className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          {getFormatIcon(report.format)}
                          <div>
                            <h3 className="text-lg font-medium text-gray-900">
                              {report.name}
                            </h3>
                            <p className="text-gray-600">{report.description}</p>
                            <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                              <span>Créé: {new Date(report.created_at).toLocaleDateString()}</span>
                              {report.completed_at && (
                                <span>Terminé: {new Date(report.completed_at).toLocaleDateString()}</span>
                              )}
                              {report.file_size && (
                                <span>Taille: {formatFileSize(report.file_size)}</span>
                              )}
                              {report.shared_with && report.shared_with.length > 0 && (
                                <span>Partagé avec {report.shared_with.length} personne{report.shared_with.length > 1 ? 's' : ''}</span>
                              )}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-2">
                            {getStatusIcon(report.status)}
                            <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(report.status)}`}>
                              {report.status === 'completed' ? 'Terminé' :
                               report.status === 'processing' ? 'En cours' :
                               report.status === 'failed' ? 'Échoué' : 'En attente'}
                            </span>
                          </div>
                          
                          <div className="flex space-x-2">
                            {report.status === 'completed' && report.download_url && (
                              <Button
                                className="text-sm px-3 py-1"
                                onClick={() => downloadReport(report)}
                              >
                                <ArrowDownTrayIcon className="w-4 h-4 mr-1" />
                                Télécharger
                              </Button>
                            )}
                            
                            <Button
                              className="text-sm px-3 py-1"
                              variant="secondary"
                              onClick={() => {
                                setSelectedReport(report)
                                setShowShareModal(true)
                                setShareForm({
                                  report_id: report.id,
                                  emails: '',
                                  message: `Je vous partage le rapport "${report.name}"`
                                })
                              }}
                            >
                              <ShareIcon className="w-4 h-4" />
                            </Button>
                            
                            <Button
                              className="text-sm px-3 py-1"
                              variant="secondary"
                            >
                              <EyeIcon className="w-4 h-4" />
                            </Button>
                            
                            <Button
                              className="text-sm px-3 py-1 text-red-600 border-red-600 hover:bg-red-50"
                              onClick={() => deleteReport(report.id)}
                            >
                              <TrashIcon className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                      
                      {/* Parameters */}
                      {Object.keys(report.parameters).length > 0 && (
                        <div className="mt-4 p-3 bg-gray-50 rounded">
                          <details>
                            <summary className="cursor-pointer text-sm font-medium text-gray-700">
                              Paramètres du rapport
                            </summary>
                            <div className="mt-2 text-sm text-gray-600">
                              {Object.entries(report.parameters).map(([key, value]) => (
                                <div key={key} className="flex justify-between">
                                  <span className="capitalize">{key.replace('_', ' ')}:</span>
                                  <span>{Array.isArray(value) ? value.join(', ') : String(value)}</span>
                                </div>
                              ))}
                            </div>
                          </details>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Create Report Modal */}
        <Modal
          open={showCreateModal}
          onClose={() => setShowCreateModal(false)}
          title="Créer un nouveau rapport"
        >
          <div className="space-y-6">
            <Input
              label="Nom du rapport"
              value={reportForm.name}
              onChange={(e) => setReportForm({ ...reportForm, name: e.target.value })}
              placeholder="Mon rapport personnalisé"
              required
            />
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                value={reportForm.description}
                onChange={(e) => setReportForm({ ...reportForm, description: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                placeholder="Description du rapport..."
              />
            </div>

            <Select
              label="Modèle de rapport"
              value={reportForm.template_id}
              onChange={(e) => {
                setReportForm({ ...reportForm, template_id: e.target.value })
                setSelectedTemplate(Array.isArray(templates) ? templates.find(t => t.id === e.target.value) || null : null)
              }}
              options={(Array.isArray(templates) ? templates : []).map(template => ({ value: template.id, label: template.name }))}
              required
            >
              <option value="">Sélectionner un modèle</option>
            </Select>

            {selectedTemplate && (
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-blue-900">{selectedTemplate.name}</h4>
                <p className="text-blue-700 text-sm mt-1">{selectedTemplate.description}</p>
                <div className="mt-2 text-sm">
                  <span className="text-blue-700">Formats disponibles: </span>
                  <span className="text-blue-600">{(selectedTemplate.formats || []).join(', ')}</span>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <Select
                label="Format de sortie"
                value={reportForm.format}
                onChange={(e) => setReportForm({ ...reportForm, format: e.target.value })}
                options={((selectedTemplate?.formats || [])).map(format => ({ value: format, label: format.toUpperCase() }))}
              >
                <option value="pdf">PDF</option>
                <option value="excel">Excel</option>
                <option value="csv">CSV</option>
              </Select>

              <Select
                label="Période"
                value={reportForm.date_range}
                onChange={(e) => setReportForm({ ...reportForm, date_range: e.target.value })}
                options={[
                  { value: '7d', label: '7 derniers jours' },
                  { value: '30d', label: '30 derniers jours' },
                  { value: '3m', label: '3 derniers mois' },
                  { value: '6m', label: '6 derniers mois' },
                  { value: '1y', label: '1 an' },
                  { value: 'custom', label: 'Période personnalisée' }
                ]}
              >
                <option value="7d">7 derniers jours</option>
                <option value="30d">30 derniers jours</option>
                <option value="3m">3 derniers mois</option>
                <option value="6m">6 derniers mois</option>
                <option value="1y">1 an</option>
                <option value="custom">Période personnalisée</option>
              </Select>
            </div>

            {reportForm.date_range === 'custom' && (
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Date de début"
                  type="date"
                  value={reportForm.start_date}
                  onChange={(e) => setReportForm({ ...reportForm, start_date: e.target.value })}
                />
                <Input
                  label="Date de fin"
                  type="date"
                  value={reportForm.end_date}
                  onChange={(e) => setReportForm({ ...reportForm, end_date: e.target.value })}
                />
              </div>
            )}

            <div className="space-y-3">
              <h4 className="font-medium">Options d'inclusion</h4>
              
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={reportForm.include_charts}
                  onChange={(e) => setReportForm({ ...reportForm, include_charts: e.target.checked })}
                  className="mr-2"
                />
                Inclure les graphiques
              </label>
              
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={reportForm.include_summary}
                  onChange={(e) => setReportForm({ ...reportForm, include_summary: e.target.checked })}
                  className="mr-2"
                />
                Inclure le résumé exécutif
              </label>
              
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={reportForm.include_raw_data}
                  onChange={(e) => setReportForm({ ...reportForm, include_raw_data: e.target.checked })}
                  className="mr-2"
                />
                Inclure les données brutes
              </label>
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <Button variant="secondary" onClick={() => setShowCreateModal(false)}>
                Annuler
              </Button>
              <Button 
                onClick={createReport}
                disabled={!reportForm.name || !reportForm.template_id}
              >
                Générer le rapport
              </Button>
            </div>
          </div>
        </Modal>

        {/* Schedule Report Modal */}
        <Modal
          open={showScheduleModal}
          onClose={() => setShowScheduleModal(false)}
          title="Planifier un rapport"
        >
          <div className="space-y-4">
            <Input
              label="Nom de la planification"
              value={scheduleForm.name}
              onChange={(e) => setScheduleForm({ ...scheduleForm, name: e.target.value })}
              placeholder="Rapport hebdomadaire"
              required
            />

            <Select
              label="Modèle"
              value={scheduleForm.template_id}
              onChange={(e) => setScheduleForm({ ...scheduleForm, template_id: e.target.value })}
              options={(Array.isArray(templates) ? templates : []).map(template => ({ value: template.id, label: template.name }))}
              required
            >
              <option value="">Sélectionner un modèle</option>
            </Select>

            <div className="grid grid-cols-2 gap-4">
              <Select
                label="Fréquence"
                value={scheduleForm.frequency}
                onChange={(e) => setScheduleForm({ ...scheduleForm, frequency: e.target.value })}
                options={[
                  { value: 'daily', label: 'Quotidien' },
                  { value: 'weekly', label: 'Hebdomadaire' },
                  { value: 'monthly', label: 'Mensuel' }
                ]}
              >
                <option value="daily">Quotidien</option>
                <option value="weekly">Hebdomadaire</option>
                <option value="monthly">Mensuel</option>
              </Select>

              <Input
                label="Heure"
                type="time"
                value={scheduleForm.time}
                onChange={(e) => setScheduleForm({ ...scheduleForm, time: e.target.value })}
              />
            </div>

            <Input
              label="Destinataires (emails)"
              value={scheduleForm.recipients}
              onChange={(e) => setScheduleForm({ ...scheduleForm, recipients: e.target.value })}
              placeholder="email1@example.com, email2@example.com"
            />

            <div className="flex justify-end space-x-3 pt-4">
              <Button variant="secondary" onClick={() => setShowScheduleModal(false)}>
                Annuler
              </Button>
              <Button 
                onClick={scheduleReport}
                disabled={!scheduleForm.name || !scheduleForm.template_id}
              >
                Planifier
              </Button>
            </div>
          </div>
        </Modal>

        {/* Share Report Modal */}
        <Modal
          open={showShareModal}
          onClose={() => setShowShareModal(false)}
          title="Partager le rapport"
        >
          <div className="space-y-4">
            {selectedReport && (
              <div className="p-3 bg-gray-50 rounded">
                <h4 className="font-medium">{selectedReport.name}</h4>
                <p className="text-sm text-gray-600">{selectedReport.description}</p>
              </div>
            )}
            
            <Input
              label="Emails des destinataires"
              value={shareForm.emails}
              onChange={(e) => setShareForm({ ...shareForm, emails: e.target.value })}
              placeholder="email1@example.com, email2@example.com"
              required
            />
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Message (optionnel)
              </label>
              <textarea
                value={shareForm.message}
                onChange={(e) => setShareForm({ ...shareForm, message: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                placeholder="Ajoutez un message personnalisé..."
              />
            </div>
            
            <div className="flex justify-end space-x-3 pt-4">
              <Button variant="secondary" onClick={() => setShowShareModal(false)}>
                Annuler
              </Button>
              <Button 
                onClick={shareReport}
                disabled={!shareForm.emails}
              >
                Partager
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </AppLayout>
  )
}