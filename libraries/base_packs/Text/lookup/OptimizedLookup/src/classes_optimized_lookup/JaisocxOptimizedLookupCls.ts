// @jaisocx OptimizedLookup/src/optimized_lookup/JaisocxOptimizedLookupCls.ts

import { TextEncoder } from "node:util";

// import { JaisocxTokenLookupRet } from "../types_ooptimized_lookup/JaisocxTokenLookupRet.ts";
import { JaisocxOptimizedLookupInterface } from "../interfaces_optimized_lookup/JaisocxOptimizedLookupInterface.ts";



/**  @class JaisocxOptimizedLookup
* parses the optimized efficient fast way, by numerique equality of symbols
*/
export class JaisocxOptimizedLookupCls implements JaisocxOptimizedLookupInterface {

  NUM_MODE_TOKENS__BEFORE: number             = 21;
  NUM_MODE_TOKENS__AFTER: number              = 22;
  NUM_MODE_TOKENS__BEFORE_N_AFTER: number     = 23;

  MODE_TOKENS__BEFORE: string                 = "mode_tokens__before";
  MODE_TOKENS__AFTER: string                  = "mode_tokens__after";
  MODE_TOKENS__BEFORE_N_AFTER: string         = "mode_tokens__before_n_after";

  MODE_VERIFY__AND: string                    = "mode_verify__and";
  MODE_VERIFY__OR: string                     = "mode_verify__or";
  MODE_VERIFY__STRICT: string                 = "mode_verify__strict";

  MODE_ONVERIFY_ERR__TRIM: string             = "mode_onverify_err__trim";
  MODE_ONVERIFY_ERR__SKIP: string             = "mode_onverify_err__skip";
  MODE_ONVERIFY_ERR__SKIP_N_EXIT: string      = "mode_onverify_err__skip_n_exit";



  SYMBOL_DOUBLE_QUOTE: number                 = 1;
  SYMBOL_SINGLE_QUOTE: number                 = 1;
  SYMBOL_BACKSLASH_QUOTE: number              = 1;

  SYMBOL_ROUND_BRACE_OPEN: number             = 1;
  SYMBOL_ROUND_BRACE_CLOSE: number            = 1;

  SYMBOL_SQUARE_BRACE_OPEN: number            = 1;
  SYMBOL_SQUARE_BRACE_CLOSE: number           = 1;

  SYMBOL_FIGURED_BRACE_OPEN: number           = 1;
  SYMBOL_FIGURED_BRACE_CLOSE: number          = 1;


  MAX_ITERATIONS_NUMBER: number               = 1;

  //@ts-ignore
  _textEncoder: TextEncoder                   = ( new Object() );



  constructor() {

    this.NUM_MODE_TOKENS__BEFORE             = 21;
    this.NUM_MODE_TOKENS__AFTER              = 22;
    this.NUM_MODE_TOKENS__BEFORE_N_AFTER     = 23;

    this.MODE_TOKENS__BEFORE                 = "mode_tokens__before";
    this.MODE_TOKENS__AFTER                  = "mode_tokens__after";
    this.MODE_TOKENS__BEFORE_N_AFTER         = "mode_tokens__before_n_after";

    this.MODE_VERIFY__AND                    = "mode_verify__and";
    this.MODE_VERIFY__OR                     = "mode_verify__or";
    this.MODE_VERIFY__STRICT                 = "mode_verify__strict";

    this.MODE_ONVERIFY_ERR__TRIM             = "mode_onverify_err__trim";
    this.MODE_ONVERIFY_ERR__SKIP             = "mode_onverify_err__skip";
    this.MODE_ONVERIFY_ERR__SKIP_N_EXIT      = "mode_onverify_err__skip_n_exit";



    this.SYMBOL_DOUBLE_QUOTE                 = 1;
    this.SYMBOL_SINGLE_QUOTE                 = 1;
    this.SYMBOL_BACKSLASH_QUOTE              = 1;

    this.SYMBOL_ROUND_BRACE_OPEN             = 1;
    this.SYMBOL_ROUND_BRACE_CLOSE            = 1;

    this.SYMBOL_SQUARE_BRACE_OPEN            = 1;
    this.SYMBOL_SQUARE_BRACE_CLOSE           = 1;

    this.SYMBOL_FIGURED_BRACE_OPEN           = 1;
    this.SYMBOL_FIGURED_BRACE_CLOSE          = 1;

    this.MAX_ITERATIONS_NUMBER               = 1;


    this._textEncoder                        = ( new TextEncoder() );
  }




  // @ts--ignore
  lookupOneChar (
    in_buffer: Uint8Array,
    in_charCode: number,
    in_start: number,
    in_finish: number,
    in_maxLenghCi: number
  ): number[] {

    let num: number = ( in_buffer[0] || 1 ) as number;

    return [ num, in_charCode, in_start, in_finish, in_maxLenghCi ];
  }

}




