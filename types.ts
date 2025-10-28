export type Language = 'pt-BR' | 'en-US' | 'zh-CN';

export type Translations = {
    [lang in Language]: {
        [key: string]: string;
    };
};

export type SectionKey = 
    'objetivo' | 
    'diagnostico' | 
    'solucao_tatica' |
    'pilares_operacionais' | 
    'plano_de_acao' | 
    'proximos_passos';

export type SectionContent = {
    [lang in Language]: {
        [key in SectionKey]: string;
    }
}

export interface TableHeader {
    key: string;
    label: string;
    sortable?: boolean;
}

export interface TableRow {
    [key: string]: string;
    className?: string;
}

export interface QuotaData {
    type: 'EV' | 'PHEV';
    total: string;
    used_usd: string;
    used_vehicles: string;
    released: string;
    not_released: string;
    balance: string;
    footer_value: string;
    footer_count: string;
}

export interface DemurrageSummaryCardProps {
    title: string;
    value: string;
    description: string;
    color: 'red' | 'amber' | 'yellow' | 'green' | 'slate';
}

export interface ContainerInfo {
    id: string;
    status: string;
    po: string;
    vessel: string;
    deadline: string;
    daysLeft: number;
}

export interface ContainerColumnData {
    title: string;
    color: 'red' | 'orange' | 'yellow' | 'green' | 'purple';
    containers: ContainerInfo[];
}

export interface ArrivalCardData {
    type: 'EV' | 'PHEV';
    month: string;
    orders: number;
    value: string;
    vehicles: number;
}

export interface BreakdownItem {
    labelKey: string;
    value: number;
}

export interface SKDCostData {
    model: string;
    vehicleCount: number;
    fobPercentage: number;
    costBreakdown: Array<{
        labelKey: string;
        value: number;
        color: string;
    }>;
    localTaxesBreakdown: BreakdownItem[];
    extraCostsBreakdown: BreakdownItem[];
}

export interface ActionPlanAction {
    title: string;
    responsible: string;
    description: string;
    details?: string[];
    objective?: string;
    critical?: boolean;
    highlight?: string;
}

export interface ActionPlanFrente {
    title: string;
    subtitle: string;
    actions: ActionPlanAction[];
}

export interface DiagnosisCardData {
    titleKey: string;
    descriptionKey: string;
    icon: 'ShieldCheckIcon' | 'ExclamationTriangleIcon' | 'LightBulbIcon' | 'FunnelIcon';
    color: 'green' | 'amber' | 'blue' | 'red';
}
