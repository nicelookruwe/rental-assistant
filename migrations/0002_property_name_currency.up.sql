-- 0002_property_name_currency.up.sql — название и валюта аренды у квартиры.

ALTER TABLE properties ADD COLUMN name TEXT NOT NULL DEFAULT '';
ALTER TABLE properties ADD COLUMN currency TEXT NOT NULL DEFAULT 'RUB';
ALTER TABLE properties ADD CONSTRAINT properties_currency_valid
    CHECK (currency IN ('RUB', 'USD', 'EUR'));
