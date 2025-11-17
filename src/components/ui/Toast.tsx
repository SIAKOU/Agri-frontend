/**
 * Système de notifications Toast - AgriIntel
 * Composant réutilisable avec animations et gestion d'état globale
 */

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { 
  CheckCircle, AlertCircle, AlertTriangle, Info, X, 
  Loader2 
} from 'lucide-react';
import { Button } from './Button';

// Types pour les notifications
export type ToastType = 'success' | 'error' | 'warning' | 'info' | 'loading';

export interface Toast {
  id: string;
  type: ToastType;
  title: string;
  description?: string;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
  onClose?: () => void;
}

interface ToastContextValue {
  toasts: Toast[];
  showToast: (toast: Omit<Toast, 'id'>) => string;
  hideToast: (id: string) => void;
  clearToasts: () => void;
}

// Contexte des notifications
const ToastContext = createContext<ToastContextValue | null>(null);

// Hook personnalisé pour utiliser les toasts
export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

// Composant Toast individuel
const ToastItem: React.FC<{ toast: Toast; onRemove: (id: string) => void }> = ({
  toast,
  onRemove
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);

  // Animation d'entrée
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Auto-remove après la durée spécifiée
  useEffect(() => {
    if (toast.duration && toast.duration > 0) {
      const timer = setTimeout(() => {
        handleRemove();
      }, toast.duration);
      return () => clearTimeout(timer);
    }
  }, [toast.duration]);

  const handleRemove = useCallback(() => {
    setIsRemoving(true);
    setTimeout(() => {
      onRemove(toast.id);
      toast.onClose?.();
    }, 300);
  }, [toast.id, toast.onClose, onRemove]);

  // Configuration par type de toast
  const getToastConfig = (type: ToastType) => {
    switch (type) {
      case 'success':
        return {
          icon: <CheckCircle className="h-5 w-5" />,
          bgColor: 'bg-green-50',
          borderColor: 'border-green-200',
          iconColor: 'text-green-600',
          titleColor: 'text-green-800',
          textColor: 'text-green-700'
        };
      case 'error':
        return {
          icon: <AlertCircle className="h-5 w-5" />,
          bgColor: 'bg-red-50',
          borderColor: 'border-red-200',
          iconColor: 'text-red-600',
          titleColor: 'text-red-800',
          textColor: 'text-red-700'
        };
      case 'warning':
        return {
          icon: <AlertTriangle className="h-5 w-5" />,
          bgColor: 'bg-orange-50',
          borderColor: 'border-orange-200',
          iconColor: 'text-orange-600',
          titleColor: 'text-orange-800',
          textColor: 'text-orange-700'
        };
      case 'info':
        return {
          icon: <Info className="h-5 w-5" />,
          bgColor: 'bg-blue-50',
          borderColor: 'border-blue-200',
          iconColor: 'text-blue-600',
          titleColor: 'text-blue-800',
          textColor: 'text-blue-700'
        };
      case 'loading':
        return {
          icon: <Loader2 className="h-5 w-5 animate-spin" />,
          bgColor: 'bg-slate-50',
          borderColor: 'border-slate-200',
          iconColor: 'text-slate-600',
          titleColor: 'text-slate-800',
          textColor: 'text-slate-700'
        };
      default:
        return {
          icon: <Info className="h-5 w-5" />,
          bgColor: 'bg-slate-50',
          borderColor: 'border-slate-200',
          iconColor: 'text-slate-600',
          titleColor: 'text-slate-800',
          textColor: 'text-slate-700'
        };
    }
  };

  const config = getToastConfig(toast.type);

  return (
    <div
      className={`
        relative mb-3 transform transition-all duration-300 ease-in-out
        ${isVisible && !isRemoving ? 'translate-x-0 opacity-100 scale-100' : 'translate-x-full opacity-0 scale-95'}
        ${isRemoving ? 'translate-x-full opacity-0 scale-95' : ''}
      `}
    >
      <div
        className={`
          w-full max-w-sm p-4 rounded-lg border shadow-lg backdrop-blur-sm
          ${config.bgColor} ${config.borderColor}
        `}
      >
        <div className="flex items-start space-x-3">
          {/* Icône */}
          <div className={`flex-shrink-0 ${config.iconColor}`}>
            {config.icon}
          </div>

          {/* Contenu */}
          <div className="flex-1 min-w-0">
            <div className={`text-sm font-medium ${config.titleColor}`}>
              {toast.title}
            </div>
            {toast.description && (
              <div className={`mt-1 text-sm ${config.textColor}`}>
                {toast.description}
              </div>
            )}

            {/* Action bouton */}
            {toast.action && (
              <div className="mt-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={toast.action.onClick}
                  className="text-xs"
                >
                  {toast.action.label}
                </Button>
              </div>
            )}
          </div>

          {/* Bouton fermer */}
          {toast.type !== 'loading' && (
            <button
              onClick={handleRemove}
              className={`
                flex-shrink-0 p-1 rounded-md hover:bg-black hover:bg-opacity-5 
                transition-colors duration-200 ${config.iconColor}
              `}
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Barre de progression pour les toasts temporisés */}
        {toast.duration && toast.duration > 0 && toast.type !== 'loading' && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-black bg-opacity-10 rounded-b-lg overflow-hidden">
            <div
              className={`h-full ${config.iconColor.replace('text-', 'bg-')} rounded-b-lg animate-progress`}
              style={{
                animationDuration: `${toast.duration}ms`,
                animationTimingFunction: 'linear',
                animationFillMode: 'forwards'
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

// Conteneur des toasts
const ToastContainer: React.FC<{ toasts: Toast[]; onRemove: (id: string) => void }> = ({
  toasts,
  onRemove
}) => {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => (
        <div key={toast.id} className="pointer-events-auto">
          <ToastItem toast={toast} onRemove={onRemove} />
        </div>
      ))}
    </div>
  );
};

// Provider du contexte Toast
export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback((toastData: Omit<Toast, 'id'>) => {
    const id = Math.random().toString(36).substring(2, 9);
    const toast: Toast = {
      id,
      duration: 5000, // 5 secondes par défaut
      ...toastData
    };

    setToasts(prev => [...prev, toast]);
    return id;
  }, []);

  const hideToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  }, []);

  const clearToasts = useCallback(() => {
    setToasts([]);
  }, []);

  const value: ToastContextValue = {
    toasts,
    showToast,
    hideToast,
    clearToasts
  };

  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastContainer toasts={toasts} onRemove={hideToast} />
    </ToastContext.Provider>
  );
};

// Hooks utilitaires pour les différents types de toasts
export const useSuccessToast = () => {
  const { showToast } = useToast();
  
  return useCallback((title: string, description?: string, options?: Partial<Toast>) => {
    return showToast({
      type: 'success',
      title,
      description,
      ...options
    });
  }, [showToast]);
};

export const useErrorToast = () => {
  const { showToast } = useToast();
  
  return useCallback((title: string, description?: string, options?: Partial<Toast>) => {
    return showToast({
      type: 'error',
      title,
      description,
      duration: 8000, // Plus long pour les erreurs
      ...options
    });
  }, [showToast]);
};

export const useWarningToast = () => {
  const { showToast } = useToast();
  
  return useCallback((title: string, description?: string, options?: Partial<Toast>) => {
    return showToast({
      type: 'warning',
      title,
      description,
      duration: 6000,
      ...options
    });
  }, [showToast]);
};

export const useInfoToast = () => {
  const { showToast } = useToast();
  
  return useCallback((title: string, description?: string, options?: Partial<Toast>) => {
    return showToast({
      type: 'info',
      title,
      description,
      ...options
    });
  }, [showToast]);
};

export const useLoadingToast = () => {
  const { showToast, hideToast } = useToast();
  
  return useCallback((title: string, description?: string) => {
    const id = showToast({
      type: 'loading',
      title,
      description,
      duration: 0 // Pas d'auto-remove
    });

    return {
      id,
      dismiss: () => hideToast(id),
      update: (newTitle: string, newDescription?: string, newType: ToastType = 'success') => {
        hideToast(id);
        return showToast({
          type: newType,
          title: newTitle,
          description: newDescription
        });
      }
    };
  }, [showToast, hideToast]);
};