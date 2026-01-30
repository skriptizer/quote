/* eslint-disable no-restricted-syntax, no-await-in-loop */
const quoteAPI = require('../API/quoteAPI');
const JSONLoader = require('../../main/utils/data/JSONLoader');
const ClientGenerator = require('../../main/generators/clientGenerator');

exports.createQuote = function createQuote({ countOfObjects = 1, insuranceType = 'kasko' }) {
  it('create quote test', async function createQuoteTest() {
    const clients = ClientGenerator.getRandomClients(JSONLoader.testClients);
    const { holder, beneficiaries } = clients;

    if (JSONLoader.configData.resetClients) {
      const allClients = [holder, ...beneficiaries];

      for (const client of allClients) {
        await ClientGenerator.resetClient(client);
      }
    }

    const { response, params } = await quoteAPI.createRequest(
      countOfObjects,
      insuranceType,
      clients,
    );

    response.status.should.be.equal(200);
    response.data.should.containSubset(JSONLoader.templateResponse.createRequest);
    response.data.should.be.jsonSchema(JSONLoader.createRequestResponseSchema);

    /* eslint-disable no-param-reassign */
    this.params = params;
    this.actualQuoteID = response.data.data.id;
    this.parentID = response.data.data.parent_id;
    this.countOfObjects = countOfObjects;
    this.insuranceType = insuranceType;
    this.countOfBeneficiaries = clients.beneficiaries.length;
  });
};
