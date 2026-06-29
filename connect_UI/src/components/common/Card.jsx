import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { motion } from 'framer-motion';

const Card = ({ title, value, icon: Icon, trend, trendType = 'neutral', subtitle, outlineHoverClass = 'hover:border-primary/40' }) => {
  const isPositive = trendType === 'positive';
  const isNegative = trendType === 'negative';

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`bg-surface-container-lowest p-lg border border-outline-variant rounded shadow-sm hover:shadow transition-all duration-200 ${outlineHoverClass}`}
    >
      <div className="flex justify-between items-start mb-md">
        <p className="font-label-caps text-label-caps text-on-surface-variant select-none uppercase tracking-wider text-[10px]">
          {title}
        </p>
        {Icon && (
          <span className="p-1.5 rounded bg-primary/5 text-primary">
            <Icon className="h-4 w-4" />
          </span>
        )}
      </div>

      <h3 className="font-sans text-display-lg font-bold text-primary tracking-tight leading-none mb-sm">
        {value}
      </h3>

      {trend && (
        <div className="flex items-center gap-xs mt-1">
          {isPositive && (
            <span className="flex items-center gap-xs font-bold text-xs text-accent">
              <TrendingUp className="h-3 w-3" />
              {trend}
            </span>
          )}
          {isNegative && (
            <span className="flex items-center gap-xs font-bold text-xs text-secondary">
              <TrendingDown className="h-3 w-3" />
              {trend}
            </span>
          )}
          {!isPositive && !isNegative && (
            <span className="text-on-surface-variant font-medium text-xs font-mono">
              {trend}
            </span>
          )}
          {subtitle && (
            <span className="text-[11px] text-on-surface-variant/50">
              {subtitle}
            </span>
          )}
        </div>
      )}

      {!trend && subtitle && (
        <p className="text-[11px] text-on-surface-variant/60 font-mono">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export default Card;
