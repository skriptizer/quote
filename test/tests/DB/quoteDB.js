const path = require('path');
const {
  Logger,
  BaseDB,
} = require('@amanat-qa/utils-backend');
const JSONLoader = require('../../main/utils/data/JSONLoader');
const InsuranceObject = require('./models/quoteInsuranceObjects');
const Quote = require('./models/quoteQuotes');
require('dotenv').config({ path: path.join(__dirname, '../../../', '.env.test'), override: true });

class QuoteDB extends BaseDB {
  constructor() {
    super(process.env.DB_QUOTE_DATABASE);
    this.InsuranceObject = InsuranceObject(this.sequelize);
    this.Quote = Quote(this.sequelize);
  }

  async getQuoteData(quoteNumber) {
    const quoteData = await this.Quote.findAll({
      where: { parent_id: quoteNumber },
      raw: true,
    });
    return quoteData;
  }

  async waitQuoteIsSetToOnes(quoteNumber) {
    const target = 'is_set_to_ones';
    Logger.log('[inf] ▶ wait quote is set to ones status');

    while (true) { // eslint-disable-line no-constant-condition
      // eslint-disable-next-line no-await-in-loop
      const record = await this.Quote.findOne({
        where: { id: quoteNumber },
        attributes: [target],
        logging: false,
      });
      if (record?.[target] === JSONLoader.dictOnes.quote_is_set_to_ones.true) break;
    }
  }

  async getInsuranceObjectsId(quoteId) {
    const insuranceObjects = await this.InsuranceObject.findAll({
      where: { quote_id: quoteId },
      attributes: ['id'],
      raw: true,
    });

    return insuranceObjects.map((row) => row.id);
  }
}

module.exports = new QuoteDB();
