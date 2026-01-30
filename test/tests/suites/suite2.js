const { suiteHooks, caseHooks, itHooks } = require('../../main/hooks');
const JSONLoader = require('../../main/utils/data/JSONLoader');
const { approveQuote } = require('../specs/approveQuote');
const { createQuote } = require('../specs/createQuote');
const { checkQuoteByMapping } = require('../specs/quoteMapping');
const { reviewQuote } = require('../specs/reviewQuote');
const { revisionQuote } = require('../specs/revisionQuote');
const { saveQuote } = require('../specs/saveQuote');
const { updateQuote } = require('../specs/updateQuote');

describe('Issue quote test suite', function () { // eslint-disable-line func-names
  suiteHooks({ suiteTitle: this.title });

  JSONLoader.testData.issueQuoteSuite.forEach(({ countOfObjects, insuranceType }) => {
    describe(`Test case: count of objects = ${countOfObjects}, insurance type = ${insuranceType}`, function () { // eslint-disable-line func-names
      caseHooks({ caseTitle: this.title });
      itHooks();

      createQuote({ countOfObjects, insuranceType });
      updateQuote();
      reviewQuote();
      saveQuote();
      revisionQuote();
      updateQuote();
      reviewQuote();
      approveQuote();
      checkQuoteByMapping();
    });
  });
});
