const JSONLoader = require('../../main/utils/data/JSONLoader');
const quoteAPI = require('../API/quoteAPI');

exports.calculationPremium = function calculationPremium() {
  /* eslint-disable-next-line prefer-arrow-callback */
  it('calculation premium test', async function calculationPremiumTest() {
    const response = await quoteAPI.calculatePremium();
    response.status.should.be.equal(200);
    response.data.should.be.jsonSchema(JSONLoader.calculatePremiumResponseSchema)
      .and.containSubset(JSONLoader.templateResponse.calculatePremium);
  });
};
