/**
 * Formulaire intelligent d'ajout/modification d'acteur - AgriIntel
 * Assistant de saisie guidée avec validation et géolocalisation
 */

import React, { useState } from 'react';
import { 
  User, MapPin, Phone, Mail, Building, 
  Sprout, Info, Save, 
  ArrowLeft, ArrowRight, CheckCircle, AlertCircle 
} from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { FormInput, FormSelect, FormTextarea, FormGroup } from '@/components/ui/Form';

// Types pour les données des acteurs
interface ActorFormData {
  // Informations de base
  nom: string;
  prenom: string;
  nom_organisation?: string;
  sous_secteur: 'vegetal' | 'animal' | 'halieutique' | 'forestier';
  role: string;
  
  // Contact
  telephone?: string;
  email?: string;
  adresse?: string;
  
  // Localisation
  pays: string;
  region?: string;
  departement?: string;
  commune?: string;
  village?: string;
  latitude?: number;
  longitude?: number;
  
  // Démographie
  age?: number;
  genre?: 'M' | 'F' | 'A';
  niveau_education?: string;
  taille_menage?: number;
  
  // Socio-économique
  statut_matrimonial?: string;
  nombre_enfants?: number;
  acces_electricite: boolean;
  acces_eau_potable: boolean;
  type_logement?: string;
  
  // Profil spécialisé (secteur végétal)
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

interface ActorFormProps {
  initialData?: Partial<ActorFormData>;
  secteur: 'vegetal' | 'animal' | 'halieutique' | 'forestier';
  onSubmit: (data: ActorFormData) => Promise<void>;
  onCancel: () => void;
  isEditing?: boolean;
}

// Configuration des rôles par secteur
const ROLES_BY_SECTOR = {
  vegetal: [
    { value: 'producteur_individuel', label: 'Producteur individuel' },
    { value: 'exploitation_familiale', label: 'Exploitation familiale' },
    { value: 'cooperative_agricole', label: 'Coopérative agricole' },
    { value: 'transformateur_artisanal', label: 'Transformateur artisanal' },
    { value: 'transformateur_semi_industriel', label: 'Transformateur semi-industriel' },
    { value: 'collecteur', label: 'Collecteur' },
    { value: 'commercant', label: 'Commerçant' },
    { value: 'travailleur_saisonnier', label: 'Travailleur saisonnier' },
    { value: 'femme_transformatrice', label: 'Femme transformatrice' },
    { value: 'jeune_entrepreneur', label: 'Jeune entrepreneur' }
  ],
  animal: [
    { value: 'eleveur_bovins', label: 'Éleveur bovins' },
    { value: 'eleveur_ovins', label: 'Éleveur ovins' },
    { value: 'eleveur_caprins', label: 'Éleveur caprins' },
    { value: 'eleveur_volailles', label: 'Éleveur volailles' },
    { value: 'eleveur_porcins', label: 'Éleveur porcins' },
    { value: 'cooperative_eleveurs', label: 'Coopérative d\'éleveurs' },
    { value: 'transformateur_laitier', label: 'Transformateur laitier' },
    { value: 'abattoir', label: 'Abattoir' },
    { value: 'commercant_betail', label: 'Commerçant de bétail' },
    { value: 'boucher', label: 'Boucher' },
    { value: 'technicien_veterinaire', label: 'Technicien vétérinaire' }
  ],
  halieutique: [
    { value: 'pecheur_artisanal', label: 'Pêcheur artisanal' },
    { value: 'pecheur_industriel', label: 'Pêcheur industriel' },
    { value: 'mareyeur', label: 'Mareyeur (collecteur)' },
    { value: 'transformateur_fumeur', label: 'Transformateur fumeur' },
    { value: 'transformateur_secheur', label: 'Transformateur sécheur' },
    { value: 'conserveur', label: 'Conserveur' },
    { value: 'femme_commercante_poisson', label: 'Femme commerçante de poisson' },
    { value: 'cooperative_aquacole', label: 'Coopérative aquacole' }
  ],
  forestier: [
    { value: 'exploitant_forestier', label: 'Exploitant forestier' },
    { value: 'collecteur_pfnl', label: 'Collecteur PFNL' },
    { value: 'charbonnier', label: 'Charbonnier' },
    { value: 'artisan_bois', label: 'Artisan bois' },
    { value: 'scieur', label: 'Scieur' },
    { value: 'cooperative_agroforesterie', label: 'Coopérative agroforesterie' },
    { value: 'transformateur_pfnl', label: 'Transformateur PFNL' }
  ]
};

// Options communes
const REGIONS_SENEGAL = [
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

const NIVEAUX_EDUCATION = [
  { value: 'aucun', label: 'Aucune scolarisation' },
  { value: 'primaire', label: 'École primaire' },
  { value: 'secondaire', label: 'Collège/Lycée' },
  { value: 'technique', label: 'Formation technique' },
  { value: 'superieur', label: 'Études supérieures' },
  { value: 'coranique', label: 'École coranique' },
  { value: 'alphabetisation', label: 'Alphabétisation adulte' }
];

const CULTURES_PRINCIPALES = [
  { value: 'mil', label: 'Mil' },
  { value: 'mais', label: 'Maïs' },
  { value: 'arachide', label: 'Arachide' },
  { value: 'sorgho', label: 'Sorgho' },
  { value: 'niebe', label: 'Niébé' },
  { value: 'sesame', label: 'Sésame' },
  { value: 'fonio', label: 'Fonio' },
  { value: 'riz', label: 'Riz' },
  { value: 'manioc', label: 'Manioc' },
  { value: 'patate_douce', label: 'Patate douce' },
  { value: 'bissap', label: 'Bissap' },
  { value: 'gombo', label: 'Gombo' }
];

export const ActorForm: React.FC<ActorFormProps> = ({
  initialData = {},
  secteur,
  onSubmit,
  onCancel,
  isEditing = false
}) => {
  // États du formulaire
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<ActorFormData>({
    nom: '',
    prenom: '',
    sous_secteur: secteur,
    role: '',
    pays: 'Sénégal',
    acces_electricite: false,
    acces_eau_potable: false,
    profil_vegetal: {
      possede_tracteur: false,
      possede_motoculteur: false,
      acces_irrigation: false,
      membre_cooperative: false
    },
    ...initialData
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [geoLoading, setGeoLoading] = useState(false);

  // Étapes du formulaire
  const steps = [
    { id: 1, title: 'Identité', icon: <User /> },
    { id: 2, title: 'Localisation', icon: <MapPin /> },
    { id: 3, title: 'Profil', icon: <Info /> },
    { id: 4, title: 'Activité', icon: <Sprout /> }
  ];

  // Validation des champs requis par étape
  const requiredFieldsByStep = {
    1: ['nom', 'role'],
    2: ['pays', 'region'],
    3: ['age', 'genre'],
    4: secteur === 'vegetal' ? ['profil_vegetal.nombre_parcelles'] : []
  };

  // Gestionnaire de changement des champs
  const handleInputChange = (field: string, value: any) => {
    if (field.startsWith('profil_vegetal.')) {
      const subField = field.replace('profil_vegetal.', '');
      setFormData(prev => ({
        ...prev,
        profil_vegetal: {
          ...prev.profil_vegetal,
          [subField]: value
        } as NonNullable<ActorFormData['profil_vegetal']>
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }));
    }

    // Effacer l'erreur si elle existe
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  // Validation du formulaire
  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};
    const requiredFields = requiredFieldsByStep[step as keyof typeof requiredFieldsByStep] || [];

    requiredFields.forEach(field => {
      if (field.includes('.')) {
        const [parent, child] = field.split('.');
        const parentData = formData[parent as keyof ActorFormData];
        if (parentData && typeof parentData === 'object' && !(parentData as Record<string, any>)[child]) {
          newErrors[field] = 'Ce champ est requis';
        }
      } else {
        if (!formData[field as keyof ActorFormData]) {
          newErrors[field] = 'Ce champ est requis';
        }
      }
    });

    // Validations spécifiques
    if (step === 1) {
      if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = 'Email invalide';
      }
      if (formData.telephone && !/^(\+221)?[0-9]{8,9}$/.test(formData.telephone.replace(/\s+/g, ''))) {
        newErrors.telephone = 'Numéro de téléphone invalide';
      }
    }

    if (step === 3) {
      if (formData.age && (formData.age < 18 || formData.age > 100)) {
        newErrors.age = 'Âge doit être entre 18 et 100 ans';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Géolocalisation automatique
  const handleGeolocation = () => {
    if (navigator.geolocation) {
      setGeoLoading(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          handleInputChange('latitude', position.coords.latitude);
          handleInputChange('longitude', position.coords.longitude);
          setGeoLoading(false);
        },
        (error) => {
          console.error('Erreur géolocalisation:', error);
          setGeoLoading(false);
        }
      );
    }
  };

  // Navigation entre les étapes
  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length));
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  // Soumission du formulaire
  const handleSubmit = async () => {
    if (!validateStep(currentStep)) return;

    setIsSubmitting(true);
    try {
      await onSubmit(formData);
    } catch (error) {
      console.error('Erreur soumission:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Affichage des cultures sélectionnées
  const renderCultureSelection = () => (
    <FormGroup title="Cultures pratiquées" columns={2}>
      <div className="md:col-span-2">
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          Cultures principales
        </label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {CULTURES_PRINCIPALES.map((culture) => (
            <label 
              key={culture.value} 
              className="flex items-center space-x-2 p-2 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={formData.profil_vegetal?.cultures_principales?.includes(culture.value) || false}
                onChange={(e) => {
                  const current = formData.profil_vegetal?.cultures_principales || [];
                  const newCultures = e.target.checked
                    ? [...current, culture.value]
                    : current.filter(c => c !== culture.value);
                  handleInputChange('profil_vegetal.cultures_principales', newCultures);
                }}
                className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
              />
              <span className="text-sm">{culture.label}</span>
            </label>
          ))}
        </div>
      </div>
    </FormGroup>
  );

  // Rendu des étapes
  const renderStep = () => {
    switch (currentStep) {
      case 1: // Identité
        return (
          <div className="space-y-6">
            <FormGroup title="Informations personnelles" columns={2}>
              <FormInput
                label="Nom"
                value={formData.nom}
                onChange={(e) => handleInputChange('nom', e.target.value)}
                error={errors.nom}
                placeholder="Nom de famille"
                leftIcon={<User />}
              />
              <FormInput
                label="Prénom"
                value={formData.prenom}
                onChange={(e) => handleInputChange('prenom', e.target.value)}
                error={errors.prenom}
                placeholder="Prénom"
              />
            </FormGroup>

            <FormGroup title="Rôle et organisation" columns={2}>
              <FormSelect
                label="Rôle dans le secteur"
                value={formData.role}
                onChange={(e) => handleInputChange('role', e.target.value)}
                error={errors.role}
                options={ROLES_BY_SECTOR[secteur]}
              />
              <FormInput
                label="Organisation"
                value={formData.nom_organisation || ''}
                onChange={(e) => handleInputChange('nom_organisation', e.target.value)}
                placeholder="Nom de l'organisation (optionnel)"
                leftIcon={<Building />}
                optional
              />
            </FormGroup>

            <FormGroup title="Contact" columns={2}>
              <FormInput
                label="Téléphone"
                type="tel"
                value={formData.telephone || ''}
                onChange={(e) => handleInputChange('telephone', e.target.value)}
                error={errors.telephone}
                placeholder="+221 XX XXX XX XX"
                leftIcon={<Phone />}
                optional
              />
              <FormInput
                label="Email"
                type="email"
                value={formData.email || ''}
                onChange={(e) => handleInputChange('email', e.target.value)}
                error={errors.email}
                placeholder="exemple@email.com"
                leftIcon={<Mail />}
                optional
              />
            </FormGroup>
          </div>
        );

      case 2: // Localisation
        return (
          <div className="space-y-6">
            <FormGroup title="Localisation administrative" columns={2}>
              <FormSelect
                label="Région"
                value={formData.region || ''}
                onChange={(e) => handleInputChange('region', e.target.value)}
                error={errors.region}
                options={REGIONS_SENEGAL}
                placeholder="Sélectionner une région"
              />
              <FormInput
                label="Département"
                value={formData.departement || ''}
                onChange={(e) => handleInputChange('departement', e.target.value)}
                placeholder="Nom du département"
                optional
              />
              <FormInput
                label="Commune"
                value={formData.commune || ''}
                onChange={(e) => handleInputChange('commune', e.target.value)}
                placeholder="Nom de la commune"
                optional
              />
              <FormInput
                label="Village"
                value={formData.village || ''}
                onChange={(e) => handleInputChange('village', e.target.value)}
                placeholder="Nom du village"
                optional
              />
            </FormGroup>

            <FormGroup title="Adresse et géolocalisation" columns={1}>
              <FormTextarea
                label="Adresse complète"
                value={formData.adresse || ''}
                onChange={(e) => handleInputChange('adresse', e.target.value)}
                placeholder="Adresse détaillée (quartier, rue, point de repère...)"
                rows={3}
                optional
              />
              
              <div className="grid grid-cols-2 gap-4">
                <FormInput
                  label="Latitude"
                  type="number"
                  step="any"
                  value={formData.latitude || ''}
                  onChange={(e) => handleInputChange('latitude', parseFloat(e.target.value) || undefined)}
                  placeholder="14.6928"
                  optional
                />
                <FormInput
                  label="Longitude"
                  type="number"
                  step="any"
                  value={formData.longitude || ''}
                  onChange={(e) => handleInputChange('longitude', parseFloat(e.target.value) || undefined)}
                  placeholder="-17.4467"
                  optional
                />
              </div>

              <div className="flex justify-center">
                <Button
                  variant="outline"
                  onClick={handleGeolocation}
                  loading={geoLoading}
                  leftIcon={<MapPin />}
                >
                  {geoLoading ? 'Localisation...' : 'Obtenir ma position'}
                </Button>
              </div>
            </FormGroup>
          </div>
        );

      case 3: // Profil
        return (
          <div className="space-y-6">
            <FormGroup title="Informations démographiques" columns={3}>
              <FormInput
                label="Âge"
                type="number"
                value={formData.age || ''}
                onChange={(e) => handleInputChange('age', parseInt(e.target.value) || undefined)}
                error={errors.age}
                placeholder="25"
                min={18}
                max={100}
              />
              <FormSelect
                label="Genre"
                value={formData.genre || ''}
                onChange={(e) => handleInputChange('genre', e.target.value)}
                error={errors.genre}
                options={[
                  { value: 'M', label: 'Masculin' },
                  { value: 'F', label: 'Féminin' },
                  { value: 'A', label: 'Autre' }
                ]}
              />
              <FormSelect
                label="Niveau d'éducation"
                value={formData.niveau_education || ''}
                onChange={(e) => handleInputChange('niveau_education', e.target.value)}
                options={NIVEAUX_EDUCATION}
                optional
              />
            </FormGroup>

            <FormGroup title="Situation familiale" columns={3}>
              <FormSelect
                label="Statut matrimonial"
                value={formData.statut_matrimonial || ''}
                onChange={(e) => handleInputChange('statut_matrimonial', e.target.value)}
                options={[
                  { value: 'celibataire', label: 'Célibataire' },
                  { value: 'marie', label: 'Marié(e)' },
                  { value: 'divorce', label: 'Divorcé(e)' },
                  { value: 'veuf', label: 'Veuf/Veuve' }
                ]}
                optional
              />
              <FormInput
                label="Taille du ménage"
                type="number"
                value={formData.taille_menage || ''}
                onChange={(e) => handleInputChange('taille_menage', parseInt(e.target.value) || undefined)}
                placeholder="5"
                min={1}
                max={20}
                optional
              />
              <FormInput
                label="Nombre d'enfants"
                type="number"
                value={formData.nombre_enfants || ''}
                onChange={(e) => handleInputChange('nombre_enfants', parseInt(e.target.value) || undefined)}
                placeholder="3"
                min={0}
                max={15}
                optional
              />
            </FormGroup>

            <FormGroup title="Conditions de vie" columns={2}>
              <div className="flex items-center space-x-3 p-4 border border-slate-200 rounded-lg">
                <input
                  type="checkbox"
                  id="acces_electricite"
                  checked={formData.acces_electricite}
                  onChange={(e) => handleInputChange('acces_electricite', e.target.checked)}
                  className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                />
                <label htmlFor="acces_electricite" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Accès à l'électricité
                </label>
              </div>
              <div className="flex items-center space-x-3 p-4 border border-slate-200 rounded-lg">
                <input
                  type="checkbox"
                  id="acces_eau_potable"
                  checked={formData.acces_eau_potable}
                  onChange={(e) => handleInputChange('acces_eau_potable', e.target.checked)}
                  className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                />
                <label htmlFor="acces_eau_potable" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Accès à l'eau potable
                </label>
              </div>
            </FormGroup>
          </div>
        );

      case 4: // Activité spécialisée
        if (secteur === 'vegetal') {
          return (
            <div className="space-y-6">
              <FormGroup title="Exploitation agricole" columns={3}>
                <FormInput
                  label="Superficie totale"
                  type="number"
                  step="0.1"
                  value={formData.profil_vegetal?.superficie_totale_ha || ''}
                  onChange={(e) => handleInputChange('profil_vegetal.superficie_totale_ha', parseFloat(e.target.value) || undefined)}
                  unit="hectares"
                  placeholder="10.5"
                  optional
                />
                <FormInput
                  label="Superficie cultivée"
                  type="number"
                  step="0.1"
                  value={formData.profil_vegetal?.superficie_cultivee_ha || ''}
                  onChange={(e) => handleInputChange('profil_vegetal.superficie_cultivee_ha', parseFloat(e.target.value) || undefined)}
                  unit="hectares"
                  placeholder="8.2"
                  optional
                />
                <FormInput
                  label="Nombre de parcelles"
                  type="number"
                  value={formData.profil_vegetal?.nombre_parcelles || ''}
                  onChange={(e) => handleInputChange('profil_vegetal.nombre_parcelles', parseInt(e.target.value) || undefined)}
                  error={errors['profil_vegetal.nombre_parcelles']}
                  placeholder="3"
                  min={1}
                />
              </FormGroup>

              {renderCultureSelection()}

              <FormGroup title="Équipements agricoles" columns={2}>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 p-4 border border-slate-200 rounded-lg">
                    <input
                      type="checkbox"
                      id="possede_tracteur"
                      checked={formData.profil_vegetal?.possede_tracteur || false}
                      onChange={(e) => handleInputChange('profil_vegetal.possede_tracteur', e.target.checked)}
                      className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                    />
                    <label htmlFor="possede_tracteur" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Possède un tracteur
                    </label>
                  </div>
                  <div className="flex items-center space-x-3 p-4 border border-slate-200 rounded-lg">
                    <input
                      type="checkbox"
                      id="possede_motoculteur"
                      checked={formData.profil_vegetal?.possede_motoculteur || false}
                      onChange={(e) => handleInputChange('profil_vegetal.possede_motoculteur', e.target.checked)}
                      className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                    />
                    <label htmlFor="possede_motoculteur" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Possède un motoculteur
                    </label>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 p-4 border border-slate-200 rounded-lg">
                    <input
                      type="checkbox"
                      id="acces_irrigation"
                      checked={formData.profil_vegetal?.acces_irrigation || false}
                      onChange={(e) => handleInputChange('profil_vegetal.acces_irrigation', e.target.checked)}
                      className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                    />
                    <label htmlFor="acces_irrigation" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Accès à l'irrigation
                    </label>
                  </div>
                  {formData.profil_vegetal?.acces_irrigation && (
                    <FormSelect
                      label="Type d'irrigation"
                      value={formData.profil_vegetal?.type_irrigation || ''}
                      onChange={(e) => handleInputChange('profil_vegetal.type_irrigation', e.target.value)}
                      options={[
                        { value: 'goutte_a_goutte', label: 'Goutte à goutte' },
                        { value: 'aspersion', label: 'Aspersion' },
                        { value: 'gravitaire', label: 'Gravitaire' },
                        { value: 'submersion', label: 'Submersion' }
                      ]}
                    />
                  )}
                </div>
              </FormGroup>

              <FormGroup title="Organisation collective" columns={2}>
                <div className="flex items-center space-x-3 p-4 border border-slate-200 rounded-lg">
                  <input
                    type="checkbox"
                    id="membre_cooperative"
                    checked={formData.profil_vegetal?.membre_cooperative || false}
                    onChange={(e) => handleInputChange('profil_vegetal.membre_cooperative', e.target.checked)}
                    className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                  />
                  <label htmlFor="membre_cooperative" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Membre d'une coopérative
                  </label>
                </div>
                {formData.profil_vegetal?.membre_cooperative && (
                  <FormInput
                    label="Nom de la coopérative"
                    value={formData.profil_vegetal?.nom_cooperative || ''}
                    onChange={(e) => handleInputChange('profil_vegetal.nom_cooperative', e.target.value)}
                    placeholder="Nom de la coopérative"
                  />
                )}
              </FormGroup>
            </div>
          );
        }
        return <div>Profil spécialisé pour {secteur} à développer</div>;

      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        {/* Header avec progression */}
        <CardHeader
          title={isEditing ? "Modifier l'acteur" : "Nouvel acteur"}
          subtitle={`Secteur ${secteur.charAt(0).toUpperCase() + secteur.slice(1)} - Étape ${currentStep} sur ${steps.length}`}
        />

        {/* Indicateur de progression */}
        <div className="px-6 pb-6">
          <div className="flex items-center justify-between mb-8">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  step.id <= currentStep 
                    ? 'bg-emerald-600 border-emerald-600 text-white' 
                    : 'border-slate-300 text-slate-400'
                }`}>
                  {step.id < currentStep ? (
                    <CheckCircle className="h-5 w-5" />
                  ) : (
                    <span className="text-sm font-medium">{step.id}</span>
                  )}
                </div>
                <span className={`ml-3 text-sm font-medium ${
                  step.id <= currentStep ? 'text-slate-900' : 'text-slate-400'
                }`}>
                  {step.title}
                </span>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-0.5 ml-6 ${
                    step.id < currentStep ? 'bg-emerald-600' : 'bg-slate-300'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Contenu de l'étape */}
        <CardContent>
          {renderStep()}

          {/* Affichage des erreurs globales */}
          {Object.keys(errors).length > 0 && (
            <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center space-x-2 text-red-800">
                <AlertCircle className="h-5 w-5" />
                <span className="font-medium">Veuillez corriger les erreurs suivantes :</span>
              </div>
              <ul className="mt-2 text-sm text-red-700 list-disc list-inside">
                {Object.entries(errors).map(([field, error]) => (
                  <li key={field}>{error}</li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>

        {/* Navigation */}
        <div className="px-6 py-4 bg-slate-50 dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 rounded-b-lg">
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={currentStep === 1 ? onCancel : prevStep}
              leftIcon={<ArrowLeft />}
            >
              {currentStep === 1 ? 'Annuler' : 'Précédent'}
            </Button>

            <div className="flex items-center space-x-3">
              {currentStep < steps.length ? (
                <Button
                  onClick={nextStep}
                  rightIcon={<ArrowRight />}
                >
                  Suivant
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  loading={isSubmitting}
                  leftIcon={<Save />}
                >
                  {isSubmitting ? 'Enregistrement...' : 'Enregistrer'}
                </Button>
              )}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};