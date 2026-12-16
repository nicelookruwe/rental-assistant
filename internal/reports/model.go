// Package reports — сводная аналитика для дашборда.
package reports

import (
	"github.com/ailina/rental-assistant/internal/contracts"
	"github.com/ailina/rental-assistant/internal/payments"
	"github.com/ailina/rental-assistant/pkg/money"
)

// MonthPoint — доход и расходы за календарный месяц в одной валюте.
type MonthPoint struct {
	Month    string       `json:"month"` // ГГГГ-ММ
	Currency string       `json:"currency"`
	Income   money.Amount `json:"income"`
	Expenses money.Amount `json:"expenses"`
}

// Counters — количественные показатели портфеля.
type Counters struct {
	PropertiesCount     int `json:"properties_count"`
	TenantsCount        int `json:"tenants_count"`
	ActiveContracts     int `json:"active_contracts"`
	ContractsEndingSoon int `json:"contracts_ending_soon"`
	OverdueCount        int `json:"overdue_count"`
}

// Money — суммы за период.
type Money struct {
	MonthIncome   money.Amount `json:"month_income"`
	MonthExpenses money.Amount `json:"month_expenses"`
	MonthProfit   money.Amount `json:"month_profit"`
	OverdueAmount money.Amount `json:"overdue_amount"`
	// ByCurrency — те же суммы в разрезе валюты квартир. Нужен, потому что
	// складывать суммы в разных валютах без курса нельзя.
	ByCurrency []CurrencyMoney `json:"by_currency"`
}

// CurrencyMoney — суммы за период в одной валюте.
type CurrencyMoney struct {
	Currency      string       `json:"currency"`
	MonthIncome   money.Amount `json:"month_income"`
	MonthExpenses money.Amount `json:"month_expenses"`
	MonthProfit   money.Amount `json:"month_profit"`
	OverdueAmount money.Amount `json:"overdue_amount"`
}

// Summary — то, что показывает главный экран.
type Summary struct {
	Counters
	Money
	Upcoming   []payments.Payment   `json:"upcoming_payments"`
	Overdue    []payments.Payment   `json:"overdue_payments"`
	Recent     []payments.Payment   `json:"recent_operations"`
	EndingSoon []contracts.Contract `json:"contracts_ending_soon_list"`
	Monthly    []MonthPoint         `json:"monthly"`
}
