import React from 'react';
import { ShieldCheckIcon, LightBulbIcon, ExclamationTriangleIcon, FunnelIcon } from './Icons';
import type { DiagnosisCardData } from '../types';

interface DiagnosisCardsProps {
    data: DiagnosisCardData[];
    t: (key: string) => string;
}

const iconMap: { [key: string]: React.ReactNode } = {
    ShieldCheckIcon: <ShieldCheckIcon className="w-8 h-8" />,
    ExclamationTriangleIcon: <ExclamationTriangleIcon className="w-8 h-8" />,
    LightBulbIcon: <LightBulbIcon className="w-8 h-8" />,
    FunnelIcon: <FunnelIcon className="w-8 h-8" />
};

const colorClasses: { [key: string]: { border: string, text: string, bg: string } } = {
    green: {
        border: 'border-green-500 dark:border-green-600',
        text: 'text-green-700 dark:text-green-400',
        bg: 'bg-green-100 dark:bg-green-900/40',
    },
    amber: {
        border: 'border-amber-500 dark:border-amber-600',
        text: 'text-amber-700 dark:text-amber-400',
        bg: 'bg-amber-100 dark:bg-amber-900/40',
    },
    blue: {
        border: 'border-blue-500 dark:border-blue-600',
        text: 'text-blue-700 dark:text-blue-400',
        bg: 'bg-blue-100 dark:bg-blue-900/40',
    },
    red: {
        border: 'border-red-500 dark:border-red-600',
        text: 'text-red-700 dark:text-red-400',
        bg: 'bg-red-100 dark:bg-red-900/40',
    },
};

const DiagnosisCards: React.FC<DiagnosisCardsProps> = ({ data, t }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {data.map((item, index) => {
                const colors = colorClasses[item.color];
                return (
                    <div key={index} className={`bg-slate-50 dark:bg-slate-800/60 p-6 rounded-lg border-l-4 ${colors.border} flex items-start gap-5 shadow-sm`}>
                        <div className={`flex-shrink-0 p-3 rounded-full ${colors.bg} ${colors.text}`}>
                            {iconMap[item.icon]}
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-800 dark:text-white mb-2">{t(item.titleKey)}</h3>
                            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{t(item.descriptionKey)}</p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default DiagnosisCards;
