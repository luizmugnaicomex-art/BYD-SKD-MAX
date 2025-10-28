import React from 'react';
import type { ActionPlanFrente } from '../types';
import { ShieldCheckIcon, WrenchScrewdriverIcon, TruckIcon, UsersIcon, UserIcon, RefreshCwIcon, DocumentIcon } from './Icons';

interface ActionPlanProps {
    data: ActionPlanFrente[];
    t: (key: string) => string;
}

const getIconForResponsible = (responsible: string) => {
    const lowerResp = responsible.toLowerCase();
    const iconClass = "w-4 h-4 text-slate-500 dark:text-slate-400 flex-shrink-0";

    if (lowerResp.includes('luiz fernando')) return <UserIcon className={iconClass} />;
    if (lowerResp.includes('comex') && (lowerResp.includes('despachante') || lowerResp.includes('logística') || lowerResp.includes('broker') || lowerResp.includes('logistics'))) return <UsersIcon className={iconClass} />;
    if (lowerResp.includes('comex') || lowerResp.includes('外贸部')) return <WrenchScrewdriverIcon className={iconClass} />;
    if (lowerResp.includes('logística') || lowerResp.includes('logistics') || lowerResp.includes('物流部')) return <TruckIcon className={iconClass} />;
    if (lowerResp.includes('despachante') || lowerResp.includes('broker') || lowerResp.includes('报关行')) return <DocumentIcon className={iconClass} />;
    return <UsersIcon className={iconClass} />;
};

const ActionPlan: React.FC<ActionPlanProps> = ({ data, t }) => {
    if (!data) return null;

    return (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.map((frente, frenteIndex) => (
                <div key={frenteIndex} className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 ring-1 ring-slate-200 dark:ring-slate-700 flex flex-col h-full">
                    <div className="flex items-start gap-4 mb-6 pb-4 border-b border-slate-200 dark:border-slate-700">
                        <span className="bg-orange-500 text-white font-bold text-lg w-10 h-10 flex items-center justify-center rounded-md flex-shrink-0">{frenteIndex + 1}</span>
                        <div>
                            <h3 className="font-bold text-slate-800 dark:text-white">{frente.title}</h3>
                            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{frente.subtitle}</p>
                        </div>
                    </div>
                    <div className="space-y-4 flex-grow">
                        {frente.actions.map((action, actionIndex) => (
                            <div key={actionIndex} className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-sm border-l-4 border-slate-300 dark:border-slate-600">
                                <div className="flex items-start justify-between gap-2 mb-2">
                                    <h4 className="font-bold text-sm text-slate-900 dark:text-white flex-1">{action.title}</h4>
                                    {action.critical && (
                                        <div className="flex items-center gap-1 text-red-600 dark:text-red-400 text-xs font-bold flex-shrink-0">
                                            <ShieldCheckIcon className="w-4 h-4" />
                                            <span>{t('critical_action')}</span>
                                        </div>
                                    )}
                                     {action.highlight && (
                                        <div className="flex items-center gap-1 text-orange-600 dark:text-orange-400 text-xs font-bold flex-shrink-0 bg-orange-100 dark:bg-orange-900/50 px-2 py-1 rounded-full">
                                            <RefreshCwIcon className="w-3 h-3" />
                                            <span>{t('quota_turn_highlight')}</span>
                                        </div>
                                    )}
                                </div>
                                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-3 font-medium">
                                    {getIconForResponsible(action.responsible)}
                                    <span>{action.responsible}</span>
                                </div>
                                <p className="text-sm text-slate-600 dark:text-slate-300/90 leading-relaxed">{action.description}</p>
                                {action.details && (
                                    <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300/90">
                                        {action.details.map((detail, detailIndex) => (
                                            <li key={detailIndex} className="flex items-start gap-2">
                                                <span className="text-orange-500 mt-1">&#10148;</span>
                                                <span>{detail}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                                {action.objective && (
                                    <div className="mt-4 pt-3 border-t border-dashed border-slate-200 dark:border-slate-700">
                                        <p className="text-xs italic text-slate-500 dark:text-slate-400">
                                            <strong>Objective: </strong>{action.objective}
                                        </p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ActionPlan;
