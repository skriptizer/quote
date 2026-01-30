const {
  Randomizer,
  TimeUtils,
} = require('@amanat-qa/utils-backend');
const ClientGenerator = require('./clientGenerator');
const InsuranceObjectsFactory = require('./insuranceObjectsFactory');
const InsuranceParamsGenerator = require('./insuranceParamsGenerator');
const JSONLoader = require('../utils/data/JSONLoader');

class KaskoGenerator {
  static generateSetPolicyAsQuoteRequest(requestData) {
    const params = { ...requestData };
    const randomInterval = Math.floor(Math.random() * 31 + 1);
    const datesInterval = TimeUtils.getDatesInterval(
      randomInterval,
      'days',
      {
        reversInterval: true,
        startNextDay: false,
      },
    );
    const inspectionAbsenceReasonIdArr = JSONLoader.testData.inspection_absence_reason_id;
    params.insurance_start_date = TimeUtils.reformatDateFromYMDToDMY(datesInterval.startDate);
    params.inspection_required = false;
    params.payment_plan_id = Randomizer.getRandomInteger(5, 1);
    params.inspection_absence_reason_id = inspectionAbsenceReasonIdArr[
      Randomizer.getRandomInteger(inspectionAbsenceReasonIdArr.length - 1)
    ];
    params.signatory_holder = {
      full_name: JSONLoader.testData.signatorys_holder_full_name,
      attorney_number: JSONLoader.testData.signatorys_holder_attorney_number,
      issued_at: JSONLoader.testData.signatorys_holder_issued_at,
    };
    params.signatory_insurer = {
      full_name: JSONLoader.testData.signatorys_insurer_full_name,
      attorney_number: JSONLoader.testData.signatorys_insurer_attorney_number,
      issued_at: JSONLoader.testData.signatorys_insurer_issued_at,
    };
    return params;
  }

  static createRandomKaskoRequestStructures(clients, requestTemplate, countOfObjects) {
    const carsArr = JSONLoader.testCars;
    const detailingArr = JSONLoader.testData.id_detailing_kasko;
    const salesArr = JSONLoader.testData.id_sales_kasko;
    const productIdArr = JSONLoader.testData.product_id_kasko;
    const insurancePaymentConditionIdArr = JSONLoader.testData.insurance_payment_condition_id;
    const randominsurancePaymentConditionId = Randomizer.getRandomInteger(
      insurancePaymentConditionIdArr.length - 1,
      1,
    );
    const [status] = JSONLoader.testData.status;
    const params = { ...requestTemplate };
    const transport = Math.random() < 0.5;
    params.holder = ClientGenerator.createHolderData(clients.holder);
    params.beneficiaries = ClientGenerator.createBeneficiariesData(clients.beneficiaries);
    params.insurance_group_id = JSONLoader.testData.insurance_group_TF;
    params.restoration_insurance_amount = Math.random() < 0.5;
    params.status = status;
    params.input_objects_type = JSONLoader.testData.object_input;
    params.with_amortization = InsuranceParamsGenerator.getAmortization(
      randominsurancePaymentConditionId,
    );
    params.contract_type_id = JSONLoader.testData.contract_type_id;
    params.id_sales = salesArr[Randomizer.getRandomInteger(salesArr.length - 1)];
    params.id_detailing = detailingArr[Randomizer.getRandomInteger(detailingArr.length - 1)];
    params.insurance_type_id = JSONLoader.testData.insurance_type_id_kasko;
    params.cr_lr_id = Randomizer.getRandomInteger(31, 1);
    params.product_id = productIdArr[Randomizer.getRandomInteger(productIdArr.length - 1)];
    params.risk_ids = JSONLoader.testData.risk_ids_kasko;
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

    const availableCars = [...carsArr];
    let insuranceObjects = InsuranceObjectsFactory.generateInsuranceObjectsForQuote(
      JSONLoader.testData.insurance_type_id_kasko,
      countOfObjects,
      availableCars,
    );
    insuranceObjects = insuranceObjects.map((item) => ({
      ...item,
      franchise: {
        ...item.franchise,
        insurance_payment_condition_id: randominsurancePaymentConditionId,
      },
    }));

    params.bonuses = InsuranceParamsGenerator.getBonuses();

    params.insurance_objects = insuranceObjects;

    params.questionnaire_answers = {
      used_in_restricted_airport_area: false,
      airport_commercial_transport: false,
      commercial_goods_transport: false,
      military_or_police_vehicles: false,
      nuclear_use: false,
      emergency_services_vehicles: transport,
      chemical_transport: transport,
      liquid_gas_transport: transport,
      explosive_transport: transport,
      leased_out: Math.random() < 0.5,
      other_insurance: Math.random() < 0.5,
      other_risk_factors: Randomizer.getRandomString(true, true, true, true, true, 5, 30),
      other_usage_purposes: Randomizer.getRandomString(true, true, true, true, true, 5, 30),
      racing_use: Math.random() < 0.5,
      usage_purpose: Randomizer.getRandomInteger(2, 1),
      used_as_taxi_or_bus: Math.random() < 0.5,
    };

    return { params, countOfObjects };
  }

  static createRandomRequestStructuresFromFile(clients, requestTemplate, fileData) {
    const detailingArr = JSONLoader.testData.id_detailing_kasko;
    const salesArr = JSONLoader.testData.id_sales_kasko;
    const productIdArr = JSONLoader.testData.product_id_kasko;
    const insurancePaymentConditionIdArr = JSONLoader.testData.insurance_payment_condition_id;
    const randominsurancePaymentConditionId = Randomizer.getRandomInteger(
      insurancePaymentConditionIdArr.length - 1,
      1,
    );
    const [status] = JSONLoader.testData.status;
    const params = { ...requestTemplate };
    params.holder = ClientGenerator.createHolderData(clients.holder);
    params.beneficiary = ClientGenerator.createHolderData(clients.beneficiary, true);
    params.insurance_group_id = JSONLoader.testData.insurance_group_TF;
    params.restoration_insurance_amount = Math.random() < 0.5;
    params.status = status;
    params.input_objects_type = JSONLoader.testData.input_from_file;
    params.with_amortization = InsuranceParamsGenerator.getAmortization(
      randominsurancePaymentConditionId,
    );
    params.contract_type_id = JSONLoader.testData.contract_type_id;
    params.id_sales = salesArr[Randomizer.getRandomInteger(salesArr.length - 1)];
    params.id_detailing = detailingArr[Randomizer.getRandomInteger(detailingArr.length - 1)];
    params.insurance_type_id = JSONLoader.testData.insurance_type_id_kasko;
    params.cr_lr_id = Randomizer.getRandomInteger(31, 1);
    params.product_id = productIdArr[Randomizer.getRandomInteger(productIdArr.length - 1)];
    params.risk_ids = JSONLoader.testData.risk_ids_kasko;
    params.validity_period = JSONLoader.testData.validity_period;
    params.insurance_period_unit = Randomizer.getRandomInteger(3, 1);
    params.insurance_period = InsuranceParamsGenerator.getInsurancePeriodByUnit(
      params.insurance_period_unit,
    );
    params.reinsurance_required = false;
    params.manager_id = JSONLoader.testData.manager_id;
    params.agent_id = JSONLoader.testData.agent_id;
    params.agent_commission = Randomizer.getRandomInteger(40, 1);
    params.rvd_percent = JSONLoader.testData.rvd_percent;
    params.with_loss_history = JSONLoader.testData.with_loss_history;
    const insuranceObjects = [];

    for (let i = 0; i < fileData.length; i += 1) {
      insuranceObjects.push({
        esbd_id: fileData[i].esbd_id,
        reg_num: fileData[i].reg_num,
        vin: fileData[i].vin,
        type_id: fileData[i].type_id,
        year: fileData[i].year,
        engine_volume: fileData[i].engine_volume,
        mark: fileData[i].mark,
        model: fileData[i].model,
        reg_cert_num: fileData[i].reg_cert_num,
        dt_reg_cert: fileData[i].dt_reg_cert,
        region_id: fileData[i].region_id,
        country_id: JSONLoader.testData.country_id,
        big_city_bool: fileData[i].big_city_bool,
        insurance_amount: fileData[i].insurance_amount,
        kolesa_average_sum: fileData[i].kolesa_avg_sum,
        premium: fileData[i].premium,
        franchise: {
          loss_percent: fileData[i].franchise.loss_percent,
          min_loss: fileData[i].franchise.min_loss,
          max_loss: fileData[i].franchise.max_loss,
          damage_percent: fileData[i].franchise.damage_percent,
          min_damage: fileData[i].franchise.min_damage,
          max_damage: fileData[i].franchise.max_damage,
          tariff: fileData[i].tariff,
          insurance_territories: fileData[i].insurance_territories,
          insurance_payment_condition_id: fileData[i].insurance_payment_condition_id,
          cost_type_id: fileData[i].cost_type_id,
        },
      });
    }

    params.insurance_objects = insuranceObjects;

    params.questionnaire_answers = {
      airport_commercial_transport: Math.random() < 0.5,
      chemical_transport: Math.random() < 0.5,
      emergency_services_vehicles: Math.random() < 0.5,
      commercial_goods_transport: Math.random() < 0.5,
      explosive_transport: Math.random() < 0.5,
      leased_out: Math.random() < 0.5,
      liquid_gas_transport: Math.random() < 0.5,
      military_or_police_vehicles: Math.random() < 0.5,
      nuclear_use: Math.random() < 0.5,
      other_insurance: Math.random() < 0.5,
      other_risk_factors: Randomizer.getRandomString(true, true, true, true, true, 5, 30),
      other_usage_purposes: Randomizer.getRandomString(true, true, true, true, true, 5, 30),
      racing_use: Math.random() < 0.5,
      usage_purpose: Randomizer.getRandomInteger(2, 1),
      used_as_taxi_or_bus: Math.random() < 0.5,
      used_in_restricted_airport_area: Math.random() < 0.5,
    };
    return params;
  }

  static createRandomKaskoRevisionStructures(insuranceObjectsId, requestTemplate, countOfObjects) {
    const productIdArr = JSONLoader.testData.product_id_kasko;
    const params = { ...requestTemplate };
    const detailingArr = JSONLoader.testData.id_detailing_kasko;
    const salesArr = JSONLoader.testData.id_sales_kasko;
    const insuranceAmount = Randomizer.getRandomInteger(
      JSONLoader.testData.max_insurance_amount_kasko,
      JSONLoader.testData.min_insurance_amount_kasko,
    );
    params.insurance_group_id = JSONLoader.testData.insurance_group_TF;
    params.product_id = productIdArr[Randomizer.getRandomInteger(productIdArr.length - 1)];
    params.risk_ids = JSONLoader.testData.risk_ids_kasko;
    params.validity_period = JSONLoader.testData.validity_period;
    params.insurance_period_unit = Randomizer.getRandomInteger(3, 1);
    params.insurance_period = InsuranceParamsGenerator.getInsurancePeriodByUnit(
      params.insurance_period_unit,
    );
    params.input_objects_type = JSONLoader.testData.object_input;
    params.id_sales = salesArr[Randomizer.getRandomInteger(salesArr.length - 1)];
    params.id_detailing = detailingArr[Randomizer.getRandomInteger(detailingArr.length - 1)];
    params.insurance_type_id = JSONLoader.testData.insurance_type_id_kasko;
    params.restoration_insurance_amount = Math.random() < 0.5;
    params.reinsurance_required = false;
    params.agent_commission = Randomizer.getRandomInteger(40, 1);
    params.rvd_percent = JSONLoader.testData.rvd_percent;
    params.with_loss_history = JSONLoader.testData.with_loss_history;
    const insuranceObjects = [];

    for (let i = 0; i < countOfObjects; i += 1) {
      insuranceObjects.push({
        id: insuranceObjectsId[i],
        insurance_amount: insuranceAmount,
        franchise: InsuranceParamsGenerator.getFranchises({ isKasko: true }),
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

module.exports = KaskoGenerator;
