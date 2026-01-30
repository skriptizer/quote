const KaskoGenerator = require('./kaskoGenerator');
const EstateGenerator = require('./estateGenerator');
const CargoGenerator = require('./cargoGenerator');
const GPOWithoutTSGenerator = require('./GPOWithoutTSGenerator');

class SaveGenerator {
  static createRandomSaveStructures(insuranceType, ...args) {
    const methodMap = {
      kasko: KaskoGenerator.createRandomKaskoRevisionStructures,
      estate: EstateGenerator.createRandomEstateRevisionStructures,
      cargo: CargoGenerator.createRandomCargoRevisionStructures,
      GPO: GPOWithoutTSGenerator.createRandomGPORevisionStructures,
    };

    const method = methodMap[insuranceType];

    return method.call(this, ...args);
  }
}

module.exports = SaveGenerator;
