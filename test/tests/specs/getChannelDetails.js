const dictionaryAPI = require('../API/dictionaryAPI');

exports.getChannelDetails = function getCannelDetails() {
  /* eslint-disable-next-line prefer-arrow-callback */
  it('get cr lr test', async function getChannelDetailsTest() {
    const response = await dictionaryAPI.getChannelDetails();
    response.status.should.be.equal(200);
  });
};
