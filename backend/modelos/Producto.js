const { DataTypes } = require('sequelize');
const sequelize = require('../conexion/db');

const Producto = sequelize.define('producto', {
  partNumber: {
    type: DataTypes.STRING,
    primaryKey: true,
    field: 'partNumber'
  },
  productType: {
    type: DataTypes.STRING,
    field: 'productType'
  },
  categoryCode: {
    type: DataTypes.STRING,
    field: 'category_code'
  },
  brandCode: {
    type: DataTypes.STRING,
    field: 'brand_code'
  },
  familyCode: {
    type: DataTypes.STRING,
    field: 'family_code'
  },
  lineCode: {
    type: DataTypes.STRING,
    field: 'line_code'
  },
  productSegmentCode: {
    type: DataTypes.STRING,
    field: 'productSegment_code'
  },
  status: {
    type: DataTypes.STRING,
    field: 'status'
  },
  value: {
    type: DataTypes.FLOAT,
    field: 'value'
  },
  valueCurrency: {
    type: DataTypes.STRING,
    field: 'valueCurrency'
  },
  defaultQuantityUnits: {
    type: DataTypes.STRING,
    field: 'defaultQuantityUnits'
  },
  name: {
    type: DataTypes.STRING,
    field: 'name'
  },
  description: {
    type: DataTypes.STRING,
    field: 'description'
  },
  plannerCode: {
    type: DataTypes.STRING,
    field: 'plannerCode'
  },
  sourceLink: {
    type: DataTypes.STRING,
    field: 'sourceLink'
  }
}, {
  tableName: 'product',
  timestamps: false
});

module.exports = Producto;
