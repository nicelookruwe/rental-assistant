package money

import (
	"encoding/json"
	"testing"
)

func TestAmountKeepsTwoDecimalPlacesExactly(t *testing.T) {
	a, err := FromMajor("15234.50")
	if err != nil {
		t.Fatal(err)
	}
	if a != Amount(1523450) || a.String() != "15234.50" {
		t.Fatalf("получена сумма %d (%s)", a, a)
	}
}

func TestAmountJSONRoundTrip(t *testing.T) {
	var a Amount
	if err := json.Unmarshal([]byte("45000.25"), &a); err != nil {
		t.Fatal(err)
	}
	b, err := json.Marshal(a)
	if err != nil {
		t.Fatal(err)
	}
	if string(b) != "45000.25" {
		t.Fatalf("JSON = %s, ожидался 45000.25", b)
	}
}

func TestAmountRejectsMoreThanTwoDecimals(t *testing.T) {
	if _, err := FromMajor("10.001"); err == nil {
		t.Fatal("сумма с тремя знаками после запятой принята")
	}
}
