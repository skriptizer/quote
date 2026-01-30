const quoteAPI = require('../API/quoteAPI');
const JSONLoader = require('../../main/utils/data/JSONLoader');

exports.getRequest = function getRequest() {
  it('get request test', async function getRequestTest() {
    const responseGet = await quoteAPI.getRequest(this.actualQuoteID);
    responseGet.status.should.be.equal(200);
    responseGet.data.should.be.jsonSchema(JSONLoader.getRequestResponseSchema)
      .and.containSubset(JSONLoader.templateResponse.getRequest);
  });
};
