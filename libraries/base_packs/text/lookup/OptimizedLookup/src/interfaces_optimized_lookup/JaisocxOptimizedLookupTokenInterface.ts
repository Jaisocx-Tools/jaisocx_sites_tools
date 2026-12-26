// @jaisocx OptimizedLookup/interfaces_optimized_lookup/JaisocxOptimizedLookupTokenInterface.ts

import { JaisocxOptimizedLookupOneCharInterface } from "./JaisocxOptimizedLookupOneCharInterface.ts";
// import { JaisocxTokenLookupRet } from "../types_ooptimized_lookup/JaisocxTokenLookupRet.ts";
import { JaisocxTokenTellRet } from "../types_ooptimized_lookup/JaisocxTokenTellRet.ts";
import { JaisocxCharLookupRet } from "../types_ooptimized_lookup/JaisocxCharLookupRet.ts";


/**  @class JaisocxOptimizedLookupToken
* parses the optimized efficient fast way, by numerique equality of symbols
*/
export interface JaisocxOptimizedLookupTokenInterface {


  /**
  * @method MAX_BBUF_SIZE() returns class field MAX_BBUF_SIZE = 5000;
  */
  MAX_BBUF_SIZE(): number;


  /**
  * @method MAX_COUNTER() returns class field MAX_BBUF_SIZE = 1;
  */
  MAX_COUNTER(): number;


  /**
  * @setter setMaxBbufSize for the field MAX_BBUF_SIZE = 5000;
  */
  setMaxBbufSize ( maxBbufSize: number ): JaisocxOptimizedLookupTokenInterface;


  /**
  * @setter setMaxLenCi for the field MAX_COUNTER = 1;
  */
  setMaxLenCi ( maxLenCi: number ): JaisocxOptimizedLookupTokenInterface;


  /**
  * @setter JaisocxOptimizedLookupOneCharCls for the field _optimizedLookupCls = ( new JaisocxOptimizedLookupOneCharCls () );
  *   why no extension of class JaisocxOptimizedLookupOneCharCls.
  *   finer, the interface extends JaisocxOptimizedLookupOneCharInterface,
  *   the class, too, extends JaisocxOptimizedLookupOneCharCls.
  *   But, if we'd extend both, then one .ts class ain't easy to make a copy and invoke or retype
  *     for own class, without no npm or yarn, or without the base class, needed just for one method.
  *     Beyond, the methods for the lookup by tokens, might get array of numbers, offsets found by another class,
  *     since for the ASM opcode REP CMP I'd like to keep just a little function or method,
  *       whether in other programming syntax like PHP, there are similar compiled C++ methods invoked by the ASM instruction.
  */
  setOptimizedLookupOneCharCls ( cls: JaisocxOptimizedLookupOneCharInterface ): JaisocxOptimizedLookupTokenInterface;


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



  oneTokenLookup (
    in_otl_bbuf: Uint8Array,
    in_otl_token: Uint8Array,
    in_otl_bbufOffsetStart: number
  ): JaisocxTokenTellRet;

  optimizedOneTokenLookupIncl (
    in_optli_bbuf: Uint8Array,
    in_optli_token: Uint8Array,
    in_optli_bbufOffsetStart: number,
    in_optli_bbufOffsetFinish: number,
    in_optli_tokenOffsetStart: number,
    in_optli_tokenOffsetFinish: number
  ): JaisocxTokenTellRet;

  optimizedOneTokenLookupExcl (
    in_optle_bbuf: Uint8Array,
    in_optle_token: Uint8Array,
    in_optle_bbufOffsetStart: number,
    in_optle_bbufOffsetFinish: number,
    in_optle_tokenOffsetStart: number,
    in_optle_tokenOffsetFinish: number
  ): JaisocxTokenTellRet;

  optimizedOneTokenLookupByLength (
    in_optll_bbuf: Uint8Array,
    in_optll_token: Uint8Array,
    in_optll_bbufOffsetStart: number,
    in_optll_bbufNumberOfChars: number,
    in_optll_tokenOffsetStart: number,
    in_optll_tokenNumberOfChars: number
  ): JaisocxTokenTellRet;



  tokenLookup (
    in_tl_bbuf: Uint8Array,
    in_tl_tokens: Uint8Array[],
    in_tl_bbufOffsetStart: number
  ): JaisocxTokenTellRet[];

  optimizedTokenLookupIncl (
    in_tlincl_bbuf: Uint8Array,
    in_tlincl_tokens: Uint8Array[],
    in_tlincl_bbufOffsetStart: number,
    in_tlincl_bbufOffsetFinish: number
  ): JaisocxTokenTellRet[];

  optimizedTokenLookupExcl (
    in_tx_bbuf: Uint8Array,
    in_tx_tokens: Uint8Array[],
    in_tx_bbufOffsetStart: number,
    in_tx_bbufOffsetFinish: number
  ): JaisocxTokenTellRet[];

  optimizedTokenLookupByLength (
    in_tll_bbuf: Uint8Array,
    in_tll_tokens: Uint8Array[],
    in_tll_bbufOffsetStart: number,
    in_tll_bbufNumberOfChars: number
  ): JaisocxTokenTellRet[];



  offsetsTbTokenLookup (
    in_otb_bbuf: Uint8Array,
    in_otb_tokens: Uint8Array[],
    in_otb_ixTbTokenFirstSymbol: number[],
    in_otb_bbufOffsetStart: number,
    in_otb_bbufOffsetFinish: number,
    in_otb_tokenOffsetStart: number,
    in_otb_tokenOffsetFinish: number,
    in_otb_ixTbStart: number,
    in_otb_ixTbFinish: number,
    in_otb_maxFound: number,
    in_otb_maxLenCi: number
  ): JaisocxTokenTellRet[][];

}


