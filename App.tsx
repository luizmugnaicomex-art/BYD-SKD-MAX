import React, { useState, useEffect, useCallback } from 'react';

// Components
import Navbar from './components/Navbar';
import SectionCard from './components/SectionCard';
import GeminiSummaryModal from './components/GeminiSummaryModal';
import QuotaCard from './components/QuotaCard';
import DonutChart from './components/DonutChart';
import InteractiveTable from './components/InteractiveTable';
import { FooterLogo } from './components/FooterLogo';
import ActionPlan from './components/ActionPlan';
import TacticalSolution from './components/TacticalSolution';
import DiagnosisCards from './components/DiagnosisCards';


// Data and types
import {
    TRANSLATIONS,
    SECTION_CONTENT,
    QUOTA_DATA_EV,
    QUOTA_DATA_PHEV,
    ACTION_PLAN_DATA,
    DIAGNOSIS_DATA,
} from './constants';
import type { Language, SectionKey, TableHeader, TableRow } from './types';

// Services
import { summarizeText } from './services/geminiService';

const App: React.FC = () => {
    // State Management
    const [language, setLanguage] = useState<Language>('pt-BR');
    const [theme, setTheme] = useState<'light' | 'dark'>('light');
    const [isSummaryOpen, setSummaryOpen] = useState(false);
    const [summaryContent, setSummaryContent] = useState({ title: '', summary: '', isLoading: false, error: null as string | null });

    // Theme effect
    useEffect(() => {
        const root = window.document.documentElement;
        if (theme === 'dark') {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
    };

    // Translation function
    const t = useCallback((key: string): string => {
        return TRANSLATIONS[language][key] || key;
    }, [language]);

    // Gemini summarization handler
    const handleSummarize = async (sectionKey: SectionKey) => {
        setSummaryContent({ title: t(`section_${sectionKey}_title`), summary: '', isLoading: true, error: null });
        setSummaryOpen(true);
        try {
            let textToSummarize;
            if (sectionKey === 'plano_de_acao') {
                // Reconstruct text from structured data for summarization
                textToSummarize = ACTION_PLAN_DATA[language].map(frente => {
                    const actionsText = frente.actions.map(action => {
                        let actionText = `${action.title} (${action.responsible}): ${action.description}`;
                        if (action.details) {
                             actionText += `\n${action.details.join('\n')}`;
                        }
                        if (action.objective) {
                            actionText += `\nObjective: ${action.objective}`;
                        }
                        return actionText;
                    }).join('\n');
                    return `${frente.title} (${frente.subtitle})\n${actionsText}`;
                }).join('\n\n');
            } else if (sectionKey === 'diagnostico') {
                textToSummarize = DIAGNOSIS_DATA.map(item => {
                    return `${t(item.titleKey)}: ${t(item.descriptionKey)}`;
                }).join('\n\n');
            } else if (sectionKey === 'solucao_tatica') {
                textToSummarize = `
                    ${t('section_solucao_tatica_title')}: ${t('section_solucao_tatica_focus')}
    
                    ${t('traditional_process_title')}:
                    - ${t('traditional_process_step1_title')}: ${t('traditional_process_step1_desc')}
                    - ${t('traditional_process_step2_title')}: ${t('traditional_process_step2_desc')}
                    - ${t('bottleneck_title')}: ${t('bottleneck_desc')}
                    - ${t('traditional_process_step3_title')}: ${t('traditional_process_step3_desc')}
    
                    ${t('new_strategy_title')}:
                    - ${t('new_strategy_step1_title')}: ${t('new_strategy_step1_desc')}
                    - ${t('new_strategy_step2_title')}: ${t('new_strategy_step2_desc')}
    
                    ${t('competitive_advantage_title')}:
                    - ${t('advantage1_title')}: ${t('advantage1_desc')}
                    - ${t('advantage2_title')}: ${t('advantage2_desc')}
                    - ${t('advantage3_title')}: ${t('advantage3_desc')}
                `;
            } else {
                textToSummarize = document.getElementById(sectionKey)?.innerText || '';
            }
            
            const summary = await summarizeText(textToSummarize, language);
            setSummaryContent(prev => ({ ...prev, summary, isLoading: false }));
        } catch (error) {
            console.error(error);
            setSummaryContent(prev => ({ ...prev, error: "Failed to generate summary.", isLoading: false }));
        }
    };

    // Table data for "Next Steps" section
    const attachmentTableHeaders: TableHeader[] = [
        { key: 'doc', label: t('doc_header'), sortable: true },
        { key: 'resp', label: t('resp_header'), sortable: true },
        { key: 'status', label: t('status_header'), sortable: true },
        { key: 'deadline', label: t('deadline_header'), sortable: true },
    ];
    const attachmentTableData: TableRow[] = [
        { doc: t('doc_alinhamento_despachante'), resp: 'Comex/Despachante', status: `<span class="text-green-600 dark:text-green-400 font-semibold">${t('status_completed')}</span>`, deadline: '29/10/2025' },
        { doc: t('doc_mapeamento_fast_track'), resp: 'Logística', status: `<span class="text-red-600 dark:text-red-400 font-semibold">${t('status_pending')}</span>`, deadline: '31/10/2025' },
        { doc: t('doc_lis_pendentes'), resp: 'Comex', status: `<span class="text-amber-600 dark:text-amber-400 font-semibold">${t('status_in_progress')}</span>`, deadline: t('deadline_daily') },
        { doc: t('doc_ponto_focal'), resp: 'Diretoria / R.I.', status: `<span class="text-red-600 dark:text-red-400 font-semibold">${t('status_pending')}</span>`, deadline: `<strong class="text-red-600 dark:text-red-400">${t('deadline_asap')}</strong>` },
    ];
    
    // Table data for "Vessel Schedule" section
    const vesselScheduleHeaders: TableHeader[] = [
        { key: 'vessel', label: t('vessel'), sortable: true },
        { key: 'eta', label: t('eta'), sortable: true },
        { key: 'cntr', label: t('cntr_40'), sortable: true },
    ];
    const vesselScheduleData: TableRow[] = [
        { vessel: 'GREEN SHANGHAI', eta: '21/11/2025', cntr: '186' },
        { vessel: 'MSC AURIGA', eta: '28/11/2025', cntr: '281' },
        { vessel: 'MSC LORENZA', eta: '05/12/2025', cntr: '447' },
        { vessel: 'GREEN QINGDAO', eta: '11/12/2025', cntr: '140' },
        { vessel: 'CSPC MERCURY', eta: '12/12/2025', cntr: '211' },
        { vessel: `<strong class="text-slate-800 dark:text-white">${t('total')}</strong>`, eta: '', cntr: '<strong class="text-slate-800 dark:text-white">1265</strong>', className: 'bg-slate-100 dark:bg-slate-700/50 font-semibold' },
    ];
    
    // Donut Chart Calculation
    const parseCurrency = (currencyString: string): number => {
        if (!currencyString) return 0;
        return parseFloat(currencyString.replace(/US\$\s/g, '').replace(/\./g, '').replace(/,/g, '.'));
    };
    
    const totalUsed = parseCurrency(QUOTA_DATA_EV.used_usd) + parseCurrency(QUOTA_DATA_PHEV.used_usd);
    const totalQuota = parseCurrency(QUOTA_DATA_EV.total) + parseCurrency(QUOTA_DATA_PHEV.total);
    const totalUsagePercentage = totalQuota > 0 ? (totalUsed / totalQuota) * 100 : 0;


    // Main render
    return (
        <>
            <Navbar language={language} setLanguage={setLanguage} theme={theme} toggleTheme={toggleTheme} t={t} />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-12">

                {/* 1. Objective */}
                <SectionCard sectionKey="objetivo" title={t('section_objetivo_title')} focusText={t('section_objetivo_focus')} onSummarize={() => handleSummarize('objetivo')} t={t}>
                    <div className="prose prose-slate dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: SECTION_CONTENT[language].objetivo }} />
                </SectionCard>

                {/* 2. Diagnosis */}
                <SectionCard sectionKey="diagnostico" title={t('section_diagnostico_title')} focusText={t('section_diagnostico_focus')} onSummarize={() => handleSummarize('diagnostico')} t={t}>
                     <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-center">
                        <QuotaCard data={QUOTA_DATA_EV} t={t} />
                        <QuotaCard data={QUOTA_DATA_PHEV} t={t} />
                        <DonutChart title={t('quota_usage_total')} percentage={totalUsagePercentage} t={t} />
                    </div>
                    <DiagnosisCards data={DIAGNOSIS_DATA} t={t} />
                </SectionCard>

                {/* 3. Tactical Solution */}
                <SectionCard sectionKey="solucao_tatica" title={t('section_solucao_tatica_title')} focusText={t('section_solucao_tatica_focus')} onSummarize={() => handleSummarize('solucao_tatica')} t={t}>
                     <TacticalSolution t={t} />
                </SectionCard>
                
                {/* 4. Operational Pillars */}
                <SectionCard sectionKey="pilares_operacionais" title={t('section_pilares_operacionais_title')} focusText={t('section_pilares_operacionais_focus')} onSummarize={() => handleSummarize('pilares_operacionais')} t={t}>
                    <div className="prose prose-slate dark:prose-invert max-w-none mb-8" dangerouslySetInnerHTML={{ __html: SECTION_CONTENT[language].pilares_operacionais }} />
                    <InteractiveTable headers={vesselScheduleHeaders} data={vesselScheduleData} initialSortKey="eta" />
                </SectionCard>
                
                 {/* 5. Action Plan */}
                <SectionCard sectionKey="plano_de_acao" title={t('section_plano_de_acao_title')} focusText={t('section_plano_de_acao_focus')} onSummarize={() => handleSummarize('plano_de_acao')} t={t}>
                    <ActionPlan data={ACTION_PLAN_DATA[language]} t={t} />
                </SectionCard>

                {/* 6. Next Steps */}
                <SectionCard sectionKey="proximos_passos" title={t('section_proximos_passos_title')} focusText={t('section_proximos_passos_focus')} onSummarize={() => handleSummarize('proximos_passos')} t={t}>
                    <div className="prose prose-slate dark:prose-invert max-w-none mb-8" dangerouslySetInnerHTML={{ __html: SECTION_CONTENT[language].proximos_passos }} />
                    <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-4">{t('war_room_title')}</h3>
                    <InteractiveTable headers={attachmentTableHeaders} data={attachmentTableData} initialSortKey="deadline" />
                </SectionCard>

            </main>

            <footer className="bg-orange-500 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-center items-center text-sm">
                    <div className="flex items-center gap-2">
                         <FooterLogo className="w-8 h-8 text-orange-100" />
                        <span className="font-semibold text-white">BYD | SKD Quota Maximization Plan</span>
                    </div>
                </div>
            </footer>
            
            <GeminiSummaryModal
                isOpen={isSummaryOpen}
                onClose={() => setSummaryOpen(false)}
                title={summaryContent.title}
                summary={summaryContent.summary}
                isLoading={summaryContent.isLoading}
                error={summaryContent.error}
            />
        </>
    );
};

export default App;