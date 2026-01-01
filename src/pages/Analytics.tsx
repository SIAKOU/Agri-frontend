import { togoRegions } from '@/types/togo';
import { useEffect, useState } from 'react'
import { AppLayout } from '@/components/layout/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { Loader } from '@/components/ui/Loader'
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts'
import {
  BarChart3,
  TrendingUp,
  Download,
  Filter,
  RefreshCw,
  Calendar,
  Globe,
  Wheat,
  FileText
} from 'lucide-react'

interface ProductionRow {
  year: number
  production_tonnes: number
  region_name: string
  prefecture_name: string
  crop_name: string
  yield_per_hectare?: number
  area_hectares?: number
}

interface AnalyticsFilter {
  region: string
  prefecture: string
  crop: string
  yearFrom: number
  yearTo: number
  metric: 'production' | 'yield' | 'area'
}

const COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#06b6d4']

export default function AnalyticsPage() {
  const [data, setData] = useState<ProductionRow[]>([])
  const [summary, setSummary] = useState<any>({})
  const [chartData, setChartData] = useState<any[]>([])
  const [pieData, setPieData] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const [activeView, setActiveView] = useState<'table' | 'charts'>('charts')
  
  const [filters, setFilters] = useState<AnalyticsFilter>({
    region: 'all',
    prefecture: 'all',
    crop: 'all',
    yearFrom: 2020,
    yearTo: 2024,
    metric: 'production'
  })

  useEffect(() => {
    loadAnalyticsData()
  }, [filters])

  const loadAnalyticsData = async () => {
    setLoading(true)
    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Generate mock data based on filters
      const mockData: ProductionRow[] = togoRegions.flatMap(region => 
        region.prefectures.flatMap(prefecture => 
          [
            { year: 2020, production_tonnes: 50000 + Math.random() * 20000, region_name: region.name, prefecture_name: prefecture.name, crop_name: 'Maïs', yield_per_hectare: 1.5 + Math.random(), area_hectares: 30000 + Math.random() * 5000 },
            { year: 2021, production_tonnes: 52000 + Math.random() * 20000, region_name: region.name, prefecture_name: prefecture.name, crop_name: 'Maïs', yield_per_hectare: 1.6 + Math.random(), area_hectares: 31000 + Math.random() * 5000 },
            { year: 2022, production_tonnes: 55000 + Math.random() * 20000, region_name: region.name, prefecture_name: prefecture.name, crop_name: 'Maïs', yield_per_hectare: 1.7 + Math.random(), area_hectares: 32000 + Math.random() * 5000 },
            { year: 2023, production_tonnes: 58000 + Math.random() * 20000, region_name: region.name, prefecture_name: prefecture.name, crop_name: 'Maïs', yield_per_hectare: 1.8 + Math.random(), area_hectares: 33000 + Math.random() * 5000 },
            { year: 2024, production_tonnes: 61000 + Math.random() * 20000, region_name: region.name, prefecture_name: prefecture.name, crop_name: 'Maïs', yield_per_hectare: 1.9 + Math.random(), area_hectares: 34000 + Math.random() * 5000 },
          ]
        )
      )
      
      // Filter data based on filters
      let filteredData = mockData.filter(item => {
        const regionMatch = filters.region === 'all' || item.region_name === filters.region
        const prefectureMatch = filters.prefecture === 'all' || item.prefecture_name === filters.prefecture
        const cropMatch = filters.crop === 'all' || item.crop_name === filters.crop
        const yearMatch = item.year >= filters.yearFrom && item.year <= filters.yearTo
        return regionMatch && prefectureMatch && cropMatch && yearMatch
      })
      
      setData(filteredData)
      
      // Generate chart data for line chart (by year)
      const yearlyData = filteredData.reduce((acc, item) => {
        const existing = acc.find(d => d.year === item.year)
        if (existing) {
          existing.production += item.production_tonnes
          existing.yield = (existing.yield + (item.yield_per_hectare || 0)) / 2
        } else {
          acc.push({
            year: item.year,
            production: item.production_tonnes,
            yield: item.yield_per_hectare || 0
          })
        }
        return acc
      }, [] as any[])
      
      setChartData(yearlyData.sort((a, b) => a.year - b.year))
      
      // Generate pie data for region distribution
      const regionTotals = filteredData.reduce((acc, item) => {
        acc[item.region_name] = (acc[item.region_name] || 0) + item.production_tonnes
        return acc
      }, {} as Record<string, number>)
      
      setPieData(Object.entries(regionTotals).map(([name, value]) => ({ name, value })))
      
      // Calculate summary
      setSummary({
        total_production_tonnes: filteredData.reduce((sum, item) => sum + item.production_tonnes, 0),
        data_points: filteredData.length,
        avg_yield: filteredData.reduce((sum, item) => sum + (item.yield_per_hectare || 0), 0) / filteredData.length,
        regions: [...new Set(filteredData.map(item => item.region_name))].length,
        years_covered: filters.yearTo - filters.yearFrom + 1
      })
      
    } catch (error) {
      console.error('Error loading analytics data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleRefresh = async () => {
    setRefreshing(true)
    await loadAnalyticsData()
    setRefreshing(false)
  }

  const handleFilterChange = (key: keyof AnalyticsFilter, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const exportData = (format: 'csv' | 'excel') => {
    // Mock export function
    alert(`Export ${format.toUpperCase()} - Fonctionnalité à implémenter`)
  }

  return (
    <AppLayout>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Analytics de Production</h1>
                <p className="text-gray-600 mt-1">
                  Analyses approfondies des données agricoles avec visualisations interactives
                </p>
              </div>
              <div className="flex space-x-3">
                <div className="flex border rounded-lg">
                  <button
                    className={`px-4 py-2 text-sm font-medium rounded-l-lg ${
                      activeView === 'charts' 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-white text-gray-700 hover:bg-gray-50'
                    }`}
                    onClick={() => setActiveView('charts')}
                  >
                    <BarChart3 className="w-4 h-4 mr-2 inline" />
                    Graphiques
                  </button>
                  <button
                    className={`px-4 py-2 text-sm font-medium rounded-r-lg ${
                      activeView === 'table' 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-white text-gray-700 hover:bg-gray-50'
                    }`}
                    onClick={() => setActiveView('table')}
                  >
                    <FileText className="w-4 h-4 mr-2 inline" />
                    Tableau
                  </button>
                </div>
                <Button 
                  onClick={handleRefresh}
                  disabled={refreshing}
                  variant="secondary"
                >
                  <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
                  Actualiser
                </Button>
                <Button onClick={() => exportData('excel')}>
                  <Download className="w-4 h-4 mr-2" />
                  Exporter
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Filters */}
          <div className="bg-white p-6 rounded-lg shadow mb-8">
            <div className="flex items-center mb-4">
              <Filter className="w-5 h-5 text-gray-600 mr-2" />
              <h2 className="text-lg font-semibold text-gray-900">Filtres</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">

              <Select
                value={filters.region}
                onValueChange={(value) => handleFilterChange('region', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Region" />
                </SelectTrigger>
                <SelectContent>
                  {[
                    { value: 'all', label: 'Toutes les régions' },
                    ...togoRegions.map(r => ({ value: r.name, label: r.name }))
                  ].map(option => (
                    <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select
                value={filters.prefecture}
                onValueChange={(value) => handleFilterChange('prefecture', value)}
                disabled={filters.region === 'all'}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Prefecture" />
                </SelectTrigger>
                <SelectContent>
                  {[
                    { value: 'all', label: 'Toutes les préfectures' },
                    ...(togoRegions.find(r => r.name === filters.region)?.prefectures.map(p => ({ value: p.name, label: p.name })) || [])
                  ].map(option => (
                    <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select
                value={filters.crop}
                onValueChange={(value) => handleFilterChange('crop', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Crop" />
                </SelectTrigger>
                <SelectContent>
                  {[
                    { value: 'all', label: 'Toutes les cultures' },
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
                value={filters.yearFrom}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleFilterChange('yearFrom', parseInt(e.target.value))}
                min={2015}
                max={2024}
              />
              <Input
                type="number"
                value={filters.yearTo}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleFilterChange('yearTo', parseInt(e.target.value))}
                min={2015}
                max={2024}
              />
              <Select
                value={filters.metric}
                onValueChange={(value) => handleFilterChange('metric', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Metric" />
                </SelectTrigger>
                <SelectContent>
                  {[
                    { value: 'production', label: 'Production' },
                    { value: 'yield', label: 'Rendement' },
                    { value: 'area', label: 'Surface' }
                  ].map(option => (
                    <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <Loader />
            </div>
          ) : (
            <>
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
                <div className="bg-white p-6 rounded-lg shadow">
                  <div className="flex items-center space-x-3">
                    <Wheat className="w-8 h-8 text-green-600" />
                    <div>
                      <p className="text-sm font-medium text-gray-600">Production Totale</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {(summary.total_production_tonnes || 0).toLocaleString()} t
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                  <div className="flex items-center space-x-3">
                    <BarChart3 className="w-8 h-8 text-blue-600" />
                    <div>
                      <p className="text-sm font-medium text-gray-600">Points de Données</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {summary.data_points || 0}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                  <div className="flex items-center space-x-3">
                    <TrendingUp className="w-8 h-8 text-orange-600" />
                    <div>
                      <p className="text-sm font-medium text-gray-600">Rendement Moyen</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {(summary.avg_yield || 0).toFixed(1)} t/ha
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                  <div className="flex items-center space-x-3">
                    <Globe className="w-8 h-8 text-purple-600" />
                    <div>
                      <p className="text-sm font-medium text-gray-600">Régions Analysées</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {summary.regions || 0}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-8 h-8 text-red-600" />
                    <div>
                      <p className="text-sm font-medium text-gray-600">Période</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {summary.years_covered || 0} ans
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {activeView === 'charts' ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Trend Chart */}
                  <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-xl font-semibold text-gray-900 mb-6">Évolution Temporelle</h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData}>
                          <XAxis 
                            dataKey="year" 
                            axisLine={false}
                            tickLine={false}
                            className="text-sm text-gray-500"
                          />
                          <YAxis 
                            axisLine={false}
                            tickLine={false}
                            className="text-sm text-gray-500"
                          />
                          <Tooltip 
                            contentStyle={{
                              backgroundColor: '#fff',
                              border: '1px solid #e5e7eb',
                              borderRadius: '8px',
                              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                            }}
                          />
                          {filters.metric === 'production' && (
                            <Line 
                              type="monotone" 
                              dataKey="production" 
                              stroke="#3b82f6" 
                              strokeWidth={3}
                              dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                            />
                          )}
                          {filters.metric === 'yield' && (
                            <Line 
                              type="monotone" 
                              dataKey="yield" 
                              stroke="#10b981" 
                              strokeWidth={3}
                              dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
                            />
                          )}
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Region Distribution */}
                  <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-xl font-semibold text-gray-900 mb-6">Répartition par Région</h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={pieData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={120}
                            paddingAngle={5}
                            dataKey="value"
                            label={({ name, percent }: any) => `${name} ${(percent * 100).toFixed(0)}%`}
                          >
                            {pieData.map((_, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip 
                            formatter={(value) => [`${Number(value).toLocaleString()} tonnes`, 'Production']}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-lg shadow overflow-hidden">
                  <div className="px-6 py-4 border-b">
                    <h3 className="text-lg font-medium text-gray-900">Données Détaillées</h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Année
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Région
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Préfecture
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Culture
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Production (tonnes)
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Rendement (t/ha)
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Surface (ha)
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {data.length === 0 ? (
                          <tr>
                            <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                              Aucune donnée disponible avec les filtres actuels
                            </td>
                          </tr>
                        ) : (
                          data.map((row, index) => (
                            <tr key={index} className="hover:bg-gray-50">
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                {row.year}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                {row.region_name}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                {row.prefecture_name}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                {row.crop_name}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                {row.production_tonnes.toLocaleString()}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                {row.yield_per_hectare?.toFixed(2) || '—'}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                {row.area_hectares?.toLocaleString() || '—'}
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </AppLayout>
  )
}


