const { suiteHooks, caseHooks, itHooks } = require('../../main/hooks');
const JSONLoader = require('../../main/utils/data/JSONLoader');
const { approveQuote } = require('../specs/approveQuote');
const { createQuote } = require('../specs/createQuote');
const { checkPolicyByMapping } = require('../specs/policyMapping');
const { setPolicyAsQuote } = require('../specs/quotesSetPolicy');
const { reviewQuote } = require('../specs/reviewQuote');

describe('Issue policy based on quote test suite', function () { // eslint-disable-line func-names
  suiteHooks({ suiteTitle: this.title });

  JSONLoader.testData.issuePolicySuite.forEach(({ countOfObjects, insuranceType }) => {
    describe(`Test case: count of objects = ${countOfObjects}, insurance type = ${insuranceType}`, function () { // eslint-disable-line func-names
      caseHooks({ caseTitle: this.title });
      itHooks();

      createQuote({ countOfObjects, insuranceType });
      reviewQuote();
      approveQuote();
      setPolicyAsQuote();
      checkPolicyByMapping();
    });
  });
});
