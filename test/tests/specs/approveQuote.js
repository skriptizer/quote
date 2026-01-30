const quoteAPI = require('../API/quoteAPI');
const JSONLoader = require('../../main/utils/data/JSONLoader');
const quoteDB = require('../DB/quoteDB');

exports.approveQuote = function approveQuote() {
  it('approve quote test', async function approveQuoteTest() {
    const approveRequest = await quoteAPI.approveRequest(this.actualQuoteID);
    approveRequest.status.should.be.equal(200);
    approveRequest.data.should.be.jsonSchema(JSONLoader.approveRequestResponseSchema)
      .and.containSubset(JSONLoader.templateResponse.approveRequest);
    const quoteAfterApproveID = approveRequest.data.data.id;
    await quoteDB.waitQuoteIsSetToOnes(quoteAfterApproveID);
  });
};
