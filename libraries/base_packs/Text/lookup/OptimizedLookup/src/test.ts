// @jaisocx OptimizedLookup/test/test.ts

// import { JaisocxTestResult } from "./tests_optimized_lookup/JaisocxTestResult.ts";
import { JaisocxOptimizedLookupCls_oneCharLookupTest } from "./tests_optimized_lookup/JaisocxOptimizedLookupCls_oneCharLookupTest.ts";



let testingCls: JaisocxOptimizedLookupCls_oneCharLookupTest = ( new JaisocxOptimizedLookupCls_oneCharLookupTest() );
testingCls.test (
  testingCls.testAssertions
);

console.log ( JSON.stringify( testingCls.testAssertions, null, 2 ) );

testingCls.printTestsResults();


