// @jaisocx OptimizedLookup/src/optimized_lookup/JaisocxOptimizedLookupInterface.ts

// import { JaisocxTokenLookupRet } from "../types_ooptimized_lookup/JaisocxTokenLookupRet.ts";



/**  @class JaisocxOptimizedLookup
* parses the optimized efficient fast way, by numerique equality of symbols
*/
export interface JaisocxOptimizedLookupInterface {

  lookupOneChar (
    in_buffer: Uint8Array,
    in_charCode: number,
    in_start: number,
    in_finish: number,
    in_maxLenghCi: number
  ): number[];



  /**
   * comparing the token
  */
  /*
  tokenLookupOffset (
    in_token: number[],
    in_bbuf: Uint8Array,
    in_offset_token: number,
    in_offset_bbuf: number,
    in_bytes_number: number,
    log_ci_b_ix: number
  ): JaisocxTokenLookupRet;
  */


}




