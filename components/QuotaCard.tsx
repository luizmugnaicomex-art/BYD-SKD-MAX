import React from 'react';
import { BatteryIcon, GasPumpIcon } from './Icons';
import type { QuotaData } from '../types';

interface QuotaCardProps {
    data: QuotaData;
    t: (key: string) => string;
}

const QuotaCard: React.FC<QuotaCardProps> = ({ data, t }) => {
    const isEV = data.type === 'EV';
    const Icon = isEV ? BatteryIcon : GasPumpIcon;
    const iconColor = isEV ? 'text-green-500' : 'text-blue-500';
    const title = isEV ? t('quota_title_ev') : t('quota_title_phev');

    return (
        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg shadow-md flex flex-col ring-1 ring-slate-200 dark:ring-slate-700">
            <div className="p-6 flex-grow">
                {/* Header */}
                <div className="flex items-center gap-2 mb-4">
                    <Icon className={`w-6 h-6 ${iconColor}`} />
                    <h3 className="text-base font-bold text-slate-700 dark:text-slate-200 uppercase">{title}</h3>
                </div>

                {/* Total */}
                <div className="text-center mb-4">
                    <p className="text-xs text-slate-500 dark:text-slate-400">{t('quota_total_usd')}</p>
                    <p className="text-3xl font-bold text-slate-800 dark:text-slate-100">{data.total}</p>
                </div>

                {/* Used */}
                <div className="grid grid-cols-2 gap-x-4 text-center mb-6">
                    <div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{t('quota_used_usd')}</p>
                        <p className="font-semibold text-red-600 dark:text-red-400 text-lg">{data.used_usd}</p>
                    </div>
                    <div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{t('quota_used_vehicles')}</p>
                        <p className="font-semibold text-red-600 dark:text-red-400 text-lg">{data.used_vehicles}</p>
                    </div>
                </div>
                
                {/* Released/Not Released Breakdown */}
                <div className="bg-white dark:bg-slate-700/50 p-3 rounded-md mb-6 space-y-2 text-sm">
                    <div className="flex justify-between items-center">
                        <span className="text-slate-600 dark:text-slate-300">{data.released}</span>
                        <span className="font-medium text-slate-500 dark:text-slate-400">{t('quota_released_short')}</span>
                    </div>
                     <div className="flex justify-between items-center">
                        <span className="text-slate-600 dark:text-slate-300">{data.not_released}</span>
                        <span className="font-medium text-slate-500 dark:text-slate-400">{t('quota_not_released_short')}</span>
                    </div>
                </div>

                {/* Balance */}
                <div className="text-center pt-4 border-t border-slate-200 dark:border-slate-700">
                    <p className="text-xs text-slate-500 dark:text-slate-400">{t('quota_balance_usd')}</p>
                    <p className="text-4xl font-extrabold text-green-600 dark:text-green-400">{data.balance}</p>
                </div>
            </div>

            {/* Footer */}
            <div className="bg-slate-800 dark:bg-slate-900 text-white rounded-b-lg p-3 flex justify-between items-center font-mono">
                <span className="font-bold text-lg">{data.footer_value}</span>
                <span className="font-bold text-lg">{data.footer_count}</span>
            </div>
        </div>
    );
};

export default QuotaCard;