// @jaisocx OptimizedLookup/interfaces_optimized_lookup/JaisocxOptimizedLookupTokensInterface.ts

import { JaisocxOptimizedLookupOneCharInterface } from "./JaisocxOptimizedLookupOneCharInterface.ts";
import { JaisocxOptimizedLookupTokenTellInterface } from "./JaisocxOptimizedLookupTokenTellInterface.ts";
import { JaisocxTokenTellRet } from "../types_optimized_lookup/JaisocxTokenTellRet.ts";


/**  @class JaisocxOptimizedLookupToken
* parses the optimized efficient fast way, by numerique equality of symbols
*/
export interface JaisocxOptimizedLookupTokensInterface {


  /**
  * @method MAX_BBUF_SIZE() returns class field MAX_BBUF_SIZE = 5000;
  */
  MAX_BBUF_SIZE(): number;


  /**
  * @method MAX_TOKEN_LOOKUP_BBUF_SIZE() returns class field MAX_TOKEN_LOOKUP_BBUF_SIZE = 100;
  */
  MAX_TOKEN_LOOKUP_BBUF_SIZE(): number;


  /**
  * @method MAX_COUNTER() returns class field MAX_COUNTER = 1;
  */
  MAX_COUNTER(): number;


  /**
  * @setter setMaxBbufSize for the field MAX_BBUF_SIZE = 5000;
  */
  setMaxBbufSize ( maxBbufSize: number ): JaisocxOptimizedLookupTokensInterface;


  /**
  * @setter setMaxTokenLookupBbufSize for the field MAX_BBUF_SIZE = 5000;
  */
  setMaxTokenLookupBbufSize ( maxTokenLookupBbufSize: number ): JaisocxOptimizedLookupTokensInterface;


  /**
  * @setter setMaxLenCi for the field MAX_COUNTER = 1;
  */
  setMaxLenCi ( maxLenCi: number ): JaisocxOptimizedLookupTokensInterface;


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
  setOptimizedLookupOneCharCls ( cls: JaisocxOptimizedLookupOneCharInterface ): JaisocxOptimizedLookupTokensInterface;

  setOptimizedLookupTokenTellCls ( cls: JaisocxOptimizedLookupTokenTellInterface ): JaisocxOptimizedLookupTokensInterface;



  lookupTokens (
    in_tl_bbuf: Uint8Array,
    in_tl_tokens: Uint8Array[],
    in_tl_bbufOffsetStart: number
  ): JaisocxTokenTellRet[];

  lookupIncl (
    in_tlincl_bbuf: Uint8Array,
    in_tlincl_tokens: Uint8Array[],
    in_tlincl_bbufOffsetStart: number,
    in_tlincl_bbufOffsetFinish: number
  ): JaisocxTokenTellRet[];

  lookupExcl (
    in_tx_bbuf: Uint8Array,
    in_tx_tokens: Uint8Array[],
    in_tx_bbufOffsetStart: number,
    in_tx_bbufOffsetFinish: number
  ): JaisocxTokenTellRet[];

  lookupByLength (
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


