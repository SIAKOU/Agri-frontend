import { useEffect, useState } from 'react'
import { AppLayout } from '@/components/layout/AppLayout'
// import { getOverview, getPriceChart, getProductionChart } from '@/services/dashboard'
import { api } from '@/services/api'
import { downloadBlob } from '@/utils/download'
import { Button } from '@/components/ui/button'
import { Loader } from '@/components/ui/Loader'
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, BarChart, Bar } from 'recharts'
import {
  TrendingUp,
  TrendingDown,
  Download,
  RefreshCw,
  BarChart3,
  Users,
  Wheat,
  DollarSign,
  AlertTriangle,
  CheckCircle
} from 'lucide-react'
import Map from '@/components/ui/Map'
import { useSettingsStore } from '@/store/settings'
import { togoRegions } from '@/types/togo'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

export default function DashboardPage() {
  const [overview, setOverview] = useState<any>(null)
  const [prices, setPrices] = useState<any[]>([])
  const [production, setProduction] = useState<unknown[]>([])
  const [weatherData, setWeatherData] = useState<any[]>([])
  const [alerts, setAlerts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [selectedPeriod, setSelectedPeriod] = useState('1M')
  const { region, prefecture, setSettings } = useSettingsStore()

  useEffect(() => {
    loadDashboardData()
  }, [selectedPeriod, region, prefecture])

  const loadDashboardData = async () => {
    setLoading(true)
    try {
      // Mock data - replace with actual API calls
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setOverview({
        kpis: {
          'Production Totale': '2.4M tonnes',
          'Prix Moyen': '$425/tonne',
          'Utilisateurs Actifs': '1,247',
          'Prédictions': '89% précision'
        },
        trends: {
          production: 12.5,
          price: -3.2,
          users: 8.7,
          accuracy: 2.1
        }
      })
      
      let filteredPrices = [
        { date: '2024-01', price: 420, volume: 12000 },
        { date: '2024-02', price: 435, volume: 15000 },
        { date: '2024-03', price: 428, volume: 13500 },
        { date: '2024-04', price: 442, volume: 16800 },
        { date: '2024-05', price: 425, volume: 14200 },
        { date: '2024-06', price: 450, volume: 18000 }
      ];

      if(region) {
        filteredPrices = filteredPrices.map(p => ({...p, price: p.price * (1 + (togoRegions.findIndex(r => r.name === region) - 2) * 0.1)}))
      }
      if(prefecture) {
        const regionData = togoRegions.find(r => r.name === region);
        if(regionData) {
            filteredPrices = filteredPrices.map(p => ({...p, price: p.price * (1 + (regionData.prefectures.findIndex(p => p.name === prefecture) - 2) * 0.05)}))
        }
      }

      setPrices(filteredPrices)
      
      setProduction(
        togoRegions.map(r => ({ name: r.name, production: Math.floor(Math.random() * 100000) + 50000}))
      )
      
      setWeatherData([
        { region: 'Nord Togo', temperature: 32, humidity: 65, rainfall: 25 },
        { region: 'Centre Togo', temperature: 28, humidity: 72, rainfall: 45 },
        { region: 'Sud Togo', temperature: 26, humidity: 78, rainfall: 62 }
      ])
      
      setAlerts([
        { id: 1, type: 'warning', message: 'Sécheresse prévue dans le Nord', severity: 'medium', time: '2h' },
        { id: 2, type: 'info', message: 'Prix du maïs en hausse', severity: 'low', time: '5h' },
        { id: 3, type: 'success', message: 'Récolte excellente au Ghana', severity: 'low', time: '1j' }
      ])
    } catch (error) {
      console.error('Error loading dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleRefresh = async () => {
    setRefreshing(true)
    await loadDashboardData()
    setRefreshing(false)
  }

  async function exportData(format: 'csv' | 'excel') {
    try {
      const res = await api.get(`/dashboard/export/${format}`, { responseType: 'arraybuffer' })
      const type = format === 'csv' ? 'text/csv' : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      downloadBlob(res.data, `dashboard_export.${format}`, type)
    } catch (error) {
      console.error('Export failed:', error)
      alert('Erreur lors de l\'export')
    }
  }

  const getKpiIcon = (key: string) => {
    switch (key) {
      case 'Production Totale': return <Wheat className="w-6 h-6 text-green-600" />
      case 'Prix Moyen': return <DollarSign className="w-6 h-6 text-blue-600" />
      case 'Utilisateurs Actifs': return <Users className="w-6 h-6 text-purple-600" />
      case 'Prédictions': return <BarChart3 className="w-6 h-6 text-orange-600" />
      default: return <TrendingUp className="w-6 h-6 text-gray-600" />
    }
  }

  const getTrendIcon = (value: number) => {
    return value > 0 ? 
      <TrendingUp className="w-4 h-4 text-green-500" /> : 
      <TrendingDown className="w-4 h-4 text-red-500" />
  }

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'warning': return <AlertTriangle className="w-5 h-5 text-yellow-500" />
      case 'success': return <CheckCircle className="w-5 h-5 text-green-500" />
      default: return <BarChart3 className="w-5 h-5 text-blue-500" />
    }
  }

  if (loading) {
    return (
      <AppLayout>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <Loader />
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Tableau de Bord</h1>
                <p className="text-gray-600 mt-1">
                  Vue d'ensemble des données agricoles pour le Togo
                </p>
              </div>
              <div className="flex space-x-3">
                <Select onValueChange={(value) => setSettings({ region: value, prefecture: ''})} value={region}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Région" />
                  </SelectTrigger>
                  <SelectContent>
                    {togoRegions.map((r) => (
                      <SelectItem key={r.name} value={r.name}>
                        {r.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select onValueChange={(value) => setSettings({ prefecture: value })} value={prefecture} disabled={!region}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Préfecture" />
                  </SelectTrigger>
                  <SelectContent>
                    {togoRegions.find(r => r.name === region)?.prefectures.map((p) => (
                      <SelectItem key={p.name} value={p.name}>
                        {p.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <select 
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                >
                  <option value="1W">7 jours</option>
                  <option value="1M">1 mois</option>
                  <option value="3M">3 mois</option>
                  <option value="1Y">1 an</option>
                </select>
                <Button 
                  onClick={handleRefresh}
                  disabled={refreshing}
                  variant="secondary"
                >
                  <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
                  Actualiser
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* KPIs Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {overview && Object.entries(overview.kpis).map(([key, value], index) => {
              const trendKey = Object.keys(overview.trends)[index]
              const trendValue = overview.trends[trendKey]
              
              return (
                <div key={key} className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      {getKpiIcon(key)}
                      <div>
                        <p className="text-sm font-medium text-gray-600">{key}</p>
                        <p className="text-2xl font-bold text-gray-900">{value as string}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1 text-sm">
                      {getTrendIcon(trendValue)}
                      <span className={`${trendValue > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {Math.abs(trendValue)}%
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Price Chart */}
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Évolution des Prix</h2>
                <div className="text-sm text-gray-500">USD/tonne</div>
              </div>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={prices}>
                    <XAxis 
                      dataKey="date" 
                      axisLine={false}
                      tickLine={false}
                      className="text-xs text-gray-500"
                    />
                    <YAxis 
                      axisLine={false}
                      tickLine={false}
                      className="text-xs text-gray-500"
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#fff', 
                        border: '1px solid #e5e7eb', 
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                      }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="price" 
                      stroke="#3b82f6" 
                      strokeWidth={3} 
                      dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                      activeDot={{ r: 6, fill: '#1d4ed8' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Production Chart */}
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Production par Région</h2>
                <div className="flex space-x-2">
                  <Button variant="secondary" onClick={() => exportData('csv')}>
                    <Download className="w-4 h-4 mr-1" />
                    CSV
                  </Button>
                  <Button variant="secondary" onClick={() => exportData('excel')}>
                    <Download className="w-4 h-4 mr-1" />
                    Excel
                  </Button>
                </div>
              </div>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={production as any[]}>
                    <XAxis 
                      dataKey="name" 
                      axisLine={false}
                      tickLine={false}
                      className="text-xs text-gray-500"
                    />
                    <YAxis 
                      axisLine={false}
                      tickLine={false}
                      className="text-xs text-gray-500"
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#fff', 
                        border: '1px solid #e5e7eb', 
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                      }}
                      formatter={(value) => [`${Number(value).toLocaleString()} tonnes`, 'Production']}
                    />
                    <Bar dataKey="production" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Weather Data */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Conditions Météo</h3>
              <div className="space-y-4">
                {weatherData.map((item, index) => (
                  <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <div>
                      <div className="font-medium text-gray-900">{item.region}</div>
                      <div className="text-sm text-gray-500">{item.temperature}°C • {item.humidity}% humidité</div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-semibold text-blue-600">{item.rainfall}mm</div>
                      <div className="text-xs text-gray-500">pluie</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Alerts */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Alertes Récentes</h3>
              <div className="space-y-3">
                {alerts.map((alert) => (
                  <div key={alert.id} className="flex items-start space-x-3 p-3 border rounded-lg">
                    {getAlertIcon(alert.type)}
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{alert.message}</p>
                      <p className="text-xs text-gray-500 mt-1">Il y a {alert.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Agricultural Regions Map */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Régions Agricoles du Togo</h3>
              <div className="h-64">
                <Map 
                  center={[8.6, 1.2]} // Approximate center of Togo
                  zoom={7}
                  markers={togoRegions.map(r => {
                    // Approximate coordinates for regions
                    const coords: { [key: string]: [number, number] } = {
                      "Savanes": [10.5, 0.5],
                      "Kara": [9.5, 1.0],
                      "Centrale": [8.8, 1.2],
                      "Plateaux": [7.5, 0.8],
                      "Maritime": [6.5, 1.3]
                    };
                    return { position: coords[r.name] || [8.6, 1.2], title: r.name }
                  })}
                  height="100%"
                />
              </div>
              <div className="mt-3 text-sm text-gray-600">
                Carte des principales régions agricoles du Togo
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
