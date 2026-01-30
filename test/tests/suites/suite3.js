const JSONLoader = require('../../main/utils/data/JSONLoader');
const { getChannelDetails } = require('../specs/getChannelDetails');
const { createQuote } = require('../specs/createQuote');
const { getCRLR } = require('../specs/getCRLR');
const { getRequest } = require('../specs/getRequest');
const { uploadDocument, getDocument, deleteDocument } = require('../specs/quoteDocuments');
const { reviewQuote } = require('../specs/reviewQuote');
const { rejectQuote } = require('../specs/rejectQuote');
const { caseHooks, suiteHooks, itHooks } = require('../../main/hooks');

describe('Functional test suite', function () { // eslint-disable-line func-names
  suiteHooks({ suiteTitle: this.title });

  JSONLoader.testData.functionalSuite.forEach(({ countOfObjects, insuranceType }) => {
    describe(`Test case: count of objects = ${countOfObjects}, insurance type = ${insuranceType}`, function () { // eslint-disable-line func-names
      caseHooks({ caseTitle: this.title });
      itHooks();

      getCRLR();
      getChannelDetails();
      createQuote({ countOfObjects, insuranceType });
      uploadDocument();
      getDocument();
      deleteDocument();
      getRequest();
      reviewQuote();
      rejectQuote();
    });
  });
});
