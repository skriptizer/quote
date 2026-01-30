const DataUtilsExtended = require('../../main/utils/data/dataUtilsExtended');
const JSONLoader = require('../../main/utils/data/JSONLoader');
const quoteAPI = require('../API/quoteAPI');
const TWBAPI = require('../API/TWBAPI');

exports.checkQuoteByMapping = function checkQuoteByMapping() {
  it('check quote by mapping', async function checkQuoteByMappingTest() {
    const responseGet = await quoteAPI.getRequest(this.actualQuoteID);

    responseGet.status.should.be.equal(200);
    responseGet.data.should.be.jsonSchema(JSONLoader.getRequestResponseSchema)
      .and.containSubset(JSONLoader.templateResponse.getRequest);

    const quoteRequest = responseGet.data.data;

    const responseTWB = await TWBAPI.getQuotationByNumber(this.parentID);

    responseTWB.status.should.be.equal(200);
    const quoteResponseFromTWB = responseTWB.data;

    quoteResponseFromTWB.root_insured_sum = quoteResponseFromTWB.insured_sum;
    delete quoteResponseFromTWB.insured_sum;

    const mappedData = DataUtilsExtended.mapRequestToOnesGetQuotationByNumber(
      quoteResponseFromTWB,
      quoteRequest,
    );

    quoteResponseFromTWB.should.containSubset(mappedData);

    // Если понадобится в будущем — можно сохранить в контекст:
    this.mappedQuoteData = mappedData;
  });
};
