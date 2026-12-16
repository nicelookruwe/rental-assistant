// Package money хранит денежные значения в минимальных единицах валюты.
package money

import (
	"database/sql/driver"
	"encoding/json"
	"fmt"
	"math/big"
	"strings"
)

// Amount — сумма в сотых долях валюты (например, 45000.50 = 4500050).
type Amount int64

// FromMajor создаёт сумму из десятичного значения с точностью до двух знаков.
func FromMajor(value string) (Amount, error) {
	v := new(big.Rat)
	if _, ok := v.SetString(strings.TrimSpace(value)); !ok {
		return 0, fmt.Errorf("некорректная денежная сумма")
	}
	v.Mul(v, big.NewRat(100, 1))
	if v.Denom().Cmp(big.NewInt(1)) != 0 {
		return 0, fmt.Errorf("денежная сумма должна содержать не более двух знаков")
	}
	if !v.Num().IsInt64() {
		return 0, fmt.Errorf("денежная сумма вне диапазона")
	}
	return Amount(v.Num().Int64()), nil
}

// MustMajor используется для констант и тестовых данных.
func MustMajor(value string) Amount {
	a, err := FromMajor(value)
	if err != nil {
		panic(err)
	}
	return a
}

func (a Amount) String() string {
	sign := ""
	v := int64(a)
	if v < 0 {
		sign = "-"
		v = -v
	}
	return fmt.Sprintf("%s%d.%02d", sign, v/100, v%100)
}

// MarshalJSON сохраняет прежний API: сумма остаётся JSON-числом.
func (a Amount) MarshalJSON() ([]byte, error) { return []byte(a.String()), nil }

func (a *Amount) UnmarshalJSON(data []byte) error {
	var n json.Number
	if err := json.Unmarshal(data, &n); err != nil {
		return fmt.Errorf("денежная сумма должна быть числом")
	}
	v, err := FromMajor(n.String())
	if err != nil {
		return err
	}
	*a = v
	return nil
}

// Scan позволяет pgx читать PostgreSQL NUMERIC без преобразования в float64.
func (a *Amount) Scan(src any) error {
	switch v := src.(type) {
	case string:
		parsed, err := FromMajor(v)
		*a = parsed
		return err
	case []byte:
		parsed, err := FromMajor(string(v))
		*a = parsed
		return err
	default:
		return fmt.Errorf("денежная сумма имеет неподдерживаемый тип %T", src)
	}
}

// Value передаёт сумму в PostgreSQL как точное десятичное значение.
func (a Amount) Value() (driver.Value, error) { return a.String(), nil }
