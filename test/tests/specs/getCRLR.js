const quoteAPI = require('../API/quoteAPI');
const JSONLoader = require('../../main/utils/data/JSONLoader');

exports.getCRLR = function getCRLR() {
  /* eslint-disable-next-line prefer-arrow-callback */
  it('get cr lr test', async function getCRLRTest() {
    const response = await quoteAPI.getCrLrValue();
    response.status.should.be.equal(200);
    response.data.should.be
      .containSubset(JSONLoader.templateResponse.crlrValue);
  });
};
