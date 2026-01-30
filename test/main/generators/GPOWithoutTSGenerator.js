const { Randomizer } = require('@amanat-qa/utils-backend');
const ClientGenerator = require('./clientGenerator');
const InsuranceObjectsFactory = require('./insuranceObjectsFactory');
const InsuranceParamsGenerator = require('./insuranceParamsGenerator');
const JSONLoader = require('../utils/data/JSONLoader');

class GPOGenerator {
  static createRandomGPORequestStructures(clients, requestTemplate, countOfObjects) {
    const detailingArr = JSONLoader.testData.id_detailing_GPO;
    const salesArr = JSONLoader.testData.id_sales_GPO;
    const insuranceTypeIdArr = JSONLoader.testData.insurance_type_id_GPO;
    const productIdArr = JSONLoader.testData.product_id_GPO;
    const insuranceTypeId = JSONLoader.testData.insurance_type_id_GPO[
      Randomizer.getRandomInteger(JSONLoader.testData.insurance_type_id_GPO.length - 1)
    ];
    const [status] = JSONLoader.testData.status;
    const params = { ...requestTemplate };
    params.holder = ClientGenerator.createHolderData(clients.holder);
    params.beneficiaries = ClientGenerator.createBeneficiariesData(clients.beneficiaries);
    params.insurance_group_id = JSONLoader.testData.insurance_group_GPO;
    params.restoration_insurance_amount = Math.random() < 0.5;
    params.status = status;
    params.input_objects_type = JSONLoader.testData.object_input;
    params.contract_type_id = JSONLoader.testData.contract_type_id;
    params.id_sales = salesArr[Randomizer.getRandomInteger(salesArr.length - 1)];
    params.id_detailing = detailingArr[Randomizer.getRandomInteger(detailingArr.length - 1)];
    params.insurance_type_id = insuranceTypeIdArr[
      Randomizer.getRandomInteger(insuranceTypeIdArr.length - 1)
    ];
    params.cr_lr_id = Randomizer.getRandomInteger(31, 1);
    params.product_id = productIdArr[Randomizer.getRandomInteger(productIdArr.length - 1)];
    params.risk_ids = JSONLoader.testData.risk_ids_GPO;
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
      insuranceTypeId,
      countOfObjects,
    );
    params.insurance_objects = insuranceObjects;

    params.bonuses = InsuranceParamsGenerator.getBonuses();

    return { params, countOfObjects };
  }

  static createRandomGPORevisionStructures(insuranceObjectsId, requestTemplate, countOfObjects) {
    const productIdArr = JSONLoader.testData.product_id_GPO;
    const params = { ...requestTemplate };
    const detailingArr = JSONLoader.testData.id_detailing_GPO;
    const salesArr = JSONLoader.testData.id_sales_GPO;
    const insuranceAmount = Randomizer.getRandomInteger(
      JSONLoader.testData.max_insurance_amount_GPO,
      JSONLoader.testData.min_insurance_amount_GPO,
    );
    const insuranceTypeId = JSONLoader.testData.insurance_type_id_GPO[
      Randomizer.getRandomInteger(JSONLoader.testData.insurance_type_id_GPO.length - 1)
    ];
    params.insurance_group_id = JSONLoader.testData.insurance_group_GPO;
    params.product_id = productIdArr[Randomizer.getRandomInteger(productIdArr.length - 1)];
    params.risk_ids = JSONLoader.testData.risk_ids_GPO;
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
    params.insurance_type_id = insuranceTypeId;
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

module.exports = GPOGenerator;
