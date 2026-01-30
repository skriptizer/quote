const moment = require('moment');
const JSONLoader = require('../../main/utils/data/JSONLoader');
const kaskoAPI = require('../API/kaskoAPI');
const onesAPI = require('../API/onesAPI');
const TWBAPI = require('../API/TWBAPI');
const onesDB = require('../DB/onesDB');
const kaskoDB = require('../DB/kaskoDB');

exports.setPolicyAsQuote = function setPolicyAsQuote() {
  it('set policy as quote', async function setPolicyAsQuoteTest() {
    const today = moment().format(JSONLoader.testData.datesFormatReport);

    const setPolicyTWB = async (policyNumber) => {
      if (JSONLoader.configData.setPolicyWaitingTWB) {
        const response = await TWBAPI.startSetPolicyWaiting();
        response.status.should.be.equal(200);
        response.data.should.containSubset(JSONLoader.templateResponse.startSetPolicyWaiting);
        return;
      }

      const onesContent = await onesDB.getOnesContent(policyNumber);
      const response = await TWBAPI.setPolicy(onesContent);

      response.status.should.be.equal(200);
      response.data.should.containSubset(JSONLoader.templateResponse.setPolicyTWB);
      response.data.message
        .should.be.equal(`Договор №${policyNumber} от ${today} успешно создан!`);
    };

    const getIssuedPolicy = async (policyNumber) => {
      const getPolicyResponse = JSONLoader.configData.getPolicyTWB
        ? await TWBAPI.getPolicy(policyNumber)
        : await onesAPI.getPolicy(policyNumber);

      getPolicyResponse.status.should.be.equal(200);
      getPolicyResponse.data.contracts[0].policy_status
        .should.be.equal(JSONLoader.dictOnes.policy_status.issued);

      return getPolicyResponse;
    };

    if (this.countOfBeneficiaries === 1) {
      await kaskoDB.waitSyncQuoteAsPolicy(this.parentID);

      const newResponse = await kaskoAPI.quotesSetPolicy(this.parentID);

      newResponse.response.status.should.be.equal(200);
      newResponse.response.data.should.be.jsonSchema(JSONLoader.quotesSetPolicyResponseSchema)
        .and.containSubset(JSONLoader.templateResponse.setPolicy);

      const policyNumber = newResponse.response.data.data.policy_number;

      await onesDB.waitStatusCodeUpdate(policyNumber);
      await setPolicyTWB(policyNumber);

      const getPolicyResponse = await getIssuedPolicy(policyNumber);

      this.policyNumber = policyNumber;
      this.getPolicyResponse = getPolicyResponse;
    }
  });
};
