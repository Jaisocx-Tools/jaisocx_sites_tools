// @jaisocx OptimizedLookup/interfaces_optimized_lookup/JaisocxOptimizedLookupTokenTellInterface.ts

import { JaisocxOptimizedLookupOneCharInterface } from "./JaisocxOptimizedLookupOneCharInterface.ts";
import { JaisocxTokenTellRet } from "../types_optimized_lookup/JaisocxTokenTellRet.ts";
import { JaisocxCharLookupRet } from "../types_optimized_lookup/JaisocxCharLookupRet.ts";


/**  @class JaisocxOptimizedLookupToken
* parses the optimized efficient fast way, by numerique equality of symbols
*/
export interface JaisocxOptimizedLookupTokenTellInterface {


  /**
  * @method MAX_BBUF_SIZE() returns class field MAX_BBUF_SIZE = 5000;
  */
  MAX_BBUF_SIZE(): number;


  /**
  * @method MAX_COUNTER() returns class field MAX_COUNTER = 1;
  */
  MAX_COUNTER(): number;


  /**
  * @setter setMaxBbufSize for the field MAX_BBUF_SIZE = 5000;
  */
  setMaxBbufSize ( maxBbufSize: number ): JaisocxOptimizedLookupTokenTellInterface;


  /**
  * @setter setMaxLenCi for the field MAX_COUNTER = 1;
  */
  setMaxLenCi ( maxLenCi: number ): JaisocxOptimizedLookupTokenTellInterface;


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
  setOptimizedLookupOneCharCls ( cls: JaisocxOptimizedLookupOneCharInterface ): JaisocxOptimizedLookupTokenTellInterface;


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



  oneTokenTell (
    in_otl_bbuf: Uint8Array,
    in_otl_token: Uint8Array,
    in_otl_bbufOffsetStart: number
  ): JaisocxTokenTellRet;

  tellOneTokenIncl (
    in_optli_bbuf: Uint8Array,
    in_optli_token: Uint8Array,
    in_optli_bbufOffsetStart: number,
    in_optli_bbufOffsetFinishIncl: number,
    in_optli_tokenOffsetStart: number,
    in_optli_tokenOffsetFinishIncl: number
  ): JaisocxTokenTellRet;

  tellOneTokenExcl (
    in_optle_bbuf: Uint8Array,
    in_optle_token: Uint8Array,
    in_optle_bbufOffsetStart: number,
    in_optle_bbufOffsetFinishExcl: number,
    in_optle_tokenOffsetStart: number,
    in_optle_tokenOffsetFinishExcl: number
  ): JaisocxTokenTellRet;

  tellOneTokenByLength (
    in_optll_bbuf: Uint8Array,
    in_optll_token: Uint8Array,
    in_optll_bbufOffsetStart: number,
    in_optll_bbufNumberOfChars: number,
    in_optll_tokenOffsetStart: number,
    in_optll_tokenNumberOfChars: number
  ): JaisocxTokenTellRet;



  tokenTellTbTokenLookupIncl (
    in_otb_bbuf: Uint8Array,
    in_otb_token: Uint8Array,
    in_otb_TbOfIxTokenFirstSymbol: number[],
    in_otb_maxFound: number
  ): number[][];



  lookupOneNextTokenIncl (
    in_otb_bbuf: Uint8Array,
    in_otb_token: Uint8Array,
    in_otb_bbufOffsetStart: number,
    in_otb_bbufOffsetFinishIncl: number
  ): number[];



  optimizedLookupNextTokenIncl (
    in_otb_bbuf: Uint8Array,
    in_otb_token: Uint8Array,
    in_otb_bbufOffsetStart: number,
    in_otb_bbufOffsetFinishIncl: number,
    in_otb_tokenOffsetStart: number,
    in_otb_tokenOffsetFinishIncl: number,
    in_otb_lenTokenFirstSymbol: number,
    in_otb_maxFound: number,
    in_otb_maxLenCi: number
  ): JaisocxTokenTellRet[];



  optimizedTokenTellTbTokenLookupIncl (
    in_otb_bbuf: Uint8Array,
    in_otb_token: Uint8Array,
    in_otb_TbOfIxTokenFirstSymbol: number[],
    in_otb_bbufOffsetStart: number,
    in_otb_bbufOffsetFinishIncl: number,
    in_otb_tokenOffsetStart: number,
    in_otb_tokenOffsetFinishIncl: number,
    in_otb_ixTbStart: number,
    in_otb_ixTbFinishIncl: number,
    in_otb_lenTokenFirstSymbol: number,
    in_otb_maxFound: number,
    in_otb_maxLenCi: number
  ): JaisocxTokenTellRet[];



  foundTokenTellTbTokenLookupIncl (
    in_otb_bbuf: Uint8Array,
    in_otb_token: Uint8Array,
    in_otb_TbOfIxTokenFirstSymbol: number[],
    in_otb_bbufOffsetStart: number,
    in_otb_bbufOffsetFinishIncl: number,
    in_otb_tokenOffsetStart: number,
    in_otb_tokenOffsetFinishIncl: number,
    in_otb_ixTbStart: number,
    in_otb_ixTbFinishIncl: number,
    in_otb_lenTokenFirstSymbol: number,
    in_otb_maxFound: number,
    in_otb_maxLenCi: number
  ): JaisocxTokenTellRet[];



  foundOffsetsTbTokenLookupIncl (
    in_otb_bbuf: Uint8Array,
    in_otb_token: Uint8Array,
    in_otb_TbOfIxTokenFirstSymbol: number[],
    in_otb_bbufOffsetStart: number,
    in_otb_bbufOffsetFinishIncl: number,
    in_otb_tokenOffsetStart: number,
    in_otb_tokenOffsetFinishIncl: number,
    in_otb_ixTbStart: number,
    in_otb_ixTbFinishIncl: number,
    in_otb_lenTokenFirstSymbol: number,
    in_otb_maxFound: number,
    in_otb_maxLenCi: number
  ): number[][];
}


