const quoteAPI = require('../API/quoteAPI');
const JSONLoader = require('../../main/utils/data/JSONLoader');

exports.saveQuote = function saveQuote() {
  it('save quote test', async function saveQuoteTest() {
    const saveRequest = await quoteAPI.saveQuote(
      this.actualQuoteID,
      this.insuranceObjectsId,
      this.countOfObjects,
      this.insuranceType,
    );

    saveRequest.status.should.be.equal(200);
    saveRequest.data.should.be.jsonSchema(JSONLoader.saveRequestResponseSchema)
      .and.containSubset(JSONLoader.templateResponse.saveRequest);

    this.actualQuoteID = saveRequest.data.data.id;
  });
};
