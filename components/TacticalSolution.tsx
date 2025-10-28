import React from 'react';
import {
    ShipIcon,
    AnchorIcon,
    ClockIcon,
    ClipboardCheckIcon,
    ArrowRightIcon,
    ZapIcon,
    RocketLaunchIcon,
    WrenchScrewdriverIcon
} from './Icons';

interface TacticalSolutionProps {
    t: (key: string) => string;
}

const ProcessStep: React.FC<{ icon: React.ReactNode, title: string, description: string, isBottleneck?: boolean, isSuccess?: boolean }> = ({ icon, title, description, isBottleneck, isSuccess }) => {
    let bgClass = 'bg-slate-100 dark:bg-slate-700/50';
    let iconBgClass = 'bg-slate-200 dark:bg-slate-600 text-slate-600 dark:text-slate-300';
    let titleClass = 'text-slate-800 dark:text-white';

    if (isBottleneck) {
        bgClass = 'bg-red-50 dark:bg-red-900/30';
        iconBgClass = 'bg-red-100 dark:bg-red-900/50 text-red-600 dark:text-red-400';
        titleClass = 'text-red-800 dark:text-red-300';
    } else if (isSuccess) {
        bgClass = 'bg-green-50 dark:bg-green-900/30';
        iconBgClass = 'bg-green-100 dark:bg-green-900/50 text-green-600 dark:text-green-400';
        titleClass = 'text-green-800 dark:text-green-300';
    }

    return (
        <div className={`flex items-center gap-4 p-4 rounded-lg ${bgClass}`}>
            <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${iconBgClass}`}>
                {icon}
            </div>
            <div>
                <h4 className={`font-bold ${titleClass}`}>{title}</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400">{description}</p>
            </div>
        </div>
    );
};

const AdvantageCard: React.FC<{ icon: React.ReactNode, title: string, description: string }> = ({ icon, title, description }) => (
    <div className="bg-white dark:bg-slate-800/50 p-6 rounded-lg shadow-md ring-1 ring-slate-200 dark:ring-slate-700 h-full">
        <div className="flex items-center gap-3 mb-3">
            <div className="bg-orange-100 dark:bg-orange-900/50 p-2 rounded-full text-orange-600 dark:text-orange-400">
                {icon}
            </div>
            <h4 className="font-bold text-lg text-slate-800 dark:text-white">{title}</h4>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-400">{description}</p>
    </div>
);

const TacticalSolution: React.FC<TacticalSolutionProps> = ({ t }) => {
    return (
        <div className="space-y-12">
            {/* Comparison Flowchart */}
            <div className="grid lg:grid-cols-2 gap-8 items-start">
                {/* Column 1: Traditional Process */}
                <div className="bg-slate-50 dark:bg-slate-800/70 p-6 rounded-xl border border-slate-200 dark:border-slate-700 h-full">
                    <h3 className="text-xl font-bold text-center text-slate-700 dark:text-slate-200 mb-6">{t('traditional_process_title')}</h3>
                    <div className="space-y-4 relative">
                        <ProcessStep icon={<ShipIcon className="w-6 h-6"/>} title={t('traditional_process_step1_title')} description={t('traditional_process_step1_desc')} />
                        <div className="pl-6 h-8 flex items-center"><ArrowRightIcon className="w-5 h-5 text-slate-400 rotate-90" /></div>
                        <ProcessStep icon={<AnchorIcon className="w-6 h-6"/>} title={t('traditional_process_step2_title')} description={t('traditional_process_step2_desc')} />
                        <div className="pl-6 h-8 flex items-center"><ArrowRightIcon className="w-5 h-5 text-slate-400 rotate-90" /></div>
                        <ProcessStep icon={<ClockIcon className="w-6 h-6"/>} title={t('bottleneck_title')} description={t('bottleneck_desc')} isBottleneck />
                        <div className="pl-6 h-8 flex items-center"><ArrowRightIcon className="w-5 h-5 text-slate-400 rotate-90" /></div>
                        <ProcessStep icon={<ClipboardCheckIcon className="w-6 h-6"/>} title={t('traditional_process_step3_title')} description={t('traditional_process_step3_desc')} isSuccess />
                    </div>
                </div>

                {/* Column 2: New Strategy */}
                <div className="bg-gradient-to-br from-orange-50 to-yellow-50 dark:from-orange-900/30 dark:to-yellow-900/30 p-6 rounded-xl border border-orange-200 dark:border-orange-800 h-full">
                    <h3 className="text-xl font-bold text-center text-orange-600 dark:text-orange-400 mb-6">{t('new_strategy_title')}</h3>
                     <div className="space-y-4 relative">
                        <ProcessStep icon={<div className="relative"><ShipIcon className="w-6 h-6"/><ClipboardCheckIcon className="w-5 h-5 absolute -bottom-1 -right-1 bg-slate-200 dark:bg-slate-600 rounded-full p-0.5 text-slate-600 dark:text-slate-300"/></div>} title={t('new_strategy_step1_title')} description={t('new_strategy_step1_desc')} />
                        <div className="pl-6 h-8 flex items-center"><ArrowRightIcon className="w-5 h-5 text-orange-400 rotate-90" /></div>
                        <ProcessStep icon={<div className="relative"><AnchorIcon className="w-6 h-6"/><ZapIcon className="w-5 h-5 absolute -bottom-1 -right-1 bg-green-100 dark:bg-green-900/50 rounded-full p-0.5 text-green-600 dark:text-green-400"/></div>} title={t('new_strategy_step2_title')} description={t('new_strategy_step2_desc')} isSuccess/>
                    </div>
                </div>
            </div>

            {/* Competitive Advantage Section */}
            <div>
                 <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-6 text-center">{t('competitive_advantage_title')}</h3>
                 <div className="grid md:grid-cols-3 gap-6">
                    <AdvantageCard icon={<WrenchScrewdriverIcon className="w-6 h-6" />} title={t('advantage1_title')} description={t('advantage1_desc')} />
                    <AdvantageCard icon={<ZapIcon className="w-6 h-6" />} title={t('advantage2_title')} description={t('advantage2_desc')} />
                    <AdvantageCard icon={<RocketLaunchIcon className="w-6 h-6" />} title={t('advantage3_title')} description={t('advantage3_desc')} />
                 </div>
            </div>
        </div>
    );
};

export default TacticalSolution;
