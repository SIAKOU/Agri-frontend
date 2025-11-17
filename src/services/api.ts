/**
 * Services d'intégration API - AgriIntel Frontend
 * Connexion avec le backend FastAPI avec gestion d'erreurs et types TypeScript
 */

import axios from 'axios';
import type { AxiosInstance, AxiosResponse, AxiosError } from 'axios';

// Configuration de base
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';
const TIMEOUT = 30000; // 30 secondes

// Types d'erreurs API
export interface APIError {
  message: string;
  code: string;
  details?: any;
  status?: number;
}

// Types pour les réponses API
export interface APIResponse<T> {
  data: T;
  message?: string;
  success: boolean;
  pagination?: {
    page: number;
    size: number;
    total: number;
    pages: number;
  };
}

// Types pour les acteurs (alignés avec le backend)
export interface ActorAPI {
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
}

// Types pour la création/modification d'acteurs
export interface CreateActorRequest {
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

// Types pour les filtres de recherche
export interface ActorFilters {
  secteur?: string;
  region?: string;
  role?: string;
  genre?: string;
  age_min?: number;
  age_max?: number;
  membre_cooperative?: boolean;
  statut?: string;
  search?: string;
  page?: number;
  size?: number;
  sort_field?: string;
  sort_direction?: 'asc' | 'desc';
}

// Types pour les indicateurs
export interface IndicatorAPI {
  id: string;
  nom: string;
  description: string;
  unite: string;
  categorie: string;
  periode: string;
  valeur: number;
  date_mesure: string;
  acteur_id: string;
}

// Types pour les alertes
export interface AlertAPI {
  id: string;
  titre: string;
  message: string;
  type: 'info' | 'warning' | 'critical' | 'success';
  secteur: string;
  acteur_id?: string;
  date_creation: string;
  lu: boolean;
  resolu: boolean;
}

// Configuration d'Axios
class APIClient {
  private client: AxiosInstance;

  // Public method to access the client for special cases
  public getClient(): AxiosInstance {
    return this.client;
  }
  private authToken: string | null = null;

  constructor() {
    this.client = axios.create({
      baseURL: BASE_URL,
      timeout: TIMEOUT,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Intercepteurs pour les requêtes
    this.client.interceptors.request.use(
      (config) => {
        // Ajouter le token d'authentification si disponible
        if (this.authToken) {
          config.headers.Authorization = `Bearer ${this.authToken}`;
        }
        
        // Ajouter un timestamp pour éviter les problèmes de cache
        config.headers['X-Request-Time'] = new Date().toISOString();
        
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Intercepteurs pour les réponses
    this.client.interceptors.response.use(
      (response: AxiosResponse) => {
        return response;
      },
      (error: AxiosError) => {
        return this.handleError(error);
      }
    );
  }

  // Gestion centralisée des erreurs
  private handleError(error: AxiosError): Promise<APIError> {
    let apiError: APIError;

    if (error.response) {
      // Erreur HTTP avec réponse du serveur
      const { status, data } = error.response;
      
      apiError = {
        message: (data as any)?.message || 'Erreur serveur',
        code: (data as any)?.code || `HTTP_${status}`,
        details: (data as any)?.details,
        status: status
      };

      // Gestion spéciale pour certains codes d'erreur
      switch (status) {
        case 401:
          apiError.message = 'Session expirée. Veuillez vous reconnecter.';
          // Rediriger vers la page de connexion
          this.handleUnauthorized();
          break;
        case 403:
          apiError.message = 'Accès refusé. Vous n\'avez pas les permissions nécessaires.';
          break;
        case 404:
          apiError.message = 'Ressource non trouvée.';
          break;
        case 422:
          apiError.message = 'Données invalides.';
          break;
        case 429:
          apiError.message = 'Trop de requêtes. Veuillez réessayer plus tard.';
          break;
        case 500:
          apiError.message = 'Erreur interne du serveur.';
          break;
        default:
          apiError.message = `Erreur HTTP ${status}`;
      }
    } else if (error.request) {
      // Erreur réseau (pas de réponse du serveur)
      apiError = {
        message: 'Impossible de contacter le serveur. Vérifiez votre connexion internet.',
        code: 'NETWORK_ERROR'
      };
    } else {
      // Autre erreur
      apiError = {
        message: error.message || 'Une erreur inattendue s\'est produite.',
        code: 'UNKNOWN_ERROR'
      };
    }

    console.error('API Error:', apiError);
    return Promise.reject(apiError);
  }

  // Gestion de l'expiration de session
  private handleUnauthorized() {
    this.authToken = null;
    localStorage.removeItem('auth_token');
    // Ici, on pourrait déclencher un événement global ou rediriger
    // window.location.href = '/login';
  }

  // Méthodes publiques pour l'authentification
  public setAuthToken(token: string) {
    this.authToken = token;
    localStorage.setItem('auth_token', token);
  }

  public clearAuthToken() {
    this.authToken = null;
    localStorage.removeItem('auth_token');
  }

  public loadTokenFromStorage() {
    const token = localStorage.getItem('auth_token');
    if (token) {
      this.authToken = token;
    }
  }

  // Méthodes HTTP de base
  public async get<T>(url: string, params?: any): Promise<APIResponse<T>> {
    const response = await this.client.get<APIResponse<T>>(url, { params });
    return response.data;
  }

  public async post<T>(url: string, data?: any): Promise<APIResponse<T>> {
    const response = await this.client.post<APIResponse<T>>(url, data);
    return response.data;
  }

  public async put<T>(url: string, data?: any): Promise<APIResponse<T>> {
    const response = await this.client.put<APIResponse<T>>(url, data);
    return response.data;
  }

  public async patch<T>(url: string, data?: any): Promise<APIResponse<T>> {
    const response = await this.client.patch<APIResponse<T>>(url, data);
    return response.data;
  }

  public async delete<T>(url: string): Promise<APIResponse<T>> {
    const response = await this.client.delete<APIResponse<T>>(url);
    return response.data;
  }

  // Upload de fichiers
  public async upload<T>(url: string, file: File, onProgress?: (percent: number) => void): Promise<APIResponse<T>> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await this.client.post<APIResponse<T>>(url, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: (progressEvent) => {
        if (onProgress && progressEvent.total) {
          const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          onProgress(percent);
        }
      },
    });

    return response.data;
  }
}

// Instance globale du client API
export const apiClient = new APIClient();

// Services spécialisés pour les acteurs
export class ActorService {
  
  // Récupérer la liste des acteurs avec filtres
  static async getActors(filters?: ActorFilters): Promise<APIResponse<ActorAPI[]>> {
    return apiClient.get<ActorAPI[]>('/actors', filters);
  }

  // Récupérer un acteur par ID
  static async getActor(id: string): Promise<APIResponse<ActorAPI>> {
    return apiClient.get<ActorAPI>(`/actors/${id}`);
  }

  // Créer un nouvel acteur
  static async createActor(data: CreateActorRequest): Promise<APIResponse<ActorAPI>> {
    return apiClient.post<ActorAPI>('/actors', data);
  }

  // Modifier un acteur existant
  static async updateActor(id: string, data: Partial<CreateActorRequest>): Promise<APIResponse<ActorAPI>> {
    return apiClient.put<ActorAPI>(`/actors/${id}`, data);
  }

  // Supprimer un acteur
  static async deleteActor(id: string): Promise<APIResponse<void>> {
    return apiClient.delete<void>(`/actors/${id}`);
  }

  // Supprimer plusieurs acteurs
  static async deleteActors(ids: string[]): Promise<APIResponse<void>> {
    return apiClient.post<void>('/actors/bulk-delete', { ids });
  }

  // Exporter les données des acteurs
  static async exportActors(filters?: ActorFilters, format: 'csv' | 'xlsx' = 'csv'): Promise<Blob> {
    const response = await apiClient.getClient().get('/actors/export', {
      params: { ...filters, format },
      responseType: 'blob'
    });
    return response.data;
  }

  // Importer des acteurs depuis un fichier
  static async importActors(file: File, onProgress?: (percent: number) => void): Promise<APIResponse<{ imported: number; errors: any[] }>> {
    return apiClient.upload<{ imported: number; errors: any[] }>('/actors/import', file, onProgress);
  }

  // Récupérer les statistiques des acteurs
  static async getActorStats(secteur?: string): Promise<APIResponse<any>> {
    return apiClient.get<any>('/actors/stats', { secteur });
  }
}

// Services pour les indicateurs
export class IndicatorService {
  
  // Récupérer les indicateurs d'un acteur
  static async getActorIndicators(actorId: string, period?: string): Promise<APIResponse<IndicatorAPI[]>> {
    return apiClient.get<IndicatorAPI[]>(`/actors/${actorId}/indicators`, { period });
  }

  // Ajouter un indicateur
  static async createIndicator(actorId: string, data: Omit<IndicatorAPI, 'id' | 'acteur_id'>): Promise<APIResponse<IndicatorAPI>> {
    return apiClient.post<IndicatorAPI>(`/actors/${actorId}/indicators`, data);
  }

  // Calculer les indicateurs dérivés
  static async calculateIndicators(actorId: string): Promise<APIResponse<IndicatorAPI[]>> {
    return apiClient.post<IndicatorAPI[]>(`/actors/${actorId}/calculate-indicators`);
  }

  // Récupérer les indicateurs agrégés par secteur
  static async getSectorIndicators(secteur: string): Promise<APIResponse<any>> {
    return apiClient.get<any>(`/sectors/${secteur}/indicators`);
  }
}

// Services pour les alertes
export class AlertService {
  
  // Récupérer les alertes
  static async getAlerts(filters?: { secteur?: string; type?: string; acteur_id?: string; lu?: boolean }): Promise<APIResponse<AlertAPI[]>> {
    return apiClient.get<AlertAPI[]>('/alerts', filters);
  }

  // Marquer une alerte comme lue
  static async markAlertAsRead(id: string): Promise<APIResponse<AlertAPI>> {
    return apiClient.patch<AlertAPI>(`/alerts/${id}/read`);
  }

  // Résoudre une alerte
  static async resolveAlert(id: string): Promise<APIResponse<AlertAPI>> {
    return apiClient.patch<AlertAPI>(`/alerts/${id}/resolve`);
  }

  // Créer une alerte manuelle
  static async createAlert(data: Omit<AlertAPI, 'id' | 'date_creation' | 'lu' | 'resolu'>): Promise<APIResponse<AlertAPI>> {
    return apiClient.post<AlertAPI>('/alerts', data);
  }
}

// Services pour l'authentification
// AuthService is now handled by the dedicated auth service file
// This is kept for backward compatibility but should not be used directly
// Use the functions from '@/services/auth' instead

// Initialisation du client API (charger le token depuis le localStorage)
apiClient.loadTokenFromStorage();

// Export de tous les services
export { apiClient as default };

// Pour compatibilité avec l'ancien code
export const api = apiClient.getClient();


