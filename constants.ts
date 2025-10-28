import type { 
    Translations, 
    SectionContent, 
    QuotaData,
    ActionPlanFrente,
    DiagnosisCardData,
} from './types';

// 1. UI Translations
export const TRANSLATIONS: Translations = {
    'pt-BR': {
        app_title: 'Estratégia de Maximização de Cotas <strong>SKD</strong>',
        nav_objetivo: 'Objetivo',
        nav_diagnostico: 'Diagnóstico',
        nav_solucao_tatica: 'Solução Tática',
        nav_pilares_operacionais: 'Pilares Operacionais',
        nav_plano_de_acao: 'Plano de Ação',
        nav_proximos_passos: 'Próximos Passos',
        summarize_section: 'Resumir com IA',
        tooltip_toggle_theme_light: 'Mudar para tema escuro',
        tooltip_toggle_theme_dark: 'Mudar para tema claro',
        tooltip_lang_pt: 'Mudar para Português',
        tooltip_lang_en: 'Mudar para Inglês',
        tooltip_lang_zh: 'Mudar para Chinês',
        section_objetivo_title: '1. Objetivo',
        section_objetivo_focus: 'Foco: Garantir 100% da cota principal e capturar a maior parte possível da cota secundária (FCFS).',
        section_diagnostico_title: '2. Diagnóstico da Situação',
        section_diagnostico_focus: 'Status em 28/10/2025: Cota principal alocada, mas o risco está no desembaraço. A oportunidade está na agilidade logística para a cota FCFS.',
        section_solucao_tatica_title: '3. A Solução Tática: "Registro Sobre Águas"',
        section_solucao_tatica_focus: 'Estratégia: Iniciar o registro da Licença de Importação (LI) durante o trânsito marítimo para acelerar o desembaraço na chegada.',
        section_pilares_operacionais_title: '4. Pilares Operacionais: Visibilidade de Chegadas',
        section_pilares_operacionais_focus: 'Monitoramento das próximas chegadas para planejamento de recursos e otimização do fluxo de caixa.',
        section_plano_de_acao_title: '5. Plano de Ação Estratégico (3 Frentes)',
        section_plano_de_acao_focus: 'Ações detalhadas em Comex e Logística para garantir a cota e capturar a cota FCFS.',
        section_proximos_passos_title: '6. Próximos Passos e Anexos',
        section_proximos_passos_focus: 'Ações imediatas para a "War Room" e central de documentos relevantes.',
        quota_title_ev: 'QUOTA EV',
        quota_title_phev: 'QUOTA PHEV',
        quota_total: 'Cota Total',
        quota_total_usd: 'Total (USD)',
        quota_used_usd: 'Utilizado (USD)',
        quota_used_vehicles: 'Utilizado (Veículos)',
        quota_released: 'Liberado (DI)',
        quota_released_short: 'Liberado',
        quota_not_released: 'Não Liberado (LI)',
        quota_not_released_short: 'Não Liberado',
        quota_balance: 'Saldo Disponível',
        quota_balance_usd: 'SALDO (USD)',
        quota_usage_total: 'Uso Total da Cota',
        quota_legend_used: 'Utilizado',
        quota_legend_balance: 'Saldo',
        vessel: 'Navio',
        eta: 'ETA',
        cntr_40: "40' CNTR",
        total: 'TOTAL',
        locale: 'pt-BR',
        doc_header: 'Documento',
        resp_header: 'Responsável',
        status_header: 'Status',
        deadline_header: 'Prazo',
        doc_lis_pendentes: 'LIs Pendentes (Cota)',
        doc_alinhamento_despachante: 'Alinhamento Despachante "Sobre Águas"',
        doc_mapeamento_fast_track: 'Mapeamento "Fast Track" Logística',
        doc_ponto_focal: 'Mapear Ponto Focal Estratégico para Deferimento Expresso de LIs (Cota Secundária)',
        status_in_progress: 'Em Andamento',
        status_completed: 'Concluído',
        status_pending: 'Pendente',
        deadline_daily: 'Diário',
        deadline_asap: 'Urgente',
        war_room_title: 'War Room: Ações Imediatas',
        critical_action: 'AÇÃO CRÍTICA',
        quota_turn_highlight: 'O "GIRO" DA COTA',
        traditional_process_title: 'Processo Tradicional (Lento)',
        traditional_process_step1_title: 'Passo 1: Navio em Trânsito',
        traditional_process_step1_desc: 'Carga a caminho do porto de destino.',
        traditional_process_step2_title: 'Passo 2: Chegada ao Porto',
        traditional_process_step2_desc: 'Navio atraca, inicia-se o processo de registro da LI/DI.',
        bottleneck_title: 'Gargalo: Análise e Espera',
        bottleneck_desc: 'Tempo de espera para análise governamental e deferimento da LI. O saldo da cota fica bloqueado.',
        traditional_process_step3_title: 'Passo 3: Carga Liberada',
        traditional_process_step3_desc: 'Após dias, a carga é finalmente desembaraçada e o saldo liberado.',
        new_strategy_title: 'Estratégia "Sobre Águas" (Rápido)',
        new_strategy_step1_title: 'Passo 1: Registro em Trânsito',
        new_strategy_step1_desc: 'O registro da LI/DI é iniciado enquanto o navio ainda está no mar, correndo em paralelo.',
        new_strategy_step2_title: 'Passo 2: Chegada e Liberação Imediata',
        new_strategy_step2_desc: 'No momento em que o navio atraca, a carga já está desembaraçada. O saldo é liberado instantaneamente para a próxima LI.',
        competitive_advantage_title: 'Vantagem Competitiva',
        advantage1_title: 'Desacoplamento',
        advantage1_desc: 'Desvincula a análise burocrática do trânsito físico, economizando dias cruciais.',
        advantage2_title: 'Eliminação de Gargalos',
        advantage2_desc: 'Acaba com o tempo de espera no porto, liberando o fluxo de caixa e a cota instantaneamente.',
        advantage3_title: 'Velocidade Máxima',
        advantage3_desc: 'Maximiza a velocidade do ciclo de importação, permitindo um "giro" mais rápido da cota FCFS.',
        diag_card_1_title: 'Parcela Principal',
        diag_card_1_desc: 'A cota total da BYD (EV: US$ 54.9M / PHEV: US$ 114.8M) está 100% "alocada" (LIs registradas ou em análise).',
        diag_card_2_title: 'O Risco (Curto Prazo)',
        diag_card_2_desc: 'O prazo fatal para deferimento e desembaraço da cota é 30/11/2025. Qualquer LI não desembaraçada até lá, ou cancelada, é perdida para o "pool" da Parcela Secundária.',
        diag_card_3_title: 'A Oportunidade (Médio Prazo)',
        diag_card_3_desc: 'A Parcela Secundária opera no sistema First Come, First Served (FCFS). A performance logística é o critério de desempate.',
        diag_card_4_title: 'O Gargalo',
        diag_card_4_desc: "O Art. 1º, Inciso IV, alínea 'd' é claro: novas concessões (da cota) dependem da performance de desembaraço. LI \"alocada\" não libera saldo; LI \"desembaraçada\" (DI registrada) libera.",
    },
    'en-US': {
        app_title: '<strong>SKD</strong> Quota Maximization Strategy',
        nav_objetivo: 'Objective',
        nav_diagnostico: 'Diagnosis',
        nav_solucao_tatica: 'Tactical Solution',
        nav_pilares_operacionais: 'Operational Pillars',
        nav_plano_de_acao: 'Action Plan',
        nav_proximos_passos: 'Next Steps',
        summarize_section: 'Summarize with AI',
        tooltip_toggle_theme_light: 'Switch to dark theme',
        tooltip_toggle_theme_dark: 'Switch to light theme',
        tooltip_lang_pt: 'Switch to Portuguese',
        tooltip_lang_en: 'Switch to English',
        tooltip_lang_zh: 'Switch to Chinese',
        section_objetivo_title: '1. Objective',
        section_objetivo_focus: 'Focus: Secure 100% of the main quota and capture as much as possible of the secondary (FCFS) quota.',
        section_diagnostico_title: '2. Situation Diagnosis',
        section_diagnostico_focus: 'Status as of 10/28/2025: Main quota allocated, but the risk lies in customs clearance. The opportunity is in logistical agility for the FCFS quota.',
        section_solucao_tatica_title: '3. The Tactical Solution: "Over-the-Water Registration"',
        section_solucao_tatica_focus: 'Strategy: Initiate the Import License (LI) registration during maritime transit to accelerate clearance upon arrival.',
        section_pilares_operacionais_title: '4. Operational Pillars: Arrival Visibility',
        section_pilares_operacionais_focus: 'Monitoring upcoming arrivals for resource planning and cash flow optimization.',
        section_plano_de_acao_title: '5. Strategic Action Plan (3 Fronts)',
        section_plano_de_acao_focus: 'Detailed actions in Comex and Logistics to secure the quota and capture the FCFS quota.',
        section_proximos_passos_title: '6. Next Steps & Attachments',
        section_proximos_passos_focus: 'Immediate actions for the "War Room" and a hub for relevant documents.',
        quota_title_ev: 'EV QUOTA',
        quota_title_phev: 'PHEV QUOTA',
        quota_total: 'Total Quota',
        quota_total_usd: 'Total (USD)',
        quota_used_usd: 'Used (USD)',
        quota_used_vehicles: 'Used (Vehicles)',
        quota_released: 'Released (DI)',
        quota_released_short: 'Released',
        quota_not_released: 'Not Released (LI)',
        quota_not_released_short: 'Not Released',
        quota_balance: 'Available Balance',
        quota_balance_usd: 'BALANCE (USD)',
        quota_usage_total: 'Total Quota Usage',
        quota_legend_used: 'Used',
        quota_legend_balance: 'Balance',
        vessel: 'Vessel',
        eta: 'ETA',
        cntr_40: "40' CNTR",
        total: 'TOTAL',
        locale: 'en-US',
        doc_header: 'Document',
        resp_header: 'Responsible',
        status_header: 'Status',
        deadline_header: 'Deadline',
        doc_lis_pendentes: 'Pending LIs (Quota)',
        doc_alinhamento_despachante: '"Over-the-Water" Broker Alignment',
        doc_mapeamento_fast_track: 'Logistics "Fast Track" Mapping',
        doc_ponto_focal: 'Map Strategic Contact for Express LI Approval (Secondary Quota)',
        status_in_progress: 'In Progress',
        status_completed: 'Completed',
        status_pending: 'Pending',
        deadline_daily: 'Daily',
        deadline_asap: 'Urgent',
        war_room_title: 'War Room: Immediate Actions',
        critical_action: 'CRITICAL ACTION',
        quota_turn_highlight: 'THE QUOTA "TURN"',
        traditional_process_title: 'Traditional Process (Slow)',
        traditional_process_step1_title: 'Step 1: Vessel in Transit',
        traditional_process_step1_desc: 'Cargo is on its way to the destination port.',
        traditional_process_step2_title: 'Step 2: Port Arrival',
        traditional_process_step2_desc: 'Vessel docks, LI/DI registration process begins.',
        bottleneck_title: 'Bottleneck: Analysis & Waiting',
        bottleneck_desc: 'Waiting time for governmental analysis and LI approval. The quota balance remains blocked.',
        traditional_process_step3_title: 'Step 3: Cargo Cleared',
        traditional_process_step3_desc: 'After days, the cargo is finally cleared and the balance is released.',
        new_strategy_title: '"Over-the-Water" Strategy (Fast)',
        new_strategy_step1_title: 'Step 1: Registration in Transit',
        new_strategy_step1_desc: 'LI/DI registration is initiated while the vessel is still at sea, running in parallel.',
        new_strategy_step2_title: 'Step 2: Arrival & Immediate Clearance',
        new_strategy_step2_desc: 'The moment the vessel docks, the cargo is already cleared. The balance is instantly released for the next LI.',
        competitive_advantage_title: 'Competitive Advantage',
        advantage1_title: 'Decoupling',
        advantage1_desc: 'Decouples bureaucratic analysis from physical transit, saving crucial days.',
        advantage2_title: 'Bottleneck Elimination',
        advantage2_desc: 'Eliminates waiting time at the port, freeing up cash flow and the quota instantly.',
        advantage3_title: 'Maximum Velocity',
        advantage3_desc: 'Maximizes the import cycle speed, enabling a faster "turn" of the FCFS quota.',
        diag_card_1_title: 'Main Share',
        diag_card_1_desc: "BYD's total quota (EV: US$54.9M / PHEV: US$114.8M) is 100% \"allocated\" (LIs registered or under analysis).",
        diag_card_2_title: 'The Risk (Short Term)',
        diag_card_2_desc: 'The deadline for approval and clearance of the quota is 11/30/2025. Any LI not cleared by then, or canceled, is lost to the Secondary Share "pool".',
        diag_card_3_title: 'The Opportunity (Mid Term)',
        diag_card_3_desc: 'The Secondary Share operates on a First Come, First Served (FCFS) system. Logistical performance is the tiebreaker.',
        diag_card_4_title: 'The Bottleneck',
        diag_card_4_desc: 'Art. 1, Section IV, item \'d\' is clear: new grants (from the quota) depend on clearance performance. An "allocated" LI does not release balance; a "cleared" LI (DI registered) does.',
    },
    'zh-CN': {
        app_title: '<strong>SKD</strong> 配额最大化策略',
        nav_objetivo: '目标',
        nav_diagnostico: '诊断',
        nav_solucao_tatica: '战术解决方案',
        nav_pilares_operacionais: '运营支柱',
        nav_plano_de_acao: '行动计划',
        nav_proximos_passos: '后续步骤',
        summarize_section: '用AI总结',
        tooltip_toggle_theme_light: '切换到深色主题',
        tooltip_toggle_theme_dark: '切换到浅色主题',
        tooltip_lang_pt: '切换到葡萄牙语',
        tooltip_lang_en: '切换到英语',
        tooltip_lang_zh: '切换到中文',
        section_objetivo_title: '1. 目标',
        section_objetivo_focus: '重点：确保100%的主要配额，并尽可能多地获取次要（FCFS）配额。',
        section_diagnostico_title: '2. 情况诊断',
        section_diagnostico_focus: '截至2025年10月28日的状态：主要配额已分配，但风险在于清关。机会在于为FCFS配额提供物流灵活性。',
        section_solucao_tatica_title: '3. 战术解决方案：“水上注册”',
        section_solucao_tatica_focus: '策略：在海运途中启动进口许可证（LI）注册，以在抵达时加快清关速度。',
        section_pilares_operacionais_title: '4. 运营支柱：到货可见性',
        section_pilares_operacionais_focus: '监控即将到来的货物，以进行资源规划和现金流优化。',
        section_plano_de_acao_title: '5. 战略行动计划（3个方面）',
        section_plano_de_acao_focus: '在外贸和物流方面的详细行动，以确保配额并抓住FCFS配额。',
        section_proximos_passos_title: '6. 后续步骤和附件',
        section_proximos_passos_focus: '“作战室”的即时行动和相关文件中心。',
        quota_title_ev: 'EV 配额',
        quota_title_phev: 'PHEV 配额',
        quota_total: '总配额',
        quota_total_usd: '总计 (美元)',
        quota_used_usd: '已用 (USD)',
        quota_used_vehicles: '已用 (车辆)',
        quota_released: '已放行 (DI)',
        quota_released_short: '已放行',
        quota_not_released: '未放行 (LI)',
        quota_not_released_short: '未放行',
        quota_balance: '可用余额',
        quota_balance_usd: '余额 (美元)',
        quota_usage_total: '总配额使用情况',
        quota_legend_used: '已使用',
        quota_legend_balance: '余额',
        vessel: '船只',
        eta: '预计到达时间',
        cntr_40: "40' 英尺集装箱",
        total: '总计',
        locale: 'zh-CN',
        doc_header: '文件',
        resp_header: '负责人',
        status_header: '状态',
        deadline_header: '截止日期',
        doc_lis_pendentes: '待处理进口许可证（配额）',
        doc_alinhamento_despachante: '“水上作业”报关行协调',
        doc_mapeamento_fast_track: '物流“快速通道”规划',
        doc_ponto_focal: '确定战略联系人以加速进口许可证审批（次级配额）',
        status_in_progress: '进行中',
        status_completed: '已完成',
        status_pending: '待定',
        deadline_daily: '每日',
        deadline_asap: '紧急',
        war_room_title: '作战室：立即行动',
        critical_action: '关键行动',
        quota_turn_highlight: '配额“周转”',
        traditional_process_title: '传统流程（缓慢）',
        traditional_process_step1_title: '步骤1：船舶运输中',
        traditional_process_step1_desc: '货物正在运往目的港。',
        traditional_process_step2_title: '步骤2：抵达港口',
        traditional_process_step2_desc: '船舶靠岸，开始LI/DI注册流程。',
        bottleneck_title: '瓶颈：分析与等待',
        bottleneck_desc: '等待政府分析和LI批准的时间。配额余额被冻结。',
        traditional_process_step3_title: '步骤3：货物清关',
        traditional_process_step3_desc: '几天后，货物最终清关，余额被释放。',
        new_strategy_title: '“水上注册”策略（快速）',
        new_strategy_step1_title: '步骤1：运输中注册',
        new_strategy_step1_desc: '在船舶仍在海上时启动LI/DI注册，并行进行。',
        new_strategy_step2_title: '步骤2：抵达并立即清关',
        new_strategy_step2_desc: '船舶靠岸的那一刻，货物已经清关。余额立即释放给下一个LI。',
        competitive_advantage_title: '竞争优势',
        advantage1_title: '解耦',
        advantage1_desc: '将文书分析与实际运输脱钩，节省了关键的几天时间。',
        advantage2_title: '消除瓶颈',
        advantage2_desc: '消除了在港口的等待时间，立即释放现金流和配额。',
        advantage3_title: '最大速度',
        advantage3_desc: '最大化进口周期速度，实现FCFS配额的更快“周转”。',
        diag_card_1_title: '主要份额',
        diag_card_1_desc: '比亚迪的总配额（EV：5490 万美元 / PHEV：1.148 亿美元）已 100%“分配”（进口许可证已注册或正在审核中）。',
        diag_card_2_title: '风险 (短期)',
        diag_card_2_desc: '配额的批准和清关截止日期为 2025 年 11 月 30 日。任何届时未清关或取消的进口许可证都将丢失给次要份额“池”。',
        diag_card_3_title: '机会 (中期)',
        diag_card_3_desc: '次要份额采用先到先得（FCFS）系统运作。物流表现是决胜标准。',
        diag_card_4_title: '瓶颈',
        diag_card_4_desc: '第 1 条第 IV 款 d 项明确规定：新的授权（来自配额）取决于清关表现。“已分配”的进口许可证不释放余额；“已清关”的进口许可证（DI 已注册）则会释放。',
    },
};

// 2. Section Content from User Prompt
const RAW_CONTENT = {
    'pt-BR': {
        objetivo: `Maximizar a utilização das cotas de importação SKD (EV e PHEV) concedidas pela Portaria SECEX Nº 420/2025, garantindo 100% da Parcela Principal e capturando o maior volume possível da Parcela Secundária (FCFS) antes do prazo final em 31/01/2026.`,
        pilares_operacionais: `Esta seção detalha a visibilidade das remessas futuras, permitindo um planejamento proativo dos recursos logísticos e financeiros. O monitoramento contínuo das chegadas é crucial para a execução da estratégia "Sobre Águas" e para evitar custos de demurrage.`,
        plano_de_acao: ``,
        proximos_passos: `**(Comex) Levantar LIs Pendentes:** Circular a lista de LIs da cota que ainda aguardam deferimento (Status: 24h).\n\n**(Comex/Despachante) Alinhamento "Sobre Águas":** Confirmar que o despachante aduaneiro tem capacidade operacional para suportar o volume de registros (Status: 48h).\n\n**(Logística) Mapear "Fast Track":** Definir o processo de priorização de entregas porto/BYD para as DIs desembaraçadas (Status: 72h).\n\n**(Diretoria / R.I.) Ponto Focal Estratégico:** Mapear e estabelecer um contato de alto nível para garantir o deferimento expresso de LIs durante a fase de utilização da cota secundária, visando aprovações em tempo recorde (meta: 1 dia) para otimizar o capital de giro e mitigar custos de armazenagem e demurrage (Status: Pendente, Urgente).`
    },
    'en-US': {
        objetivo: `To maximize the use of SKD import quotas (EV and PHEV) granted by SECEX Ordinance No. 420/2025, ensuring 100% of the Main Share and capturing the largest possible volume of the Secondary Share (FCFS) before the final deadline on 01/31/2026.`,
        pilares_operacionais: `This section details the visibility of future shipments, allowing for proactive planning of logistical and financial resources. Continuous monitoring of arrivals is crucial for executing the "Over-the-Water" strategy and avoiding demurrage costs.`,
        plano_de_acao: ``,
        proximos_passos: `**(Comex) List Pending LIs:** Circulate the list of quota LIs still awaiting approval (Status: 24h).\n\n**(Comex/Broker) "Over-the-Water" Alignment:** Confirm that the customs broker has the operational capacity to support the volume of registrations (Status: 48h).\n\n**(Logistics) Map "Fast Track":** Define the priority delivery process from port to BYD for cleared DIs (Status: 72h).\n\n**(Directorate / I.R.) Strategic Focal Point:** Map and establish a high-level contact to ensure express LI approvals during the secondary quota utilization phase, aiming for record-time approvals (target: 1 day) to optimize working capital and mitigate storage and demurrage costs (Status: Pending, Urgent).`
    },
    'zh-CN': {
        objetivo: `最大限度地利用 SECEX 第 420/2025 号法令授予的 SKD 进口配额（EV 和 PHEV），确保 100% 的主要份额，并在 2026 年 1 月 31 日的最终截止日期前，捕获尽可能多的次要份额（FCFS）。`,
        pilares_operacionais: `本节详细介绍了未来货运的可见性，从而可以主动规划物流和财务资源。持续监控到货情况对于执行“水上”策略和避免滞期费至关重要。`,
        plano_de_acao: ``,
        proximos_passos: `**(外贸) 列出待处理的 LI:** 分发仍在等待批准的配额 LI 列表（状态：24 小时）。\n\n**(外贸/报关行)“水上”对齐:** 确认报关行有操作能力支持注册量（状态：48 小时）。\n\n**(物流) 规划“快速通道”:** 为已清关的进口报关单（DI）确定从港口到比亚迪的优先交付流程（状态：72 小时）。\n\n**(董事会/投资者关系部) 战略联络点:** 规划并建立高级联系人，以确保在次级配额使用阶段的进口许可证（LI）快速审批，旨在实现创纪录时间的批准（目标：1天），以优化周转资金并减轻仓储和滞期费成本（状态：待定，紧急）。`
    }
};

const formatContent = (raw: string): string => {
    return raw
        .replace(/\n\n/g, '</p><p>')
        .replace(/\n/g, '<br/>')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\[(.*?)\]/g, '<strong class="text-orange-500">$1</strong>')
        .replace(/^- (.*)/gm, '<li class="list-disc ml-6">$1</li>');
};

export const SECTION_CONTENT: SectionContent = (Object.keys(RAW_CONTENT) as (keyof typeof RAW_CONTENT)[]).reduce((acc, lang) => {
    acc[lang] = (Object.keys(RAW_CONTENT[lang]) as (keyof typeof RAW_CONTENT[typeof lang])[]).reduce((sectionAcc, key) => {
        sectionAcc[key] = `<p>${formatContent(RAW_CONTENT[lang][key])}</p>`;
        return sectionAcc;
    }, {} as any);
    return acc;
}, {} as SectionContent);

// 3. Data for Components
export const QUOTA_DATA_EV: QuotaData = {
    type: 'EV',
    total: 'US$ 54.965.275,00',
    used_usd: 'US$ 54.964.807,48',
    used_vehicles: '4.852',
    released: 'US$ 50.526.941,54',
    not_released: 'US$ 4.437.865,94',
    balance: 'US$ -',
    footer_value: 'US$ 0,00',
    footer_count: '0'
};

export const QUOTA_DATA_PHEV: QuotaData = {
    type: 'PHEV',
    total: 'US$ 114.838.640,00',
    used_usd: 'US$ 114.838.502,65',
    used_vehicles: '7.914',
    released: 'US$ 53.255.931,15',
    not_released: 'US$ 61.582.571,50',
    balance: 'US$ -',
    footer_value: 'US$ 0,00',
    footer_count: '0'
};

export const DIAGNOSIS_DATA: DiagnosisCardData[] = [
    { titleKey: 'diag_card_1_title', descriptionKey: 'diag_card_1_desc', icon: 'ShieldCheckIcon', color: 'green' },
    { titleKey: 'diag_card_2_title', descriptionKey: 'diag_card_2_desc', icon: 'ExclamationTriangleIcon', color: 'amber' },
    { titleKey: 'diag_card_3_title', descriptionKey: 'diag_card_3_desc', icon: 'LightBulbIcon', color: 'blue' },
    { titleKey: 'diag_card_4_title', descriptionKey: 'diag_card_4_desc', icon: 'FunnelIcon', color: 'red' },
];

export const ACTION_PLAN_DATA: Record<string, ActionPlanFrente[]> = {
    'pt-BR': [
        {
            title: 'Garantia da Cota',
            subtitle: 'Prazo Fatal: 30/11/2025',
            actions: [
                { title: 'Ação 1.1', responsible: 'Comex BYD/Luiz Fernando', description: 'Foco total no deferimento das LIs pendentes. Follow-up diário com o despachante e, com os órgãos anuentes.' },
                { title: 'Ação 1.2', responsible: 'Comex BYD', description: 'Priorização máxima de desembaraço de todas as LIs já deferidas. O objetivo é "limpar o pátio" e registrar 100% das DIs (Declaração de Importação) referentes à cota antes de 30/11.' }
            ]
        },
        {
            title: 'Operacionalização do "Registro Sobre Águas"',
            subtitle: 'Início Imediato',
            actions: [
                { title: 'Ação 2.1', responsible: 'Comex BYD', description: 'Garantir que tudo esteja de acordo D-10 antecipando a chegada do navio e iniciar as Declarações de Importação (DI).' },
                { title: 'Ação 2.2', responsible: 'Comex/Despachante', description: 'Ao receber os documentos, registrar as DIs no Siscomex imediatamente para a análise e desembaraço.', critical: true },
                { title: 'Ação 2.3', responsible: 'Logística', description: 'Criar um "fast track" de desembaraço para cargas que chegarem "sobre águas" já deferida. Foco será 100 Containers por dia conforme acordo com o TECON (Porto de Salvador).' }
            ]
        },
        {
            title: 'Captura da Cota Secundária FCFS',
            subtitle: 'Início: Pós-30/11',
            actions: [
                { title: 'Ação 3.1', responsible: 'Comex', description: 'Registrar LIs para a cota inicial garantida (EV: US$ 31.8M / PHEV: US$ 135.2M) assim que o sistema permitir. Estimativa de utilização: (EV: US$ 15.9M / PHEV: US$ 67.6M).' },
                {
                    title: 'Ação 3.2', responsible: 'Comex/Logística', description: 'Implementar um ciclo de alta velocidade:',
                    highlight: 'O "GIRO" DA COTA',
                    details: [
                        'DESEMBARAÇO (DI): Logística desembaraça um contêiner (ex: US$ 100k).',
                        'LIBERAÇÃO (SISCOMEX): O sistema libera US$ 100k de saldo (conforme Art. 1º, Inciso IV).',
                        'REGISTRO (LI): Comex imediatamente usa esse saldo para registrar a próxima LI (que já está "sobre águas", aguardando).'
                    ],
                    objective: 'Manter nosso saldo "alocado" o mais próximo possível do nosso limite, usando o desembaraço rápido como motor para novas alocações.'
                }
            ]
        }
    ],
    'en-US': [
        {
            title: 'Securing the Quota',
            subtitle: 'Deadline: 11/30/2025',
            actions: [
                { title: 'Action 1.1', responsible: 'Comex BYD/Luiz Fernando', description: 'Full focus on the approval of pending LIs. Daily follow-up with the customs broker and with the consenting bodies.' },
                { title: 'Action 1.2', responsible: 'Comex BYD', description: 'Maximum priority for customs clearance of all already approved LIs. The objective is to "clear the yard" and register 100% of the DIs (Import Declaration) for the quota before 11/30.' }
            ]
        },
        {
            title: 'Operationalization of "Over-the-Water Registration"',
            subtitle: 'Immediate Start',
            actions: [
                { title: 'Action 2.1', responsible: 'Comex BYD', description: 'Ensure everything is in order D-10 in anticipation of the ship\'s arrival and initiate the Import Declarations (DI).' },
                { title: 'Action 2.2', responsible: 'Comex/Broker', description: 'Upon receiving the documents, immediately register the DIs in Siscomex for analysis and clearance.', critical: true },
                { title: 'Action 2.3', responsible: 'Logistics', description: 'Create a "fast track" for clearance of shipments arriving "over-the-water" already approved. The focus will be 100 containers per day as agreed with TECON (Port of Salvador).' }
            ]
        },
        {
            title: 'Capturing the Secondary FCFS Quota',
            subtitle: 'Start: Post-11/30',
            actions: [
                { title: 'Action 3.1', responsible: 'Comex', description: 'Register LIs for the initial guaranteed quota (EV: US$31.8M / PHEV: US$135.2M) as soon as the system allows. Estimated usage: (EV: US$15.9M / PHEV: US$67.6M).' },
                {
                    title: 'Action 3.2', responsible: 'Comex/Logistics', description: 'Implement a high-speed cycle:',
                    highlight: 'THE QUOTA "TURN"',
                    details: [
                        'CLEARANCE (DI): Logistics clears a container (e.g., US$ 100k).',
                        'RELEASE (SISCOMEX): The system releases a US$ 100k balance (as per Art. 1, Section IV).',
                        'REGISTRATION (LI): Comex immediately uses this balance to register the next LI (which is already "over-the-water," waiting).'
                    ],
                    objective: 'Keep our "allocated" balance as close as possible to our limit, using rapid clearance as the engine for new allocations.'
                }
            ]
        }
    ],
    'zh-CN': [
        {
            title: '确保配额',
            subtitle: '截止日期：2025年11月30日',
            actions: [
                { title: '行动 1.1', responsible: '比亚迪外贸部/Luiz Fernando', description: '全力关注待处理进口许可证的批准。每日与报关行及相关批准机构进行跟进。' },
                { title: '行动 1.2', responsible: '比亚迪外贸部', description: '最高优先级清关所有已批准的进口许可证。目标是在11月30日前“清空场地”，并完成该配额100%的进口报关单（DI）注册。' }
            ]
        },
        {
            title: '实施“水上注册”',
            subtitle: '立即开始',
            actions: [
                { title: '行动 2.1', responsible: '比亚迪外贸部', description: '在船舶抵达前10天确保一切就绪，并开始准备进口报关单（DI）。' },
                { title: '行动 2.2', responsible: '外贸部/报关行', description: '收到文件后，立即在Siscomex系统中注册进口报关单以供审核和清关。', critical: true },
                { title: '行动 2.3', responsible: '物流部', description: '为已批准的“水上”货物创建“快速清关通道”。根据与TECON（萨尔瓦多港）的协议，重点将是每天处理100个集装箱。' }
            ]
        },
        {
            title: '获取次级FCFS配额',
            subtitle: '开始：11月30日之后',
            actions: [
                { title: '行动 3.1', responsible: '外贸部', description: '系统允许后，立即为初始保证配额（电动车：3180万美元 / 插电混动车：1.352亿美元）注册进口许可证。我们估计可能使用额度为（电动车：1590万美元 / 插电混动车：6760万美元）。' },
                {
                    title: '行动 3.2', responsible: '外贸部/物流部', description: '实施高速循环：',
                    highlight: '配额“周转”',
                    details: [
                        '清关（DI）：物流部门清关一个集装箱（例如10万美元）。',
                        '释放（SISCOMEX）：系统根据第1条第IV款释放10万美元的额度。',
                        '注册（LI）：外贸部门立即使用此额度注册下一个已在“水上”等待的进口许可证。'
                    ],
                    objective: '保持我们的“已分配”额度尽可能接近上限，利用快速清关作为新分配的引擎。'
                }
            ]
        }
    ]
};