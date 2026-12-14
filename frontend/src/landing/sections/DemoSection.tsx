import { useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import {
  demoApartments,
  demoContracts,
  demoOverview,
  demoPayments,
} from '../demoData';
import type {
  DemoApartment,
  DemoContract,
  DemoStatus,
} from '../demoData';
import { LpBadge, LpHeading, LpSection } from '../ui';

type TabId = 'overview' | 'apartments' | 'contracts' | 'payments';

const tabs: Array<{ id: TabId; label: string }> = [
  { id: 'overview', label: 'Обзор' },
  { id: 'apartments', label: 'Квартиры' },
  { id: 'contracts', label: 'Договоры' },
  { id: 'payments', label: 'Платежи' },
];

const money = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
});

const paymentStatus: Record<DemoStatus, string> = {
  received: 'Получен',
  pending: 'Ожидается',
  overdue: 'Просрочен',
  expense: 'Расход',
};

const apartmentStatus: Record<DemoApartment['status'], string> = {
  rented: 'Сдаётся',
  vacant: 'Свободна',
};

const contractStatus: Record<DemoContract['status'], string> = {
  active: 'Действует',
  ending: 'Истекает',
};

function OverviewTab() {
  return (
    <div className="lp-demo-pane">
      <div className="lp-demo-stats">
        {demoOverview.stats.map((stat) => (
          <div key={stat.label} className={`lp-demo-stat lp-demo-stat-${stat.tone}`}>
            <span className="lp-demo-stat-label">{stat.label}</span>
            <strong className="lp-demo-stat-value">{stat.value}</strong>
            <span className="lp-demo-stat-detail">{stat.detail}</span>
          </div>
        ))}
      </div>
      <div className="lp-demo-block">
        <h4 className="lp-demo-block-title">Последние операции</h4>
        <div className="lp-demo-table">
          <div className="lp-demo-thead" aria-hidden="true">
            <span>Квартира</span>
            <span className="lp-demo-right">Сумма</span>
            <span className="lp-demo-right">Статус</span>
          </div>
          {demoOverview.operations.map((op) => (
            <div key={`${op.property}-${op.description}`} className="lp-demo-row">
              <div className="lp-demo-row-main">
                <div className="lp-demo-row-title">{op.property}</div>
                <div className="lp-demo-row-sub">{op.description}</div>
              </div>
              <span className="lp-demo-money">{money.format(op.amount)}</span>
              <span className={`lp-demo-status lp-demo-status-${op.status}`}>
                {paymentStatus[op.status]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ApartmentsTab() {
  return (
    <div className="lp-demo-pane">
      <div className="lp-demo-apartments">
        {demoApartments.map((apartment) => (
          <div key={apartment.address} className="lp-demo-apartment">
            <div className="lp-demo-row-title">{apartment.address}</div>
            <div className="lp-demo-row-sub">{apartment.tenant}</div>
            <span className="lp-demo-apartment-status">
              {apartmentStatus[apartment.status]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContractsTab() {
  return (
    <div className="lp-demo-pane">
      <div className="lp-demo-table">
        <div className="lp-demo-thead" aria-hidden="true">
          <span>Договор</span>
          <span className="lp-demo-right">Срок</span>
          <span className="lp-demo-right">Статус</span>
        </div>
        {demoContracts.map((contract) => (
          <div key={`${contract.property}-${contract.period}`} className="lp-demo-row">
            <div className="lp-demo-row-main">
              <div className="lp-demo-row-title">{contract.property}</div>
              <div className="lp-demo-row-sub">{contract.tenant}</div>
            </div>
            <span className="lp-demo-period">{contract.period}</span>
            <span className={`lp-demo-status lp-demo-status-${contract.status}`}>
              {contractStatus[contract.status]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PaymentsTab() {
  return (
    <div className="lp-demo-pane">
      <div className="lp-demo-table">
        <div className="lp-demo-thead" aria-hidden="true">
          <span>Платёж</span>
          <span className="lp-demo-right">Сумма</span>
          <span className="lp-demo-right">Статус</span>
        </div>
        {demoPayments.map((payment) => (
          <div key={`${payment.label}-${payment.date}`} className="lp-demo-row">
            <div className="lp-demo-row-main">
              <div className="lp-demo-row-title">{payment.label}</div>
              <div className="lp-demo-row-sub">{payment.date}</div>
            </div>
            <span className="lp-demo-money">{money.format(payment.amount)}</span>
            <span className={`lp-demo-status lp-demo-status-${payment.status}`}>
              {paymentStatus[payment.status]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function renderPanel(id: TabId) {
  switch (id) {
    case 'apartments':
      return <ApartmentsTab />;
    case 'contracts':
      return <ContractsTab />;
    case 'payments':
      return <PaymentsTab />;
    default:
      return <OverviewTab />;
  }
}

export function DemoSection() {
  return (
    <LpSection id="lp-demo" className="lp-demo-section">
      <LpHeading>Посмотрите, как это выглядит</LpHeading>
      <p className="lp-demo-subtitle">
        Демонстрационные данные. Так выглядит кабинет после входа.
      </p>
      <DashboardDemo />
    </LpSection>
  );
}

function DashboardDemo() {
  const [activeId, setActiveId] = useState<TabId>('overview');
  const sideRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const topRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function moveTab(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
    refs: Array<HTMLButtonElement | null>,
  ) {
    let delta = 0;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      delta = 1;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      delta = -1;
    }
    let next: number | null = null;
    if (delta !== 0) {
      next = (index + delta + tabs.length) % tabs.length;
    } else if (event.key === 'Home') {
      next = 0;
    } else if (event.key === 'End') {
      next = tabs.length - 1;
    }
    if (next !== null) {
      event.preventDefault();
      setActiveId(tabs[next].id);
      refs[next]?.focus();
    }
  }

  return (
    <div className="lp-demo">
      <div className="lp-demo-window">
        <div className="lp-demo-titlebar">
          <span className="lp-demo-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <LpBadge>Демо</LpBadge>
        </div>
        <div className="lp-demo-body">
          <aside className="lp-demo-sidebar">
            <div className="lp-demo-brand">Rental Assistant</div>
            <nav
              className="lp-demo-side-nav"
              role="tablist"
              aria-label="Разделы демо"
              aria-orientation="vertical"
            >
              {tabs.map((tab, index) => {
                const isActive = tab.id === activeId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`lp-demo-side-tab-${tab.id}`}
                    aria-selected={isActive}
                    aria-controls="lp-demo-panel"
                    tabIndex={isActive ? 0 : -1}
                    className="lp-demo-side-item"
                    onClick={() => setActiveId(tab.id)}
                    onKeyDown={(event) => moveTab(event, index, sideRefs.current)}
                    ref={(node) => {
                      sideRefs.current[index] = node;
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </nav>
            <div className="lp-demo-side-foot">3 квартиры · демо</div>
          </aside>
          <div className="lp-demo-content">
            <div className="lp-demo-tabs" role="tablist" aria-label="Разделы демо">
              {tabs.map((tab, index) => {
                const isActive = tab.id === activeId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`lp-demo-tab-${tab.id}`}
                    aria-selected={isActive}
                    aria-controls="lp-demo-panel"
                    tabIndex={isActive ? 0 : -1}
                    className="lp-demo-tab"
                    onClick={() => setActiveId(tab.id)}
                    onKeyDown={(event) => moveTab(event, index, topRefs.current)}
                    ref={(node) => {
                      topRefs.current[index] = node;
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <div
              id="lp-demo-panel"
              role="tabpanel"
              aria-labelledby={`lp-demo-side-tab-${activeId} lp-demo-tab-${activeId}`}
              className="lp-demo-panel"
            >
              <div key={activeId} className="lp-demo-fade">
                {renderPanel(activeId)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
