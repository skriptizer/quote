const DataUtilsExtended = require('../../main/utils/data/dataUtilsExtended');
const JSONLoader = require('../../main/utils/data/JSONLoader');
const ESBDAPI = require('../API/ESBDAPI');
const kaskoDB = require('../DB/kaskoDB');
const quoteDB = require('../DB/quoteDB');

exports.checkPolicyByMapping = function checkPolicyByMapping() {
  it('check policy by mapping', async function checkPolicyByMappingTest() {
    if (this.countOfBeneficiaries === 1) {
      const getContractDsAutoByNumberResponse = await ESBDAPI.getContractDsAutoByNumber(
        this.policyNumber,
      );
      getContractDsAutoByNumberResponse.status.should.be.equal(200);

      const contractMapSchema = this.countOfObjects === 1
        ? JSONLoader.getContractByNumberToGetPolicyForOneObjectMapSchema
        : JSONLoader.getContractByNumberToGetPolicyMapSchema;

      const policyMapSchema = this.countOfObjects === 1
        ? JSONLoader.requestToGetPolicyForOneObjectMapSchema
        : JSONLoader.requestToGetPolicyMapSchema;

      let mappedData = DataUtilsExtended.mapESBDToOnes(
        this.getPolicyResponse.data,
        getContractDsAutoByNumberResponse.data.data,
        contractMapSchema,
      );

      this.getPolicyResponse.data.should.containSubset(mappedData);

      const policyId = await kaskoDB.getPolicyId(this.actualQuoteID);
      const holder = await kaskoDB.getHolderData(policyId);
      const beneficiary = await kaskoDB.getBeneficiaryData(policyId);
      const cars = await kaskoDB.getCarsData(policyId);
      const quoteData = await quoteDB.getQuoteData(this.actualQuoteID);
      const premium = await kaskoDB.getPremium(policyId);

      const requestBody = {
        holder: holder[0],
        beneficiary: beneficiary.beneficiary,
        cars,
        ...quoteData,
      };

      requestBody.root_premium = premium;
      delete requestBody.premium;

      mappedData = DataUtilsExtended.mapRequestToOnes(
        this.getPolicyResponse.data,
        requestBody,
        policyMapSchema,
      );

      this.getPolicyResponse.data.should.containSubset(mappedData);

      this.policyMappedData = mappedData;
    }
  });
};
