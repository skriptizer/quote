const quoteAPI = require('../API/quoteAPI');
const JSONLoader = require('../../main/utils/data/JSONLoader');

exports.reviewQuote = function reviewQuote() {
  it('review quote test', async function reviewQuoteTest() {
    const responseUpdate = await quoteAPI.reviewQuote(this.actualQuoteID);

    responseUpdate.status.should.be.equal(200);
    responseUpdate.data.should.be.jsonSchema(JSONLoader.reviewRequestResponseSchema)
      .and.containSubset(JSONLoader.templateResponse.reviewRequest);
  });
};
