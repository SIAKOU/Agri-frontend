/**
 * Composant de gestion et listing des acteurs - AgriIntel
 * Table interactive avec CRUD, recherche, filtres et export
 */

import React, { useState, useMemo } from 'react';
import { 
  Search, Filter, Plus, Eye, Edit, Trash2, Download, Upload,
  Users, MapPin, Phone, Mail, ChevronDown, ChevronUp,
  X, UserPlus
} from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { FormInput, FormSelect } from '@/components/ui/Form';

// Types pour les acteurs
export interface Actor {
  id: string;
  nom: string;
  prenom: string;
  nom_organisation?: string;
  sous_secteur: 'vegetal' | 'animal' | 'halieutique' | 'forestier';
  role: string;
  telephone?: string;
  email?: string;
  adresse?: string;
  pays: string;
  region?: string;
  departement?: string;
  commune?: string;
  village?: string;
  latitude?: number;
  longitude?: number;
  age?: number;
  genre?: 'M' | 'F' | 'A';
  niveau_education?: string;
  taille_menage?: number;
  statut_matrimonial?: string;
  nombre_enfants?: number;
  acces_electricite: boolean;
  acces_eau_potable: boolean;
  type_logement?: string;
  date_creation: string;
  derniere_mise_a_jour: string;
  statut: 'actif' | 'inactif' | 'suspendu';
  
  // Profil spécialisé végétal
  profil_vegetal?: {
    superficie_totale_ha?: number;
    superficie_cultivee_ha?: number;
    nombre_parcelles?: number;
    cultures_principales?: string[];
    cultures_secondaires?: string[];
    possede_tracteur: boolean;
    possede_motoculteur: boolean;
    acces_irrigation: boolean;
    type_irrigation?: string;
    membre_cooperative: boolean;
    nom_cooperative?: string;
  };
  
  // Additional properties for display purposes
  superficie_totale?: number;
  nombre_parcelles?: number;
  cultures_principales?: string[];
  membre_cooperative?: boolean;
}

interface ActorsListProps {
  secteur: 'vegetal' | 'animal' | 'halieutique' | 'forestier';
  onAddActor: () => void;
  onEditActor: (actor: Actor) => void;
  onViewActor: (actor: Actor) => void;
  onDeleteActor: (actorId: string) => Promise<void>;
  onExportData: () => void;
  onImportData: (file: File) => Promise<void>;
}

// Options de filtres
const GENRE_OPTIONS = [
  { value: '', label: 'Tous les genres' },
  { value: 'M', label: 'Masculin' },
  { value: 'F', label: 'Féminin' },
  { value: 'A', label: 'Autre' }
];

const STATUT_OPTIONS = [
  { value: '', label: 'Tous les statuts' },
  { value: 'actif', label: 'Actif' },
  { value: 'inactif', label: 'Inactif' },
  { value: 'suspendu', label: 'Suspendu' }
];

const REGIONS_OPTIONS = [
  { value: '', label: 'Toutes les régions' },
  { value: 'dakar', label: 'Dakar' },
  { value: 'thies', label: 'Thiès' },
  { value: 'diourbel', label: 'Diourbel' },
  { value: 'fatick', label: 'Fatick' },
  { value: 'kaolack', label: 'Kaolack' },
  { value: 'kaffrine', label: 'Kaffrine' },
  { value: 'tambacounda', label: 'Tambacounda' },
  { value: 'kedougou', label: 'Kédougou' },
  { value: 'kolda', label: 'Kolda' },
  { value: 'sedhiou', label: 'Sédhiou' },
  { value: 'ziguinchor', label: 'Ziguinchor' },
  { value: 'saint_louis', label: 'Saint-Louis' },
  { value: 'louga', label: 'Louga' },
  { value: 'matam', label: 'Matam' }
];

// Données simulées
const MOCK_ACTORS: Actor[] = [
  {
    id: '1',
    nom: 'Diop',
    prenom: 'Amadou',
    sous_secteur: 'vegetal',
    role: 'producteur_individuel',
    telephone: '+221 77 123 45 67',
    email: 'amadou.diop@gmail.com',
    pays: 'Sénégal',
    region: 'thies',
    commune: 'Tivaouane',
    village: 'Keur Massar',
    age: 45,
    genre: 'M',
    acces_electricite: true,
    acces_eau_potable: true,
    date_creation: '2024-01-15T10:30:00Z',
    derniere_mise_a_jour: '2024-01-20T14:22:00Z',
    statut: 'actif',
    profil_vegetal: {
      superficie_totale_ha: 12.5,
      nombre_parcelles: 3,
      cultures_principales: ['arachide', 'mil'],
      possede_tracteur: false,
      possede_motoculteur: true,
      acces_irrigation: true,
      membre_cooperative: true
    },
    superficie_totale: 12.5,
    nombre_parcelles: 3,
    cultures_principales: ['arachide', 'mil'],
    membre_cooperative: true
  },
  {
    id: '2',
    nom: 'Fall',
    prenom: 'Fatou',
    nom_organisation: 'Coopérative des femmes de Kaolack',
    sous_secteur: 'vegetal',
    role: 'femme_transformatrice',
    telephone: '+221 70 987 65 43',
    pays: 'Sénégal',
    region: 'kaolack',
    commune: 'Kaolack',
    village: 'Médina',
    age: 38,
    genre: 'F',
    acces_electricite: false,
    acces_eau_potable: true,
    date_creation: '2024-02-03T09:15:00Z',
    derniere_mise_a_jour: '2024-02-10T16:45:00Z',
    statut: 'actif',
    profil_vegetal: {
      nombre_parcelles: 1,
      cultures_principales: ['niebe', 'bissap'],
      possede_tracteur: false,
      possede_motoculteur: false,
      acces_irrigation: false,
      membre_cooperative: true
    },
    nombre_parcelles: 1,
    cultures_principales: ['niebe', 'bissap'],
    membre_cooperative: true
  },
  {
    id: '3',
    nom: 'Sow',
    prenom: 'Ibrahim',
    sous_secteur: 'vegetal',
    role: 'jeune_entrepreneur',
    telephone: '+221 76 555 44 33',
    email: 'ibrahim.sow@agritech.sn',
    pays: 'Sénégal',
    region: 'saint_louis',
    commune: 'Saint-Louis',
    age: 28,
    genre: 'M',
    acces_electricite: true,
    acces_eau_potable: true,
    date_creation: '2024-01-28T11:00:00Z',
    derniere_mise_a_jour: '2024-02-15T13:30:00Z',
    statut: 'actif',
    profil_vegetal: {
      superficie_totale_ha: 25.0,
      nombre_parcelles: 5,
      cultures_principales: ['riz', 'mais'],
      possede_tracteur: true,
      possede_motoculteur: true,
      acces_irrigation: true,
      membre_cooperative: false
    },
    superficie_totale: 25.0,
    nombre_parcelles: 5,
    cultures_principales: ['riz', 'mais'],
    membre_cooperative: false
  },
  {
    id: '4',
    nom: 'Ba',
    prenom: 'Moussa',
    nom_organisation: 'Groupement Agricole de Tambacounda',
    sous_secteur: 'vegetal',
    role: 'cooperative_agricole',
    telephone: '+221 78 111 22 33',
    pays: 'Sénégal',
    region: 'tambacounda',
    commune: 'Tambacounda',
    village: 'Dialakoto',
    age: 52,
    genre: 'M',
    acces_electricite: false,
    acces_eau_potable: false,
    date_creation: '2023-12-10T08:20:00Z',
    derniere_mise_a_jour: '2024-01-05T10:15:00Z',
    statut: 'inactif',
    profil_vegetal: {
      superficie_totale_ha: 45.2,
      nombre_parcelles: 8,
      cultures_principales: ['sorgho', 'sesame'],
      possede_tracteur: false,
      possede_motoculteur: false,
      acces_irrigation: false,
      membre_cooperative: true
    },
    superficie_totale: 45.2,
    nombre_parcelles: 8,
    cultures_principales: ['sorgho', 'sesame'],
    membre_cooperative: true
  }
];

export const ActorsList: React.FC<ActorsListProps> = ({
  secteur,
  onAddActor,
  onEditActor,
  onViewActor,
  onDeleteActor,
  onExportData,
  onImportData
}) => {
  // États du composant
  const [actors, setActors] = useState<Actor[]>(MOCK_ACTORS);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedActors, setSelectedActors] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [sortField, setSortField] = useState<keyof Actor>('nom');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  
  // Filtres
  const [filters, setFilters] = useState({
    genre: '',
    region: '',
    statut: '',
    role: '',
    age_min: '',
    age_max: '',
    membre_cooperative: ''
  });

  // Données filtrées et triées
  const filteredAndSortedActors = useMemo(() => {
    let filtered = actors.filter(actor => {
      // Recherche textuelle
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase();
        const matchesSearch = 
          actor.nom.toLowerCase().includes(searchLower) ||
          actor.prenom.toLowerCase().includes(searchLower) ||
          actor.nom_organisation?.toLowerCase().includes(searchLower) ||
          actor.role.toLowerCase().includes(searchLower) ||
          actor.telephone?.includes(searchTerm) ||
          actor.email?.toLowerCase().includes(searchLower) ||
          actor.region?.toLowerCase().includes(searchLower) ||
          actor.commune?.toLowerCase().includes(searchLower) ||
          actor.village?.toLowerCase().includes(searchLower);
        
        if (!matchesSearch) return false;
      }

      // Filtres spécifiques
      if (filters.genre && actor.genre !== filters.genre) return false;
      if (filters.region && actor.region !== filters.region) return false;
      if (filters.statut && actor.statut !== filters.statut) return false;
      if (filters.role && actor.role !== filters.role) return false;
      if (filters.age_min && actor.age && actor.age < parseInt(filters.age_min)) return false;
      if (filters.age_max && actor.age && actor.age > parseInt(filters.age_max)) return false;
      if (filters.membre_cooperative !== '' && actor.membre_cooperative !== (filters.membre_cooperative === 'true')) return false;

      return true;
    });

    // Tri
    filtered.sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];
      
      // Gestion des valeurs undefined
      if (aVal === undefined) aVal = '';
      if (bVal === undefined) bVal = '';
      
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortDirection === 'asc' 
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal);
      }
      
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
      }
      
      return 0;
    });

    return filtered;
  }, [actors, searchTerm, filters, sortField, sortDirection]);

  // Pagination
  const totalPages = Math.ceil(filteredAndSortedActors.length / itemsPerPage);
  const paginatedActors = filteredAndSortedActors.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Gestionnaires d'événements
  const handleSort = (field: keyof Actor) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const handleSelectActor = (actorId: string) => {
    setSelectedActors(prev => 
      prev.includes(actorId)
        ? prev.filter(id => id !== actorId)
        : [...prev, actorId]
    );
  };

  const handleSelectAll = () => {
    if (selectedActors.length === paginatedActors.length) {
      setSelectedActors([]);
    } else {
      setSelectedActors(paginatedActors.map(actor => actor.id));
    }
  };

  const handleDeleteSelected = async () => {
    if (window.confirm(`Êtes-vous sûr de vouloir supprimer ${selectedActors.length} acteur(s) ?`)) {
      setLoading(true);
      try {
        for (const actorId of selectedActors) {
          await onDeleteActor(actorId);
        }
        setActors(prev => prev.filter(actor => !selectedActors.includes(actor.id)));
        setSelectedActors([]);
      } catch (error) {
        console.error('Erreur suppression:', error);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImportData(file);
      event.target.value = ''; // Reset input
    }
  };

  const resetFilters = () => {
    setFilters({
      genre: '',
      region: '',
      statut: '',
      role: '',
      age_min: '',
      age_max: '',
      membre_cooperative: ''
    });
    setSearchTerm('');
  };

  // Formatage des données
  const formatCultures = (cultures?: string[]) => {
    if (!cultures || cultures.length === 0) return '-';
    return cultures.slice(0, 2).join(', ') + (cultures.length > 2 ? '...' : '');
  };

  const getStatutBadge = (statut: string) => {
    const classes = {
      actif: 'bg-green-100 text-green-800 border-green-200',
      inactif: 'bg-gray-100 text-gray-800 border-gray-200',
      suspendu: 'bg-red-100 text-red-800 border-red-200'
    };
    
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${classes[statut as keyof typeof classes]}`}>
        {statut.charAt(0).toUpperCase() + statut.slice(1)}
      </span>
    );
  };

  const getRoleLabel = (role: string) => {
    const labels: Record<string, string> = {
      'producteur_individuel': 'Producteur individuel',
      'femme_transformatrice': 'Femme transformatrice',
      'jeune_entrepreneur': 'Jeune entrepreneur',
      'cooperative_agricole': 'Coopérative agricole'
    };
    return labels[role] || role;
  };

  return (
    <div className="space-y-6">
      {/* Header avec actions */}
      <Card>
        <CardHeader
          title={`Gestion des acteurs - ${secteur.charAt(0).toUpperCase() + secteur.slice(1)}`}
          subtitle={`${filteredAndSortedActors.length} acteur(s) trouvé(s)`}
          action={
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                onClick={onExportData}
                leftIcon={<Download />}
                size="sm"
              >
                Exporter
              </Button>
              <label className="cursor-pointer">
                <input
                  type="file"
                  accept=".csv,.xlsx,.json"
                  onChange={handleImport}
                  className="hidden"
                />
                <Button
                  variant="outline"
                  leftIcon={<Upload />}
                  size="sm"
                >
                  Importer
                </Button>
              </label>
              <Button
                onClick={onAddActor}
                leftIcon={<UserPlus />}
                size="sm"
              >
                Nouvel acteur
              </Button>
            </div>
          }
        />

        <CardContent>
          {/* Barre de recherche et filtres */}
          <div className="space-y-4">
            <div className="flex flex-col md:flex-row md:items-center md:space-x-4 space-y-4 md:space-y-0">
              <div className="flex-1 relative">
                <FormInput
                  placeholder="Rechercher par nom, téléphone, email, localisation..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  leftIcon={<Search />}
                />
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  onClick={() => setShowFilters(!showFilters)}
                  leftIcon={<Filter />}
                  rightIcon={showFilters ? <ChevronUp /> : <ChevronDown />}
                >
                  Filtres
                </Button>
                {(Object.values(filters).some(f => f !== '') || searchTerm) && (
                  <Button
                    variant="ghost"
                    onClick={resetFilters}
                    leftIcon={<X />}
                  >
                    Réinitialiser
                  </Button>
                )}
              </div>
            </div>

            {/* Filtres avancés */}
            {showFilters && (
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4 bg-slate-50 rounded-lg">
                <FormSelect
                  label="Genre"
                  value={filters.genre}
                  onChange={(e) => setFilters(prev => ({ ...prev, genre: e.target.value }))}
                  options={GENRE_OPTIONS}
                />
                <FormSelect
                  label="Région"
                  value={filters.region}
                  onChange={(e) => setFilters(prev => ({ ...prev, region: e.target.value }))}
                  options={REGIONS_OPTIONS}
                />
                <FormSelect
                  label="Statut"
                  value={filters.statut}
                  onChange={(e) => setFilters(prev => ({ ...prev, statut: e.target.value }))}
                  options={STATUT_OPTIONS}
                />
                <FormSelect
                  label="Membre coopérative"
                  value={filters.membre_cooperative}
                  onChange={(e) => setFilters(prev => ({ ...prev, membre_cooperative: e.target.value }))}
                  options={[
                    { value: '', label: 'Tous' },
                    { value: 'true', label: 'Oui' },
                    { value: 'false', label: 'Non' }
                  ]}
                />
                <FormInput
                  label="Âge minimum"
                  type="number"
                  value={filters.age_min}
                  onChange={(e) => setFilters(prev => ({ ...prev, age_min: e.target.value }))}
                  placeholder="18"
                />
                <FormInput
                  label="Âge maximum"
                  type="number"
                  value={filters.age_max}
                  onChange={(e) => setFilters(prev => ({ ...prev, age_max: e.target.value }))}
                  placeholder="70"
                />
              </div>
            )}

            {/* Actions de sélection */}
            {selectedActors.length > 0 && (
              <div className="flex items-center justify-between p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <span className="text-sm font-medium text-blue-800">
                  {selectedActors.length} acteur(s) sélectionné(s)
                </span>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedActors([])}
                  >
                    Désélectionner tout
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleDeleteSelected}
                    leftIcon={<Trash2 />}
                    loading={loading}
                  >
                    Supprimer la sélection
                  </Button>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Table des acteurs */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="p-4 text-left">
                  <input
                    type="checkbox"
                    checked={selectedActors.length === paginatedActors.length && paginatedActors.length > 0}
                    onChange={handleSelectAll}
                    className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                  />
                </th>
                <th 
                  className="p-4 text-left font-medium text-slate-700 cursor-pointer hover:bg-slate-100"
                  onClick={() => handleSort('nom')}
                >
                  <div className="flex items-center space-x-1">
                    <span>Nom complet</span>
                    {sortField === 'nom' && (
                      sortDirection === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                    )}
                  </div>
                </th>
                <th className="p-4 text-left font-medium text-slate-700">Rôle</th>
                <th className="p-4 text-left font-medium text-slate-700">Contact</th>
                <th 
                  className="p-4 text-left font-medium text-slate-700 cursor-pointer hover:bg-slate-100"
                  onClick={() => handleSort('region')}
                >
                  <div className="flex items-center space-x-1">
                    <span>Localisation</span>
                    {sortField === 'region' && (
                      sortDirection === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                    )}
                  </div>
                </th>
                <th className="p-4 text-left font-medium text-slate-700">Profil agricole</th>
                <th 
                  className="p-4 text-left font-medium text-slate-700 cursor-pointer hover:bg-slate-100"
                  onClick={() => handleSort('statut')}
                >
                  <div className="flex items-center space-x-1">
                    <span>Statut</span>
                    {sortField === 'statut' && (
                      sortDirection === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                    )}
                  </div>
                </th>
                <th className="p-4 text-left font-medium text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {paginatedActors.map((actor) => (
                <tr key={actor.id} className="hover:bg-slate-50">
                  <td className="p-4">
                    <input
                      type="checkbox"
                      checked={selectedActors.includes(actor.id)}
                      onChange={() => handleSelectActor(actor.id)}
                      className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                    />
                  </td>
                  <td className="p-4">
                    <div className="space-y-1">
                      <div className="font-medium text-slate-900">
                        {actor.prenom} {actor.nom}
                      </div>
                      {actor.nom_organisation && (
                        <div className="text-sm text-slate-500">
                          {actor.nom_organisation}
                        </div>
                      )}
                      {actor.age && (
                        <div className="text-xs text-slate-400">
                          {actor.age} ans - {actor.genre === 'M' ? 'Masculin' : actor.genre === 'F' ? 'Féminin' : 'Autre'}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm text-slate-700">
                      {getRoleLabel(actor.role)}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="space-y-1">
                      {actor.telephone && (
                        <div className="flex items-center text-sm text-slate-600">
                          <Phone className="h-3 w-3 mr-1" />
                          {actor.telephone}
                        </div>
                      )}
                      {actor.email && (
                        <div className="flex items-center text-sm text-slate-600">
                          <Mail className="h-3 w-3 mr-1" />
                          {actor.email}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="space-y-1">
                      {actor.region && (
                        <div className="flex items-center text-sm text-slate-600">
                          <MapPin className="h-3 w-3 mr-1" />
                          {actor.region.charAt(0).toUpperCase() + actor.region.slice(1)}
                        </div>
                      )}
                      {actor.commune && (
                        <div className="text-xs text-slate-500">
                          {actor.commune}
                          {actor.village && ` - ${actor.village}`}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="space-y-1">
                      {actor.superficie_totale && (
                        <div className="text-sm text-slate-600">
                          {actor.superficie_totale} ha
                        </div>
                      )}
                      {actor.nombre_parcelles && (
                        <div className="text-xs text-slate-500">
                          {actor.nombre_parcelles} parcelle(s)
                        </div>
                      )}
                      <div className="text-xs text-slate-500">
                        {formatCultures(actor.cultures_principales)}
                      </div>
                      {actor.membre_cooperative && (
                        <div className="text-xs text-emerald-600">
                          Membre coopérative
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    {getStatutBadge(actor.statut)}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onViewActor(actor)}
                        leftIcon={<Eye />}
                      >
                        Voir
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onEditActor(actor)}
                        leftIcon={<Edit />}
                      >
                        Modifier
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDeleteActor(actor.id)}
                        leftIcon={<Trash2 />}
                      >
                        Supprimer
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="px-6 py-4 border-t border-slate-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-slate-700">
                  Affichage de {(currentPage - 1) * itemsPerPage + 1} à{' '}
                  {Math.min(currentPage * itemsPerPage, filteredAndSortedActors.length)} sur{' '}
                  {filteredAndSortedActors.length} résultat(s)
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <FormSelect
                  value={itemsPerPage.toString()}
                  onChange={(e) => {
                    setItemsPerPage(parseInt(e.target.value));
                    setCurrentPage(1);
                  }}
                  options={[
                    { value: '10', label: '10 par page' },
                    { value: '25', label: '25 par page' },
                    { value: '50', label: '50 par page' }
                  ]}
                />
                
                <div className="flex items-center space-x-1">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                  >
                    Précédent
                  </Button>
                  
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    const page = i + 1;
                    return (
                      <Button
                        key={page}
                        variant={currentPage === page ? 'primary' : 'outline'}
                        size="sm"
                        onClick={() => setCurrentPage(page)}
                      >
                        {page}
                      </Button>
                    );
                  })}
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                  >
                    Suivant
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* Message si aucun résultat */}
      {filteredAndSortedActors.length === 0 && (
        <Card>
          <CardContent>
            <div className="text-center py-12">
              <Users className="h-12 w-12 text-slate-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-slate-900 mb-2">
                Aucun acteur trouvé
              </h3>
              <p className="text-slate-500 mb-6">
                {searchTerm || Object.values(filters).some(f => f !== '')
                  ? 'Essayez de modifier vos critères de recherche ou filtres.'
                  : 'Commencez par ajouter votre premier acteur.'}
              </p>
              <Button onClick={onAddActor} leftIcon={<Plus />}>
                Ajouter un acteur
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};