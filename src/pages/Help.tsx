import { useState } from 'react'
import { AppLayout } from '@/components/layout/AppLayout'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Search,
  BookOpen,
  MessageCircle,
  Mail,
  Phone,
  HelpCircle,
  ChevronRight,
  ExternalLink
} from 'lucide-react'

interface FAQItem {
  id: number
  question: string
  answer: string
  category: string
}

interface DocumentationItem {
  id: number
  title: string
  description: string
  category: string
  link: string
}

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState('')
  
  // Sample FAQ data
  const faqs: FAQItem[] = [
    {
      id: 1,
      question: "Comment créer un compte sur la plateforme ?",
      answer: "Pour créer un compte, cliquez sur le bouton 'S'inscrire' en haut à droite de la page d'accueil. Remplissez le formulaire avec vos informations personnelles et suivez les instructions pour valider votre adresse email.",
      category: "Comptes"
    },
    {
      id: 2,
      question: "Comment accéder aux données agricoles ?",
      answer: "Les données agricoles sont accessibles via le tableau de bord. Vous pouvez filtrer par région, culture, période et autres critères pour obtenir les informations spécifiques dont vous avez besoin.",
      category: "Données"
    },
    {
      id: 3,
      question: "Comment utiliser l'assistant IA ?",
      answer: "L'assistant IA est accessible via l'icône de chat en bas à droite de votre écran. Vous pouvez lui poser des questions sur les données agricoles, les tendances du marché ou les meilleures pratiques.",
      category: "IA"
    },
    {
      id: 4,
      question: "Comment exporter des rapports ?",
      answer: "Vous pouvez exporter des rapports en cliquant sur le bouton 'Exporter' dans la section Rapports. Plusieurs formats sont disponibles : PDF, Excel et CSV.",
      category: "Rapports"
    }
  ]

  // Sample documentation data
  const documentation: DocumentationItem[] = [
    {
      id: 1,
      title: "Guide de démarrage rapide",
      description: "Découvrez comment utiliser les fonctionnalités principales de la plateforme en quelques minutes.",
      category: "Guides",
      link: "#"
    },
    {
      id: 2,
      title: "Documentation API",
      description: "Documentation complète pour les développeurs souhaitant intégrer nos données.",
      category: "Développeurs",
      link: "#"
    },
    {
      id: 3,
      title: "Meilleures pratiques agricoles",
      description: "Guide sur les meilleures pratiques pour l'analyse des données agricoles.",
      category: "Agriculture",
      link: "#"
    },
    {
      id: 4,
      title: "Sécurité des données",
      description: "Informations sur la manière dont nous protégeons vos données personnelles.",
      category: "Sécurité",
      link: "#"
    }
  ]

  // Filter FAQs based on search query
  const filteredFAQs = faqs.filter(faq => 
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <AppLayout>
      <div className="min-h-screen bg-gray-50 dark:bg-neutral-900">
        <div className="bg-white dark:bg-neutral-800 shadow-sm border-b border-neutral-200 dark:border-neutral-700">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Centre d'Aide & Support</h1>
            <p className="text-gray-600 dark:text-neutral-400 mt-1">Trouvez des réponses à vos questions et accédez à notre documentation</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Rechercher dans l'aide..."
                value={searchQuery}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 py-4 w-full text-lg rounded-xl border-gray-300 dark:border-neutral-700 focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-neutral-700">
              <div className="flex items-center mb-4">
                <BookOpen className="w-6 h-6 text-emerald-600 dark:text-emerald-400 mr-3" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Documentation</h3>
              </div>
              <p className="text-gray-600 dark:text-neutral-400 mb-4">
                Guides détaillés pour utiliser toutes les fonctionnalités de la plateforme.
              </p>
              <Button variant="outline" className="w-full">
                Voir la documentation
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>

            <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-neutral-700">
              <div className="flex items-center mb-4">
                <MessageCircle className="w-6 h-6 text-emerald-600 dark:text-emerald-400 mr-3" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Support Chat</h3>
              </div>
              <p className="text-gray-600 dark:text-neutral-400 mb-4">
                Discutez en direct avec notre équipe de support pour obtenir de l'aide.
              </p>
              <Button variant="outline" className="w-full">
                Ouvrir le chat
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>

            <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-neutral-700">
              <div className="flex items-center mb-4">
                <Mail className="w-6 h-6 text-emerald-600 dark:text-emerald-400 mr-3" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Contact</h3>
              </div>
              <p className="text-gray-600 dark:text-neutral-400 mb-4">
                Envoyez-nous un email ou appelez-nous pour des questions spécifiques.
              </p>
              <Button variant="outline" className="w-full">
                Nous contacter
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Questions Fréquentes</h2>
              <span className="text-sm text-gray-500 dark:text-neutral-400">
                {filteredFAQs.length} questions trouvées
              </span>
            </div>

            {filteredFAQs.length > 0 ? (
              <div className="grid grid-cols-1 gap-4">
                {filteredFAQs.map((faq) => (
                  <div 
                    key={faq.id} 
                    className="bg-white dark:bg-neutral-800 rounded-lg shadow-sm border border-gray-200 dark:border-neutral-700 p-6"
                  >
                    <div className="flex items-start">
                      <HelpCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400 mt-1 mr-3 flex-shrink-0" />
                      <div>
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                          {faq.question}
                        </h3>
                        <p className="text-gray-600 dark:text-neutral-400">
                          {faq.answer}
                        </p>
                        <span className="inline-block mt-3 px-2 py-1 text-xs font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400 rounded-full">
                          {faq.category}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <HelpCircle className="w-12 h-12 text-gray-400 dark:text-neutral-600 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Aucune question trouvée</h3>
                <p className="text-gray-600 dark:text-neutral-400">
                  Essayez de modifier votre recherche pour trouver ce que vous cherchez.
                </p>
              </div>
            )}
          </div>

          {/* Documentation Section */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Documentation</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {documentation.map((doc) => (
                <div 
                  key={doc.id} 
                  className="bg-white dark:bg-neutral-800 rounded-lg shadow-sm border border-gray-200 dark:border-neutral-700 p-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                        {doc.title}
                      </h3>
                      <p className="text-gray-600 dark:text-neutral-400 mb-4">
                        {doc.description}
                      </p>
                      <span className="inline-block px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 rounded-full">
                        {doc.category}
                      </span>
                    </div>
                    <ExternalLink className="w-5 h-5 text-gray-400 dark:text-neutral-500 flex-shrink-0 ml-4" />
                  </div>
                  <Button variant="outline" className="mt-4 w-full">
                    Consulter
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Section */}
          <div className="mt-12 bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl p-8 text-white">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-2xl font-bold mb-4">Besoin d'aide supplémentaire ?</h2>
              <p className="mb-6 opacity-90">
                Notre équipe de support est disponible pour vous aider avec toutes vos questions.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button variant="secondary" className="bg-white text-emerald-600 hover:bg-gray-100">
                  <Phone className="w-5 h-5 mr-2" />
                  +33 1 23 45 67 89
                </Button>
                <Button variant="secondary" className="bg-white text-emerald-600 hover:bg-gray-100">
                  <Mail className="w-5 h-5 mr-2" />
                  support@agri-intel360.fr
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}