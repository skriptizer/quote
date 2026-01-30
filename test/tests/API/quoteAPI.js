const path = require('path');
const {
  BaseAPI,
  Randomizer,
} = require('@amanat-qa/utils-backend');
const authAPI = require('./authAPI');
const JSONLoader = require('../../main/utils/data/JSONLoader');
const KaskoGenerator = require('../../main/generators/kaskoGenerator');
const EstateGenerator = require('../../main/generators/estateGenerator');
const CargoGenerator = require('../../main/generators/cargoGenerator');
const SaveGenerator = require('../../main/generators/saveGenerator');
const GPOGenerator = require('../../main/generators/GPOWithoutTSGenerator');
require('dotenv').config({ path: path.join(__dirname, '../../../', '.env.test'), override: true });

class QuoteAPI extends BaseAPI {
  #user;

  #options;

  #managerAPI;

  #underwriterAPI;

  constructor(options = {
    baseURL: '' || process.env.GATEWAY_URL,
  }) {
    super(options);
    this.#options = options;
  }

  async setToken(options = { isUnderwriter: false }) {
    const { isUnderwriter } = options;
    this.#user = await authAPI.getTestUser(options);
    const response = await authAPI.auth({ user: this.#user, APIName: 'quote API' });
    this.#options.headers = {};
    this.#options.headers.Authorization = `Bearer ${response.data.data.access_token}`;
    const instance = new QuoteAPI(this.#options);

    if (isUnderwriter) {
      this.#underwriterAPI = instance;
    } else {
      this.#managerAPI = instance;
    }
  }

  async getCrLrValue() {
    const insTypeID = JSONLoader.testData.insurance_type_id_GPO;
    const params = {
      ins_type_id: insTypeID[Randomizer.getRandomInteger(insTypeID.length - 1)],
    };

    return this.#managerAPI.get(JSONLoader.APIEndpoints.quote.getCrLrValue, params);
  }

  async createRequestFromFile(fileData) {
    const params = KaskoGenerator.createRandomRequestStructuresFromFile(
      JSONLoader.testClients,
      JSONLoader.templateCreateRequest,
      fileData,
    );
    const response = await this.#managerAPI.post(
      JSONLoader.APIEndpoints.quote.createRequest,
      params,
    );

    return { response, params };
  }

  async createRequest(countOfObjects, insuranceType, clients) {
    const generatorsMap = {
      estate: EstateGenerator.createRandomEstateRequestStructures,
      kasko: KaskoGenerator.createRandomKaskoRequestStructures,
      cargo: CargoGenerator.createRandomCargoRequestStructures,
      GPO: GPOGenerator.createRandomGPORequestStructures,
    };

    const generateBody = generatorsMap[insuranceType];

    const { params } = generateBody(
      clients,
      JSONLoader.templateCreateRequestWithoutFile,
      countOfObjects,
    );

    const response = await this.#managerAPI.post(
      JSONLoader.APIEndpoints.quote.createRequest,
      params,
    );

    return { response, params };
  }

  async getRequest(id) {
    const endpoint = JSONLoader.APIEndpoints.quote.getRequest.toString()
      .replace('{id}', id);

    return this.#managerAPI.get(endpoint);
  }

  async saveQuote(quoteID, insuranceObjectsId, countOfObjects, insuranceType) {
    const params = SaveGenerator.createRandomSaveStructures(
      insuranceType,
      insuranceObjectsId,
      JSONLoader.templateSaveRequest,
      countOfObjects,
    );
    const endpoint = JSONLoader.APIEndpoints.quote.saveQuote.toString()
      .replace('{quote_id}', quoteID);

    return this.#underwriterAPI.put(endpoint, params);
  }

  async reviewQuote(quoteID) {
    const params = {
      comment_manager: Randomizer.getRandomString(true, true, true, true, true, 5, 20),
    };
    const endpoint = JSONLoader.APIEndpoints.quote.setReview.toString()
      .replace('{id}', quoteID);

    return this.#managerAPI.put(endpoint, params);
  }

  async updateQuote(quoteID, createParams) {
    const params = createParams;
    const endpoint = JSONLoader.APIEndpoints.quote.updateQuote.toString()
      .replace('{quote_id}', quoteID);

    return this.#managerAPI.put(endpoint, params);
  }

  async setRevisionRequest(quoteID) {
    const params = {
      comment_under: Randomizer.getRandomString(true, true, true, true, true, 5, 20),
      comment_bonuses: Randomizer.getRandomString(true, true, true, true, true, 5, 20),
    };
    const endpoint = JSONLoader.APIEndpoints.quote.setRevision.toString()
      .replace('{id}', quoteID);

    return this.#underwriterAPI.put(endpoint, params);
  }

  async approveRequest(quoteID) {
    const params = {
      comment_under: Randomizer.getRandomString(true, true, true, true, true, 5, 20),
      comment_bonuses: Randomizer.getRandomString(true, true, true, true, true, 5, 20),
    };
    const endpoint = JSONLoader.APIEndpoints.quote.approveRequest.toString()
      .replace('{id}', quoteID);

    return this.#underwriterAPI.put(endpoint, params);
  }

  async rejectRequest(quoteID) {
    const params = {
      reason_comment: Randomizer.getRandomString(true, true, true, true, true, 5, 20),
    };
    const endpoint = JSONLoader.APIEndpoints.quote.rejectRequest.toString()
      .replace('{quote_id}', quoteID);

    return this.#underwriterAPI.put(endpoint, params);
  }

  async setQuoteToOnes(id) {
    const endpoint = JSONLoader.APIEndpoints.quote.setToOnes.toString()
      .replace('{id}', id);

    return this.#managerAPI.put(endpoint);
  }

  async calculatePremium() {
    const params = {
      insurance_amount: Randomizer.getRandomInteger(10000000, 100000),
      tariff: Randomizer.getRandomFloat(1, 10),
    };

    return this.#managerAPI.post(JSONLoader.APIEndpoints.quote.calculatePremium, params);
  }

  async uploadDocument() {
    const params = {
      quote_id: JSONLoader.testPDF.quote_id,
      title: JSONLoader.testPDF.title,
      type: JSONLoader.testPDF.type,
      content: JSONLoader.testPDF.content,
    };
    return this.#managerAPI.post(JSONLoader.APIEndpoints.quote.uploadDocument, params);
  }

  async getDocument(id) {
    const endpoint = JSONLoader.APIEndpoints.quote.getDocument.toString()
      .replace('{id}', id);

    return this.#managerAPI.get(endpoint);
  }

  async deleteDocument(id, quoteID) {
    const endpoint = JSONLoader.APIEndpoints.quote.deleteDocument.toString()
      .replace('{id}', id)
      .replace('{quote_id}', quoteID);

    return this.#managerAPI.delete(endpoint);
  }

  async parseFileData(insuranceGroupId) {
    const params = JSONLoader.templateParseFileData;
    params.insurance_group_id = insuranceGroupId;
    return this.#managerAPI.post(JSONLoader.APIEndpoints.quote.parseFileData, params);
  }
}

module.exports = new QuoteAPI();
