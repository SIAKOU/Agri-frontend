/**
 * Composant Card - Design System AgriIntel
 * Cartes polyvalentes pour dashboards et interfaces agricoles
 */

import React from 'react';
import { clsx } from 'clsx';
import { ChevronRight, ExternalLink } from 'lucide-react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'outlined' | 'filled';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  rounded?: boolean;
  border?: boolean;
  hover?: boolean;
  clickable?: boolean;
  loading?: boolean;
}

export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
}

export interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {
  // Pas de props spéciales pour le moment
}

export interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  actions?: React.ReactNode;
  showArrow?: boolean;
  externalLink?: boolean;
}

export interface CardStatsProps {
  label: string;
  value: string | number;
  change?: {
    value: number;
    type: 'increase' | 'decrease';
    period?: string;
  };
  icon?: React.ReactNode;
  color?: 'emerald' | 'blue' | 'amber' | 'red' | 'purple' | 'slate';
  size?: 'sm' | 'md' | 'lg';
}

const cardVariants = {
  default: 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700',
  elevated: 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-lg',
  outlined: 'bg-transparent border-2 border-slate-300 dark:border-slate-600',
  filled: 'bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700',
};

const cardSizes = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
};

const cardPadding = {
  none: '',
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-6',
};

const cardShadows = {
  none: '',
  sm: 'shadow-sm',
  md: 'shadow-md',
  lg: 'shadow-lg',
  xl: 'shadow-xl',
};

// Composant Card principal
export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      variant = 'default',
      size,
      padding = 'md',
      shadow = 'sm',
      rounded = true,
      border = true,
      hover = false,
      clickable = false,
      loading = false,
      className,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={clsx(
          // Base styles
          'relative transition-all duration-200',
          
          // Variants
          cardVariants[variant],
          
          // Sizes
          size && cardSizes[size],
          
          // Padding
          cardPadding[padding],
          
          // Shadows
          cardShadows[shadow],
          
          // Modifiers
          {
            'rounded-lg': rounded,
            'hover:shadow-md hover:scale-[1.02]': hover,
            'cursor-pointer': clickable,
            'overflow-hidden': true,
          },
          
          className
        )}
        {...props}
      >
        {/* Loading overlay */}
        {loading && (
          <div className="absolute inset-0 bg-white/50 dark:bg-slate-800/50 flex items-center justify-center z-10">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
          </div>
        )}
        
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

// Composant CardHeader
export const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ title, subtitle, action, icon, badge, className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={clsx(
          'flex items-center justify-between space-x-4 pb-4 border-b border-slate-200 dark:border-slate-700',
          className
        )}
        {...props}
      >
        <div className="flex items-center space-x-3 flex-1 min-w-0">
          {icon && (
            <div className="flex-shrink-0 text-slate-600 dark:text-slate-400">
              {icon}
            </div>
          )}
          
          <div className="flex-1 min-w-0">
            {title && (
              <div className="flex items-center space-x-2">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 truncate">
                  {title}
                </h3>
                {badge}
              </div>
            )}
            {subtitle && (
              <p className="text-sm text-slate-600 dark:text-slate-400 truncate">
                {subtitle}
              </p>
            )}
            {children}
          </div>
        </div>
        
        {action && (
          <div className="flex-shrink-0">
            {action}
          </div>
        )}
      </div>
    );
  }
);

CardHeader.displayName = 'CardHeader';

// Composant CardContent
export const CardContent = React.forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={clsx('py-4', className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

CardContent.displayName = 'CardContent';

// Composant CardFooter
export const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  ({ actions, showArrow = false, externalLink = false, className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={clsx(
          'flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-700',
          className
        )}
        {...props}
      >
        <div className="flex-1">
          {children}
        </div>
        
        {actions && (
          <div className="flex items-center space-x-2 flex-shrink-0">
            {actions}
          </div>
        )}
        
        {(showArrow || externalLink) && (
          <div className="flex-shrink-0 ml-4">
            {externalLink ? (
              <ExternalLink className="h-4 w-4 text-slate-400" />
            ) : (
              <ChevronRight className="h-4 w-4 text-slate-400" />
            )}
          </div>
        )}
      </div>
    );
  }
);

CardFooter.displayName = 'CardFooter';

// Composant CardStats spécialisé pour les métriques agricoles
export const CardStats: React.FC<CardStatsProps> = ({
  label,
  value,
  change,
  icon,
  color = 'emerald',
  size = 'md',
}) => {
  const colorClasses = {
    emerald: {
      iconBg: 'bg-emerald-100 dark:bg-emerald-900/20',
      iconText: 'text-emerald-600 dark:text-emerald-400',
      changeBg: 'bg-emerald-50 dark:bg-emerald-900/10',
      changeText: 'text-emerald-700 dark:text-emerald-300',
    },
    blue: {
      iconBg: 'bg-blue-100 dark:bg-blue-900/20',
      iconText: 'text-blue-600 dark:text-blue-400',
      changeBg: 'bg-blue-50 dark:bg-blue-900/10',
      changeText: 'text-blue-700 dark:text-blue-300',
    },
    amber: {
      iconBg: 'bg-amber-100 dark:bg-amber-900/20',
      iconText: 'text-amber-600 dark:text-amber-400',
      changeBg: 'bg-amber-50 dark:bg-amber-900/10',
      changeText: 'text-amber-700 dark:text-amber-300',
    },
    red: {
      iconBg: 'bg-red-100 dark:bg-red-900/20',
      iconText: 'text-red-600 dark:text-red-400',
      changeBg: 'bg-red-50 dark:bg-red-900/10',
      changeText: 'text-red-700 dark:text-red-300',
    },
    purple: {
      iconBg: 'bg-purple-100 dark:bg-purple-900/20',
      iconText: 'text-purple-600 dark:text-purple-400',
      changeBg: 'bg-purple-50 dark:bg-purple-900/10',
      changeText: 'text-purple-700 dark:text-purple-300',
    },
    slate: {
      iconBg: 'bg-slate-100 dark:bg-slate-800',
      iconText: 'text-slate-600 dark:text-slate-400',
      changeBg: 'bg-slate-50 dark:bg-slate-800',
      changeText: 'text-slate-700 dark:text-slate-300',
    },
  };

  const sizeClasses = {
    sm: {
      iconSize: 'h-8 w-8',
      iconPadding: 'p-1.5',
      valueText: 'text-xl font-bold',
      labelText: 'text-xs font-medium',
      changeText: 'text-xs',
    },
    md: {
      iconSize: 'h-10 w-10',
      iconPadding: 'p-2',
      valueText: 'text-2xl font-bold',
      labelText: 'text-sm font-medium',
      changeText: 'text-sm',
    },
    lg: {
      iconSize: 'h-12 w-12',
      iconPadding: 'p-2.5',
      valueText: 'text-3xl font-bold',
      labelText: 'text-base font-medium',
      changeText: 'text-base',
    },
  };

  const colorConfig = colorClasses[color];
  const sizeConfig = sizeClasses[size];

  return (
    <Card className="h-full">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <p className={clsx('text-slate-600 dark:text-slate-400 mb-2', sizeConfig.labelText)}>
              {label}
            </p>
            <p className={clsx('text-slate-900 dark:text-slate-100', sizeConfig.valueText)}>
              {typeof value === 'number' ? value.toLocaleString() : value}
            </p>
            
            {change && (
              <div className={clsx('mt-2 inline-flex items-center px-2 py-1 rounded-md', colorConfig.changeBg)}>
                <span
                  className={clsx(
                    'flex items-center font-medium',
                    sizeConfig.changeText,
                    change.type === 'increase' ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300'
                  )}
                >
                  <span className="mr-1">
                    {change.type === 'increase' ? '↗' : '↘'}
                  </span>
                  {Math.abs(change.value)}%
                  {change.period && (
                    <span className="ml-1 font-normal text-slate-500 dark:text-slate-400">
                      {change.period}
                    </span>
                  )}
                </span>
              </div>
            )}
          </div>
          
          {icon && (
            <div className={clsx(
              'flex items-center justify-center rounded-lg',
              sizeConfig.iconSize,
              sizeConfig.iconPadding,
              colorConfig.iconBg,
              colorConfig.iconText
            )}>
              {icon}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};