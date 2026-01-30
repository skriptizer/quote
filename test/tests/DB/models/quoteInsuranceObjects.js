const { DataTypes } = require('sequelize');
const { BaseModel } = require('@amanat-qa/utils-backend');

module.exports = (sequelize) => sequelize.define(
  'InsuranceObject',
  {
    ...BaseModel.attributes,

    quote_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
    insurance_object_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
    insurance_object_type: { type: DataTypes.STRING(255), allowNull: false },
    franchise_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: true },
    with_encumbrance: {
      type: DataTypes.TINYINT, allowNull: false, defaultValue: 0, comment: 'Наличие обременения',
    },
  },
  BaseModel.getOptions({ tableName: 'insurance_objects', withSoftDelete: false }),
);
