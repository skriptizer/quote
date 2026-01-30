const quoteAPI = require('../API/quoteAPI');
const JSONLoader = require('../../main/utils/data/JSONLoader');

exports.revisionQuote = function revisionQuote() {
  it('revision quote test', async function revisionQuoteTest() {
    const setRevisionRequest = await quoteAPI.setRevisionRequest(this.actualQuoteID);

    setRevisionRequest.status.should.be.equal(200);
    setRevisionRequest.data.should.be.jsonSchema(JSONLoader.revisionRequestResponseSchema)
      .and.containSubset(JSONLoader.templateResponse.setRevisionRequest);

    this.actualQuoteID = setRevisionRequest.data.data.id;
  });
};
