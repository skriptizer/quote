const {
  Randomizer,
  TimeUtils,
} = require('@amanat-qa/utils-backend');
const InsuranceParamsGenerator = require('./insuranceParamsGenerator');
const JSONLoader = require('../utils/data/JSONLoader');

class InsuranceObjectsFactory {
  static generateInsuranceObjectsForQuote(insuranceTypeId, countOfObjects, carsArr = []) {
    const insuranceObjects = [];
    const availableCars = [...carsArr];
    switch (true) {
      case insuranceTypeId === JSONLoader.testData.insurance_type_id_kasko:
        for (let i = 0; i < countOfObjects; i += 1) {
          const randomIndex = Randomizer.getRandomInteger(availableCars.length - 1);
          const randomCar = availableCars.splice(randomIndex, 1)[0];

          const insuranceAmount = Randomizer.getRandomInteger(
            JSONLoader.testData.max_insurance_amount_kasko,
            JSONLoader.testData.min_insurance_amount_kasko,
          );

          const tariff = Randomizer.getRandomInteger(
            JSONLoader.testData.max_tariff,
            JSONLoader.testData.min_tariff,
          );
          insuranceObjects.push({
            esbd_id: randomCar.tf_id,
            reg_num: randomCar.reg_num,
            vin: randomCar.vin,
            type_id: randomCar.type_id,
            year: randomCar.year,
            engine_volume: randomCar.engine_volume,
            mark: randomCar.mark,
            model: randomCar.model,
            reg_cert_num: randomCar.reg_cert_num,
            dt_reg_cert: TimeUtils.reformatDateFromYMDToDMY(randomCar.dt_reg_cert),
            region_id: randomCar.region_id,
            country_id: randomCar.country_id,
            big_city_bool: randomCar.big_city_bool,
            insurance_amount: insuranceAmount,
            kolesa_average_sum: Math.round(
              insuranceAmount
                * (1
                    + Randomizer.getRandomInteger(
                      JSONLoader.testData.kolesa_max_percent,
                      JSONLoader.testData.kolesa_min_percent,
                    )
                    / 100),
            ),
            premium: Math.round(tariff * (insuranceAmount / 100)),
            franchise: InsuranceParamsGenerator.getFranchises({ isKasko: true, tariff }),
          });
        }
        break;

      case JSONLoader.testData.insurance_type_id_estate.includes(insuranceTypeId):
        for (let i = 0; i < countOfObjects; i += 1) {
          const insuranceAmount = Randomizer.getRandomInteger(
            JSONLoader.testData.max_insurance_amount_estate,
            JSONLoader.testData.min_insurance_amount_estate,
          );

          const tariff = Randomizer.getRandomInteger(
            JSONLoader.testData.max_tariff,
            JSONLoader.testData.min_tariff,
          );

          insuranceObjects.push({
            category_id: 12,
            movable_estate: Math.random() < 0.5,
            commercial_estate: Math.random() < 0.5,
            year: Randomizer.getRandomInteger(2025, 1980),
            city_id: 1,
            name: Randomizer.getRandomString(true, true, true, true, true, 5, 10),
            address: `${JSONLoader.testData.address}${Randomizer.getRandomInteger(100, 1)}`,
            square_estate: Randomizer.getRandomInteger(500, 10),
            cadastral_number: JSONLoader.testData.cadastral_number,
            insurance_amount: insuranceAmount,
            premium: Math.round(tariff * (insuranceAmount / 100)),
            franchise: InsuranceParamsGenerator.getFranchises({ tariff }),
          });
        }
        break;

      case insuranceTypeId === JSONLoader.testData.insurance_type_id_cargo:
        for (let i = 0; i < countOfObjects; i += 1) {
          const insuranceAmount = Randomizer.getRandomInteger(
            JSONLoader.testData.max_insurance_amount_cargo,
            JSONLoader.testData.min_insurance_amount_cargo,
          );

          const tariff = Randomizer.getRandomInteger(
            JSONLoader.testData.max_tariff,
            JSONLoader.testData.min_tariff,
          );

          insuranceObjects.push({
            category_id: 12,
            transportation_type: 1,
            name: Randomizer.getRandomString(true, true, true, true, true, 10, 50),
            departure_point: Randomizer.getRandomString(true, true, true, true, true, 10, 50),
            transfer_point: Randomizer.getRandomString(true, true, true, true, true, 10, 50),
            destination_point: Randomizer.getRandomString(true, true, true, true, true, 10, 50),
            square_estate: Randomizer.getRandomInteger(500, 10),
            insurance_amount: insuranceAmount,
            premium: Math.round(tariff * (insuranceAmount / 100)),
            franchise: InsuranceParamsGenerator.getFranchises({ tariff }),
          });
        }
        break;

      case JSONLoader.testData.insurance_type_id_GPO.includes(insuranceTypeId):
        for (let i = 0; i < countOfObjects; i += 1) {
          const insuranceAmount = Randomizer.getRandomInteger(
            JSONLoader.testData.max_insurance_amount_GPO,
            JSONLoader.testData.min_insurance_amount_GPO,
          );

          const tariff = Randomizer.getRandomInteger(
            JSONLoader.testData.max_tariff,
            JSONLoader.testData.min_tariff,
          );

          insuranceObjects.push({
            insurance_amount: insuranceAmount,
            premium: Math.round(tariff * (insuranceAmount / 100)),
            franchise: InsuranceParamsGenerator.getFranchises({ tariff }),
          });
        }
        break;

      default:
        throw new Error(`Unknown insuranceTypeId: ${insuranceTypeId}`);
    }

    insuranceObjects.forEach((obj) => {
      // eslint-disable-next-line no-param-reassign
      obj.with_encumbrance = Math.random() < 0.5;
    });

    return insuranceObjects;
  }
}

module.exports = InsuranceObjectsFactory;
