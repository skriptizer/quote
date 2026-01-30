const quoteAPI = require('../API/quoteAPI');
const JSONLoader = require('../../main/utils/data/JSONLoader');

exports.rejectQuote = function rejectQuote() {
  it('reject quote test', async function rejectQuoteTest() {
    const rejectRequest = await quoteAPI.rejectRequest(this.actualQuoteID);

    rejectRequest.status.should.be.equal(200);
    rejectRequest.data.should.be.jsonSchema(JSONLoader.rejectRequestResponseSchema)
      .and.containSubset(JSONLoader.templateResponse.rejectRequest);
  });
};
