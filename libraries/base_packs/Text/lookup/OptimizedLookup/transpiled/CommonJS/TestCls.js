"use strict";
// @jaisocx OptimizedLookup/test/test.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.TestCls = void 0;
// import { JaisocxTestResult } from "./tests_optimized_lookup/JaisocxTestResult.ts";
const JaisocxOptimizedLookupCls_oneCharLookupTest_ts_1 = require("./tests_optimized_lookup/JaisocxOptimizedLookupCls_oneCharLookupTest.js");
class TestCls {
    test() {
        let testingCls = (new JaisocxOptimizedLookupCls_oneCharLookupTest_ts_1.JaisocxOptimizedLookupCls_oneCharLookupTest());
        // @ts-ignore
        testingCls.test(testingCls.testAssertions["first_token_byte"], 5);
        console.log(JSON.stringify(testingCls.testAssertions, null, 2));
        testingCls.printTestsResults();
        return 1;
    }
}
exports.TestCls = TestCls;
//# sourceMappingURL=TestCls.js.map