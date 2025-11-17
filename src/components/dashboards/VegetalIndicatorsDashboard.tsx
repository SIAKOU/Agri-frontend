/**
 * Dashboard d'indicateurs végétaux - AgriIntel
 * Métriques KPI, graphiques et visualisations spécialisées pour le secteur végétal
 */

import React, { useState } from 'react';
import {
  TrendingUp, TrendingDown, Users, MapPin, Sprout, DollarSign,
  Activity, AlertTriangle, CheckCircle, Calendar,
  BarChart3, PieChart, LineChart, Layers
} from 'lucide-react';

import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { FormSelect } from '@/components/ui/Form';

// Import Recharts avec gestion des erreurs
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  LineChart as RechartsLineChart,
  Line
} from 'recharts';

// Types pour les données d'indicateurs
interface KPIData {
  label: string;
  valeur: number;
  unite: string;
  tendance: 'up' | 'down' | 'stable';
  variation: number;
  icon: React.ReactNode;
  couleur: string;
}

interface RegionData {
  nom: string;
  nombre_acteurs: number;
  superficie_totale: number;
  production_moyenne: number;
  revenus_moyens: number;
}

interface CultureData {
  nom: string;
  superficie: number;
  production: number;
  rendement: number;
  revenus: number;
  acteurs: number;
}

interface PerformanceTemporelle {
  periode: string;
  production: number;
  revenus: number;
  superficie: number;
  acteurs_actifs: number;
}

// Données simulées pour les indicateurs
const MOCK_KPI_DATA: KPIData[] = [
  {
    label: 'Total Acteurs',
    valeur: 1247,
    unite: '',
    tendance: 'up',
    variation: 12.5,
    icon: <Users className="h-5 w-5" />,
    couleur: 'text-blue-600'
  },
  {
    label: 'Superficie Totale',
    valeur: 15420,
    unite: 'ha',
    tendance: 'up',
    variation: 8.3,
    icon: <Layers className="h-5 w-5" />,
    couleur: 'text-green-600'
  },
  {
    label: 'Production Totale',
    valeur: 85600,
    unite: 'tonnes',
    tendance: 'down',
    variation: -3.2,
    icon: <Sprout className="h-5 w-5" />,
    couleur: 'text-orange-600'
  },
  {
    label: 'Revenus Moyens',
    valeur: 2850000,
    unite: 'FCFA',
    tendance: 'up',
    variation: 15.7,
    icon: <DollarSign className="h-5 w-5" />,
    couleur: 'text-emerald-600'
  },
  {
    label: 'Rendement Moyen',
    valeur: 5.54,
    unite: 't/ha',
    tendance: 'stable',
    variation: 1.2,
    icon: <Activity className="h-5 w-5" />,
    couleur: 'text-purple-600'
  },
  {
    label: 'Taux d\'Irrigation',
    valeur: 23.8,
    unite: '%',
    tendance: 'up',
    variation: 5.1,
    icon: <MapPin className="h-5 w-5" />,
    couleur: 'text-cyan-600'
  }
];

const MOCK_REGIONS_DATA: RegionData[] = [
  { nom: 'Thiès', nombre_acteurs: 234, superficie_totale: 3420, production_moyenne: 18500, revenus_moyens: 3200000 },
  { nom: 'Kaolack', nombre_acteurs: 198, superficie_totale: 2850, production_moyenne: 15800, revenus_moyens: 2750000 },
  { nom: 'Tambacounda', nombre_acteurs: 167, superficie_totale: 4200, production_moyenne: 22100, revenus_moyens: 2950000 },
  { nom: 'Saint-Louis', nombre_acteurs: 143, superficie_totale: 2100, production_moyenne: 12400, revenus_moyens: 3100000 },
  { nom: 'Fatick', nombre_acteurs: 125, superficie_totale: 1950, production_moyenne: 10200, revenus_moyens: 2600000 },
  { nom: 'Diourbel', nombre_acteurs: 112, superficie_totale: 900, production_moyenne: 6600, revenus_moyens: 2400000 }
];

const MOCK_CULTURES_DATA: CultureData[] = [
  { nom: 'Arachide', superficie: 4500, production: 22500, rendement: 5.0, revenus: 18750000, acteurs: 456 },
  { nom: 'Mil', superficie: 3200, production: 12800, rendement: 4.0, revenus: 8960000, acteurs: 328 },
  { nom: 'Maïs', superficie: 2800, production: 16800, rendement: 6.0, revenus: 15120000, acteurs: 267 },
  { nom: 'Niébé', superficie: 1900, production: 7600, rendement: 4.0, revenus: 9120000, acteurs: 189 },
  { nom: 'Riz', superficie: 1500, production: 10500, rendement: 7.0, revenus: 13125000, acteurs: 156 },
  { nom: 'Sorgho', superficie: 1320, production: 5280, rendement: 4.0, revenus: 4224000, acteurs: 134 }
];

const MOCK_TEMPORAL_DATA: PerformanceTemporelle[] = [
  { periode: '2019', production: 78000, revenus: 2400000, superficie: 14200, acteurs_actifs: 1156 },
  { periode: '2020', production: 82300, revenus: 2550000, superficie: 14800, acteurs_actifs: 1189 },
  { periode: '2021', production: 79500, revenus: 2680000, superficie: 15100, acteurs_actifs: 1205 },
  { periode: '2022', production: 88200, revenus: 2780000, superficie: 15350, acteurs_actifs: 1228 },
  { periode: '2023', production: 86100, revenus: 2920000, superficie: 15420, acteurs_actifs: 1247 },
];

// Couleurs pour les graphiques
const CHART_COLORS = [
  '#10B981', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6', 
  '#06B6D4', '#84CC16', '#F97316', '#EC4899', '#6366F1'
];

interface VegetalIndicatorsDashboardProps {
  className?: string;
}

export const VegetalIndicatorsDashboard: React.FC<VegetalIndicatorsDashboardProps> = ({
  className = ''
}) => {
  // États du composant
  const [selectedPeriod, setSelectedPeriod] = useState('2023');
  const [selectedRegion, setSelectedRegion] = useState('all');

  // Options de filtres
  const periodOptions = [
    { value: '2023', label: '2023' },
    { value: '2022', label: '2022' },
    { value: '2021', label: '2021' },
    { value: '2020', label: '2020' },
    { value: '2019', label: '2019' }
  ];

  const regionOptions = [
    { value: 'all', label: 'Toutes les régions' },
    ...MOCK_REGIONS_DATA.map(region => ({
      value: region.nom.toLowerCase(),
      label: region.nom
    }))
  ];

  // Formatage des nombres
  const formatNumber = (value: number, unite?: string) => {
    if (value >= 1000000) {
      return `${(value / 1000000).toFixed(1)}M${unite ? ` ${unite}` : ''}`;
    } else if (value >= 1000) {
      return `${(value / 1000).toFixed(1)}K${unite ? ` ${unite}` : ''}`;
    }
    return `${value}${unite ? ` ${unite}` : ''}`;
  };

  // Composant KPI Card
  const KPICard: React.FC<{ data: KPIData }> = ({ data }) => (
    <Card className="relative overflow-hidden">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`${data.couleur} bg-opacity-10 p-2 rounded-lg`}>
              {data.icon}
            </div>
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                {data.label}
              </p>
              <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                {formatNumber(data.valeur, data.unite)}
              </p>
            </div>
          </div>
          <div className={`flex items-center space-x-1 ${
            data.tendance === 'up' ? 'text-green-600' : 
            data.tendance === 'down' ? 'text-red-600' : 
            'text-slate-500'
          }`}>
            {data.tendance === 'up' ? <TrendingUp className="h-4 w-4" /> : 
             data.tendance === 'down' ? <TrendingDown className="h-4 w-4" /> : 
             <Activity className="h-4 w-4" />}
            <span className="text-sm font-semibold">
              {data.tendance === 'stable' ? '±' : ''}
              {Math.abs(data.variation)}%
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  // Rendu des graphiques
  const renderProductionByRegion = () => (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={MOCK_REGIONS_DATA} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="nom" />
        <YAxis />
        <Tooltip
          formatter={(value: number, name: string) => [
            formatNumber(value, name === 'production_moyenne' ? 't' : ''),
            name === 'production_moyenne' ? 'Production' : 'Acteurs'
          ]}
        />
        <Legend />
        <Bar 
          dataKey="production_moyenne" 
          fill={CHART_COLORS[0]} 
          name="Production (tonnes)"
        />
        <Bar 
          dataKey="nombre_acteurs" 
          fill={CHART_COLORS[1]} 
          name="Nombre d'acteurs"
        />
      </BarChart>
    </ResponsiveContainer>
  );

  const renderCultureDistribution = () => (
    <ResponsiveContainer width="100%" height={300}>
      <RechartsPieChart>
        <Pie
          data={MOCK_CULTURES_DATA as any}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={(entry: any) => `${entry.nom}: ${formatNumber(entry.superficie, 'ha')}`}
          outerRadius={80}
          fill="#8884d8"
          dataKey="superficie"
        >
          {MOCK_CULTURES_DATA.map((_, index) => (
            <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
          ))}
        </Pie>
        <Tooltip formatter={(value: number) => [formatNumber(value, 'ha'), 'Superficie']} />
      </RechartsPieChart>
    </ResponsiveContainer>
  );

  const renderTemporalTrend = () => (
    <ResponsiveContainer width="100%" height={300}>
      <RechartsLineChart data={MOCK_TEMPORAL_DATA} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="periode" />
        <YAxis yAxisId="left" />
        <YAxis yAxisId="right" orientation="right" />
        <Tooltip
          formatter={(value: number, name: string) => [
            formatNumber(value, 
              name.includes('production') ? 't' : 
              name.includes('revenus') ? 'FCFA' :
              name.includes('superficie') ? 'ha' : ''
            ),
            name.replace(/_/g, ' ').replace(/^\w/, c => c.toUpperCase())
          ]}
        />
        <Legend />
        <Line
          yAxisId="left"
          type="monotone"
          dataKey="production"
          stroke={CHART_COLORS[0]}
          strokeWidth={2}
          name="Production (tonnes)"
        />
        <Line
          yAxisId="right"
          type="monotone"
          dataKey="revenus"
          stroke={CHART_COLORS[1]}
          strokeWidth={2}
          name="Revenus (FCFA)"
        />
        <Line
          yAxisId="left"
          type="monotone"
          dataKey="superficie"
          stroke={CHART_COLORS[2]}
          strokeWidth={2}
          name="Superficie (ha)"
        />
      </RechartsLineChart>
    </ResponsiveContainer>
  );

  const renderRendementComparison = () => (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={MOCK_CULTURES_DATA} layout="horizontal" margin={{ top: 20, right: 30, left: 60, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis type="number" />
        <YAxis dataKey="nom" type="category" width={60} />
        <Tooltip
          formatter={(value: number) => [
            `${value.toFixed(1)} t/ha`,
            'Rendement'
          ]}
        />
        <Bar
          dataKey="rendement"
          fill={CHART_COLORS[3]}
          name="Rendement (t/ha)"
        />
      </BarChart>
    </ResponsiveContainer>
  );

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header et filtres */}
      <Card>
        <CardHeader
          title="Tableau de Bord - Secteur Végétal"
          subtitle="Indicateurs de performance et analyse des données agricoles"
          action={
            <div className="flex items-center space-x-3">
              <FormSelect
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                options={periodOptions}
                className="min-w-[120px]"
              />
              <FormSelect
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                options={regionOptions}
                className="min-w-[160px]"
              />
            </div>
          }
        />
      </Card>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {MOCK_KPI_DATA.map((kpi, index) => (
          <KPICard key={index} data={kpi} />
        ))}
      </div>

      {/* Graphiques principaux */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Production par région */}
        <Card>
          <CardHeader
            title="Production par Région"
            subtitle="Comparaison des performances régionales"
            icon={<BarChart3 className="h-5 w-5" />}
          />
          <CardContent>
            {renderProductionByRegion()}
          </CardContent>
        </Card>

        {/* Distribution des cultures */}
        <Card>
          <CardHeader
            title="Répartition des Cultures"
            subtitle="Superficie par type de culture"
            icon={<PieChart className="h-5 w-5" />}
          />
          <CardContent>
            {renderCultureDistribution()}
          </CardContent>
        </Card>
      </div>

      {/* Tendances temporelles */}
      <Card>
        <CardHeader
          title="Évolution Temporelle"
          subtitle="Tendances de production, revenus et superficie sur 5 ans"
          icon={<LineChart className="h-5 w-5" />}
        />
        <CardContent>
          {renderTemporalTrend()}
        </CardContent>
      </Card>

      {/* Comparaison des rendements */}
      <Card>
        <CardHeader
          title="Rendements par Culture"
          subtitle="Productivité en tonnes par hectare"
          icon={<Activity className="h-5 w-5" />}
        />
        <CardContent>
          {renderRendementComparison()}
        </CardContent>
      </Card>

      {/* Tableau récapitulatif des cultures */}
      <Card>
        <CardHeader
          title="Détails des Cultures"
          subtitle="Vue d'ensemble des indicateurs par culture"
        />
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="p-3 text-left font-medium text-slate-700">Culture</th>
                  <th className="p-3 text-left font-medium text-slate-700">Superficie (ha)</th>
                  <th className="p-3 text-left font-medium text-slate-700">Production (t)</th>
                  <th className="p-3 text-left font-medium text-slate-700">Rendement (t/ha)</th>
                  <th className="p-3 text-left font-medium text-slate-700">Revenus (FCFA)</th>
                  <th className="p-3 text-left font-medium text-slate-700">Acteurs</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {MOCK_CULTURES_DATA.map((culture, index) => (
                  <tr key={index} className="hover:bg-slate-50">
                    <td className="p-3 font-medium text-slate-900">{culture.nom}</td>
                    <td className="p-3 text-slate-700">{formatNumber(culture.superficie)}</td>
                    <td className="p-3 text-slate-700">{formatNumber(culture.production)}</td>
                    <td className="p-3 text-slate-700">{culture.rendement.toFixed(1)}</td>
                    <td className="p-3 text-slate-700">{formatNumber(culture.revenus)}</td>
                    <td className="p-3 text-slate-700">{culture.acteurs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Alertes et notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="border-orange-200 bg-orange-50">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <AlertTriangle className="h-6 w-6 text-orange-600" />
              <div>
                <h4 className="font-semibold text-orange-800">Alerte Sécheresse</h4>
                <p className="text-sm text-orange-700">3 régions en situation critique</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-green-200 bg-green-50">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <CheckCircle className="h-6 w-6 text-green-600" />
              <div>
                <h4 className="font-semibold text-green-800">Objectif Atteint</h4>
                <p className="text-sm text-green-700">Production supérieure de 8% aux prévisions</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-blue-200 bg-blue-50">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <Calendar className="h-6 w-6 text-blue-600" />
              <div>
                <h4 className="font-semibold text-blue-800">Saison Prochaine</h4>
                <p className="text-sm text-blue-700">Planification des semences en cours</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};