/**
 * Page principale de gestion des acteurs - Secteur Végétal
 * Orchestration des composants ActorForm et ActorsList avec routing interne
 */

import React, { useState } from 'react';
import { ArrowLeft, Users, Edit } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { ActorForm } from '@/components/forms/ActorForm';
import { ActorsList } from '@/components/actors/ActorsList';
import { useLoadingToast } from '@/components/ui/Toast';
import { ActorService, type APIError, type ActorAPI, type CreateActorRequest } from '@/services/api';

// Type pour l'acteur (réutilisé depuis ActorsList)
interface Actor {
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
  
  // Additional properties for display in ActorsList
  superficie_totale?: number;
  nombre_parcelles?: number;
  cultures_principales?: string[];
  membre_cooperative?: boolean;
}

// Interface pour les données du formulaire (réutilisée depuis ActorForm)
interface ActorFormData {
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
}

// Types de vues
type ViewMode = 'list' | 'add' | 'edit' | 'view';

interface VegetalActorsPageProps {
  onNavigateBack?: () => void;
}

export const VegetalActorsPage: React.FC<VegetalActorsPageProps> = ({
  onNavigateBack
}) => {
  // États de la page
  const [currentView, setCurrentView] = useState<ViewMode>('list');
  const [selectedActor, setSelectedActor] = useState<ActorAPI | null>(null);

  // Hooks de notification
  const showLoading = useLoadingToast();

  // Navigation
  const handleNavigateToList = () => {
    setCurrentView('list');
    setSelectedActor(null);
  };

  const handleNavigateToAdd = () => {
    setCurrentView('add');
    setSelectedActor(null);
  };

  const handleNavigateToEdit = (actor: Actor) => {
    // Convert Actor to ActorAPI for editing
    const actorAPI: ActorAPI = {
      id: actor.id,
      nom: actor.nom,
      prenom: actor.prenom,
      nom_organisation: actor.nom_organisation,
      sous_secteur: actor.sous_secteur,
      role: actor.role,
      telephone: actor.telephone,
      email: actor.email,
      adresse: actor.adresse,
      pays: actor.pays,
      region: actor.region,
      departement: actor.departement,
      commune: actor.commune,
      village: actor.village,
      latitude: actor.latitude,
      longitude: actor.longitude,
      age: actor.age,
      genre: actor.genre,
      niveau_education: actor.niveau_education,
      taille_menage: actor.taille_menage,
      statut_matrimonial: actor.statut_matrimonial,
      nombre_enfants: actor.nombre_enfants,
      acces_electricite: actor.acces_electricite,
      acces_eau_potable: actor.acces_eau_potable,
      type_logement: actor.type_logement,
      date_creation: actor.date_creation,
      derniere_mise_a_jour: actor.derniere_mise_a_jour,
      statut: actor.statut,
      profil_vegetal: actor.profil_vegetal
    };
    setSelectedActor(actorAPI);
    setCurrentView('edit');
  };

  const handleNavigateToView = (actor: Actor) => {
    // Convert Actor to ActorAPI for viewing
    const actorAPI: ActorAPI = {
      id: actor.id,
      nom: actor.nom,
      prenom: actor.prenom,
      nom_organisation: actor.nom_organisation,
      sous_secteur: actor.sous_secteur,
      role: actor.role,
      telephone: actor.telephone,
      email: actor.email,
      adresse: actor.adresse,
      pays: actor.pays,
      region: actor.region,
      departement: actor.departement,
      commune: actor.commune,
      village: actor.village,
      latitude: actor.latitude,
      longitude: actor.longitude,
      age: actor.age,
      genre: actor.genre,
      niveau_education: actor.niveau_education,
      taille_menage: actor.taille_menage,
      statut_matrimonial: actor.statut_matrimonial,
      nombre_enfants: actor.nombre_enfants,
      acces_electricite: actor.acces_electricite,
      acces_eau_potable: actor.acces_eau_potable,
      type_logement: actor.type_logement,
      date_creation: actor.date_creation,
      derniere_mise_a_jour: actor.derniere_mise_a_jour,
      statut: actor.statut,
      profil_vegetal: actor.profil_vegetal
    };
    setSelectedActor(actorAPI);
    setCurrentView('view');
  };

  // Map ActorAPI to Actor for ActorsList component
  const mapActorAPItoActor = (actorAPI: ActorAPI): Actor => ({
    id: actorAPI.id,
    nom: actorAPI.nom,
    prenom: actorAPI.prenom,
    nom_organisation: actorAPI.nom_organisation,
    sous_secteur: actorAPI.sous_secteur,
    role: actorAPI.role,
    telephone: actorAPI.telephone,
    email: actorAPI.email,
    adresse: actorAPI.adresse,
    pays: actorAPI.pays,
    region: actorAPI.region,
    departement: actorAPI.departement,
    commune: actorAPI.commune,
    village: actorAPI.village,
    latitude: actorAPI.latitude,
    longitude: actorAPI.longitude,
    age: actorAPI.age,
    genre: actorAPI.genre,
    niveau_education: actorAPI.niveau_education,
    taille_menage: actorAPI.taille_menage,
    statut_matrimonial: actorAPI.statut_matrimonial,
    nombre_enfants: actorAPI.nombre_enfants,
    acces_electricite: actorAPI.acces_electricite,
    acces_eau_potable: actorAPI.acces_eau_potable,
    type_logement: actorAPI.type_logement,
    date_creation: actorAPI.date_creation,
    derniere_mise_a_jour: actorAPI.derniere_mise_a_jour,
    statut: actorAPI.statut,
    profil_vegetal: actorAPI.profil_vegetal,
    // Map additional properties for display
    superficie_totale: actorAPI.profil_vegetal?.superficie_totale_ha,
    nombre_parcelles: actorAPI.profil_vegetal?.nombre_parcelles,
    cultures_principales: actorAPI.profil_vegetal?.cultures_principales,
    membre_cooperative: actorAPI.profil_vegetal?.membre_cooperative
  });

  // Gestion des données
  const handleSubmitActor = async (data: ActorFormData) => {
    const loadingToast = showLoading(
      currentView === 'add' ? 'Création de l\'acteur...' : 'Modification de l\'acteur...',
      'Veuillez patienter'
    );

    try {
      // Transformation des données du formulaire vers le format API
      const actorData: CreateActorRequest = {
        nom: data.nom,
        prenom: data.prenom,
        nom_organisation: data.nom_organisation,
        sous_secteur: data.sous_secteur,
        role: data.role,
        telephone: data.telephone,
        email: data.email,
        adresse: data.adresse,
        pays: data.pays,
        region: data.region,
        departement: data.departement,
        commune: data.commune,
        village: data.village,
        latitude: data.latitude,
        longitude: data.longitude,
        age: data.age,
        genre: data.genre,
        niveau_education: data.niveau_education,
        taille_menage: data.taille_menage,
        statut_matrimonial: data.statut_matrimonial,
        nombre_enfants: data.nombre_enfants,
        acces_electricite: data.acces_electricite,
        acces_eau_potable: data.acces_eau_potable,
        type_logement: data.type_logement,
        profil_vegetal: data.profil_vegetal
      };

      if (currentView === 'add') {
        // Appel API pour créer l'acteur
        const response = await ActorService.createActor(actorData);
        
        loadingToast.update(
          'Acteur créé avec succès !',
          `${response.data.prenom} ${response.data.nom} a été ajouté au système.`,
          'success'
        );
        
        // Rediriger vers la liste après création
        handleNavigateToList();
      } else if (currentView === 'edit' && selectedActor) {
        // Appel API pour modifier l'acteur
        const response = await ActorService.updateActor(selectedActor.id, actorData);
        
        loadingToast.update(
          'Acteur modifié avec succès !',
          `Les informations de ${response.data.prenom} ${response.data.nom} ont été mises à jour.`,
          'success'
        );
        
        // Rediriger vers la liste après modification
        handleNavigateToList();
      }
    } catch (error) {
      console.error('Erreur soumission acteur:', error);
      const apiError = error as APIError;
      
      loadingToast.update(
        'Erreur lors de l\'enregistrement',
        apiError.message || 'Une erreur inattendue s\'est produite. Veuillez réessayer.',
        'error'
      );
    }
  };

  const handleDeleteActor = async (actorId: string) => {
    const confirmed = window.confirm('Êtes-vous sûr de vouloir supprimer cet acteur ?');
    if (!confirmed) return;

    const loadingToast = showLoading('Suppression en cours...', 'Veuillez patienter');
    
    try {
      // Appel API pour supprimer l'acteur
      await ActorService.deleteActor(actorId);
      
      loadingToast.update(
        'Acteur supprimé avec succès !',
        'L\'acteur a été définitivement supprimé du système.',
        'success'
      );
    } catch (error) {
      console.error('Erreur suppression acteur:', error);
      const apiError = error as APIError;
      
      loadingToast.update(
        'Erreur lors de la suppression',
        apiError.message || 'Impossible de supprimer cet acteur. Veuillez réessayer.',
        'error'
      );
    }
  };

  const handleExportData = async () => {
    const loadingToast = showLoading('Export en cours...', 'Génération du fichier CSV');
    
    try {
      // Appel API pour exporter les données
      const blob = await ActorService.exportActors({ secteur: 'vegetal' }, 'csv');
      
      // Télécharger le fichier
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `acteurs_vegetal_${new Date().toISOString().slice(0, 10)}.csv`;
      link.click();
      window.URL.revokeObjectURL(url);
      
      loadingToast.update(
        'Export réalisé avec succès !',
        'Le fichier CSV a été téléchargé.',
        'success'
      );
    } catch (error) {
      console.error('Erreur export:', error);
      const apiError = error as APIError;
      
      loadingToast.update(
        'Erreur lors de l\'export',
        apiError.message || 'Impossible de générer le fichier d\'export.',
        'error'
      );
    }
  };

  const handleImportData = async (file: File) => {
    const loadingToast = showLoading('Import en cours...', `Traitement du fichier ${file.name}`);
    
    try {
      // Appel API pour importer les données
      const response = await ActorService.importActors(file, (percent) => {
        // Mise à jour du progrès si nécessaire
        console.log(`Import progress: ${percent}%`);
      });
      
      loadingToast.update(
        'Import réalisé avec succès !',
        `${response.data.imported} acteur(s) importé(s). ${response.data.errors.length > 0 ? `${response.data.errors.length} erreur(s) détectée(s).` : ''}`,
        response.data.errors.length > 0 ? 'warning' : 'success'
      );
      
      // Si des erreurs, on pourrait afficher un rapport détaillé
      if (response.data.errors.length > 0) {
        console.warn('Erreurs d\'import:', response.data.errors);
      }
    } catch (error) {
      console.error('Erreur import:', error);
      const apiError = error as APIError;
      
      loadingToast.update(
        'Erreur lors de l\'import',
        apiError.message || 'Vérifiez le format du fichier et réessayez.',
        'error'
      );
    }
  };

  // Transformation des données pour l'édition
  const getInitialFormData = (): Partial<ActorFormData> | undefined => {
    if (!selectedActor) return undefined;
    
    return {
      nom: selectedActor.nom,
      prenom: selectedActor.prenom,
      nom_organisation: selectedActor.nom_organisation,
      sous_secteur: selectedActor.sous_secteur,
      role: selectedActor.role,
      telephone: selectedActor.telephone,
      email: selectedActor.email,
      adresse: selectedActor.adresse,
      pays: selectedActor.pays,
      region: selectedActor.region,
      departement: selectedActor.departement,
      commune: selectedActor.commune,
      village: selectedActor.village,
      latitude: selectedActor.latitude,
      longitude: selectedActor.longitude,
      age: selectedActor.age,
      genre: selectedActor.genre,
      niveau_education: selectedActor.niveau_education,
      taille_menage: selectedActor.taille_menage,
      statut_matrimonial: selectedActor.statut_matrimonial,
      nombre_enfants: selectedActor.nombre_enfants,
      acces_electricite: selectedActor.acces_electricite,
      acces_eau_potable: selectedActor.acces_eau_potable,
      type_logement: selectedActor.type_logement,
      profil_vegetal: selectedActor.profil_vegetal
    };
  };

  // Rendu de la vue détail (lecture seule)
  const renderActorView = () => {
    if (!selectedActor) return null;

    return (
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <Card>
          <CardHeader
            title="Détails de l'acteur"
            subtitle={`${selectedActor.prenom} ${selectedActor.nom}`}
            action={
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  onClick={handleNavigateToList}
                  leftIcon={<ArrowLeft />}
                >
                  Retour à la liste
                </Button>
                <Button
                  onClick={() => handleNavigateToEdit(mapActorAPItoActor(selectedActor))}
                  leftIcon={<Edit />}
                >
                  Modifier
                </Button>
              </div>
            }
          />
        </Card>

        {/* Contenu des détails */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Informations personnelles */}
          <Card>
            <CardHeader title="Informations personnelles" />
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-slate-600">Nom complet</label>
                  <p className="text-slate-900 font-medium">{selectedActor.prenom} {selectedActor.nom}</p>
                </div>
                
                {selectedActor.nom_organisation && (
                  <div>
                    <label className="text-sm font-medium text-slate-600">Organisation</label>
                    <p className="text-slate-900">{selectedActor.nom_organisation}</p>
                  </div>
                )}
                
                <div className="grid grid-cols-2 gap-4">
                  {selectedActor.age && (
                    <div>
                      <label className="text-sm font-medium text-slate-600">Âge</label>
                      <p className="text-slate-900">{selectedActor.age} ans</p>
                    </div>
                  )}
                  
                  {selectedActor.genre && (
                    <div>
                      <label className="text-sm font-medium text-slate-600">Genre</label>
                      <p className="text-slate-900">
                        {selectedActor.genre === 'M' ? 'Masculin' : selectedActor.genre === 'F' ? 'Féminin' : 'Autre'}
                      </p>
                    </div>
                  )}
                </div>
                
                <div>
                  <label className="text-sm font-medium text-slate-600">Rôle</label>
                  <p className="text-slate-900">{selectedActor.role}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact et localisation */}
          <Card>
            <CardHeader title="Contact & Localisation" />
            <CardContent>
              <div className="space-y-4">
                {selectedActor.telephone && (
                  <div>
                    <label className="text-sm font-medium text-slate-600">Téléphone</label>
                    <p className="text-slate-900">{selectedActor.telephone}</p>
                  </div>
                )}
                
                {selectedActor.email && (
                  <div>
                    <label className="text-sm font-medium text-slate-600">Email</label>
                    <p className="text-slate-900">{selectedActor.email}</p>
                  </div>
                )}
                
                {selectedActor.region && (
                  <div>
                    <label className="text-sm font-medium text-slate-600">Région</label>
                    <p className="text-slate-900">{selectedActor.region}</p>
                  </div>
                )}
                
                {selectedActor.commune && (
                  <div>
                    <label className="text-sm font-medium text-slate-600">Commune</label>
                    <p className="text-slate-900">{selectedActor.commune}</p>
                    {selectedActor.village && (
                      <p className="text-sm text-slate-500">Village: {selectedActor.village}</p>
                    )}
                  </div>
                )}
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-slate-600">Électricité</label>
                    <p className="text-slate-900">{selectedActor.acces_electricite ? 'Oui' : 'Non'}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-600">Eau potable</label>
                    <p className="text-slate-900">{selectedActor.acces_eau_potable ? 'Oui' : 'Non'}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Profil agricole */}
          <Card>
            <CardHeader title="Profil agricole" />
            <CardContent>
              <div className="space-y-4">
                {selectedActor.profil_vegetal?.superficie_totale_ha && (
                  <div>
                    <label className="text-sm font-medium text-slate-600">Superficie totale</label>
                    <p className="text-slate-900">{selectedActor.profil_vegetal.superficie_totale_ha} hectares</p>
                  </div>
                )}
                
                {selectedActor.profil_vegetal?.nombre_parcelles && (
                  <div>
                    <label className="text-sm font-medium text-slate-600">Nombre de parcelles</label>
                    <p className="text-slate-900">{selectedActor.profil_vegetal.nombre_parcelles} parcelle(s)</p>
                  </div>
                )}
                
                {selectedActor.profil_vegetal?.cultures_principales && selectedActor.profil_vegetal.cultures_principales.length > 0 && (
                  <div>
                    <label className="text-sm font-medium text-slate-600">Cultures principales</label>
                    <p className="text-slate-900">{selectedActor.profil_vegetal.cultures_principales.join(', ')}</p>
                  </div>
                )}
                
                <div>
                  <label className="text-sm font-medium text-slate-600">Membre d'une coopérative</label>
                  <p className="text-slate-900">{selectedActor.profil_vegetal?.membre_cooperative ? 'Oui' : 'Non'}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Métadonnées */}
          <Card>
            <CardHeader title="Informations système" />
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-slate-600">Statut</label>
                  <p className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${
                    selectedActor.statut === 'actif' ? 'bg-green-100 text-green-800 border-green-200' :
                    selectedActor.statut === 'suspendu' ? 'bg-red-100 text-red-800 border-red-200' :
                    'bg-gray-100 text-gray-800 border-gray-200'
                  }`}>
                    {selectedActor.statut.charAt(0).toUpperCase() + selectedActor.statut.slice(1)}
                  </p>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-slate-600">Date de création</label>
                  <p className="text-slate-900">
                    {new Date(selectedActor.date_creation).toLocaleDateString('fr-FR', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-slate-600">Dernière mise à jour</label>
                  <p className="text-slate-900">
                    {new Date(selectedActor.derniere_mise_a_jour).toLocaleDateString('fr-FR', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  };

  // Rendu principal
  const renderContent = () => {
    switch (currentView) {
      case 'list':
        return (
          <ActorsList
            secteur="vegetal"
            onAddActor={handleNavigateToAdd}
            onEditActor={(actor: Actor) => handleNavigateToEdit(actor)}
            onViewActor={(actor: Actor) => handleNavigateToView(actor)}
            onDeleteActor={handleDeleteActor}
            onExportData={handleExportData}
            onImportData={handleImportData}
          />
        );

      case 'add':
        return (
          <ActorForm
            secteur="vegetal"
            onSubmit={handleSubmitActor}
            onCancel={handleNavigateToList}
            isEditing={false}
          />
        );

      case 'edit':
        return (
          <ActorForm
            secteur="vegetal"
            initialData={getInitialFormData()}
            onSubmit={handleSubmitActor}
            onCancel={handleNavigateToList}
            isEditing={true}
          />
        );

      case 'view':
        return renderActorView();

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Header de navigation principal */}
      {onNavigateBack && currentView === 'list' && (
        <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                onClick={onNavigateBack}
                leftIcon={<ArrowLeft />}
              >
                Retour au tableau de bord
              </Button>
              <div className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-emerald-600" />
                <span className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                  Gestion des Acteurs - Secteur Végétal
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contenu principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {renderContent()}
      </div>
    </div>
  );
};