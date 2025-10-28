import React from 'react';
import type { SKDCostData } from '../types';
import CostBreakdownChart from './CostBreakdownChart';
import ExtraCostsBarChart from './ExtraCostsBarChart';
import LocalTaxesBarChart from './LocalTaxesBarChart';

interface SKDCostCardProps {
    data: SKDCostData;
    t: (key: string) => any;
}

const SKDCostCard: React.FC<SKDCostCardProps> = ({ data, t }) => {
    const totalCost = data.costBreakdown.reduce((sum, item) => sum + item.value, 0);
    const costPerUnit = data.vehicleCount > 0 ? totalCost / data.vehicleCount : 0;

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat(t('locale') || 'pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
    };

    const formatInteger = (value: number) => {
        return new Intl.NumberFormat(t('locale') || 'pt-BR', { maximumFractionDigits: 0 }).format(value);
    };
    
    const formatCostPerUnitDisplay = (value: number) => {
        const locale = t('locale') || 'pt-BR';
        if (value >= 1000) {
            const thousands = value / 1000;
            const formatted = new Intl.NumberFormat(locale, {
                minimumFractionDigits: 1,
                maximumFractionDigits: 1,
            }).format(thousands);
            return `R$ ${formatted} ${t('thousand_abbr')}`;
        }
        return new Intl.NumberFormat(locale, {
            style: 'currency',
            currency: 'BRL',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(value);
    };
    
    return (
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md ring-1 ring-slate-900/5 dark:ring-white/10 flex flex-col">
            <div className="p-6 flex-grow space-y-8">
                <div className="flex justify-between items-center">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">{data.model}</h3>
                     <button className="text-xs font-semibold text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600 px-3 py-1.5 rounded-md flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                        Todos os POs
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                    </button>
                </div>

                <div className="grid grid-cols-2 text-left py-4 border-t border-b border-slate-200 dark:border-slate-700">
                    <div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{t('quantity_vehicles')}</p>
                        <p className="text-2xl font-bold text-slate-800 dark:text-white">{formatInteger(data.vehicleCount)}</p>
                    </div>
                    <div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{t('cost_unit')}</p>
                        <p className="text-2xl font-bold text-slate-800 dark:text-white">{formatCostPerUnitDisplay(costPerUnit)}</p>
                    </div>
                </div>

                <div>
                    <div className="flex justify-between items-baseline mb-4">
                        <h4 className="text-sm font-semibold text-slate-800 dark:text-white">{t('cost_breakdown_title')}</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                            {t('total_label')}: <span className="font-semibold text-slate-700 dark:text-slate-200">{formatCurrency(totalCost)}</span>
                        </p>
                    </div>
                    <div className="flex flex-col gap-6 items-center">
                        <div className="flex-shrink-0">
                            <CostBreakdownChart
                                data={data.costBreakdown}
                                fobPercentage={data.fobPercentage}
                                fobLabel={t('fob_label')}
                            />
                        </div>
                        <div className="w-full max-w-sm space-y-1.5 min-h-28">
                            {data.costBreakdown
                                .filter(item => item.value > 0)
                                .map(item => (
                                 <div key={item.labelKey} className="grid grid-cols-[auto,1fr,auto] items-center gap-x-2 text-xs">
                                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></span>
                                    <span className="font-medium text-slate-600 dark:text-slate-300">{t(item.labelKey)}</span>
                                    <span className="font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap justify-self-end">{formatCurrency(item.value)}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                
                <div className="pt-8 border-t border-slate-200 dark:border-slate-700 min-h-72">
                    <h4 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">{t('local_taxes_breakdown_title')}</h4>
                    <LocalTaxesBarChart data={data.localTaxesBreakdown} t={t} />
                </div>
                
                <div className="pt-8 border-t border-slate-200 dark:border-slate-700 min-h-80">
                    <h4 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">{t('extra_costs_breakdown_title')}</h4>
                    <ExtraCostsBarChart data={data.extraCostsBreakdown} t={t} />
                </div>

            </div>
        </div>
    );
};

export default SKDCostCard;