-- 0002_property_name_currency.down.sql

ALTER TABLE properties DROP CONSTRAINT properties_currency_valid;
ALTER TABLE properties DROP COLUMN currency;
ALTER TABLE properties DROP COLUMN name;
