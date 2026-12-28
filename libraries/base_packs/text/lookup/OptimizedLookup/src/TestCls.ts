// @jaisocx OptimizedLookup/TestCls.ts

// import { JaisocxTestResult } from "./tests_optimized_lookup/JaisocxTestResult.ts";
import { JaisocxOptimizedLookupCls_oneCharLookupTest } from "./tests_optimized_lookup/JaisocxOptimizedLookupCls_oneCharLookupTest.ts";
import { JaisocxOptimizedLookupCls_oneTokenTellTest } from "./tests_optimized_lookup/JaisocxOptimizedLookupCls_oneTokenTellTest.ts";
import { JaisocxOptimizedLookupTokenTellTbLookupTest } from "./tests_optimized_lookup/JaisocxOptimizedLookupTokenTellTbLookupTest.ts";



export class TestCls {

  test(): number {

    let testingCls: JaisocxOptimizedLookupCls_oneCharLookupTest = ( new JaisocxOptimizedLookupCls_oneCharLookupTest() );

    // @ts-ignore
    testingCls.test (
      testingCls.testAssertions[ "first_token_byte" ],
      5
    );

    // console.log(JSON.stringify(testingCls.testAssertions, null, 2));

    testingCls.printTestsResults();



    let testingTokenizedCls: JaisocxOptimizedLookupCls_oneTokenTellTest = ( new JaisocxOptimizedLookupCls_oneTokenTellTest() );

    // @ts-ignore
    testingTokenizedCls.oneCharLookupTest (
      testingTokenizedCls.oneCharLookupAssertions[ "first_token_byte" ],
      5
    );

    // @ts-ignore
    testingTokenizedCls.oneTokenTellTest (
      testingTokenizedCls.tokenLookupAssertions[ "one_token" ],
      10
    );

    // console.log(JSON.stringify(testingTokenizedCls.testAssertions, null, 2));

    testingTokenizedCls.printTestsResults();



    let testingTbLookupCls: JaisocxOptimizedLookupTokenTellTbLookupTest = ( new JaisocxOptimizedLookupTokenTellTbLookupTest() );
    testingTbLookupCls.test(
      testingTbLookupCls.tokenLookupAssertions[ "one_token" ],
      5
    );
    testingTbLookupCls.printTestsResults();


    return 1;
  }

}

