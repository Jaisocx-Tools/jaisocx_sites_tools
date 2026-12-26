// @jaisocx OptimizedLookup/tests_optimized_lookup/JaisocxTestI.ts

// import { TextEncoder } from "node:util";

// import { JaisocxTestResult } from "./JaisocxTestResult.ts";
// import { JaisocxOptimizedLookupCls } from "../classes_optimized_lookup/JaisocxOptimizedLookupCls.ts";



export interface JaisocxTestI {

  test (
    assertions: any,
    maxFound: number
  ): number;

  printTestsResults(): number;
}


