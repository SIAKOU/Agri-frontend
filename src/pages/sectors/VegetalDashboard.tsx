/**
 * Dashboard Secteur Végétal - AgriIntel
 * Vue d'ensemble complète du secteur végétal avec KPIs et visualisations
 */

import React, { useState, useEffect } from 'react';
import { 
  Sprout, Users, AlertTriangle, MapPin, 
  Filter, Download, Plus, Wheat, 
  DollarSign, Activity, CloudRain 
} from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
         XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardContent, CardStats } from '@/components/ui/Card';
import { FormSelect } from '@/components/ui/Form';

// Types pour les données du secteur végétal
interface ActorStats {
  total: number;
  active: number;
  newThisMonth: number;
  byRole: Record<string, number>;
}

interface ProductionData {
  culture: string;
  production2023: number;
  production2024: number;
  rendement: number;
  superficie: number;
  evolution: number;
}

interface RevenueData {
  month: string;
  revenus: number;
  charges: number;
  marge: number;
}

interface RegionalData {
  region: string;
  acteurs: number;
  production: number;
  revenus: number;
  satisfaction: number;
}

interface AlertData {
  id: string;
  type: 'rendement' | 'revenus' | 'meteo' | 'sanitaire';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  affectedActors: number;
  date: string;
  region?: string;
}

export const VegetalDashboard: React.FC = () => {
  // États pour les données du dashboard
  const [actorStats, setActorStats] = useState<ActorStats | null>(null);
  const [productionData, setProductionData] = useState<ProductionData[]>([]);
  const [revenueData, setRevenueData] = useState<RevenueData[]>([]);
  const [regionalData, setRegionalData] = useState<RegionalData[]>([]);
  const [alerts, setAlerts] = useState<AlertData[]>([]);
  const [loading, setLoading] = useState(true);

  // États pour les filtres
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [selectedPeriod, setSelectedPeriod] = useState<string>('12months');
  const [selectedCulture, setSelectedCulture] = useState<string>('all');

  // Données simulées (à remplacer par des appels API)
  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      
      // Simulation d'un délai d'API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Données simulées des acteurs
      setActorStats({
        total: 1247,
        active: 1156,
        newThisMonth: 23,
        byRole: {
          'Producteur individuel': 698,
          'Exploitation familiale': 312,
          'Coopérative agricole': 89,
          'Transformateur artisanal': 76,
          'Collecteur': 45,
          'Commerçant': 27
        }
      });

      // Données de production par culture
      setProductionData([
        { culture: 'Mil', production2023: 145600, production2024: 162300, rendement: 1.2, superficie: 135250, evolution: 11.5 },
        { culture: 'Maïs', production2023: 98400, production2024: 87200, rendement: 2.1, superficie: 41523, evolution: -11.4 },
        { culture: 'Arachide', production2023: 67800, production2024: 72100, rendement: 1.8, superficie: 40055, evolution: 6.3 },
        { culture: 'Sorgho', production2023: 54200, production2024: 61800, rendement: 1.1, superficie: 56181, evolution: 14.0 },
        { culture: 'Niébé', production2023: 23400, production2024: 28600, rendement: 0.8, superficie: 35750, evolution: 22.2 },
        { culture: 'Sésame', production2023: 12800, production2024: 15200, rendement: 0.6, superficie: 25333, evolution: 18.8 }
      ]);

      // Données de revenus mensuels
      setRevenueData([
        { month: 'Jan', revenus: 45200, charges: 32100, marge: 13100 },
        { month: 'Fév', revenus: 52300, charges: 35600, marge: 16700 },
        { month: 'Mar', revenus: 48900, charges: 33200, marge: 15700 },
        { month: 'Avr', revenus: 67800, charges: 42100, marge: 25700 },
        { month: 'Mai', revenus: 89200, charges: 48300, marge: 40900 },
        { month: 'Jun', revenus: 156400, charges: 67200, marge: 89200 },
        { month: 'Jul', revenus: 234600, charges: 89400, marge: 145200 },
        { month: 'Aoû', revenus: 287300, charges: 102600, marge: 184700 },
        { month: 'Sep', revenus: 198500, charges: 78900, marge: 119600 },
        { month: 'Oct', revenus: 134200, charges: 56700, marge: 77500 },
        { month: 'Nov', revenus: 87600, charges: 43200, marge: 44400 },
        { month: 'Déc', revenus: 63400, charges: 38100, marge: 25300 }
      ]);

      // Données régionales
      setRegionalData([
        { region: 'Diourbel', acteurs: 298, production: 89400, revenus: 456200, satisfaction: 7.2 },
        { region: 'Kaolack', acteurs: 234, production: 67800, revenus: 389600, satisfaction: 6.8 },
        { region: 'Fatick', acteurs: 189, production: 45600, revenus: 298400, satisfaction: 7.5 },
        { region: 'Kaffrine', acteurs: 167, production: 56200, revenus: 334800, satisfaction: 7.1 },
        { region: 'Tambacounda', acteurs: 145, production: 78900, revenus: 423600, satisfaction: 6.9 },
        { region: 'Kolda', acteurs: 134, production: 34500, revenus: 245300, satisfaction: 7.3 },
        { region: 'Sédhiou', acteurs: 80, production: 23400, revenus: 156800, satisfaction: 7.0 }
      ]);

      // Alertes actuelles
      setAlerts([
        {
          id: '1',
          type: 'meteo',
          severity: 'critical',
          title: 'Alerte sécheresse',
          description: 'Déficit pluviométrique de 45% par rapport à la normale saisonnière',
          affectedActors: 342,
          date: '2024-10-10',
          region: 'Diourbel'
        },
        {
          id: '2',
          type: 'rendement',
          severity: 'high',
          title: 'Rendement maïs en baisse',
          description: 'Baisse de rendement de 11% observée sur la campagne 2024',
          affectedActors: 156,
          date: '2024-10-08',
          region: 'Kaolack'
        },
        {
          id: '3',
          type: 'revenus',
          severity: 'medium',
          title: 'Fluctuation prix arachide',
          description: 'Prix de vente arachide en baisse de 8% cette semaine',
          affectedActors: 89,
          date: '2024-10-12'
        }
      ]);

      setLoading(false);
    };

    fetchDashboardData();
  }, [selectedRegion, selectedPeriod, selectedCulture]);

  // Configuration des couleurs pour les graphiques
  const colors = {
    primary: '#059669', // emerald-600
    secondary: '#0891b2', // cyan-600
    success: '#16a34a', // green-600
    warning: '#d97706', // amber-600
    danger: '#dc2626', // red-600
    info: '#2563eb', // blue-600
  };

  // Fonction pour formater les nombres
  const formatNumber = (num: number, unit = ''): string => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M${unit}`;
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}k${unit}`;
    }
    return `${num.toLocaleString()}${unit}`;
  };

  // Calcul des totaux pour les KPIs
  const totalProduction = productionData.reduce((sum, item) => sum + item.production2024, 0);
  const totalRevenues = revenueData.reduce((sum, item) => sum + item.revenus, 0);
  const averageRevenue = totalRevenues / 12;

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 shadow-sm border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-emerald-100 dark:bg-emerald-900/20 p-3 rounded-lg">
                <Sprout className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                  Secteur Végétal
                </h1>
                <p className="text-slate-600 dark:text-slate-400">
                  Production végétale • Cultures vivrières et de rente
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button variant="outline" leftIcon={<Filter />}>
                Filtres
              </Button>
              <Button variant="outline" leftIcon={<Download />}>
                Exporter
              </Button>
              <Button leftIcon={<Plus />}>
                Nouvel Acteur
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Filtres */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 p-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <FormSelect
              label="Région"
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              options={[
                { value: 'all', label: 'Toutes les régions' },
                { value: 'diourbel', label: 'Diourbel' },
                { value: 'kaolack', label: 'Kaolack' },
                { value: 'fatick', label: 'Fatick' },
                { value: 'kaffrine', label: 'Kaffrine' }
              ]}
            />
            <FormSelect
              label="Période"
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              options={[
                { value: '3months', label: '3 derniers mois' },
                { value: '6months', label: '6 derniers mois' },
                { value: '12months', label: '12 derniers mois' },
                { value: 'custom', label: 'Période personnalisée' }
              ]}
            />
            <FormSelect
              label="Culture"
              value={selectedCulture}
              onChange={(e) => setSelectedCulture(e.target.value)}
              options={[
                { value: 'all', label: 'Toutes les cultures' },
                { value: 'mil', label: 'Mil' },
                { value: 'mais', label: 'Maïs' },
                { value: 'arachide', label: 'Arachide' },
                { value: 'sorgho', label: 'Sorgho' }
              ]}
            />
            <div className="flex items-end">
              <Button variant="outline" className="w-full">
                Appliquer les filtres
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        {/* KPIs Principaux */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <CardStats
            label="Acteurs Actifs"
            value={actorStats?.active || 0}
            change={{
              value: 2.3,
              type: 'increase',
              period: 'vs mois dernier'
            }}
            icon={<Users />}
            color="emerald"
          />
          
          <CardStats
            label="Production Totale"
            value={`${formatNumber(totalProduction, ' T')}`}
            change={{
              value: 8.7,
              type: 'increase',
              period: 'vs 2023'
            }}
            icon={<Wheat />}
            color="blue"
          />
          
          <CardStats
            label="Revenus Moyens"
            value={`${formatNumber(averageRevenue, ' FCFA')}`}
            change={{
              value: 5.2,
              type: 'increase',
              period: 'vs trimestre'
            }}
            icon={<DollarSign />}
            color="purple"
          />
          
          <CardStats
            label="Alertes Actives"
            value={alerts.length}
            change={{
              value: 12.5,
              type: 'decrease',
              period: 'vs semaine'
            }}
            icon={<AlertTriangle />}
            color="amber"
          />
        </div>

        {/* Ligne principale - Graphiques */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Évolution des revenus */}
          <Card className="lg:col-span-2">
            <CardHeader 
              title="Évolution des revenus mensuels"
              subtitle="Comparaison revenus vs charges sur 12 mois"
              action={
                <Button variant="ghost" size="sm">
                  Voir détails
                </Button>
              }
            />
            <CardContent className="p-0">
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="colorRevenus" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={colors.primary} stopOpacity={0.8}/>
                        <stop offset="95%" stopColor={colors.primary} stopOpacity={0.1}/>
                      </linearGradient>
                      <linearGradient id="colorCharges" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={colors.danger} stopOpacity={0.8}/>
                        <stop offset="95%" stopColor={colors.danger} stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis tickFormatter={(value) => formatNumber(value, ' FCFA')} />
                    <Tooltip 
                      formatter={(value) => [formatNumber(Number(value), ' FCFA'), '']}
                      labelFormatter={(label) => `Mois: ${label}`}
                    />
                    <Legend />
                    <Area 
                      type="monotone" 
                      dataKey="revenus" 
                      stroke={colors.primary} 
                      fillOpacity={1} 
                      fill="url(#colorRevenus)" 
                      name="Revenus"
                    />
                    <Area 
                      type="monotone" 
                      dataKey="charges" 
                      stroke={colors.danger} 
                      fillOpacity={1} 
                      fill="url(#colorCharges)" 
                      name="Charges"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Répartition des acteurs */}
          <Card>
            <CardHeader 
              title="Répartition des acteurs"
              subtitle="Par type de rôle dans le secteur"
            />
            <CardContent className="p-0">
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={actorStats ? Object.entries(actorStats.byRole).map(([role, count]) => ({
                        name: role,
                        value: count
                      })) : []}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={(entry: any) => `${entry.name} (${(entry.percent * 100).toFixed(0)}%)`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {actorStats && Object.entries(actorStats.byRole).map((_, index) => {
                        const colors = ['#059669', '#0891b2', '#7c3aed', '#d97706', '#dc2626', '#2563eb'];
                        return <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />;
                      })}
                    </Pie>
                    <Tooltip formatter={(value) => [value, 'Acteurs']} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Production par culture */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader 
              title="Production par culture"
              subtitle="Comparaison 2023 vs 2024 (tonnes)"
            />
            <CardContent className="p-0">
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={productionData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="culture" />
                    <YAxis tickFormatter={(value) => formatNumber(value, 'T')} />
                    <Tooltip 
                      formatter={(value) => [formatNumber(Number(value), ' tonnes'), '']}
                    />
                    <Legend />
                    <Bar dataKey="production2023" fill={colors.secondary} name="2023" />
                    <Bar dataKey="production2024" fill={colors.primary} name="2024" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Données régionales */}
          <Card>
            <CardHeader 
              title="Performance par région"
              subtitle="Acteurs, production et satisfaction"
            />
            <CardContent>
              <div className="space-y-4">
                {regionalData.map((region) => (
                  <div key={region.region} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/20 rounded-full flex items-center justify-center">
                        <MapPin className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                      </div>
                      <div>
                        <h4 className="font-medium text-slate-900 dark:text-slate-100">
                          {region.region}
                        </h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          {region.acteurs} acteurs • {formatNumber(region.production, 'T')}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                        {formatNumber(region.revenus, ' FCFA')}
                      </div>
                      <div className="flex items-center space-x-1">
                        <span className="text-sm text-slate-600 dark:text-slate-400">
                          {region.satisfaction}/10
                        </span>
                        <div className="w-16 h-2 bg-slate-200 dark:bg-slate-600 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-emerald-500 transition-all duration-300"
                            style={{ width: `${(region.satisfaction / 10) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Alertes */}
        <Card>
          <CardHeader 
            title="Alertes et notifications"
            subtitle={`${alerts.length} alertes nécessitent votre attention`}
            action={
              <Button variant="outline" size="sm">
                Voir tout
              </Button>
            }
          />
          <CardContent>
            <div className="space-y-4">
              {alerts.map((alert) => {
                const severityColors = {
                  low: 'bg-blue-50 border-blue-200 text-blue-800',
                  medium: 'bg-amber-50 border-amber-200 text-amber-800',
                  high: 'bg-orange-50 border-orange-200 text-orange-800',
                  critical: 'bg-red-50 border-red-200 text-red-800'
                };

                const severityIcons = {
                  meteo: <CloudRain className="h-5 w-5" />,
                  rendement: <Activity className="h-5 w-5" />,
                  revenus: <DollarSign className="h-5 w-5" />,
                  sanitaire: <AlertTriangle className="h-5 w-5" />
                };

                return (
                  <div 
                    key={alert.id}
                    className={`p-4 rounded-lg border ${severityColors[alert.severity]}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3">
                        <div className="mt-0.5">
                          {severityIcons[alert.type]}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium">{alert.title}</h4>
                          <p className="text-sm mt-1 opacity-80">
                            {alert.description}
                          </p>
                          <div className="flex items-center mt-2 text-xs opacity-70 space-x-4">
                            <span>{alert.affectedActors} acteurs concernés</span>
                            {alert.region && <span>Région: {alert.region}</span>}
                            <span>{new Date(alert.date).toLocaleDateString('fr-FR')}</span>
                          </div>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">
                        Gérer
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};