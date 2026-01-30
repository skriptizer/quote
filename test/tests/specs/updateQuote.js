const quoteAPI = require('../API/quoteAPI');
const JSONLoader = require('../../main/utils/data/JSONLoader');
const quoteDB = require('../DB/quoteDB');

exports.updateQuote = function updateQuote() {
  it('update quote test', async function updateQuoteTest() {
    const responseUpdate = await quoteAPI.updateQuote(this.actualQuoteID, this.params);

    responseUpdate.status.should.be.equal(200);
    responseUpdate.data.should.be.jsonSchema(JSONLoader.updateRequestResponseSchema)
      .and.containSubset(JSONLoader.templateResponse.updateRequest);

    this.actualQuoteID = responseUpdate.data.data.id;

    const insuranceObjectsId = await quoteDB.getInsuranceObjectsId(this.actualQuoteID);

    this.insuranceObjectsId = insuranceObjectsId;
  });
};
