// @jaisocx OptimizedLookup/classes_optimized_lookup/JaisocxOptimizedLookupTokensCls.ts

import { JaisocxOptimizedLookupOneCharInterface } from "../interfaces_optimized_lookup/JaisocxOptimizedLookupOneCharInterface.ts";
import { JaisocxOptimizedLookupTokenTellInterface } from "../interfaces_optimized_lookup/JaisocxOptimizedLookupTokenTellInterface.ts";
import { JaisocxOptimizedLookupTokensInterface } from "../interfaces_optimized_lookup/JaisocxOptimizedLookupTokensInterface.ts";
import { JaisocxOptimizedLookupOneCharCls } from "./JaisocxOptimizedLookupOneCharCls.ts";
import { JaisocxOptimizedLookupTokenTellCls } from "./JaisocxOptimizedLookupTokenTellCls.ts";
import { JaisocxTokenTellRet } from "../types_optimized_lookup/JaisocxTokenTellRet.ts";
import { JaisocxCharLookupRet } from "../types_optimized_lookup/JaisocxCharLookupRet.ts";



/**  @class JaisocxOptimizedLookupTokenCls
* parses the optimized efficient fast way, by numerique equality of symbols
*/
export class JaisocxOptimizedLookupTokensCls implements JaisocxOptimizedLookupTokensInterface {

  #MAX_BBUF_SIZE: number                         = 1;
  #MAX_TOKEN_LOOKUP_BBUF_SIZE: number            = 1;
  #MAX_COUNTER: number                           = 1;

  //@ts-ignore
  _optimizedLookupOneCharCls: JaisocxOptimizedLookupOneCharCls     = ( new Object() );

  //@ts-ignore
  _optimizedLookupTokenTellCls: JaisocxOptimizedLookupTokenTellCls = ( new Object() );


  constructor() {
    this.#MAX_BBUF_SIZE                          = 5000;
    this.#MAX_TOKEN_LOOKUP_BBUF_SIZE             = 100;
    this.#MAX_COUNTER                            = 1;

    // @ts-ignore
    this._optimizedLookupOneCharCls              = ( new Object() );

    // @ts-ignore
    this._optimizedLookupTokenTellCls            = ( new Object() );
  }


  /**
   * @method MAX_BBUF_SIZE() returns class field MAX_BBUF_SIZE = 5000;
   */
  MAX_BBUF_SIZE(): number {
    const locm_maxBbufSize: number = this.#MAX_BBUF_SIZE;

    return locm_maxBbufSize;
  }


  /**
   * @method MAX_BBUF_SIZE() returns class field MAX_TOKEN_LOOKUP_BBUF_SIZE = 100;
   */
  MAX_TOKEN_LOOKUP_BBUF_SIZE(): number {
    const locm_maxTokenLookupBbufSize: number = this.#MAX_TOKEN_LOOKUP_BBUF_SIZE;

    return locm_maxTokenLookupBbufSize;
  }


  /**
  * @method MAX_COUNTER() returns class field MAX_BBUF_SIZE = 1;
  */
  MAX_COUNTER(): number {
    const locm_maxCounter: number = this.#MAX_COUNTER;

    return locm_maxCounter;
  }


  /**
  * @setter setMaxBbufSize for the field MAX_BBUF_SIZE = 5000;
  */
  setMaxBbufSize ( maxBbufSize: number ): JaisocxOptimizedLookupTokensInterface {
    this.#MAX_BBUF_SIZE = maxBbufSize;

    return this;
  }


  /**
  * @setter setMaxTokenLookupBbufSize for the field MAX_TOKEN_LOOKUP_BBUF_SIZE = 100;
  */
  setMaxTokenLookupBbufSize ( maxTokenLookupBbufSize: number ): JaisocxOptimizedLookupTokensInterface {
    this.#MAX_TOKEN_LOOKUP_BBUF_SIZE = maxTokenLookupBbufSize;

    return this;
  }


  /**
  * @setter setMaxLenCi for the field MAX_COUNTER = 1;
  */
  setMaxLenCi ( maxLenCi: number ): JaisocxOptimizedLookupTokensInterface {
    this.#MAX_COUNTER = maxLenCi;

    return this;
  }



  /**
  * @setter JaisocxOptimizedLookupOneCharCls for the field _optimizedLookupOneCharCls = ( new JaisocxOptimizedLookupOneCharCls() );
  *   why no extension of class JaisocxOptimizedLookupOneCharCls.
  *   finer, the interface extends JaisocxOptimizedLookupOneCharInterface,
  *   the class, too, extends JaisocxOptimizedLookupOneCharCls.
  *   But, if we'd extend both, then one .ts class ain't easy to make a copy and invoke or retype
  *     for own class, without no npm or yarn, or without the base class, needed just for one method.
  *     Beyond, the methods for the lookup by tokens, might get array of numbers, offsets found by another class,
  *     since for the ASM opcode REP CMP I'd like to keep just a little function or method,
  *       whether in other programming syntax like PHP, there are similar compiled C++ methods invoked by the ASM instruction.
  */
  setOptimizedLookupOneCharCls ( cls: JaisocxOptimizedLookupOneCharInterface ): JaisocxOptimizedLookupTokensInterface {
    // @ts-ignore
    this._optimizedLookupOneCharCls = cls;

    return this;
  }

  setOptimizedLookupTokenTellCls ( cls: JaisocxOptimizedLookupTokenTellInterface ): JaisocxOptimizedLookupTokensInterface {
    // @ts-ignore
    this._optimizedLookupTokenTellCls = cls;
    this._optimizedLookupTokenTellCls;

    return this;
  }



  lookupTokens (
    in_tl_bbuf: Uint8Array,
    in_tl_tokens: Uint8Array[],
    in_tl_bbufOffsetStart: number
  ): JaisocxTokenTellRet[] {

    let locm_tl_bbuf: Uint8Array                        = in_tl_bbuf;
    let locm_tl_tokens: Uint8Array[]                    = in_tl_tokens;
    let locm_tl_bbufOffsetStart: number                 = in_tl_bbufOffsetStart;

    const CONST_H_CODE_BASE: number                     = 1;

    let arg_tl_bbufOffsetFinish: number                 = ( locm_tl_bbufOffsetStart + this.#MAX_TOKEN_LOOKUP_BBUF_SIZE - CONST_H_CODE_BASE );

    let loc_tl_ret: JaisocxTokenTellRet[]               = ( ( new Array(0) ) as JaisocxTokenTellRet[] );

    loc_tl_ret = this.lookupIncl (
      locm_tl_bbuf,
      locm_tl_tokens,
      locm_tl_bbufOffsetStart,
      arg_tl_bbufOffsetFinish
    );


    return loc_tl_ret;
  }



  lookupIncl (
    in_tlincl_bbuf: Uint8Array,
    in_tlincl_tokens: Uint8Array[],
    in_tlincl_bbufOffsetStart: number,
    in_tlincl_bbufOffsetFinish: number
  ): JaisocxTokenTellRet[] {

    let locm_tlincl_bbuf: Uint8Array                    = in_tlincl_bbuf;
    let locm_tlincl_tokens: Uint8Array[]                = in_tlincl_tokens;
    let locm_tlincl_bbufOffsetStart: number             = in_tlincl_bbufOffsetStart;
    let locm_tlincl_bbufOffsetFinish: number            = in_tlincl_bbufOffsetFinish;

    const CONST_CI_COUNTER_CODE_BASE: number            = 2;
    const CONST_H_CODE_BASE: number                     = 1;
    const CONST_CI_MOREOREQUAL_FINETUNER: number        = 1;

    let locm_tlincl_lenTokens: number                   = locm_tlincl_tokens.length;
    let loc_tlincl_arrayTokenTellRet: JaisocxTokenTellRet[] = ( ( new Array(locm_tlincl_lenTokens) ) as JaisocxTokenTellRet[] );
    let loc_tlincl_ret: JaisocxTokenTellRet[]           = ( ( new Array(0) ) as JaisocxTokenTellRet[] );

    let locm_tlincl_untilCounter: number                = 1;
    let locm_tlincl_maxCounter: number                  = 1;
    // let locm_tlincl_maxIxBbufChar: number               = 1;
    // let locm_tlincl_maxIxTokenChar: number              = 1;
    let locm_tlincl_maxIxToken: number                  = 1;
    let locm_tlincl_ixToken: number                     = 1;

    let locci_tlincl_counter: number                    = 1;
    // let locci_tlincl_offsetBbufChar: number             = 1;
    // let locci_tlincl_offsetTokenChar: number            = 1;
    let locci_tlincl_ixToken: number                    = 1;

    // let locci_tlincl_BbufChar: number|undefined          = 1;
    let locci_tlincl_TokenChar: number|undefined         = 1;
    let locci_tlincl_singleToken: Uint8Array|undefined   = ( new Uint8Array() );
    let locci_tlincl_singleTokenLookupRet: JaisocxTokenTellRet = ( new JaisocxTokenTellRet() );

    // let locci_tlincl_equals: boolean                    = false;
    let locci_tlincl_found: boolean                     = false;
    let locm_tlincl_found: boolean                      = false;


    locm_tlincl_untilCounter                            = ( locm_tlincl_lenTokens + CONST_CI_COUNTER_CODE_BASE + CONST_CI_MOREOREQUAL_FINETUNER );
    locm_tlincl_maxCounter                              = ( locm_tlincl_lenTokens + CONST_CI_COUNTER_CODE_BASE );
    // locm_tlincl_maxIxBbufChar                           = locm_tlincl_bbufOffsetFinish;
    locm_tlincl_maxIxToken                              = ( locm_tlincl_lenTokens - CONST_H_CODE_BASE );
    locci_tlincl_counter                                = 1;

    if ( locm_tlincl_maxCounter > ( this.#MAX_COUNTER + CONST_CI_COUNTER_CODE_BASE ) ) {
      locm_tlincl_maxCounter   = ( this.#MAX_COUNTER + CONST_CI_COUNTER_CODE_BASE );
      locm_tlincl_untilCounter = ( this.#MAX_COUNTER + CONST_CI_COUNTER_CODE_BASE + CONST_CI_MOREOREQUAL_FINETUNER );
      locm_tlincl_maxIxToken   = this.#MAX_COUNTER;
    }

    locci_tlincl_singleTokenLookupRet.offsetBbufTokenStart  = locm_tlincl_bbufOffsetStart;
    locci_tlincl_singleTokenLookupRet.offsetBbufTokenFinish = ( locm_tlincl_bbufOffsetStart - 1 );


    /* @start ci_tlincl_marker lookup by many tokens */
    ci_tlincl_marker: while ( locci_tlincl_counter < locm_tlincl_untilCounter ) {

      locci_tlincl_counter++;
      if ( locci_tlincl_counter > locm_tlincl_maxCounter ) {
        break ci_tlincl_marker;
      }


      locci_tlincl_ixToken                              = ( locci_tlincl_counter - CONST_CI_COUNTER_CODE_BASE );
      if ( locci_tlincl_ixToken > locm_tlincl_maxIxToken ) {
        break ci_tlincl_marker;
      }


      locci_tlincl_singleToken                          = locm_tlincl_tokens[ locci_tlincl_ixToken ];
      locm_tlincl_bbufOffsetStart                       = locci_tlincl_singleTokenLookupRet.offsetBbufTokenFinish;
      locm_tlincl_bbufOffsetStart++;

      if ( locm_tlincl_bbufOffsetFinish < locm_tlincl_bbufOffsetStart ) {
        break ci_tlincl_marker;
      }

      if ( locci_tlincl_singleToken === undefined ) {
        break ci_tlincl_marker;
      }



      locci_tlincl_TokenChar = locci_tlincl_singleToken[0];
      if ( locci_tlincl_TokenChar === undefined ) {
        break ci_tlincl_marker;
      }

      let loc_charsFound: JaisocxCharLookupRet  = ( new JaisocxCharLookupRet() );
      loc_charsFound = this._optimizedLookupOneCharCls.lookupOneChar (
        locm_tlincl_bbuf,
        ( locci_tlincl_TokenChar as number ),
        locm_tlincl_bbufOffsetStart,
        locm_tlincl_bbufOffsetFinish,
        ( this.#MAX_TOKEN_LOOKUP_BBUF_SIZE >>> 1 ),
        this.#MAX_COUNTER
      );

      if ( loc_charsFound.whetherFound === false ) {
        break ci_tlincl_marker;
      }


      let ci_tlincl_tokenTbOfFirstChar: number[] = loc_charsFound.foundBbufOffsets;

      let arg: any = {
        in_otb_bbuf: locm_tlincl_bbuf,
        in_otb_token: locci_tlincl_singleToken,
        in_otb_TbOfIxTokenFirstSymbol: ci_tlincl_tokenTbOfFirstChar,
        in_otb_bbufOffsetStart: locm_tlincl_bbufOffsetStart,
        in_otb_bbufOffsetFinish: locm_tlincl_bbufOffsetFinish,
        in_otb_tokenOffsetStart: 1,
        in_otb_tokenOffsetFinish: ( locci_tlincl_singleToken.length - CONST_H_CODE_BASE ),
        in_otb_ixTbStart: 0,
        in_otb_ixTbFinish: ( ci_tlincl_tokenTbOfFirstChar.length - CONST_H_CODE_BASE ),
        in_otb_lenTokenFirstSymbol: 1,
        in_otb_maxFound: 1,
        in_otb_maxLenCi: ci_tlincl_tokenTbOfFirstChar.length
      };

      this._optimizedLookupTokenTellCls
        .foundTokenTellTbTokenLookupIncl (
          arg.in_otb_bbuf,
          arg.in_otb_token,
          arg.in_otb_TbOfIxTokenFirstSymbol,
          arg.in_otb_bbufOffsetStart,
          arg.in_otb_bbufOffsetFinish,
          arg.in_otb_tokenOffsetStart,
          arg.in_otb_tokenOffsetFinish,
          arg.in_otb_ixTbStart,
          arg.in_otb_ixTbFinish,
          arg.in_otb_lenTokenFirstSymbol,
          arg.in_otb_maxFound,
          arg.in_otb_maxLenCi
        );

      loc_tlincl_arrayTokenTellRet[ locci_tlincl_ixToken ] = this._optimizedLookupTokenTellCls
        .oneTokenTell (
          locm_tlincl_bbuf,
          ( locci_tlincl_singleToken as Uint8Array ),
          locm_tlincl_bbufOffsetStart
        );

      locci_tlincl_singleTokenLookupRet                 = ( loc_tlincl_arrayTokenTellRet[ locci_tlincl_ixToken ] || ( new JaisocxTokenTellRet() ) );

      locci_tlincl_found                                = locci_tlincl_singleTokenLookupRet.wasTokenFound;
      if ( locci_tlincl_found === false ) {
        break ci_tlincl_marker;
      }



      continue ci_tlincl_marker;
    }
    locm_tlincl_found                                   = locci_tlincl_found;
    locm_tlincl_ixToken                                 = locci_tlincl_ixToken;
    /* @finish ci_tlincl_marker lookup by many tokens */

    if ( locm_tlincl_found === true ) {
      loc_tlincl_ret = loc_tlincl_arrayTokenTellRet;
    } else {
      loc_tlincl_ret = loc_tlincl_arrayTokenTellRet.slice( 0, locm_tlincl_ixToken );
    }


    return loc_tlincl_ret;
  }



  lookupExcl (
    in_tx_bbuf: Uint8Array,
    in_tx_tokens: Uint8Array[],
    in_tx_bbufOffsetStart: number,
    in_tx_bbufOffsetFinish: number
  ): JaisocxTokenTellRet[] {

    let locm_tx_bbuf: Uint8Array                        = in_tx_bbuf;
    let locm_tx_tokens: Uint8Array[]                    = in_tx_tokens;

    let locm_tx_bbufOffsetStart: number                 = in_tx_bbufOffsetStart;
    let locm_tx_bbufOffsetFinish: number                = in_tx_bbufOffsetFinish;

    const CONST_H_CODE_BASE: number                     = 1;

    let arg_tx_bbufOffsetFinish: number                 = ( locm_tx_bbufOffsetFinish - CONST_H_CODE_BASE );

    let loc_tx_ret: JaisocxTokenTellRet[]               = ( ( new Array(0) ) as JaisocxTokenTellRet[] );

    loc_tx_ret = this.lookupIncl (
      locm_tx_bbuf,
      locm_tx_tokens,
      locm_tx_bbufOffsetStart,
      arg_tx_bbufOffsetFinish
    );


    return loc_tx_ret;
  }



  lookupByLength (
    in_tll_bbuf: Uint8Array,
    in_tll_tokens: Uint8Array[],
    in_tll_bbufOffsetStart: number,
    in_tll_bbufNumberOfChars: number
  ): JaisocxTokenTellRet[] {

    let locm_tll_bbuf: Uint8Array                       = in_tll_bbuf;
    let locm_tll_tokens: Uint8Array[]                   = in_tll_tokens;

    let locm_tll_bbufOffsetStart: number                = in_tll_bbufOffsetStart;
    let locm_tll_bbufNumberOfChars: number              = in_tll_bbufNumberOfChars;

    const CONST_H_CODE_BASE: number                     = 1;

    let arg_tll_bbufOffsetFinish: number                = ( locm_tll_bbufOffsetStart  + locm_tll_bbufNumberOfChars  - CONST_H_CODE_BASE );

    let loc_tll_ret: JaisocxTokenTellRet[]              = ( ( new Array(0) ) as JaisocxTokenTellRet[] );

    loc_tll_ret = this.lookupIncl (
      locm_tll_bbuf,
      locm_tll_tokens,
      locm_tll_bbufOffsetStart,
      arg_tll_bbufOffsetFinish
    );


    return loc_tll_ret;
  }

}


