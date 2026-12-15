// @jaisocx OptimizedLookup/test/test.ts
// import { JaisocxTestResult } from "./tests_optimized_lookup/JaisocxTestResult.ts";
import { JaisocxOptimizedLookupCls_oneCharLookupTest } from "./tests_optimized_lookup/JaisocxOptimizedLookupCls_oneCharLookupTest.js";
export class TestCls {
    test() {
        let testingCls = (new JaisocxOptimizedLookupCls_oneCharLookupTest());
        // @ts-ignore
        testingCls.test(testingCls.testAssertions["first_token_byte"], 5);
        console.log(JSON.stringify(testingCls.testAssertions, null, 2));
        testingCls.printTestsResults();
        return 1;
    }
}
//# sourceMappingURL=TestCls.js.map