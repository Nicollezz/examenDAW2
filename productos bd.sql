CREATE DATABASE IF NOT EXISTS empresa_agregaciones;
USE empresa_agregaciones;

CREATE TABLE IF NOT EXISTS productos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    partNumber VARCHAR(25) NOT NULL UNIQUE,
    productType VARCHAR(20) NOT NULL,
    category_code VARCHAR(60) NOT NULL,
    brand_code VARCHAR(60) NULL,
    family_code VARCHAR(60) NULL,
    line_code VARCHAR(60) NULL,
    productSegment_code VARCHAR(60) NULL,
    status VARCHAR(20) NOT NULL,
    value DECIMAL(10, 2) NOT NULL,
    valueCurrency VARCHAR(15) NOT NULL,
    defaultQuantityUnits VARCHAR(15) NOT NULL,
    name VARCHAR(120) NOT NULL,
    description VARCHAR(200) NOT NULL,
    plannerCode VARCHAR(40) NOT NULL,
    sourceLink VARCHAR(150) NOT NULL
);


