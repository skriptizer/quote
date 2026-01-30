const { Randomizer } = require('@amanat-qa/utils-backend');
const ClientGenerator = require('./clientGenerator');
const InsuranceObjectsFactory = require('./insuranceObjectsFactory');
const InsuranceParamsGenerator = require('./insuranceParamsGenerator');
const JSONLoader = require('../utils/data/JSONLoader');

class CargoGenerator {
  static createRandomCargoRequestStructures(clients, requestTemplate, countOfObjects) {
    const detailingArr = JSONLoader.testData.id_detailing_cargo;
    const salesArr = JSONLoader.testData.id_sales_estate;
    const productIdArr = JSONLoader.testData.product_id_cargo;
    const [status] = JSONLoader.testData.status;
    const timeUomArr = JSONLoader.testData.time_uom;
    const transportingTypeArr = JSONLoader.testData.transporting_type;
    const risksArr = JSONLoader.testData.risks;
    const fundingSourceArr = JSONLoader.testData.funding_source;
    const cargoSafeTypeArr = JSONLoader.testData.cargo_safe_type;
    const params = { ...requestTemplate };
    params.holder = ClientGenerator.createHolderData(clients.holder);
    params.beneficiaries = ClientGenerator.createBeneficiariesData(clients.beneficiaries);
    params.insurance_group_id = JSONLoader.testData.insurance_group_cargo;
    params.restoration_insurance_amount = Math.random() < 0.5;
    params.status = status;
    params.input_objects_type = JSONLoader.testData.object_input;
    params.contract_type_id = JSONLoader.testData.contract_type_id;
    params.id_sales = salesArr[Randomizer.getRandomInteger(salesArr.length - 1)];
    params.id_detailing = detailingArr[Randomizer.getRandomInteger(detailingArr.length - 1)];
    params.insurance_type_id = JSONLoader.testData.insurance_type_id_cargo;
    params.cr_lr_id = Randomizer.getRandomInteger(31, 1);
    params.product_id = productIdArr[Randomizer.getRandomInteger(productIdArr.length - 1)];
    params.risk_ids = JSONLoader.testData.risk_ids_cargo;
    params.validity_period = JSONLoader.testData.validity_period;
    params.insurance_period_unit = Randomizer.getRandomInteger(3, 1);
    params.insurance_period = InsuranceParamsGenerator.getInsurancePeriodByUnit(
      params.insurance_period_unit,
    );
    params.reinsurance_required = false;
    params.manager_id = JSONLoader.testData.manager_id;
    params.agent_id = JSONLoader.testData.agent_id;
    params.agent_commission = Randomizer.getRandomInteger(
      JSONLoader.testData.max_agent_commission,
      JSONLoader.testData.min_agent_commission,
    );
    params.rvd_percent = JSONLoader.testData.rvd_percent;
    params.with_loss_history = JSONLoader.testData.with_loss_history;

    const insuranceObjects = InsuranceObjectsFactory.generateInsuranceObjectsForQuote(
      JSONLoader.testData.insurance_type_id_cargo,
      countOfObjects,
    );
    params.insurance_objects = insuranceObjects;

    params.bonuses = InsuranceParamsGenerator.getBonuses();

    params.questionnaire_answers = {
      cargoer_insured_time: Randomizer.getRandomInteger(30),
      cargoer_insured_time_uom: timeUomArr[Randomizer.getRandomInteger(timeUomArr.length - 1)],
      cargoer_market_time: Randomizer.getRandomInteger(30),
      cargoer_market_time_uom: timeUomArr[Randomizer.getRandomInteger(timeUomArr.length - 1)],
      liability_insurance: Math.random() < 0.5,
      freight_turnover: Randomizer.getRandomInteger(100000000, 100000),
      cargo_count: Randomizer.getRandomInteger(30),
      avg_cargo: Randomizer.getRandomInteger(30),
      avg_cargo_uom: timeUomArr[Randomizer.getRandomInteger(timeUomArr.length - 1)],
      max_cargo_price: JSONLoader.testData.max_insurance_amount_cargo,
      cargo_types: Randomizer.getRandomString(true, true, true, true, true, 5, 30),
      danger_cargo: Math.random() < 0.5,
      transporting_type: transportingTypeArr,
      transport_count: Randomizer.getRandomInteger(200),
      cargo_safe_type: cargoSafeTypeArr[Randomizer.getRandomInteger(cargoSafeTypeArr.length - 1)],
      inkoterms: Randomizer.getRandomString(true, true, true, true, true, 5, 30),
      risks: risksArr[Randomizer.getRandomInteger(risksArr.length - 1)],
      risks_desc: Randomizer.getRandomString(true, true, true, true, true, 5, 30),
      funding_source: fundingSourceArr[Randomizer.getRandomInteger(fundingSourceArr.length - 1)],
      funding_source_desc: Randomizer.getRandomString(true, true, true, true, true, 5, 30),
      gos_buy: Math.random() < 0.5,
      gos_company: Math.random() < 0.5,
      gos_percent: Randomizer.getRandomFloat(0.0, 30.0),
    };

    return { params, countOfObjects };
  }

  static createRandomCargoRevisionStructures(insuranceObjectsId, requestTemplate, countOfObjects) {
    const productIdArr = JSONLoader.testData.product_id_cargo;
    const params = { ...requestTemplate };
    const detailingArr = JSONLoader.testData.id_detailing_cargo;
    const salesArr = JSONLoader.testData.id_sales_cargo;
    const insuranceAmount = Randomizer.getRandomInteger(
      JSONLoader.testData.max_insurance_amount_cargo,
      JSONLoader.testData.min_insurance_amount_cargo,
    );
    params.insurance_group_id = JSONLoader.testData.insurance_group_cargo;
    params.product_id = productIdArr[Randomizer.getRandomInteger(productIdArr.length - 1)];
    params.risk_ids = JSONLoader.testData.risk_ids_cargo;
    params.validity_period = JSONLoader.testData.validity_period;
    params.insurance_period_unit = Randomizer.getRandomInteger(3, 1);
    params.insurance_period = InsuranceParamsGenerator.getInsurancePeriodByUnit(
      params.insurance_period_unit,
    );
    params.reinsurance_required = false;
    params.agent_commission = Randomizer.getRandomInteger(40, 1);
    params.input_objects_type = JSONLoader.testData.object_input;
    params.input_objects_type = JSONLoader.testData.object_input;
    params.id_sales = salesArr[Randomizer.getRandomInteger(salesArr.length - 1)];
    params.id_detailing = detailingArr[Randomizer.getRandomInteger(detailingArr.length - 1)];
    params.insurance_type_id = JSONLoader.testData.insurance_type_id_cargo;
    params.restoration_insurance_amount = Math.random() < 0.5;
    params.rvd_percent = JSONLoader.testData.rvd_percent;
    params.with_loss_history = JSONLoader.testData.with_loss_history;
    const insuranceObjects = [];

    for (let i = 0; i < countOfObjects; i += 1) {
      insuranceObjects.push({
        id: insuranceObjectsId[i],
        insurance_amount: insuranceAmount,
        franchise: InsuranceParamsGenerator.getFranchises(),
      });
    }

    insuranceObjects.forEach((obj) => {
      // eslint-disable-next-line no-param-reassign
      obj.with_encumbrance = Math.random() < 0.5;
    });

    params.insurance_objects = insuranceObjects;

    params.bonuses = InsuranceParamsGenerator.getBonuses();

    return params;
  }
}

module.exports = CargoGenerator;
