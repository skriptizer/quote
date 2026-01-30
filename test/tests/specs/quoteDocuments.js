const quoteAPI = require('../API/quoteAPI');
const JSONLoader = require('../../main/utils/data/JSONLoader');

exports.uploadDocument = function uploadDocument() {
  it('upload document test', async function uploadDocumentTest() {
    const response = await quoteAPI.uploadDocument();
    response.status.should.be.equal(200);
    response.data.should.containSubset(JSONLoader.templateResponse.uploadDocument);

    /* eslint-disable no-param-reassign */
    this.documentId = response.data.data.id;
  });
};

exports.getDocument = function getDocument() {
  it('get document test', async function getDocumentTest() {
    const response = await quoteAPI.getDocument(this.documentId);
    response.status.should.be.equal(200);
    response.data.should.be.jsonSchema(JSONLoader.templatePDF);
  });
};

exports.deleteDocument = function deleteDocument() {
  it('delete document test', async function deleteDocumentTest() {
    const response = await quoteAPI.deleteDocument(this.documentId, this.actualQuoteID);
    response.status.should.be.equal(200);
    response.data.should.containSubset(JSONLoader.templateResponse.deleteDocument);
  });
};
