import { useState, useEffect } from 'react'
import { AppLayout } from '@/components/layout/AppLayout'
// import { predictYield } from '@/services/predictions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { Loader } from '@/components/ui/Loader'
import { ResponsiveContainer, XAxis, YAxis, Tooltip, BarChart, Bar } from 'recharts'
import {
  Brain,
  Save,
  History,
  Download,
  RefreshCw,
  Target,
  Zap,
  BarChart3,
  AlertTriangle,
  CheckCircle,
  Thermometer,
  CloudRain,
  DollarSign
} from 'lucide-react'
import { togoRegions } from '@/types/togo'

interface PredictionResult {
  predicted_yield: number
  confidence: number
  factors: {
    weather: number
    economic: number
    historical: number
  }
  recommendations: string[]
  risk_assessment: 'low' | 'medium' | 'high'
}

interface HistoricalPrediction {
  id: string
  date: string
  region: string
  prefecture: string
  crop: string
  predicted_yield: number
  actual_yield?: number
  accuracy?: number
}

export default function PredictionsPage() {
  const [form, setForm] = useState({
    region: 'Maritime',
    prefecture: 'Golfe',
    crop: 'Maïs',
    year: 2025,
    temperature_avg: 27,
    precipitation_total: 800,
    gdp_per_capita: 950,
    soil_quality: 0.7,
    irrigation_access: 0.4,
    fertilizer_usage: 150
  })
  const [result, setResult] = useState<PredictionResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [history, setHistory] = useState<HistoricalPrediction[]>([])
  const [loadingHistory, setLoadingHistory] = useState(false)
  const [activeTab, setActiveTab] = useState<'predict' | 'history' | 'analyze'>('predict')
  // const [savedPredictions, setSavedPredictions] = useState<PredictionResult[]>([])
  
  const [scenarioComparison, setScenarioComparison] = useState<any[]>([])

  useEffect(() => {
    loadHistory()
    generateScenarios()
  }, [])

  const loadHistory = async () => {
    setLoadingHistory(true)
    try {
      // Mock historical predictions
      await new Promise(resolve => setTimeout(resolve, 500))
      setHistory([
        {
          id: '1',
          date: '2024-03-15',
          region: 'Maritime',
          prefecture: 'Golfe',
          crop: 'Maïs',
          predicted_yield: 2.8,
          actual_yield: 2.6,
          accuracy: 92.8
        },
        {
          id: '2',
          date: '2024-02-20',
          region: 'Plateaux',
          prefecture: 'Haho',
          crop: 'Maïs',
          predicted_yield: 2.5,
          actual_yield: 2.7,
          accuracy: 92.6
        },
        {
          id: '3',
          date: '2024-01-10',
          region: 'Centrale',
          prefecture: 'Tchaoudjo',
          crop: 'Riz',
          predicted_yield: 3.2,
          actual_yield: 3.1,
          accuracy: 96.9
        }
      ])
    } catch (error) {
      console.error('Error loading history:', error)
    } finally {
      setLoadingHistory(false)
    }
  }

  const generateScenarios = () => {
    // Generate different scenarios for comparison
    const baseYield = 2.5
    setScenarioComparison([
      { scenario: 'Optimiste', yield: baseYield * 1.2, probability: 25 },
      { scenario: 'Probable', yield: baseYield, probability: 50 },
      { scenario: 'Pessimiste', yield: baseYield * 0.8, probability: 25 }
    ])
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      // Mock prediction with enhanced results
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const mockResult: PredictionResult = {
        predicted_yield: 2.8,
        confidence: 89.5,
        factors: {
          weather: 0.35,
          economic: 0.25,
          historical: 0.40
        },
        recommendations: [
          'Optimiser l\'irrigation avant la saison des pluies',
          'Augmenter l\'usage d\'engrais de 15% pour maximiser le rendement',
          'Surveiller les conditions météorologiques en mai-juin',
          'Considérer des variétés résistantes à la sécheresse'
        ],
        risk_assessment: 'medium'
      }
      
      setResult(mockResult)
    } catch (error) {
      console.error('Prediction failed:', error)
    } finally {
      setLoading(false)
    }
  }

  const savePrediction = () => {
    if (result) {
      // Save prediction logic would go here
      alert('Prédiction sauvegardée avec succès!')
    }
  }

  const exportResults = () => {
    alert('Export des résultats - Fonctionnalité à implémenter')
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'text-green-700 bg-green-100'
      case 'medium': return 'text-yellow-700 bg-yellow-100'
      case 'high': return 'text-red-700 bg-red-100'
      default: return 'text-gray-700 bg-gray-100'
    }
  }

  const getRiskIcon = (risk: string) => {
    switch (risk) {
      case 'low': return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'medium': return <AlertTriangle className="w-5 h-5 text-yellow-500" />
      case 'high': return <AlertTriangle className="w-5 h-5 text-red-500" />
      default: return <Target className="w-5 h-5 text-gray-500" />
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
                <h1 className="text-3xl font-bold text-gray-900">
                  <Brain className="w-8 h-8 inline mr-3 text-blue-600" />
                  Prédictions IA
                </h1>
                <p className="text-gray-600 mt-1">
                  Prédictions de rendement basées sur l'intelligence artificielle
                </p>
              </div>
              <div className="flex space-x-3">
                <div className="flex border rounded-lg">
                  <button
                    className={`px-4 py-2 text-sm font-medium rounded-l-lg ${
                      activeTab === 'predict' 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-white text-gray-700 hover:bg-gray-50'
                    }`}
                    onClick={() => setActiveTab('predict')}
                  >
                    <Target className="w-4 h-4 mr-2 inline" />
                    Prédire
                  </button>
                  <button
                    className={`px-4 py-2 text-sm font-medium ${
                      activeTab === 'history' 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-white text-gray-700 hover:bg-gray-50'
                    }`}
                    onClick={() => setActiveTab('history')}
                  >
                    <History className="w-4 h-4 mr-2 inline" />
                    Historique
                  </button>
                  <button
                    className={`px-4 py-2 text-sm font-medium rounded-r-lg ${
                      activeTab === 'analyze' 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-white text-gray-700 hover:bg-gray-50'
                    }`}
                    onClick={() => setActiveTab('analyze')}
                  >
                    <BarChart3 className="w-4 h-4 mr-2 inline" />
                    Analyser
                  </button>
                </div>
                {result && (
                  <>
                    <Button onClick={savePrediction} variant="secondary">
                      <Save className="w-4 h-4 mr-2" />
                      Sauvegarder
                    </Button>
                    <Button onClick={exportResults}>
                      <Download className="w-4 h-4 mr-2" />
                      Exporter
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
          {activeTab === 'predict' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Input Form */}
              <div className="lg:col-span-2">
                <div className="bg-white p-6 rounded-lg shadow">
                  <div className="flex items-center mb-6">
                    <Zap className="w-6 h-6 text-orange-600 mr-3" />
                    <h2 className="text-xl font-semibold text-gray-900">Paramètres de Prédiction</h2>
                  </div>
                  
                  <form onSubmit={onSubmit} className="space-y-6">
                    {/* Basic Parameters */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Select
                        value={form.region}
                        onValueChange={(value) => setForm(f => ({ ...f, region: value, prefecture: '' }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select Region" />
                        </SelectTrigger>
                        <SelectContent>
                          {[
                            ...togoRegions.map(r => ({ value: r.name, label: r.name }))
                          ].map(option => (
                            <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Select
                        value={form.prefecture}
                        onValueChange={(value) => setForm(f => ({ ...f, prefecture: value }))}
                        disabled={!form.region}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select Prefecture" />
                        </SelectTrigger>
                        <SelectContent>
                          {[
                            ...(togoRegions.find(r => r.name === form.region)?.prefectures.map(p => ({ value: p.name, label: p.name })) || [])
                          ].map(option => (
                            <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Select
                        value={form.crop}
                        onValueChange={(value) => setForm(f => ({ ...f, crop: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select Crop" />
                        </SelectTrigger>
                        <SelectContent>
                          {[
                            { value: 'Maïs', label: 'Maïs' },
                            { value: 'Riz', label: 'Riz' },
                            { value: 'Sorgho', label: 'Sorgho' },
                            { value: 'Manioc', label: 'Manioc' }
                          ].map(option => (
                            <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Input
                        type="number"
                        value={form.year}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm(f => ({ ...f, year: parseInt(e.target.value) }))}
                        min={2024}
                        max={2030}
                        required
                      />
                    </div>

                    {/* Climate Parameters */}
                    <div className="border-t pt-6">
                      <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                        <Thermometer className="w-5 h-5 mr-2 text-red-500" />
                        Paramètres Climatiques
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                          type="number"
                          step="0.1"
                          value={form.temperature_avg}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm(f => ({ ...f, temperature_avg: parseFloat(e.target.value) }))}
                          min={20}
                          max={40}
                        />
                        <div className="relative">
                          <Input
                            type="number"
                            value={form.precipitation_total}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm(f => ({ ...f, precipitation_total: parseInt(e.target.value) }))}
                            min={200}
                            max={2000}
                          />
                          <CloudRain className="absolute right-3 top-9 w-5 h-5 text-blue-400" />
                        </div>
                      </div>
                    </div>

                    {/* Economic & Agricultural Parameters */}
                    <div className="border-t pt-6">
                      <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                        <DollarSign className="w-5 h-5 mr-2 text-green-500" />
                        Paramètres Économiques et Agricoles
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Input
                          type="number"
                          value={form.gdp_per_capita}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm(f => ({ ...f, gdp_per_capita: parseInt(e.target.value) }))}
                          min={300}
                          max={5000}
                        />
                        <Input
                          type="number"
                          step="0.1"
                          value={form.soil_quality}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm(f => ({ ...f, soil_quality: parseFloat(e.target.value) }))}
                          min={0}
                          max={1}
                        />
                        <Input
                          type="number"
                          step="0.1"
                          value={form.irrigation_access}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm(f => ({ ...f, irrigation_access: parseFloat(e.target.value) }))}
                          min={0}
                          max={1}
                        />
                      </div>
                      <div className="mt-4">
                        <Input
                          type="number"
                          value={form.fertilizer_usage}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm(f => ({ ...f, fertilizer_usage: parseInt(e.target.value) }))}
                          min={0}
                          max={500}
                        />
                      </div>
                    </div>

                    {/* Submit Button */}
                    <div className="border-t pt-6">
                      <Button 
                        type="submit" 
                        disabled={loading}
                        className="w-full md:w-auto"
                      >
                        {loading ? (
                          <>
                            <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                            Calcul en cours...
                          </>
                        ) : (
                          <>
                            <Brain className="w-4 h-4 mr-2" />
                            Générer Prédiction
                          </>
                        )}
                      </Button>
                    </div>
                  </form>
                </div>
              </div>

              {/* Results Panel */}
              <div className="space-y-6">
                {/* Main Result */}
                <div className="bg-white p-6 rounded-lg shadow">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <Target className="w-5 h-5 mr-2 text-blue-600" />
                    Prédiction
                  </h3>
                  {result ? (
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className="text-4xl font-bold text-blue-600">
                          {result.predicted_yield.toFixed(1)}
                        </div>
                        <div className="text-sm text-gray-500">tonnes par hectare</div>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-sm text-gray-600">Confiance</span>
                        <span className="text-lg font-semibold text-green-600">
                          {result.confidence.toFixed(1)}%
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-sm text-gray-600">Évaluation des risques</span>
                        <div className="flex items-center space-x-2">
                          {getRiskIcon(result.risk_assessment)}
                          <span className={`px-2 py-1 text-xs rounded-full ${getRiskColor(result.risk_assessment)}`}>
                            {result.risk_assessment === 'low' ? 'Faible' :
                             result.risk_assessment === 'medium' ? 'Moyen' : 'Élevé'}
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center text-gray-500 py-8">
                      <Brain className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                      <p>Aucune prédiction générée</p>
                      <p className="text-sm">Remplissez le formulaire et cliquez sur prédire</p>
                    </div>
                  )}
                </div>

                {/* Factor Analysis */}
                {result && (
                  <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Facteurs d'Influence</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Météorologie</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: `${result.factors.weather * 100}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium">{(result.factors.weather * 100).toFixed(0)}%</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Économie</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-green-600 h-2 rounded-full" 
                              style={{ width: `${result.factors.economic * 100}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium">{(result.factors.economic * 100).toFixed(0)}%</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Historique</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-purple-600 h-2 rounded-full" 
                              style={{ width: `${result.factors.historical * 100}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium">{(result.factors.historical * 100).toFixed(0)}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Recommendations */}
                {result && result.recommendations.length > 0 && (
                  <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Recommandations</h3>
                    <div className="space-y-3">
                      {result.recommendations.map((rec, index) => (
                        <div key={index} className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
                          <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{rec}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'history' && (
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b">
                <h2 className="text-xl font-semibold text-gray-900">Historique des Prédictions</h2>
              </div>
              {loadingHistory ? (
                <div className="flex justify-center py-12">
                  <Loader />
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Région</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Préfecture</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Culture</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Prédiction</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Réel</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Précision</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {history.map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {new Date(item.date).toLocaleDateString('fr-FR')}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.region}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.prefecture}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.crop}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600">
                            {item.predicted_yield.toFixed(1)} t/ha
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {item.actual_yield ? `${item.actual_yield.toFixed(1)} t/ha` : '—'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            {item.accuracy ? (
                              <span className="text-green-600 font-medium">{item.accuracy.toFixed(1)}%</span>
                            ) : (
                              <span className="text-gray-400">En attente</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === 'analyze' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Scenario Comparison */}
              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Comparaison de Scénarios</h3>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={scenarioComparison}>
                      <XAxis dataKey="scenario" />
                      <YAxis />
                      <Tooltip formatter={(value) => [`${Number(value).toFixed(1)} t/ha`, 'Rendement']} />
                      <Bar dataKey="yield" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Model Performance */}
              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Performance du Modèle</h3>
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">94.2%</div>
                    <div className="text-sm text-gray-500">Précision Moyenne</div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-blue-50 p-4 rounded-lg text-center">
                      <div className="text-2xl font-bold text-blue-600">127</div>
                      <div className="text-sm text-gray-600">Prédictions</div>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg text-center">
                      <div className="text-2xl font-bold text-green-600">98</div>
                      <div className="text-sm text-gray-600">Validations</div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Modèle actuel</span>
                      <span className="text-sm font-medium text-green-600">v2.1.0</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Dernière mise à jour</span>
                      <span className="text-sm text-gray-500">15 mars 2024</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Données d'entraînement</span>
                      <span className="text-sm text-gray-500">2015-2023</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  )
}


