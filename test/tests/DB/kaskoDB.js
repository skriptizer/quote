const path = require('path');
const {
  Logger,
  BaseDB,
} = require('@amanat-qa/utils-backend');
const Client = require('./models/kaskoClients');
const Policy = require('./models/kaskoPolicies');
const PolicyCar = require('./models/kaskoPolicyCars');

require('dotenv').config({ path: path.join(__dirname, '../../../', '.env.test'), override: true });

class KaskoDB extends BaseDB {
  constructor() {
    super(process.env.DB_KASKO_DATABASE);
    this.Client = Client(this.sequelize);
    this.Policy = Policy(this.sequelize);
    this.PolicyCar = PolicyCar(this.sequelize);
  }

  async waitSyncQuoteAsPolicy(quoteNumber) {
    Logger.log('[inf] ▶ wait sync quote as policy');
    const target = 'quote_number';
    while (true) { // eslint-disable-line no-constant-condition
      // eslint-disable-next-line no-await-in-loop
      const kaskoStatus = await this.Policy.findOne({
        where: { quote_number: quoteNumber },
        attributes: [target],
        logging: false,
      });
      if (kaskoStatus) break;
    }
  }

  async getPolicyId(quoteNumber) {
    const policyId = await this.Policy.findOne({
      where: { quote_number: quoteNumber },
      attributes: ['id'],
    });
    return policyId?.id;
  }

  async getCarsData(policyId) {
    const carsData = await this.PolicyCar.findAll({
      where: { policy_id: policyId },
      raw: true,
    });
    return carsData;
  }

  async getBeneficiaryData(policyId) {
    const beneficiaryData = await this.Policy.findOne({
      where: { id: policyId },
      attributes: ['beneficiary'],
      raw: true,
    });
    return beneficiaryData;
  }

  async getHolderData(policyId) {
    const holderData = await this.Client.findAll({
      where: { policy_id: policyId },
      raw: true,
    });
    return holderData;
  }

  async getPremium(policyId) {
    const record = await this.Policy.findOne({
      where: { id: policyId },
      attributes: ['premium'],
      raw: true,
    });
    return record?.premium;
  }
}

module.exports = new KaskoDB();
