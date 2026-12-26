// @jaisocx OptimizedLookup/interfaces_optimized_lookup/JaisocxOptimizedLookupOneCharInterface.ts

import { JaisocxCharLookupRet } from "../types_ooptimized_lookup/JaisocxCharLookupRet.ts";



/**  @class JaisocxOptimizedLookupOneChar
* for a C base library, returns tb of offsets of found char, by numerique equality of symbols.
*/
export interface JaisocxOptimizedLookupOneCharInterface {

  /**
  * @method MAX_BBUF_SIZE() returns class field MAX_BBUF_SIZE = 5000;
  */
  MAX_BBUF_SIZE(): number;


  /**
  * @setter setMaxBbufSize for the field MAX_BBUF_SIZE = 5000;
  */
  setMaxBbufSize ( maxBbufSize: number ): JaisocxOptimizedLookupOneCharInterface;


  /**
  * @method lookupOneChar
  */
  lookupOneChar (
    in_buffer: Uint8Array,
    in_charCode: number,
    in_start: number,
    in_finish: number,
    in_maxFound: number,
    in_maxLenghCi: number
  ): JaisocxCharLookupRet;

}


