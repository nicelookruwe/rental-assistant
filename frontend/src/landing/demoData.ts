export const demoData = {
  payment: { label: 'Платёж получен', value: '42 000 ₽', detail: 'сегодня' },
  contract: { label: 'Договор', value: 'Истекает через 11 дней', detail: 'ул. Лесная, 14' },
  income: { label: 'Доход за месяц', value: '126 000 ₽', detail: '+8,4% к прошлому месяцу' },
  meter: { label: 'Показания счётчика', value: '184,6 кВт⋅ч', detail: 'Переданы сегодня' },
} as const;

export type DemoStatus = 'received' | 'pending' | 'overdue' | 'expense';

export interface DemoStat {
  label: string;
  value: string;
  detail: string;
  tone: 'default' | 'success' | 'danger';
}

export interface DemoOperation {
  property: string;
  description: string;
  amount: number;
  status: DemoStatus;
}

export interface DemoApartment {
  address: string;
  tenant: string;
  status: 'rented' | 'vacant';
}

export interface DemoContract {
  property: string;
  tenant: string;
  period: string;
  status: 'active' | 'ending';
}

export interface DemoPayment {
  date: string;
  label: string;
  amount: number;
  status: DemoStatus;
}

export const demoOverview: { stats: DemoStat[]; operations: DemoOperation[] } = {
  stats: [
    { label: 'Квартиры', value: '3', detail: '3 арендатора', tone: 'default' },
    { label: 'Активные договоры', value: '3', detail: '1 истекает в 30 дней', tone: 'default' },
    { label: 'Доход за месяц', value: '126 000 ₽', detail: 'расходы 12 400 ₽', tone: 'success' },
    { label: 'Просрочено', value: '4 500 ₽', detail: '1 платёж', tone: 'danger' },
  ],
  operations: [
    { property: 'ул. Лесная, 14', description: 'Аренда · сегодня', amount: 42000, status: 'received' },
    { property: 'ул. Садовая, 3', description: 'Коммунальные · 9 ноя', amount: 3200, status: 'received' },
    { property: 'ул. Лесная, 14', description: 'Ремонт · 5 ноя', amount: 4500, status: 'expense' },
    { property: 'ул. Парковая, 8', description: 'Коммунальные · 1 ноя', amount: 4500, status: 'overdue' },
  ],
};

export const demoApartments: DemoApartment[] = [
  { address: 'ул. Лесная, 14', tenant: 'Анна Петрова', status: 'rented' },
  { address: 'ул. Садовая, 3', tenant: 'Игорь Смирнов', status: 'rented' },
  { address: 'ул. Парковая, 8', tenant: 'Мария Иванова', status: 'rented' },
];

export const demoContracts: DemoContract[] = [
  { property: 'ул. Лесная, 14', tenant: 'Анна Петрова', period: '1 дек 2025 — 5 дек 2026', status: 'ending' },
  { property: 'ул. Садовая, 3', tenant: 'Игорь Смирнов', period: '1 фев 2026 — 31 янв 2027', status: 'active' },
  { property: 'ул. Парковая, 8', tenant: 'Мария Иванова', period: '1 мар 2026 — 28 фев 2027', status: 'active' },
];

export const demoPayments: DemoPayment[] = [
  { date: 'сегодня', label: 'Аренда · ул. Лесная, 14', amount: 42000, status: 'received' },
  { date: '9 ноя', label: 'Коммунальные · ул. Садовая, 3', amount: 3200, status: 'received' },
  { date: '5 ноя', label: 'Ремонт · ул. Лесная, 14', amount: 4500, status: 'expense' },
  { date: '1 ноя', label: 'Коммунальные · ул. Парковая, 8', amount: 4500, status: 'overdue' },
  { date: '15 ноя', label: 'Депозит · ул. Парковая, 8', amount: 30000, status: 'pending' },
  { date: '28 окт', label: 'Аренда · ул. Садовая, 3', amount: 30000, status: 'received' },
];
