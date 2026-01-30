const path = require('path');
const { BaseAPI } = require('@amanat-qa/utils-backend');
const authAPI = require('./authAPI');
const JSONLoader = require('../../main/utils/data/JSONLoader');
const KaskoGenerator = require('../../main/generators/kaskoGenerator');
require('dotenv').config({ path: path.join(__dirname, '../../../', '.env.test'), override: true });

class KaskoAPI extends BaseAPI {
  #API;

  #user;

  #options;

  constructor(options = {
    baseURL: '' || process.env.GATEWAY_URL,
  }) {
    super(options);
    this.#options = options;
  }

  get user() {
    return this.#user;
  }

  async setToken() {
    this.#user = await authAPI.getTestUser();
    const response = await authAPI.auth({ user: this.#user, APIName: 'Kasko API' });
    this.#options.headers = {};
    this.#options.headers.Authorization = `Bearer ${response.data.data.access_token}`;
    this.#API = new KaskoAPI(this.#options);
  }

  async quotesSetPolicy(quoteID) {
    let params = JSONLoader.templateQuotesSetPolicy;
    params = KaskoGenerator.generateSetPolicyAsQuoteRequest(params);
    params.quote_number = quoteID;
    const response = await this.#API.post(JSONLoader.APIEndpoints.kasko.quotesSetPolicy, params);

    return { requestBody: params, response };
  }
}

module.exports = new KaskoAPI();
