import React from 'react';
import type { BreakdownItem } from '../types';


interface ExtraCostsBarChartProps {
    data: BreakdownItem[];
    t: (key: string) => any;
}

const ExtraCostsBarChart: React.FC<ExtraCostsBarChartProps> = ({ data, t }) => {
    if (!data || data.length === 0) {
        return null;
    }

    const sortedData = [...data].sort((a, b) => b.value - a.value);
    const maxValue = sortedData.length > 0 ? sortedData[0].value : 0;
    
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat(t('locale') || 'pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2 }).format(value);
    };

    // Determine a "nice" top value for the x-axis scale to normalize bar widths
    let axisTop: number;

    if (maxValue > 500000) { // Dolphin mini case
        axisTop = 700000;
    } else if (maxValue > 200000) { // King case
        axisTop = 350000;
    } else if (maxValue > 50000) { // Song Pro case
        axisTop = 60000;
    } else if (maxValue > 0) { // Fallback for smaller values
        const magnitude = Math.pow(10, Math.floor(Math.log10(maxValue)));
        const niceMaxValue = Math.ceil(maxValue / magnitude) * magnitude;
        axisTop = niceMaxValue < 1.2 * maxValue ? niceMaxValue + magnitude / 2 : niceMaxValue;
    } else {
        axisTop = 100000;
    }
    
    if (axisTop === 0) {
        return null; // Don't render chart if there's no data to scale
    }
    
    const ValueLabel = ({ value }: { value: string }) => (
        <div className="bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded shadow-sm whitespace-nowrap">
            {value}
        </div>
    );

    return (
        <div className="text-sm">
            <div className="space-y-2.5">
                {sortedData.map(item => {
                    const barWidthPercentage = (item.value / axisTop) * 100;
                    const formattedValue = formatCurrency(item.value);
                    const isLabelInside = barWidthPercentage > 28;

                    return (
                        <div key={item.labelKey} className="grid grid-cols-[140px_1fr] items-center gap-3">
                            <span className="text-slate-500 dark:text-slate-400 text-right truncate">{t(item.labelKey)}</span>
                            <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-sm relative h-7">
                                <div
                                    className="bg-red-500 h-full rounded-sm flex items-center justify-end"
                                    style={{ width: `${barWidthPercentage}%` }}
                                    role="progressbar"
                                    aria-valuenow={item.value}
                                    aria-valuemin={0}
                                    aria-valuemax={axisTop}
                                    aria-label={`${t(item.labelKey)}: ${formattedValue}`}
                                >
                                    {isLabelInside && 
                                        <div className="pr-1">
                                            <ValueLabel value={formattedValue} />
                                        </div>
                                    }
                                </div>
                                {!isLabelInside && (
                                    <div
                                        className="absolute top-1/2 -translate-y-1/2"
                                        style={{ left: `calc(${barWidthPercentage}% + 6px)` }}
                                    >
                                        <ValueLabel value={formattedValue} />
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default ExtraCostsBarChart;