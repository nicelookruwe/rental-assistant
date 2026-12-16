// Package properties — квартиры арендодателя.
package properties

import (
	"strings"
	"time"

	"github.com/ailina/rental-assistant/pkg/apperr"
)

// Валюты аренды.
const (
	CurrencyRUB = "RUB"
	CurrencyUSD = "USD"
	CurrencyEUR = "EUR"
)

// Property — объект недвижимости, принадлежащий пользователю.
type Property struct {
	ID          string    `json:"id"`
	UserID      string    `json:"-"`
	Address     string    `json:"address"`
	Name        string    `json:"name"`
	Area        float64   `json:"area"`
	Currency    string    `json:"currency"`
	Description string    `json:"description"`
	CreatedAt   time.Time `json:"created_at"`
	UpdatedAt   time.Time `json:"updated_at"`
}

// Input — данные создания и полного обновления квартиры.
type Input struct {
	Address     string  `json:"address"`
	Name        string  `json:"name"`
	Area        float64 `json:"area"`
	Currency    string  `json:"currency"`
	Description string  `json:"description"`
}

// Normalize обрезает пробелы в строковых полях и подставляет валюту по умолчанию.
func (in *Input) Normalize() {
	in.Address = strings.TrimSpace(in.Address)
	in.Name = strings.TrimSpace(in.Name)
	in.Currency = strings.ToUpper(strings.TrimSpace(in.Currency))
	if in.Currency == "" {
		in.Currency = CurrencyRUB
	}
	in.Description = strings.TrimSpace(in.Description)
}

// Validate проверяет бизнес-ограничения квартиры.
func (in Input) Validate() error {
	switch {
	case in.Address == "":
		return apperr.Validation("укажите адрес квартиры")
	case len([]rune(in.Address)) > 500:
		return apperr.Validation("адрес длиннее 500 символов")
	case len([]rune(in.Name)) > 200:
		return apperr.Validation("название длиннее 200 символов")
	case in.Area <= 0:
		return apperr.Validation("площадь должна быть больше нуля")
	case in.Area > 10000:
		return apperr.Validation("площадь выглядит нереалистично (больше 10 000 м²)")
	case in.Currency != CurrencyRUB && in.Currency != CurrencyUSD && in.Currency != CurrencyEUR:
		return apperr.Validation("неизвестная валюта: %s (доступны RUB, USD, EUR)", in.Currency)
	case len([]rune(in.Description)) > 2000:
		return apperr.Validation("описание длиннее 2000 символов")
	}
	return nil
}
