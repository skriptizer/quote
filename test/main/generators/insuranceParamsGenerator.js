const { Randomizer } = require('@amanat-qa/utils-backend');
const JSONLoader = require('../utils/data/JSONLoader');

class InsuranceParamsGenerator {
  static getInsurancePeriodByUnit(insurancePeriodUnit) {
    switch (insurancePeriodUnit) {
      case 1:
        return Randomizer.getRandomInteger(JSONLoader.testData.insurance_period_limit[2], 1);
      case 2:
        return Randomizer.getRandomInteger(JSONLoader.testData.insurance_period_limit[1], 1);
      default:
        return Randomizer.getRandomInteger(JSONLoader.testData.insurance_period_limit[0], 1);
    }
  }

  static getAmortization(insurancePaymentConditionId) {
    if (insurancePaymentConditionId === 3 || insurancePaymentConditionId === 5) {
      return Randomizer.getRandomInteger(1, 0);
    }
    return 0;
  }

  static getBonuses() {
    const bonuses = {
      income_bonus_type: Randomizer.getRandomInteger(1, 0),
      has_project_bonus: Math.random() < 0.5,
      project_bonus: Randomizer.getRandomInteger(100, 0),
      max_manager_bonus: Randomizer.getRandomInteger(100, 0),
      max_command_bonus: Randomizer.getRandomInteger(100, 0),
      max_regional_bonus: Randomizer.getRandomInteger(100, 0),
      manager_bonuses: [
        {
          client_id: JSONLoader.testData.manager_id,
          manager_share: JSONLoader.testData.manager_share,
          premium_share: JSONLoader.testData.premium_share,
          command_share: JSONLoader.testData.command_share,
        },
      ],
    };

    return bonuses;
  }

  static getFranchises({ isKasko = false, tariff = null } = {}) {
    const insurancetTerritoryIdArr = JSONLoader.testData.insurance_territory_id;
    const insurancePaymentConditionIdArr = JSONLoader.testData.insurance_payment_condition_id;
    const randominsurancePaymentConditionId = Randomizer.getRandomInteger(
      insurancePaymentConditionIdArr.length - 1,
      1,
    );
    const franchise = {
      loss_percent: Randomizer.getRandomInteger(
        JSONLoader.testData.max_franchise_loss_percent,
        JSONLoader.testData.min_franchise_loss_percent,
      ),
      min_loss: Randomizer.getRandomInteger(JSONLoader.testData.min_franchise_loss_amount),
      max_loss: Randomizer.getRandomInteger(
        JSONLoader.testData.max_franchise_loss_amount,
        JSONLoader.testData.min_franchise_loss_amount,
      ),
      damage_percent: Randomizer.getRandomInteger(
        JSONLoader.testData.max_franchise_damage_percent,
        JSONLoader.testData.min_franchise_damage_percent,
      ),
      min_damage: Randomizer.getRandomInteger(JSONLoader.testData.min_franchise_damage_amount),
      max_damage: Randomizer.getRandomInteger(
        JSONLoader.testData.max_franchise_damage_amount,
        JSONLoader.testData.min_franchise_damage_amount,
      ),
      tariff: tariff ?? Randomizer.getRandomInteger(
        JSONLoader.testData.min_tariff,
        JSONLoader.testData.max_tariff,
      ),
      insurance_territories: insurancetTerritoryIdArr,
    };
    if (isKasko) {
      franchise.cost_type_id = Randomizer.getRandomInteger(3, 1);
      franchise.insurance_payment_condition_id = randominsurancePaymentConditionId;
      franchise.insurance_territory_id = 10;
    }
    return franchise;
  }
}

module.exports = InsuranceParamsGenerator;
