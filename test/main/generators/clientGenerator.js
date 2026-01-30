/* eslint-disable no-restricted-syntax */
const {
  Randomizer,
  TimeUtils,
  Logger,
} = require('@amanat-qa/utils-backend');
const JSONLoader = require('../utils/data/JSONLoader');
const DataUtilsExtended = require('../utils/data/dataUtilsExtended');
const clientAPI = require('../../tests/API/clientAPI');
const clientDB = require('../../tests/DB/clientDB');
const Client = require('../../tests/DB/models/clientClients')(clientDB.sequelize);

class ClientGenerator {
  static createHolderData(client) {
    const baseData = {
      esbd_id: client.client_id,
      client_form_id: client.client_form_id,
      country_id: JSONLoader.testData.country_id,
      affiliation: false,
      resident_bool: client.resident_bool,
      iin: client.iin,
      first_name: client.first_name,
      last_name: client.last_name,
      middle_name: client.middle_name,
      born: TimeUtils.reformatDateFromYMDToDMY(client.born),
      sex_id: client.sex_id,
      document_type_id: client.document_type_id,
      document_number: client.document_number,
      document_gived_date: TimeUtils.reformatDateFromYMDToDMY(client.document_gived_date),
      document_gived_by: JSONLoader.testData.document_gived_by[
        Randomizer.getRandomInteger(JSONLoader.testData.document_gived_by.length - 1)
      ],
      address: Randomizer.getRandomString(true, true, true, true, true, 10, 20),
      email: client.email,
      phone: client.phone,
      pdl: JSONLoader.testData.pdl,
      verify_type_id: Number(JSONLoader.configData.verification) || 3,
      verify_bool: Number(JSONLoader.configData.verification),
    };

    return baseData;
  }

  static createBeneficiariesData(clients) {
    const baseData = [];

    for (const client of clients) {
      baseData.push({
        esbd_id: client.client_id,
        client_form_id: client.client_form_id,
        country_id: JSONLoader.testData.country_id,
        affiliation: false,
        resident_bool: client.resident_bool,
        iin: client.iin,
        first_name: client.first_name,
        last_name: client.last_name,
        middle_name: client.middle_name,
        born: TimeUtils.reformatDateFromYMDToDMY(client.born),
        sex_id: client.sex_id,
        document_type_id: client.document_type_id,
        document_number: client.document_number,
        document_gived_date: TimeUtils.reformatDateFromYMDToDMY(client.document_gived_date),
        document_gived_by: JSONLoader.testData.document_gived_by[
          Randomizer.getRandomInteger(JSONLoader.testData.document_gived_by.length - 1)
        ],
        address: Randomizer.getRandomString(true, true, true, true, true, 10, 20),
        email: client.email,
        phone: client.phone,
        pdl: JSONLoader.testData.pdl,
        verify_type_id: Number(JSONLoader.configData.verification) || 3,
        verify_bool: Number(JSONLoader.configData.verification),
        risk_ids: JSONLoader.testData.risk_loss_damage_ids,
      });
    }

    return baseData;
  }

  static prepareSetClientBody(getClientResponse, client) {
    const requestBody = { ...getClientResponse.data.data };
    requestBody.first_name = client.first_name;
    requestBody.middle_name = client.middle_name;
    requestBody.last_name = client.last_name;
    requestBody.first_name_eng = client.first_name_eng;
    requestBody.last_name_eng = client.last_name_eng;
    requestBody.natural_person_bool = client.natural_person_bool;
    requestBody.sex_id = client.sex_id;
    requestBody.born = requestBody.natural_person_bool
      ? TimeUtils.reformatDateFromYMDToDMY(client.born)
      : null;
    requestBody.resident_bool = client.resident_bool;
    requestBody.document_number = client.document_number;
    requestBody.document_gived_date = TimeUtils
      .reformatDateFromYMDToDMY(client.document_gived_date);
    requestBody.document_type_id = client.document_type_id;
    requestBody.verify_bool = requestBody.natural_person_bool
      ? Number(JSONLoader.configData.verification) : 0;
    requestBody.verify_type_id = requestBody.verify_bool ? 1 : 3;
    requestBody.activity_kind_id = requestBody.natural_person_bool
      ? 250 : client.activity_kind_id;
    requestBody.economics_sector_id = requestBody.natural_person_bool
      ? 10 : client.economics_sector_id;
    requestBody.juridical_person_name = requestBody.natural_person_bool
      ? '' : client.juridical_person_name;

    return requestBody;
  }

  static getRandomClients() {
    const clientsArr = DataUtilsExtended.filterClients(
      JSONLoader.testClients,
      { isJuridical: false },
    );
    Logger.log('[inf] ▶ choose random holder client');
    const randomHolderIndex = Randomizer.getRandomInteger(clientsArr.length - 1);

    const availableBeneficiaries = clientsArr.filter(
      (client, index) => index !== randomHolderIndex,
    );
    const beneficiariesCount = Randomizer.getRandomInteger(3, 1);
    const beneficiaries = [];

    for (let i = 0; i < beneficiariesCount; i += 1) {
      Logger.log('[inf] ▶ choose random beneficiary client');
      const randomIndex = Randomizer.getRandomInteger(availableBeneficiaries.length - 1);

      beneficiaries.push(availableBeneficiaries.splice(randomIndex, 1)[0]);
    }

    return {
      holder: clientsArr[randomHolderIndex],
      beneficiaries,
    };
  }

  static async resetClient(client) {
    const getClientResponse = await clientAPI.getClient(client);
    const requestBody = this
      .prepareSetClientBody(getClientResponse, client);
    await clientAPI.setClient(requestBody);

    const filteredData = {};
    const mappedFields = { is_verified: 'verify_bool' };
    const tableColumns = Object.keys(Client.rawAttributes);

    for (const key of Object.keys(requestBody)) {
      if ((tableColumns.includes(key) && key !== 'id')
        || Object.values(mappedFields).includes(key)) {
        filteredData[key] = requestBody[key];
      }
    }

    if (!filteredData.middle_name_eng) filteredData.middle_name_eng = null;
    filteredData.born = TimeUtils.reformatDateFromDMYToYMD(filteredData.born);
    await clientDB.resetClientVerification(filteredData, mappedFields);
  }
}

module.exports = ClientGenerator;
