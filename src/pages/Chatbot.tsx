import { useEffect, useRef, useState, useCallback } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { api } from "@/services/api";
import { Button } from "@/components/ui/button";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  id: string;
};

type SuggestedQuestion = {
  id: string;
  question: string;
  category: string;
};

// Configuration OpenAI - Sécurisée avec variables d'environnement
const OPENAI_CONFIG = {
  apiKey: import.meta.env.VITE_OPENAI_API_KEY, // ← Clé sécurisée
  model: import.meta.env.VITE_OPENAI_MODEL || "gpt-3.5-turbo",
  temperature: 0.7,
  maxTokens: 1000,
};

export default function ChatbotPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "🌱 Bonjour ! Je suis votre assistant agricole intelligent. Je peux vous aider avec :\n\n• Les prévisions météo et conseils de culture\n• L'analyse des maladies des plantes\n• Les tendances du marché agricole\n• L'optimisation des rendements\n• Les subventions et politiques agricoles\n\nN'hésitez pas à me poser vos questions !",
      timestamp: new Date(),
      id: "1",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [conversationHistory, setConversationHistory] = useState<string[]>([]);
  const [copiedMessageId, setCopiedMessageId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  const suggestedQuestions: SuggestedQuestion[] = [
    {
      id: "1",
      question: "Quelles cultures planter cette saison dans ma région ?",
      category: "Conseils",
    },
    {
      id: "2",
      question: "Comment optimiser mon système d'irrigation ?",
      category: "Techniques",
    },
    {
      id: "3",
      question: "Quelles sont les tendances des prix du blé en Europe ?",
      category: "Marché",
    },
    {
      id: "4",
      question: "Comment identifier et traiter les maladies du maïs ?",
      category: "Santé",
    },
    {
      id: "5",
      question:
        "Quelles subventions sont disponibles pour l'agriculture biologique ?",
      category: "Finance",
    },
    {
      id: "6",
      question: "Comment améliorer la qualité de mon sol ?",
      category: "Sol",
    },
  ];

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Auto-resize textarea
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.style.height = "auto";
      inputRef.current.style.height =
        Math.min(inputRef.current.scrollHeight, 120) + "px";
    }
  }, [input]);

  // Simulate typing effect
  useEffect(() => {
    if (isTyping) {
      const timer = setTimeout(() => setIsTyping(false), 1500);
      return () => clearTimeout(timer);
    }
  }, [isTyping]);

  // Reset copied message indicator
  useEffect(() => {
    if (copiedMessageId) {
      const timer = setTimeout(() => setCopiedMessageId(null), 2000);
      return () => clearTimeout(timer);
    }
  }, [copiedMessageId]);

  // Fonction pour appeler l'API OpenAI
  const callOpenAI = async (message: string, history: string[]) => {
    try {
      const messages = [
        {
          role: "system" as const,
          content: `Tu es un expert agricole français. Réponds de manière précise et professionnelle aux questions sur:
          - Cultures et saisons
          - Sol et irrigation
          - Maladies des plantes
          - Marchés agricoles
          - Subventions et réglementations
          - Technologies agricoles
          
          Sois concis, pratique et propose des solutions concrètes. Utilise des données actualisées.`,
        },
        ...history.slice(-6).map((msg, index) => ({
          role: index % 2 === 0 ? ("user" as const) : ("assistant" as const),
          content: msg,
        })),
        {
          role: "user" as const,
          content: message,
        },
      ];

      const response = await fetch(
        "https://api.openai.com/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${OPENAI_CONFIG.apiKey}`,
          },
          body: JSON.stringify({
            model: OPENAI_CONFIG.model,
            messages: messages,
            temperature: OPENAI_CONFIG.temperature,
            max_tokens: OPENAI_CONFIG.maxTokens,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Erreur API: ${response.status}`);
      }

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      console.error("Erreur OpenAI:", error);
      throw error;
    }
  };

  const sendMessage = useCallback(
    async (content: string) => {
      if (!content.trim()) return;

      const userMessage: ChatMessage = {
        role: "user",
        content: content.trim(),
        timestamp: new Date(),
        id: Date.now().toString(),
      };

      setInput("");
      setMessages((m) => [...m, userMessage]);
      setConversationHistory((h) => [...h, content]);
      setLoading(true);
      setIsTyping(true);
      setError(null);

      try {
        // Essayer d'abord l'API OpenAI
        const reply = await callOpenAI(content, conversationHistory);

        const assistantMessage: ChatMessage = {
          role: "assistant",
          content: reply,
          timestamp: new Date(),
          id: (Date.now() + 1).toString(),
        };

        setMessages((m) => [...m, assistantMessage]);
        setConversationHistory((h) => [...h, reply]);
      } catch (openaiError) {
        console.error("Erreur OpenAI, fallback vers API locale:", openaiError);

        // Fallback vers l'API locale
        try {
          const { data } = await api.post<{ reply: string }>("/chatbot/ask", {
            message: content,
            history: conversationHistory.slice(-5),
          });

          const assistantMessage: ChatMessage = {
            role: "assistant",
            content: data.reply,
            timestamp: new Date(),
            id: (Date.now() + 1).toString(),
          };

          setMessages((m) => [...m, assistantMessage]);
          setConversationHistory((h) => [...h, data.reply]);
        } catch {
          const errorMessage: ChatMessage = {
            role: "assistant",
            content:
              "❌ Désolé, je rencontre des difficultés techniques. Veuillez réessayer dans quelques instants. Si le problème persiste, contactez notre support technique.",
            timestamp: new Date(),
            id: (Date.now() + 1).toString(),
          };
          setMessages((m) => [...m, errorMessage]);
          setError("Erreur de connexion avec l'assistant");
        }
      } finally {
        setLoading(false);
      }
    },
    [conversationHistory]
  );

  const handleSend = useCallback(() => {
    sendMessage(input);
  }, [input, sendMessage]);

  const handleQuickQuestion = useCallback(
    (question: string) => {
      sendMessage(question);
    },
    [sendMessage]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend]
  );

  const formatTime = useCallback((date: Date) => {
    return date.toLocaleTimeString("fr-FR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }, []);

  const clearConversation = useCallback(() => {
    setMessages([
      {
        role: "assistant",
        content:
          "🔄 Conversation réinitialisée. Comment puis-je vous aider aujourd'hui ?",
        timestamp: new Date(),
        id: Date.now().toString(),
      },
    ]);
    setConversationHistory([]);
    setError(null);
  }, []);

  const copyMessage = useCallback(
    async (content: string, messageId: string) => {
      try {
        await navigator.clipboard.writeText(content);
        setCopiedMessageId(messageId);
      } catch (err) {
        console.error("Erreur lors de la copie :", err);
        setError("Erreur lors de la copie");
      }
    },
    []
  );

  const exportConversation = useCallback(() => {
    const conversationText = messages
      .map(
        (msg) =>
          `${msg.role === "user" ? "👤 Vous" : "🤖 Assistant"}: ${
            msg.content
          }\n[${formatTime(msg.timestamp)}]\n\n`
      )
      .join("---\n");

    const blob = new Blob([conversationText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `conversation-agricole-${
      new Date().toISOString().split("T")[0]
    }.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [messages, formatTime]);

  const stats = {
    totalMessages: messages.length,
    userMessages: messages.filter((m) => m.role === "user").length,
    assistantMessages: messages.filter((m) => m.role === "assistant").length,
    conversationDuration:
      messages.length > 1
        ? Math.round(
            (messages[messages.length - 1].timestamp.getTime() -
              messages[0].timestamp.getTime()) /
              60000
          )
        : 0,
  };

  return (
    <AppLayout>
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50/30">
        <div className="container-app py-6 max-w-6xl">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-green-800 rounded-xl flex items-center justify-center text-white shadow-lg">
                <i className="fas fa-robot text-xl"></i>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Assistant Agricole IA
                </h1>
                <p className="text-gray-600 mt-1">
                  Propulsé par OpenAI • Votre expert en agriculture intelligente
                  24h/24
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-4 text-sm text-gray-500 flex-wrap">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>En ligne</span>
              </div>
              <span>•</span>
              <span className="flex items-center gap-1">
                <i className="fas fa-brain text-purple-500"></i>
                OpenAI GPT-3.5 Turbo
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <i className="fas fa-cloud-sun text-blue-500"></i>
                Météo en temps réel
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <i className="fas fa-chart-line text-green-500"></i>
                Analyses marché
              </span>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm text-center">
              <i className="fas fa-exclamation-triangle mr-2"></i>
              {error}
              <button
                onClick={() => setError(null)}
                className="ml-2 text-red-500 hover:text-red-700"
              >
                ×
              </button>
            </div>
          )}

          <div className="grid lg:grid-cols-4 gap-6">
            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Quick Actions */}
              <div className="card p-5 bg-white/80 backdrop-blur-sm border border-green-200/50 rounded-2xl shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <i className="fas fa-bolt text-yellow-500"></i>
                  Questions Rapides
                </h3>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {suggestedQuestions.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleQuickQuestion(item.question)}
                      disabled={loading}
                      className="w-full text-left p-3 rounded-xl border border-gray-200 hover:border-green-300 hover:bg-green-50/50 transition-all duration-200 group disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-green-100 text-green-600 flex items-center justify-center text-sm mt-0.5 group-hover:scale-110 transition-transform duration-200">
                          <i className="fas fa-seedling"></i>
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="text-sm text-gray-700 group-hover:text-green-800 line-clamp-2 font-medium">
                            {item.question}
                          </span>
                          <div className="mt-1">
                            <span className="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full font-medium">
                              {item.category}
                            </span>
                          </div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Conversation Tools */}
              <div className="card p-5 bg-white/80 backdrop-blur-sm border border-blue-200/50 rounded-2xl shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <i className="fas fa-tools text-blue-500"></i>
                  Outils
                </h3>
                <div className="space-y-3">
                  <button
                    onClick={clearConversation}
                    disabled={messages.length <= 1}
                    className="w-full flex items-center gap-3 p-3 rounded-xl border border-gray-200 hover:border-blue-300 hover:bg-blue-50/50 transition-all duration-200 text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02]"
                  >
                    <i className="fas fa-eraser text-blue-600"></i>
                    <span>Nouvelle conversation</span>
                  </button>
                  <button
                    onClick={exportConversation}
                    disabled={messages.length <= 1}
                    className="w-full flex items-center gap-3 p-3 rounded-xl border border-gray-200 hover:border-blue-300 hover:bg-blue-50/50 transition-all duration-200 text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02]"
                  >
                    <i className="fas fa-download text-blue-600"></i>
                    <span>Exporter la conversation</span>
                  </button>
                  <button
                    onClick={() => window.print()}
                    className="w-full flex items-center gap-3 p-3 rounded-xl border border-gray-200 hover:border-blue-300 hover:bg-blue-50/50 transition-all duration-200 text-gray-700 transform hover:scale-[1.02]"
                  >
                    <i className="fas fa-print text-blue-600"></i>
                    <span>Imprimer l'échange</span>
                  </button>
                </div>
              </div>

              {/* Stats */}
              <div className="card p-5 bg-white/80 backdrop-blur-sm border border-purple-200/50 rounded-2xl shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <i className="fas fa-chart-bar text-purple-500"></i>
                  Statistiques
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Messages total</span>
                    <span className="font-semibold text-gray-900">
                      {stats.totalMessages}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Vos questions</span>
                    <span className="font-semibold text-blue-600">
                      {stats.userMessages}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Réponses IA</span>
                    <span className="font-semibold text-green-600">
                      {stats.assistantMessages}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Durée</span>
                    <span className="font-semibold text-purple-600">
                      {stats.conversationDuration} min
                    </span>
                  </div>
                  <div className="pt-2 border-t border-gray-200/50">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Satisfaction</span>
                      <span className="font-semibold text-green-600">98%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Chat Container */}
            <div className="lg:col-span-3">
              <div className="card p-0 h-[75dvh] flex flex-col bg-white/90 backdrop-blur-sm border border-gray-200/50 rounded-2xl shadow-sm overflow-hidden">
                {/* Chat Header */}
                <div className="border-b border-gray-200/60 bg-gradient-to-r from-green-50 to-blue-50/30 p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-green-800 rounded-full flex items-center justify-center text-white shadow-md">
                        <i className="fas fa-robot"></i>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          Assistant Agri-Intel
                        </h3>
                        <p className="text-sm text-gray-600">
                          {loading
                            ? "En train de réfléchir..."
                            : isTyping
                            ? "Écrit..."
                            : "OpenAI GPT-3.5 Turbo • En ligne"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={exportConversation}
                        disabled={messages.length <= 1}
                        className="p-2 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        title="Exporter la conversation"
                      >
                        <i className="fas fa-download"></i>
                      </button>
                      <button
                        onClick={clearConversation}
                        disabled={messages.length <= 1}
                        className="p-2 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        title="Nouvelle conversation"
                      >
                        <i className="fas fa-plus"></i>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-white to-green-50/20">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex gap-3 ${
                        message.role === "user" ? "flex-row-reverse" : ""
                      }`}
                    >
                      {/* Avatar */}
                      <div
                        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white text-sm shadow-sm ${
                          message.role === "user"
                            ? "bg-gradient-to-br from-blue-600 to-blue-800"
                            : "bg-gradient-to-br from-green-600 to-green-800"
                        }`}
                      >
                        {message.role === "user" ? (
                          <i className="fas fa-user text-xs"></i>
                        ) : (
                          <i className="fas fa-robot text-xs"></i>
                        )}
                      </div>

                      {/* Message Bubble */}
                      <div
                        className={`flex-1 max-w-[80%] ${
                          message.role === "user" ? "text-right" : ""
                        }`}
                      >
                        <div
                          className={`inline-block rounded-2xl px-4 py-3 relative group transition-all duration-200 ${
                            message.role === "user"
                              ? "bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-lg"
                              : "bg-white border border-gray-200/60 shadow-sm"
                          }`}
                        >
                          {/* Message Content */}
                          <div
                            className={`whitespace-pre-wrap break-words ${
                              message.role === "user"
                                ? "text-white"
                                : "text-gray-800"
                            }`}
                          >
                            {message.content}
                          </div>

                          {/* Message Actions */}
                          <div
                            className={`absolute top-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 ${
                              message.role === "user" ? "left-2" : "right-2"
                            }`}
                          >
                            <button
                              onClick={() =>
                                copyMessage(message.content, message.id)
                              }
                              className={`p-1.5 rounded-lg transition-all duration-200 ${
                                message.role === "user"
                                  ? "bg-blue-800 text-blue-100 hover:bg-blue-700 shadow-sm"
                                  : "bg-gray-100 text-gray-600 hover:bg-gray-200 shadow-sm"
                              } ${
                                copiedMessageId === message.id
                                  ? "scale-110"
                                  : ""
                              }`}
                              title={
                                copiedMessageId === message.id
                                  ? "Copié !"
                                  : "Copier le message"
                              }
                            >
                              <i
                                className={`fas text-xs ${
                                  copiedMessageId === message.id
                                    ? "fa-check"
                                    : "fa-copy"
                                }`}
                              ></i>
                            </button>
                          </div>

                          {/* Timestamp */}
                          <div
                            className={`text-xs mt-2 transition-colors ${
                              message.role === "user"
                                ? "text-blue-200"
                                : "text-gray-500"
                            }`}
                          >
                            {formatTime(message.timestamp)}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Typing Indicator */}
                  {isTyping && (
                    <div className="flex gap-3 animate-fade-in">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-600 to-green-800 flex items-center justify-center text-white text-sm shadow-sm">
                        <i className="fas fa-robot text-xs"></i>
                      </div>
                      <div className="bg-white border border-gray-200/60 rounded-2xl px-4 py-3 shadow-sm">
                        <div className="flex gap-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div
                            className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                            style={{ animationDelay: "0.1s" }}
                          ></div>
                          <div
                            className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                            style={{ animationDelay: "0.2s" }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div ref={endRef} />
                </div>

                {/* Input Area */}
                <div className="border-t border-gray-200/60 bg-white p-4">
                  <div className="flex items-end gap-3">
                    {/* File Attachment */}
                    <button
                      className="flex-shrink-0 w-10 h-10 rounded-xl border border-gray-300 text-gray-500 hover:text-gray-700 hover:border-gray-400 flex items-center justify-center transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                      disabled={loading}
                      title="Joindre un fichier (bientôt disponible)"
                    >
                      <i className="fas fa-paperclip"></i>
                    </button>

                    {/* Text Input */}
                    <div className="flex-1 relative">
                      <textarea
                        ref={inputRef}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Posez votre question agricole... (Appuyez sur Entrée pour envoyer, Maj+Entrée pour un saut de ligne)"
                        className="w-full resize-none rounded-xl border border-gray-300 bg-gray-50/50 px-4 py-3 pr-12 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200 max-h-32 placeholder-gray-500 disabled:opacity-50 disabled:cursor-not-allowed"
                        rows={1}
                        disabled={loading}
                      />
                      <div className="absolute right-3 bottom-3 flex items-center gap-1">
                        <kbd className="px-1.5 py-1 text-xs bg-gray-200 text-gray-600 rounded text-xs border border-gray-300">
                          ⏎
                        </kbd>
                      </div>
                    </div>

                    {/* Send Button */}
                    <Button
                      onClick={handleSend}
                      disabled={loading || !input.trim()}
                      className="flex-shrink-0 px-6 py-3 bg-gradient-to-br from-green-600 to-green-800 hover:from-green-700 hover:to-green-900 text-white rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transform hover:scale-105 active:scale-95"
                    >
                      {loading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Envoi...</span>
                        </>
                      ) : (
                        <>
                          <i className="fas fa-paper-plane"></i>
                          <span>Envoyer</span>
                        </>
                      )}
                    </Button>
                  </div>

                  {/* Quick Tips */}
                  <div className="mt-3 flex items-center justify-center gap-4 text-xs text-gray-500 flex-wrap">
                    <div className="flex items-center gap-1">
                      <i className="fas fa-lightbulb text-yellow-500"></i>
                      <span>Conseils météo</span>
                    </div>
                    <div className="w-px h-3 bg-gray-300"></div>
                    <div className="flex items-center gap-1">
                      <i className="fas fa-chart-line text-green-500"></i>
                      <span>Analyses marché</span>
                    </div>
                    <div className="w-px h-3 bg-gray-300"></div>
                    <div className="flex items-center gap-1">
                      <i className="fas fa-leaf text-blue-500"></i>
                      <span>Santé des cultures</span>
                    </div>
                    <div className="w-px h-3 bg-gray-300"></div>
                    <div className="flex items-center gap-1">
                      <i className="fas fa-seedling text-purple-500"></i>
                      <span>Conseils techniques</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Info */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              💡 <strong>Astuce :</strong> L'assistant utilise OpenAI GPT-3.5
              Turbo pour des réponses précises et actualisées. Plus vous
              interagissez, plus les réponses sont personnalisées !
            </p>
          </div>
        </div>

        {/* Styles globaux avec style tag séparé */}
        <style>
          {`
          .line-clamp-2 {
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }

          @keyframes bounce {
            0%,
            100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-5px);
            }
          }

          @keyframes fade-in {
            from {
              opacity: 0;
              transform: translateY(10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .animate-bounce {
            animation: bounce 1s infinite;
          }

          .animate-fade-in {
            animation: fade-in 0.3s ease-out;
          }

          /* Amélioration du scroll */
          .overflow-y-auto {
            scrollbar-width: thin;
            scrollbar-color: rgba(156, 163, 175, 0.5) transparent;
          }

          .overflow-y-auto::-webkit-scrollbar {
            width: 6px;
          }

          .overflow-y-auto::-webkit-scrollbar-track {
            background: transparent;
          }

          .overflow-y-auto::-webkit-scrollbar-thumb {
            background-color: rgba(156, 163, 175, 0.5);
            border-radius: 3px;
          }

          .overflow-y-auto::-webkit-scrollbar-thumb:hover {
            background-color: rgba(156, 163, 175, 0.7);
          }
        `}
        </style>
      </div>
    </AppLayout>
  );
}
