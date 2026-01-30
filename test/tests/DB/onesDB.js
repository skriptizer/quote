const path = require('path');
const {
  Logger,
  BaseDB,
} = require('@amanat-qa/utils-backend');
const JSONLoader = require('../../main/utils/data/JSONLoader');
const DataUtilsExtended = require('../../main/utils/data/dataUtilsExtended');
const Policy = require('./models/onesPolicies');

require('dotenv').config({ path: path.join(__dirname, '../../../', '.env.test'), override: true });

class OnesDB extends BaseDB {
  constructor() {
    super(process.env.DB_ONES_DATABASE);
    this.Policy = Policy(this.sequelize);
  }

  /* eslint camelcase: ["error", {allow: ["policy_number"]}] */
  async waitStatusCodeUpdate(policy_number) {
    const target = 'status';
    Logger.log('[inf] ▶ wait policy status update');

    while (true) { // eslint-disable-line no-constant-condition
      // eslint-disable-next-line no-await-in-loop
      const record = await this.Policy.findOne({
        where: { policy_number },
        attributes: [target],
        logging: false,
      });

      if (record?.[target] === JSONLoader.dictOnes.policy_status.issued) break;
    }
  }

  async getOnesContent(policy_number) {
    const target = 'request_body';

    const record = await this.Policy.findOne({
      where: { policy_number },
      attributes: [target],
    });

    const onesContent = record?.[target];
    DataUtilsExtended.saveToJSON({ onesContent });
    return onesContent;
  }
}

module.exports = new OnesDB();
