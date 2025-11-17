import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "@/services/api";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Loader } from "@/components/ui/Loader";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Building,
  CheckCircle,
  XCircle,
  ChevronRight,
  ChevronLeft,
  Leaf,
  Sparkles,
  Brain,
  Users,
  Award,
  ArrowRight,
  Lightbulb,
  Target,
  TrendingUp,
  BarChart3,
  Crop,
  Settings,
  Check,
  ChevronDown,
  MapPin
} from "lucide-react";

// Liste étendue des pays avec codes et emojis
const countries = [
  // Afrique de l'Ouest
  { code: "TG", name: "Togo", dialCode: "+228", flag: "🇹🇬", region: "Afrique de l'Ouest" },
  { code: "GH", name: "Ghana", dialCode: "+233", flag: "🇬🇭", region: "Afrique de l'Ouest" },
  { code: "BJ", name: "Bénin", dialCode: "+229", flag: "🇧🇯", region: "Afrique de l'Ouest" },
  { code: "BF", name: "Burkina Faso", dialCode: "+226", flag: "🇧🇫", region: "Afrique de l'Ouest" },
  { code: "CI", name: "Côte d'Ivoire", dialCode: "+225", flag: "🇨🇮", region: "Afrique de l'Ouest" },
  { code: "SN", name: "Sénégal", dialCode: "+221", flag: "🇸🇳", region: "Afrique de l'Ouest" },
  { code: "ML", name: "Mali", dialCode: "+223", flag: "🇲🇱", region: "Afrique de l'Ouest" },
  { code: "NE", name: "Niger", dialCode: "+227", flag: "🇳🇪", region: "Afrique de l'Ouest" },
  { code: "NG", name: "Nigeria", dialCode: "+234", flag: "🇳🇬", region: "Afrique de l'Ouest" },
  
  // Afrique Centrale
  { code: "CM", name: "Cameroun", dialCode: "+237", flag: "🇨🇲", region: "Afrique Centrale" },
  { code: "TD", name: "Tchad", dialCode: "+235", flag: "🇹🇩", region: "Afrique Centrale" },
  { code: "GA", name: "Gabon", dialCode: "+241", flag: "🇬🇦", region: "Afrique Centrale" },
  
  // Afrique du Nord
  { code: "MA", name: "Maroc", dialCode: "+212", flag: "🇲🇦", region: "Afrique du Nord" },
  { code: "DZ", name: "Algérie", dialCode: "+213", flag: "🇩🇿", region: "Afrique du Nord" },
  { code: "TN", name: "Tunisie", dialCode: "+216", flag: "🇹🇳", region: "Afrique du Nord" },
  
  // Afrique de l'Est
  { code: "KE", name: "Kenya", dialCode: "+254", flag: "🇰🇪", region: "Afrique de l'Est" },
  { code: "ET", name: "Éthiopie", dialCode: "+251", flag: "🇪🇹", region: "Afrique de l'Est" },
  { code: "RW", name: "Rwanda", dialCode: "+250", flag: "🇷🇼", region: "Afrique de l'Est" },
  
  // Océan Indien
  { code: "MG", name: "Madagascar", dialCode: "+261", flag: "🇲🇬", region: "Océan Indien" },
  { code: "MU", name: "Maurice", dialCode: "+230", flag: "🇲🇺", region: "Océan Indien" },
  
  // Europe
  { code: "FR", name: "France", dialCode: "+33", flag: "🇫🇷", region: "Europe" },
  { code: "BE", name: "Belgique", dialCode: "+32", flag: "🇧🇪", region: "Europe" },
  { code: "CH", name: "Suisse", dialCode: "+41", flag: "🇨🇭hat", region: "Europe" },
  
  // Amériques
  { code: "CA", name: "Canada", dialCode: "+1", flag: "🇨🇦", region: "Amérique du Nord" },
  { code: "US", name: "États-Unis", dialCode: "+1", flag: "🇺🇸", region: "Amérique du Nord" },
];

// Types d'utilisateurs agricoles
const userTypes = [
  { value: "farmer", label: "Agriculteur/Producteur", icon: Crop, description: "Je cultive et produis" },
  { value: "cooperative", label: "Coopérative", icon: Users, description: "Groupe d'agriculteurs" },
  { value: "agribusiness", label: "Agribusiness", icon: Building, description: "Entreprise agricale" },
  { value: "researcher", label: "Chercheur/Expert", icon: Brain, description: "Recherche & développement" },
  { value: "investor", label: "Investisseur", icon: TrendingUp, description: "Financement agricale" },
  { value: "consultant", label: "Consultant", icon: Lightbulb, description: "Conseil agricale" },
  { value: "student", label: "Etudiant/Stagiaire", icon: Award, description: "Formation agricale" },
  { value: "other", label: "Autre", icon: User, description: "Autre profil" }
];

// Cultures principales

// Tailles d'exploitation
const farmSizes = [
  { value: "micro", label: "Micro (< 1 ha)", icon: "🌱" },
  { value: "small", label: "Petite (1-5 ha)", icon: "🚜" },
  { value: "medium", label: "Moyenne (5-20 ha)", icon: "🏞️" },
  { value: "large", label: "Grande (20-100 ha)", icon: "🌾" },
  { value: "industrial", label: "Industrielle (>100 ha)", icon: "🏭" }
];

// Niveaux d'expérience
const experienceLevels = [
  { value: "beginner", label: "Débutant (< 2 ans)", color: "bg-green-100 text-green-800" },
  { value: "intermediate", label: "Intermédiaire (2-10 ans)", color: "bg-blue-100 text-blue-800" },
  { value: "experienced", label: "Expérimenté (10-20 ans)", color: "bg-orange-100 text-orange-800" },
  { value: "expert", label: "Expert (>20 ans)", color: "bg-purple-100 text-purple-800" }
];

// Langues supportées
const languages = [
  { value: "fr", label: "Français", flag: "🇫🇷" },
  { value: "en", label: "English", flag: "🇬🇧" },
  { value: "pt", label: "Português", flag: "🇵🇹" },
  { value: "es", label: "Español", flag: "🇪🇸" },
  { value: "ar", label: "العربية", flag: "🇸🇦" }
];

// Thèmes disponibles
const themes = [
  { value: "light", label: "Clair ☀️", description: "Interface claire" },
  { value: "dark", label: "Sombre 🌙", description: "Interface sombre" },
  { value: "auto", label: "Automatique 🌍", description: "Suit le système" },
];

// Fuseaux horaires par région
const timezonesByRegion: Record<string, { value: string; label: string }[]> = {
  "Afrique de l'Ouest": [
    { value: "Africa/Lome", label: "Lomé (GMT+0)" },
    { value: "Africa/Accra", label: "Accra (GMT+0)" },
    { value: "Africa/Abidjan", label: "Abidjan (GMT+0)" },
    { value: "Africa/Lagos", label: "Lagos (GMT+1)" }
  ],
  "Afrique Centrale": [
    { value: "Africa/Douala", label: "Douala (GMT+1)" },
    { value: "Africa/Libreville", label: "Libreville (GMT+1)" }
  ],
  "Afrique du Nord": [
    { value: "Africa/Casablanca", label: "Casablanca (GMT+1)" },
    { value: "Africa/Algiers", label: "Alger (GMT+1)" },
    { value: "Africa/Tunis", label: "Tunis (GMT+1)" }
  ],
  "Europe": [
    { value: "Europe/Paris", label: "Paris (GMT+1)" },
    { value: "Europe/Brussels", label: "Bruxelles (GMT+1)" }
  ],
  "Amériques": [
    { value: "America/Toronto", label: "Toronto (GMT-5)" },
    { value: "America/New_York", label: "New York (GMT-5)" }
  ]
};

export default function RegisterPage() {
  const navigate = useNavigate();
  
  // État du formulaire étendu
  const [form, setForm] = useState({
    // Étape 1: Informations de base
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    full_name: "",
    
    // Étape 2: Profil agricole
    user_type: "",
    organization: "",
    farm_size: "",
    main_crops: [] as string[],
    experience_level: "",
    
    // Étape 3: Informations de contact et localisation
    phone_number: "",
    country: "Togo", // Par défaut Togo
    region: "",
    city: "",
    
    // Étape 4: Préférences
    language: "fr",
    timezone: "Africa/Lome",
    theme: "auto",
    bio: "",
    
    // Consentements et marketing
    terms_accepted: false,
    privacy_accepted: false,
    marketing_emails: true,
    newsletter: true,
  });

  // États de l'interface
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(countries.find(c => c.code === 'TG') || countries[0]);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Derived state for timezones based on selected country
  const [timezones, setTimezones] = useState<{value: string, label: string}[]>([]);
  
  // Messages et validations
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [passwordStrength, setPasswordStrength] = useState(0);
  
  // Autres états
  const [emailAvailable, setEmailAvailable] = useState<boolean | null>(null);
  const [usernameAvailable, setUsernameAvailable] = useState<boolean | null>(null);

  // Effets pour les validations en temps réel
  useEffect(() => {
    if (form.email && form.email.includes('@')) {
      const timeoutId = setTimeout(() => {
        checkEmailAvailability(form.email);
      }, 1000);
      return () => clearTimeout(timeoutId);
    }
  }, [form.email]);

  useEffect(() => {
    if (form.username && form.username.length >= 3) {
      const timeoutId = setTimeout(() => {
        checkUsernameAvailability(form.username);
      }, 1000);
      return () => clearTimeout(timeoutId);
    }
  }, [form.username]);

  // Update timezones when selected country changes
  useEffect(() => {
    const regionTimezones = timezonesByRegion[selectedCountry.region] || [];
    setTimezones(regionTimezones);
    
    // Set default timezone if none is selected or if it's not in the current region
    if (regionTimezones.length > 0 && (!form.timezone || !regionTimezones.some((tz: { value: string; }) => tz.value === form.timezone))) {
      setForm(f => ({ ...f, timezone: regionTimezones[0].value }));
    }
  }, [selectedCountry, form.timezone]);

  // Vérification de la disponibilité de l'email
  const checkEmailAvailability = async (email: string) => {
    if (!/\S+@\S+\.\S+/.test(email)) return;
    
    try {
      await api.post('/auth/check-email', { email });
      setEmailAvailable(true);
      setFieldErrors(prev => ({ ...prev, email: '' }));
    } catch (error) {
      setEmailAvailable(false);
      setFieldErrors(prev => ({ ...prev, email: 'Cette adresse email est déjà utilisée' }));
    }
  };

  // Vérification de la disponibilité du nom d'utilisateur
  const checkUsernameAvailability = async (username: string) => {
    if (username.length < 3) return;
    
    try {
      await api.post('/auth/check-username', { username });
      setUsernameAvailable(true);
      setFieldErrors(prev => ({ ...prev, username: '' }));
    } catch (error) {
      setUsernameAvailable(false);
      setFieldErrors(prev => ({ ...prev, username: 'Ce nom d\'utilisateur est déjà pris' }));
    }
  };

  // Vérification avancée de la force du mot de passe
  const checkPasswordStrength = (password: string) => {
    let strength = 0;
    const checks = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      numbers: /[0-9]/.test(password),
      symbols: /[^A-Za-z0-9]/.test(password),
      noCommon: !['password', '12345678', 'qwerty', 'admin'].includes(password.toLowerCase())
    };
    
    Object.values(checks).forEach(check => check && strength++);
    return { strength, checks };
  };

  const handlePasswordChange = (value: string) => {
    setForm(f => ({ ...f, password: value }));
    const { strength } = checkPasswordStrength(value);
    setPasswordStrength(strength);
    
    // Validation en temps réel
    if (value.length > 0 && value.length < 8) {
      setFieldErrors(prev => ({ ...prev, password: 'Le mot de passe doit contenir au moins 8 caractères' }));
    } else if (strength < 3) {
      setFieldErrors(prev => ({ ...prev, password: 'Le mot de passe n\'est pas assez sécurisé' }));
    } else {
      setFieldErrors(prev => ({ ...prev, password: '' }));
    }
  };

  // Validation par étape
  const validateStep = (step: number): boolean => {
    const errors: Record<string, string> = {};
    
    if (step === 1) {
      if (!form.username.trim()) errors.username = 'Le nom d\'utilisateur est requis';
      if (form.username.length < 3) errors.username = 'Le nom d\'utilisateur doit contenir au moins 3 caractères';
      if (!form.email.trim()) errors.email = 'L\'adresse email est requise';
      if (!/\S+@\S+\.\S+/.test(form.email)) errors.email = 'Format d\'email invalide';
      if (!form.full_name.trim()) errors.full_name = 'Le nom complet est requis';
      if (!form.password) errors.password = 'Le mot de passe est requis';
      if (form.password.length < 8) errors.password = 'Le mot de passe doit contenir au moins 8 caractères';
      if (form.password !== form.confirmPassword) errors.confirmPassword = 'Les mots de passe ne correspondent pas';
      if (passwordStrength < 3) errors.password = 'Le mot de passe n\'est pas assez sécurisé';
      if (usernameAvailable === false) errors.username = 'Ce nom d\'utilisateur est déjà pris';
      if (emailAvailable === false) errors.email = 'Cette adresse email est déjà utilisée';
    }
    
    if (step === 2) {
      if (!form.user_type) errors.user_type = 'Veuillez sélectionner votre profil';
      if (form.user_type === 'farmer' && !form.farm_size) errors.farm_size = 'Veuillez indiquer la taille de votre exploitation';
      if (!form.experience_level) errors.experience_level = 'Veuillez indiquer votre niveau d\'expérience';
    }
    
    if (step === 3) {
      if (!form.country) errors.country = 'Le pays est requis';
    }
    
    if (step === 4) {
      if (!form.terms_accepted) errors.terms_accepted = 'Vous devez accepter les conditions d\'utilisation';
      if (!form.privacy_accepted) errors.privacy_accepted = 'Vous devez accepter la politique de confidentialité';
    }
    
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Gestion des étapes
  const nextStep = () => {
    if (validateStep(currentStep)) {
      if (currentStep < totalSteps) {
        setCurrentStep(currentStep + 1);
        setErrorMessage(null);
      }
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      setErrorMessage(null);
    }
  };

  // Gestion des pays et fuseaux horaires
  const handleCountryChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const countryCode = event.target.value;
    const country = countries.find(c => c.code === countryCode);
    if (country) {
      setSelectedCountry(country);
      setForm(f => ({ ...f, country: country.name }));
      
      // Mise à jour automatique du fuseau horaire
      const regionTimezones = timezonesByRegion[country.region] || [];
      if (regionTimezones.length > 0) {
        setForm(f => ({ ...f, timezone: regionTimezones[0].value }));
      }
    }
  };

  // Soumission finale du formulaire
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateStep(totalSteps)) {
      setErrorMessage('Veuillez corriger les erreurs avant de continuer');
      return;
    }
    
    setIsSubmitting(true);
    setErrorMessage(null);
    
    try {
      // Préparation des données complètes
      const submitData = {
        // Informations de base
        username: form.username.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
        full_name: form.full_name.trim(),
        
        // Profil agricole
        user_type: form.user_type,
        organization: form.organization.trim(),
        farm_size: form.farm_size,
        main_crops: form.main_crops,
        experience_level: form.experience_level,
        
        // Contact et localisation
        phone_number: phoneNumber ? `${selectedCountry.dialCode}${phoneNumber}`.replace(/\s+/g, '') : null,
        country: form.country,
        region: form.region,
        city: form.city,
        
        // Préférences
        language: form.language,
        timezone: form.timezone,
        theme: form.theme,
        bio: form.bio.trim(),
        
        // Consentements
        terms_accepted: form.terms_accepted,
        privacy_accepted: form.privacy_accepted,
        marketing_emails: form.marketing_emails,
        newsletter: form.newsletter,
        
        // Métadonnées
        registration_source: 'web',
        user_agent: navigator.userAgent,
        referrer: document.referrer || null,
      };
      
      await api.post('/auth/register', submitData);
      
      setSuccessMessage(
        '🎉 Félicitations ! Votre compte a été créé avec succès ! '
        + 'Un email de vérification vous a été envoyé. Vérifiez votre boîte mail pour activer votre compte.'
      );
      
      // Redirection après un délai
      setTimeout(() => {
        navigate('/login?message=account-created');
      }, 3000);
      
    } catch (error: any) {
      const errorMsg = error?.response?.data?.detail 
        || error?.response?.data?.message 
        || error?.message 
        || 'Une erreur est survenue lors de la création du compte';
      
      setErrorMessage(errorMsg);
      
      // Gestion des erreurs spécifiques
      if (error?.response?.data?.field_errors) {
        setFieldErrors(error.response.data.field_errors);
      }
      
    } finally {
      setIsSubmitting(false);
    }
  };

  // Fonctions utilitaires
  const getPasswordStrengthText = () => {
    const levels = [
      'Très faible 🚫',
      'Faible ⚠️', 
      'Moyen 🟠',
      'Fort 🟢', 
      'Très fort 🔒',
      'Excellent ✨'
    ];
    return levels[passwordStrength] || levels[0];
  };

  const getPasswordStrengthColor = () => {
    if (passwordStrength <= 1) return 'from-red-500 to-red-600';
    if (passwordStrength === 2) return 'from-yellow-500 to-orange-500';
    if (passwordStrength === 3) return 'from-blue-500 to-blue-600';
    if (passwordStrength === 4) return 'from-green-500 to-green-600';
    return 'from-emerald-500 to-green-500';
  };

  const getStepTitle = (step: number) => {
    const titles = {
      1: 'Création de votre compte',
      2: 'Votre profil agricole', 
      3: 'Informations de contact',
      4: 'Finalisation et préférences'
    };
    return titles[step as keyof typeof titles] || '';
  };

  const getStepDescription = (step: number) => {
    const descriptions = {
      1: 'Commencez par créer vos identifiants de connexion sécurisés',
      2: 'Parlez-nous de votre activité agricole pour personnaliser votre expérience',
      3: 'Ajoutez vos coordonnées pour faciliter les échanges avec la communauté',
      4: 'Personnalisez votre interface et finalisez votre inscription'
    };
    return descriptions[step as keyof typeof descriptions] || '';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-green-50 dark:from-gray-900 dark:via-emerald-900/10 dark:to-gray-900">
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-4 w-96 h-96 bg-emerald-300/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-4 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-green-300/10 rounded-full blur-2xl" />
      </div>

      <div className="relative min-h-screen flex">
        {/* Left Side - Branding & Features */}
        <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-emerald-600 via-green-600 to-emerald-700 text-white p-12 items-center">
          <div className="max-w-lg">
            {/* Logo */}
            <div className="flex items-center mb-8">
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mr-4">
                  <Leaf className="h-8 w-8 text-white" />
                </div>
                <div className="absolute -top-1 -right-1">
                  <Sparkles className="h-6 w-6 text-amber-300 fill-amber-300" />
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-emerald-100 bg-clip-text text-transparent">
                  AgriIntel 360
                </h1>
                <p className="text-emerald-100 text-sm">Intelligence Agricole</p>
              </div>
            </div>

            {/* Features Showcase */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold mb-6">
                  Rejoignez l'écosystème agricole du futur
                </h2>
                <p className="text-emerald-100 text-lg leading-relaxed">
                  Découvrez une plateforme innovante qui connecte les agriculteurs, 
                  experts et investisseurs pour révolutionner l'agriculture africaine.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                    <Brain className="h-6 w-6 text-emerald-200" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">IA & Prédictions</h3>
                    <p className="text-emerald-100/80">Prédictions météorologiques et de rendement basées sur l'IA</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                    <Users className="h-6 w-6 text-emerald-200" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Communauté</h3>
                    <p className="text-emerald-100/80">Connectez-vous avec +10,000 agriculteurs innovants</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                    <BarChart3 className="h-6 w-6 text-emerald-200" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Analytics Avancés</h3>
                    <p className="text-emerald-100/80">Tableaux de bord interactifs pour optimiser vos cultures</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                    <Target className="h-6 w-6 text-emerald-200" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Solutions Personnalisées</h3>
                    <p className="text-emerald-100/80">Recommandations adaptées à votre contexte local</p>
                  </div>
                </div>
              </div>

              {/* Statistics */}
              <div className="grid grid-cols-2 gap-6 pt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-2">10,000+</div>
                  <div className="text-emerald-200 text-sm">Agriculteurs actifs</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-2">25+</div>
                  <div className="text-emerald-200 text-sm">Pays couverts</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="flex-1 lg:w-1/2 flex items-center justify-center p-6 lg:p-12">
          <div className="w-full max-w-lg">
            {/* Mobile Logo */}
            <div className="lg:hidden flex items-center justify-center mb-8">
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-600 to-green-600 flex items-center justify-center mr-3">
                  <Leaf className="h-6 w-6 text-white" />
                </div>
                <div className="absolute -top-1 -right-1">
                  <Sparkles className="h-4 w-4 text-amber-400 fill-amber-400" />
                </div>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                  AgriIntel 360
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">Intelligence Agricole</p>
              </div>
            </div>

            {/* Header */}
            <div className="text-center mb-8">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-3">
                {getStepTitle(currentStep)}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                {getStepDescription(currentStep)}
              </p>
            </div>

            {/* Progress Indicator */}
            <div className="mb-8">
              {/* Steps Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-r from-emerald-600 to-green-600 text-white text-sm font-bold">
                    {currentStep}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900 dark:text-white">Étape {currentStep} sur 5</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {Math.round((currentStep / 5) * 100)}% complété
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-600 dark:text-gray-400">Temps estimé</div>
                  <div className="text-sm font-medium text-emerald-600">2-3 minutes</div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="relative">
                <div className="absolute top-0 left-0 h-2 bg-gray-200 dark:bg-gray-700 rounded-full w-full" />
                <div
                  className="absolute top-0 left-0 h-2 bg-gradient-to-r from-emerald-500 via-green-500 to-emerald-600 rounded-full transition-all duration-700 ease-out shadow-lg"
                  style={{ width: `${(currentStep / 5) * 100}%` }}
                />
              </div>

              {/* Step Dots */}
              <div className="flex justify-between mt-4">
                {[
                  { step: 1, label: 'Informations', icon: User },
                  { step: 2, label: 'Profil', icon: MapPin },
                  { step: 3, label: 'Agricole', icon: Leaf },
                  { step: 4, label: 'Préférences', icon: Settings },
                  { step: 5, label: 'Finaliser', icon: Check }
                ].map(({ step, label, icon: Icon }) => (
                  <div key={step} className="flex flex-col items-center">
                    <div
                      className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300 ${
                        step < currentStep
                          ? 'bg-emerald-600 border-emerald-600 text-white shadow-lg'
                          : step === currentStep
                          ? 'bg-gradient-to-r from-emerald-500 to-green-500 border-emerald-500 text-white shadow-lg scale-110'
                          : step === currentStep + 1
                          ? 'border-emerald-300 text-emerald-600 bg-emerald-50 dark:bg-emerald-950'
                          : 'border-gray-300 text-gray-400 dark:border-gray-600'
                      }`}
                    >
                      {step < currentStep ? (
                        <Check className="h-5 w-5" />
                      ) : (
                        <Icon className="h-4 w-4" />
                      )}
                    </div>
                    <span
                      className={`text-xs mt-2 font-medium transition-colors duration-300 ${
                        step <= currentStep
                          ? 'text-emerald-600'
                          : 'text-gray-500 dark:text-gray-400'
                      }`}
                    >
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Form Container */}
            <div className="relative">
              {/* Decorative Elements */}
              <div className="absolute -top-2 -left-2 w-32 h-32 bg-gradient-to-r from-emerald-200/20 to-green-200/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-2 -right-2 w-24 h-24 bg-gradient-to-r from-blue-200/20 to-emerald-200/20 rounded-full blur-xl" />
              
              <div className="relative bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 overflow-hidden">
                {/* Form Header */}
                <div className="bg-gradient-to-r from-emerald-500/10 via-green-500/10 to-emerald-500/10 border-b border-emerald-200/30 dark:border-emerald-700/30">
                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 rounded-full bg-red-400" />
                        <div className="w-3 h-3 rounded-full bg-yellow-400" />
                        <div className="w-3 h-3 rounded-full bg-green-400" />
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                        Inscription sécurisée
                      </div>
                    </div>
                  </div>
                </div>

                {/* Form Content */}
                <div className="p-8 lg:p-10">
                  {/* Success Message */}
                  {successMessage && (
                    <div className="mb-8 p-5 rounded-2xl bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/30 dark:to-green-900/30 border border-emerald-200 dark:border-emerald-700 animate-fade-in">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                          <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-800 rounded-full flex items-center justify-center">
                            <CheckCircle className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                          </div>
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-semibold text-emerald-800 dark:text-emerald-300 mb-1">
                            Succès !
                          </h4>
                          <p className="text-emerald-700 dark:text-emerald-400 text-sm">
                            {successMessage}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Error Message */}
                  {errorMessage && (
                    <div className="mb-8 p-5 rounded-2xl bg-gradient-to-r from-red-50 to-pink-50 dark:from-red-900/30 dark:to-pink-900/30 border border-red-200 dark:border-red-700 animate-fade-in">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                          <div className="w-10 h-10 bg-red-100 dark:bg-red-800 rounded-full flex items-center justify-center">
                            <XCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
                          </div>
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-semibold text-red-800 dark:text-red-300 mb-1">
                            Erreur
                          </h4>
                          <p className="text-red-700 dark:text-red-400 text-sm">
                            {errorMessage}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Étape 1 : Informations de base */}
                    {currentStep === 1 && (
                      <div className="space-y-6 animate-fade-in">
                        <div className="grid md:grid-cols-2 gap-6">
                          <Input
                            label="Nom d'utilisateur"
                            value={form.username}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                              setForm((f) => ({ ...f, username: e.target.value }))
                            }
                            required
                            placeholder="votre.nom"
                            icon={<User className="h-4 w-4" />}
                          />

                          <Input
                            label="Adresse email"
                            type="email"
                            value={form.email}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                              setForm((f) => ({ ...f, email: e.target.value }))
                            }
                            required
                            placeholder="votre@email.com"
                            icon={<Mail className="h-4 w-4" />}
                          />
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="relative">
                            <Input
                              label="Mot de passe"
                              type={showPassword ? "text" : "password"}
                              value={form.password}
                              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                                handlePasswordChange(e.target.value)
                              }
                              required
                              placeholder="••••••••"
                              icon={<Lock className="h-4 w-4" />}
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3 top-9 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                            >
                              {showPassword ? (
                                <EyeOff className="h-5 w-5" />
                              ) : (
                                <Eye className="h-5 w-5" />
                              )}
                            </button>
                          </div>

                          <div className="relative">
                            <Input
                              label="Confirmer le mot de passe"
                              type={showConfirmPassword ? "text" : "password"}
                              value={form.confirmPassword}
                              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                                setForm((f) => ({ ...f, confirmPassword: e.target.value }))
                              }
                              required
                              placeholder="••••••••"
                              icon={<Lock className="h-4 w-4" />}
                            />
                            <button
                              type="button"
                              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                              className="absolute right-3 top-9 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                            >
                              {showConfirmPassword ? (
                                <EyeOff className="h-5 w-5" />
                              ) : (
                                <Eye className="h-5 w-5" />
                              )}
                            </button>
                          </div>
                        </div>

                        {/* Password Strength Indicator */}
                        {form.password && (
                          <div className="space-y-2">
                            <div className="flex justify-between items-center">
                              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                Force du mot de passe
                              </span>
                              <span className="text-sm text-gray-600 dark:text-gray-400">
                                {getPasswordStrengthText()}
                              </span>
                            </div>
                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full bg-gradient-to-r ${getPasswordStrengthColor()} transition-all duration-500`}
                                style={{ width: `${(passwordStrength / 5) * 100}%` }}
                              />
                            </div>
                          </div>
                        )}

                        <Input
                          label="Nom complet"
                          value={form.full_name}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            setForm((f) => ({ ...f, full_name: e.target.value }))
                          }
                          required
                          placeholder="Votre nom complet"
                          icon={<User className="h-4 w-4" />}
                        />

                        <div className="flex items-center space-x-2 pt-4">
                          <input
                            type="checkbox"
                            id="terms"
                            checked={form.terms_accepted}
                            onChange={(e) => setForm(f => ({ ...f, terms_accepted: e.target.checked }))}
                            className="w-4 h-4 text-emerald-600 bg-gray-100 border-gray-300 rounded focus:ring-emerald-500 dark:focus:ring-emerald-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                          />
                          <label htmlFor="terms" className="text-sm text-gray-700 dark:text-gray-300">
                            J'accepte les <a href="#" className="text-emerald-600 hover:underline dark:text-emerald-400">conditions d'utilisation</a>
                          </label>
                        </div>
                        {fieldErrors.terms_accepted && (
                          <p className="text-red-500 text-sm">{fieldErrors.terms_accepted}</p>
                        )}

                        <div className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            id="privacy"
                            checked={form.privacy_accepted}
                            onChange={(e) => setForm(f => ({ ...f, privacy_accepted: e.target.checked }))}
                            className="w-4 h-4 text-emerald-600 bg-gray-100 border-gray-300 rounded focus:ring-emerald-500 dark:focus:ring-emerald-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                          />
                          <label htmlFor="privacy" className="text-sm text-gray-700 dark:text-gray-300">
                            J'accepte la <a href="#" className="text-emerald-600 hover:underline dark:text-emerald-400">politique de confidentialité</a>
                          </label>
                        </div>
                        {fieldErrors.privacy_accepted && (
                          <p className="text-red-500 text-sm">{fieldErrors.privacy_accepted}</p>
                        )}
                      </div>
                    )}

                    {/* Étape 2 : Profil agricole */}
                    {currentStep === 2 && (
                      <div className="space-y-6 animate-fade-in">
                        <div className="grid grid-cols-1 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                              Type d'utilisateur
                            </label>
                            <div className="grid grid-cols-2 gap-3">
                              {userTypes.map((type) => {
                                const Icon = type.icon;
                                return (
                                  <button
                                    key={type.value}
                                    type="button"
                                    onClick={() => setForm(f => ({ ...f, user_type: type.value }))}
                                    className={`p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                                      form.user_type === type.value
                                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20'
                                        : 'border-gray-200 hover:border-emerald-300 dark:border-gray-700 dark:hover:border-emerald-700'
                                    }`}
                                  >
                                    <div className="flex items-center space-x-3">
                                      <Icon className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                                      <div>
                                        <div className="font-medium text-gray-900 dark:text-white">
                                          {type.label}
                                        </div>
                                        <div className="text-xs text-gray-500 dark:text-gray-400">
                                          {type.description}
                                        </div>
                                      </div>
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                            {fieldErrors.user_type && (
                              <p className="text-red-500 text-sm mt-1">{fieldErrors.user_type}</p>
                            )}
                          </div>

                          {form.user_type === 'cooperative' || form.user_type === 'agribusiness' || form.user_type === 'researcher' ? (
                            <Input
                              label="Nom de l'organisation"
                              value={form.organization}
                              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                                setForm(f => ({ ...f, organization: e.target.value }))
                              }
                              placeholder="Nom de votre organisation"
                              icon={<Building className="h-4 w-4" />}
                            />
                          ) : null}

                          {form.user_type === 'farmer' && (
                            <div>
                              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Taille de l'exploitation
                              </label>
                              <div className="grid grid-cols-3 gap-3">
                                {farmSizes.map((size) => (
                                  <button
                                    key={size.value}
                                    type="button"
                                    onClick={() => setForm(f => ({ ...f, farm_size: size.value }))}
                                    className={`p-3 rounded-xl border-2 text-center transition-all duration-200 ${
                                      form.farm_size === size.value
                                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20'
                                        : 'border-gray-200 hover:border-emerald-300 dark:border-gray-700 dark:hover:border-emerald-700'
                                    }`}
                                  >
                                    <div className="text-2xl mb-1">{size.icon}</div>
                                    <div className="text-xs font-medium text-gray-900 dark:text-white">
                                      {size.label}
                                    </div>
                                  </button>
                                ))}
                              </div>
                              {fieldErrors.farm_size && (
                                <p className="text-red-500 text-sm mt-1">{fieldErrors.farm_size}</p>
                              )}
                            </div>
                          )}

                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                              Niveau d'expérience
                            </label>
                            <div className="grid grid-cols-2 gap-3">
                              {experienceLevels.map((level) => (
                                <button
                                  key={level.value}
                                  type="button"
                                  onClick={() => setForm(f => ({ ...f, experience_level: level.value }))}
                                  className={`p-3 rounded-xl border-2 text-center transition-all duration-200 ${
                                    form.experience_level === level.value
                                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20'
                                      : 'border-gray-200 hover:border-emerald-300 dark:border-gray-700 dark:hover:border-emerald-700'
                                  }`}
                                >
                                  <div className={`text-xs font-medium px-2 py-1 rounded-full ${level.color}`}>
                                    {level.label}
                                  </div>
                                </button>
                              ))}
                            </div>
                            {fieldErrors.experience_level && (
                              <p className="text-red-500 text-sm mt-1">{fieldErrors.experience_level}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Étape 3 : Informations de contact */}
                    {currentStep === 3 && (
                      <div className="space-y-6 animate-fade-in">
                        <div className="grid grid-cols-1 gap-6">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Pays
                              </label>
                              <div className="relative">
                                <select
                                  value={selectedCountry.code}
                                  onChange={handleCountryChange}
                                  className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:focus:ring-emerald-500 dark:focus:border-emerald-500 appearance-none"
                                >
                                  {countries.map((country) => (
                                    <option key={country.code} value={country.code}>
                                      {country.flag} {country.name}
                                    </option>
                                  ))}
                                </select>
                                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                                  <ChevronDown className="h-4 w-4 text-gray-400" />
                                </div>
                              </div>
                            </div>

                            <Input
                              label="Région/État"
                              value={form.region}
                              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                                setForm(f => ({ ...f, region: e.target.value }))
                              }
                              placeholder="Votre région"
                              icon={<MapPin className="h-4 w-4" />}
                            />
                          </div>

                          <Input
                            label="Ville"
                            value={form.city}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                              setForm(f => ({ ...f, city: e.target.value }))
                            }
                            placeholder="Votre ville"
                            icon={<MapPin className="h-4 w-4" />}
                          />

                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                              Numéro de téléphone
                            </label>
                            <div className="flex">
                              <div className="flex items-center px-3 bg-gray-100 dark:bg-gray-700 rounded-l-xl border border-r-0 border-gray-300 dark:border-gray-600">
                                <span className="text-gray-700 dark:text-gray-300">
                                  {selectedCountry.dialCode}
                                </span>
                              </div>
                              <input
                                type="tel"
                                value={phoneNumber}
                                onChange={(e) => setPhoneNumber(e.target.value)}
                                className="flex-1 px-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-r-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:focus:ring-emerald-500 dark:focus:border-emerald-500"
                                placeholder="Numéro de téléphone"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Étape 4 : Préférences */}
                    {currentStep === 4 && (
                      <div className="space-y-6 animate-fade-in">
                        <div className="grid grid-cols-1 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                              Langue préférée
                            </label>
                            <div className="grid grid-cols-3 gap-3">
                              {languages.map((lang) => (
                                <button
                                  key={lang.value}
                                  type="button"
                                  onClick={() => setForm(f => ({ ...f, language: lang.value }))}
                                  className={`p-3 rounded-xl border-2 text-center transition-all duration-200 ${
                                    form.language === lang.value
                                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20'
                                      : 'border-gray-200 hover:border-emerald-300 dark:border-gray-700 dark:hover:border-emerald-700'
                                  }`}
                                >
                                  <div className="text-2xl mb-1">{lang.flag}</div>
                                  <div className="text-xs font-medium text-gray-900 dark:text-white">
                                    {lang.label}
                                  </div>
                                </button>
                              ))}
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                              Fuseau horaire
                            </label>
                            <select
                              value={form.timezone}
                              onChange={(e) => setForm(f => ({ ...f, timezone: e.target.value }))}
                              className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:focus:ring-emerald-500 dark:focus:border-emerald-500"
                            >
                              {timezones.map((tz) => (
                                <option key={tz.value} value={tz.value}>
                                  {tz.label}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                              Thème
                            </label>
                            <div className="grid grid-cols-3 gap-3">
                              {themes.map((theme) => (
                                <button
                                  key={theme.value}
                                  type="button"
                                  onClick={() => setForm(f => ({ ...f, theme: theme.value }))}
                                  className={`p-3 rounded-xl border-2 text-center transition-all duration-200 ${
                                    form.theme === theme.value
                                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20'
                                      : 'border-gray-200 hover:border-emerald-300 dark:border-gray-700 dark:hover:border-emerald-700'
                                  }`}
                                >
                                  <div className="text-lg mb-1">{theme.label.split(' ')[1]}</div>
                                  <div className="text-xs font-medium text-gray-900 dark:text-white">
                                    {theme.label.split(' ')[0]}
                                  </div>
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="pt-4">
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                              Biographie (optionnel)
                            </label>
                            <textarea
                              value={form.bio}
                              onChange={(e) => setForm(f => ({ ...f, bio: e.target.value }))}
                              rows={4}
                              className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:focus:ring-emerald-500 dark:focus:border-emerald-500"
                              placeholder="Parlez-nous un peu de vous et de votre activité agricole..."
                            />
                          </div>

                          <div className="space-y-3 pt-4">
                            <div className="flex items-center space-x-2">
                              <input
                                type="checkbox"
                                id="marketing"
                                checked={form.marketing_emails}
                                onChange={(e) => setForm(f => ({ ...f, marketing_emails: e.target.checked }))}
                                className="w-4 h-4 text-emerald-600 bg-gray-100 border-gray-300 rounded focus:ring-emerald-500 dark:focus:ring-emerald-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                              />
                              <label htmlFor="marketing" className="text-sm text-gray-700 dark:text-gray-300">
                                Recevoir des emails marketing et promotions
                              </label>
                            </div>

                            <div className="flex items-center space-x-2">
                              <input
                                type="checkbox"
                                id="newsletter"
                                checked={form.newsletter}
                                onChange={(e) => setForm(f => ({ ...f, newsletter: e.target.checked }))}
                                className="w-4 h-4 text-emerald-600 bg-gray-100 border-gray-300 rounded focus:ring-emerald-500 dark:focus:ring-emerald-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                              />
                              <label htmlFor="newsletter" className="text-sm text-gray-700 dark:text-gray-300">
                                S'inscrire à la newsletter
                              </label>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Navigation Buttons */}
                    <div className="flex justify-between pt-6">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={prevStep}
                        disabled={currentStep === 1}
                        className="flex items-center space-x-2"
                      >
                        <ChevronLeft className="h-4 w-4" />
                        <span>Précédent</span>
                      </Button>

                      {currentStep < 4 ? (
                        <Button
                          type="button"
                          onClick={nextStep}
                          disabled={isSubmitting}
                          className="flex items-center space-x-2"
                        >
                          <span>Suivant</span>
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      ) : (
                        <Button
                          type="submit"
                          disabled={isSubmitting}
                          className="flex items-center space-x-2"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader />
                              <span>Création en cours...</span>
                            </>
                          ) : (
                            <>
                              <span>Créer mon compte</span>
                              <ArrowRight className="h-4 w-4" />
                            </>
                          )}

                        </Button>
                      )}
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
