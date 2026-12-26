// @jaisocx OptimizedLookup/classes_optimized_lookup/JaisocxOptimizedLookupTokenCls.ts

import { JaisocxOptimizedLookupOneCharInterface } from "../interfaces_optimized_lookup/JaisocxOptimizedLookupOneCharInterface.ts";
import { JaisocxOptimizedLookupTokenInterface } from "../interfaces_optimized_lookup/JaisocxOptimizedLookupTokenInterface.ts";
import { JaisocxOptimizedLookupOneCharCls } from "./JaisocxOptimizedLookupOneCharCls.ts";
// import { JaisocxTokenLookupRet } from "../types_ooptimized_lookup/JaisocxTokenLookupRet.ts";
import { JaisocxTokenTellRet } from "../types_ooptimized_lookup/JaisocxTokenTellRet.ts";
import { JaisocxCharLookupRet } from "../types_ooptimized_lookup/JaisocxCharLookupRet.ts";



/**  @class JaisocxOptimizedLookupTokenCls
* parses the optimized efficient fast way, by numerique equality of symbols
*/
export class JaisocxOptimizedLookupTokenCls implements JaisocxOptimizedLookupTokenInterface {

  #MAX_BBUF_SIZE: number                         = 1;
  #MAX_COUNTER: number                           = 1;

  //@ts-ignore
  _optimizedLookupOneCharCls: JaisocxOptimizedLookupOneCharCls = ( new Object() );


  constructor() {
    this.#MAX_BBUF_SIZE                          = 5000;
    this.#MAX_COUNTER                            = 1;

    // @ts-ignore
    this._optimizedLookupOneCharCls                     = ( new Object() );
  }


  /**
   * @method MAX_BBUF_SIZE() returns class field MAX_BBUF_SIZE = 5000;
   */
  MAX_BBUF_SIZE(): number {
    const locm_maxBbufSize: number = this.#MAX_BBUF_SIZE;

    return locm_maxBbufSize;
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
  setMaxBbufSize ( maxBbufSize: number ): JaisocxOptimizedLookupTokenInterface {
    this.#MAX_BBUF_SIZE = maxBbufSize;

    return this;
  }


  /**
  * @setter setMaxLenCi for the field MAX_COUNTER = 1;
  */
  setMaxLenCi ( maxLenCi: number ): JaisocxOptimizedLookupTokenInterface {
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
  setOptimizedLookupOneCharCls ( cls: JaisocxOptimizedLookupOneCharInterface ): JaisocxOptimizedLookupTokenInterface {
    // @ts-ignore
    this._optimizedLookupOneCharCls = cls;

    return this;
  }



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
  ): JaisocxCharLookupRet {

    let locm_buffer: Uint8Array = in_buffer;
    let locm_charCode: number = in_charCode;
    let locm_start: number = in_start;
    let locm_finish: number = in_finish;
    let locm_maxFound: number = in_maxFound;
    let locm_maxLenghCi: number = in_maxLenghCi;


    let loc_charsFound: JaisocxCharLookupRet  = ( new JaisocxCharLookupRet() );

    loc_charsFound = this._optimizedLookupOneCharCls.lookupOneChar (
      locm_buffer,
      locm_charCode,
      locm_start,
      locm_finish,
      locm_maxFound,
      locm_maxLenghCi
    );


    return loc_charsFound;
  }



  oneTokenLookup (
    in_otl_bbuf: Uint8Array,
    in_otl_token: Uint8Array,
    in_otl_bbufOffsetStart: number
  ): JaisocxTokenTellRet {

    let locm_otl_buffer: Uint8Array                    = in_otl_bbuf;
    let locm_otl_token: Uint8Array                     = in_otl_token;
    let locm_otl_bbufOffsetStart: number               = in_otl_bbufOffsetStart;

    const CONST_H_CODE_BASE: number                    = 1;
    let loc_ret: JaisocxTokenTellRet                   = ( new JaisocxTokenTellRet() );

    let locm_otl_lenToken: number                      = locm_otl_token.byteLength;

    let arg_otl_bbufOffsetStart: number                = locm_otl_bbufOffsetStart;
    let arg_otl_bbufOffsetFinish: number               = ( locm_otl_bbufOffsetStart + locm_otl_lenToken - CONST_H_CODE_BASE );

    let arg_optl_tokenOffsetStart: number              = 0;
    let arg_optl_tokenOffsetFinish: number             = ( locm_otl_lenToken - CONST_H_CODE_BASE );



    loc_ret = this.optimizedOneTokenLookupIncl (
      locm_otl_buffer,
      locm_otl_token,
      arg_otl_bbufOffsetStart,
      arg_otl_bbufOffsetFinish,
      arg_optl_tokenOffsetStart,
      arg_optl_tokenOffsetFinish
    );


    return loc_ret;
  }



  optimizedOneTokenLookupIncl (
    in_optli_bbuf: Uint8Array,
    in_optli_token: Uint8Array,
    in_optli_bbufOffsetStart: number,
    in_optli_bbufOffsetFinish: number,
    in_optli_tokenOffsetStart: number,
    in_optli_tokenOffsetFinish: number
  ): JaisocxTokenTellRet {

    let locm_optli_bbuf: Uint8Array                     = in_optli_bbuf;
    let locm_optli_token: Uint8Array                    = in_optli_token;

    let locm_optli_bbufOffsetStart: number              = in_optli_bbufOffsetStart;
    let locm_optli_bbufOffsetFinish: number             = in_optli_bbufOffsetFinish;

    let locm_optli_tokenOffsetStart: number             = in_optli_tokenOffsetStart;
    let locm_optli_tokenOffsetFinish: number            = in_optli_tokenOffsetFinish;


    /**
     * @const   increasing to, or decreasing from, counters. The counters, for having tasks easier, are declared like unsigned number one.
     * @aim     For the very normal code, the (ci_ Ix) variables have Zero CODE_BASE. e.g. like variables for offsets.
     * @story   For secure envelope,
     *  a. the counters increase on the very first code instruction.
     *  b. any other allowed just after, and the fine-tuning if blocks, like for the break or continue instructions.
     * same like CODE_BASE of counters, zero or one. in our method, 2 ( two ).
     * in order to set other variables, where we need their Zero CODE_BASE.
     */
    const CONST_CI_COUNTER_CODE_BASE: number           = 2;
    const CONST_H_CODE_BASE: number                    = 1;

    /**
     * @const CONST_CI_MOREOREQUAL_FINETUNER
     * @story MoreOrEqual | LessOrEqual more CPU tacts than just 1 CPU tact for more | less .
     * @aim just for explaintory name, to know for where plus one or minus one.
     *         adding or subtracting number one before iterations start,
     *         in order to compare by more | less in iterations,
     *         saving up on every iteration CPU tacts.
     */
    const CONST_CI_MOREOREQUAL_FINETUNER: number       = 1;

    let locm_optli_maxLenCi: number                     = this.#MAX_COUNTER;


    let loc_optli_ret: JaisocxTokenTellRet              = ( new JaisocxTokenTellRet() );

    let locm_optli_bbufLength: number                   = locm_optli_bbuf.byteLength;
    let locm_optli_lastIxBbuf: number                   = ( locm_optli_bbufLength - CONST_H_CODE_BASE );

    let locm_optli_tokenLength: number                  = locm_optli_token.byteLength;
    let locm_optli_lastIxToken: number                  = ( locm_optli_tokenLength - CONST_H_CODE_BASE );

    if ( locm_optli_bbufOffsetFinish < locm_optli_bbufOffsetStart ) {
      throw ( new Error( "Array OutOfBounds. The bbuf's finish offset smaller than the start offset." ) );
    }
    if ( locm_optli_tokenOffsetFinish < locm_optli_tokenOffsetStart ) {
      throw ( new Error( "Array OutOfBounds. The token's finish offset smaller than the start offset." ) );
    }

    if ( locm_optli_bbufOffsetFinish > locm_optli_lastIxBbuf ) {
      locm_optli_bbufOffsetFinish                       = locm_optli_lastIxBbuf;
    }
    if ( locm_optli_tokenOffsetFinish > locm_optli_lastIxToken ) {
      locm_optli_tokenOffsetFinish                      = locm_optli_lastIxToken;
    }


    let locm_optli_bbufNumberOfBytesToCompare: number   = ( ( locm_optli_bbufOffsetFinish  - locm_optli_bbufOffsetStart )  + CONST_H_CODE_BASE );
    let locm_optli_tokenNumberOfBytesToCompare: number  = ( ( locm_optli_tokenOffsetFinish - locm_optli_tokenOffsetStart ) + CONST_H_CODE_BASE );

    loc_optli_ret.wasLookupUnbroken                     = true;
    loc_optli_ret.wasLookupShorter                      = false;

    if ( locm_optli_tokenNumberOfBytesToCompare > locm_optli_maxLenCi ) {
      locm_optli_tokenNumberOfBytesToCompare            = locm_optli_maxLenCi;
      loc_optli_ret.wasLookupShorter                    = true;
    }

    if ( locm_optli_tokenNumberOfBytesToCompare > locm_optli_bbufNumberOfBytesToCompare ) {
      locm_optli_tokenNumberOfBytesToCompare            = locm_optli_bbufNumberOfBytesToCompare;
      loc_optli_ret.wasLookupShorter                    = true;
    }

    if ( locm_optli_bbufNumberOfBytesToCompare > locm_optli_tokenNumberOfBytesToCompare ) {
      locm_optli_bbufNumberOfBytesToCompare             = locm_optli_tokenNumberOfBytesToCompare;
      locm_optli_bbufOffsetFinish                       = (  locm_optli_bbufOffsetStart + locm_optli_bbufNumberOfBytesToCompare  - CONST_H_CODE_BASE );
    }

    locm_optli_tokenOffsetFinish                        = ( locm_optli_tokenOffsetStart + locm_optli_tokenNumberOfBytesToCompare - CONST_H_CODE_BASE );



    let locm_optli_untilCounter: number                 = 1;
    let locm_optli_maxCounter: number                   = 1;
    let locm_optli_maxIxBbufChar: number                = 1;
    // let locm_optli_maxIxTokenChar: number               = 1;

    let locci_optli_counter: number                     = 1;
    let locci_optli_ixBbufChar: number                  = 1;
    let locci_optli_ixTokenChar: number                 = 1;

    let locci_optli_BbufChar: number|undefined           = 1;
    let locci_optli_TokenChar: number|undefined          = 1;

    let locci_optli_equals: boolean                     = false;
    // let locm_optli_equals: boolean                      = false;


    locm_optli_untilCounter                             = ( locm_optli_tokenOffsetFinish + CONST_CI_COUNTER_CODE_BASE + CONST_CI_MOREOREQUAL_FINETUNER );
    locm_optli_maxCounter                               = ( locm_optli_tokenOffsetFinish + CONST_CI_COUNTER_CODE_BASE );
    locm_optli_maxIxBbufChar                            = locm_optli_bbufOffsetFinish;
    // locm_optli_maxIxTokenChar                           = locm_optli_tokenOffsetFinish;
    locci_optli_counter                                 = 1;

    ci_optli_marker: while ( locci_optli_counter < locm_optli_untilCounter ) {

      locci_optli_counter++;
      if ( locci_optli_counter > locm_optli_maxCounter ) {
        break ci_optli_marker;
      }


      locci_optli_ixBbufChar                            = (  locm_optli_bbufOffsetStart + locci_optli_counter - CONST_CI_COUNTER_CODE_BASE );
      if ( locci_optli_ixBbufChar > locm_optli_maxIxBbufChar ) {
        break ci_optli_marker;
      }
      /* if ( locci_optli_ixBbufChar > locm_optli_bbufOffsetFinish ) {
        break ci_optli_marker;
      } */
      /* if ( locci_optli_ixBbufChar > locm_optli_lastIxBbuf ) {
        break ci_optli_marker;
      } */


      locci_optli_ixTokenChar                           = ( locm_optli_tokenOffsetStart + locci_optli_counter - CONST_CI_COUNTER_CODE_BASE );
      /* if ( locci_optli_ixTokenChar > locm_optli_maxIxTokenChar ) {
        break ci_optli_marker;
      } */
      /* if ( locci_optli_ixTokenChar > locm_optli_tokenOffsetFinish ) {
        break ci_optli_marker;
      } */
      /* if ( locci_optli_ixTokenChar > locm_optli_lastIxToken ) {
        break ci_optli_marker;
      } */


      locci_optli_BbufChar                              = locm_optli_bbuf[ locci_optli_ixBbufChar ];
      locci_optli_TokenChar                             = locm_optli_token[ locci_optli_ixTokenChar ];

      locci_optli_equals                                = ( locci_optli_BbufChar === locci_optli_TokenChar );
      if ( locci_optli_equals === false ) {
        loc_optli_ret.wasLookupShorter                  = true;
        loc_optli_ret.wasLookupUnbroken                 = false;

        break ci_optli_marker;
      }

      continue ci_optli_marker;
    }
    /* @finish ci_optli_marker comparing every char of bbuf and token */


    loc_optli_ret.wasTokenFound                         = ( ( loc_optli_ret.wasLookupUnbroken === true ) && ( loc_optli_ret.wasLookupShorter === false ) );
    loc_optli_ret.unbrokenNumberOfBytes                 = ( locci_optli_counter - CONST_CI_COUNTER_CODE_BASE + CONST_H_CODE_BASE );

    loc_optli_ret.tokenLength                           = locm_optli_tokenLength;
    loc_optli_ret.tokenOffsetStart                      = locm_optli_tokenOffsetStart;
    loc_optli_ret.tokenOffsetFinish                     = locm_optli_tokenOffsetFinish;
    loc_optli_ret.tokenLookupFinish                     = locci_optli_ixTokenChar;

    loc_optli_ret.offsetBbufTokenStart                  = locm_optli_bbufOffsetStart;
    loc_optli_ret.offsetBbufTokenFinish                 = locm_optli_bbufOffsetFinish;

    loc_optli_ret.bbufOffset                            = locci_optli_ixBbufChar;
    loc_optli_ret.bbufLength                            = locm_optli_bbufLength;


    return loc_optli_ret;
  }



  optimizedOneTokenLookupExcl (
    in_optle_bbuf: Uint8Array,
    in_optle_token: Uint8Array,
    in_optle_bbufOffsetStart: number,
    in_optle_bbufOffsetFinish: number,
    in_optle_tokenOffsetStart: number,
    in_optle_tokenOffsetFinish: number
  ): JaisocxTokenTellRet {

    let locm_optle_bbuf: Uint8Array                     = in_optle_bbuf;
    let locm_optle_token: Uint8Array                    = in_optle_token;

    let locm_optle_bbufOffsetStart: number              = in_optle_bbufOffsetStart;
    let locm_optle_bbufOffsetFinish: number             = in_optle_bbufOffsetFinish;

    let locm_optle_tokenOffsetStart: number             = in_optle_tokenOffsetStart;
    let locm_optle_tokenOffsetFinish: number            = in_optle_tokenOffsetFinish;

    const CONST_H_CODE_BASE: number                     = 1;

    let arg_optle_bbufOffsetFinish: number              = ( locm_optle_bbufOffsetFinish  + CONST_H_CODE_BASE );
    let arg_optle_tokenOffsetFinish: number             = ( locm_optle_tokenOffsetFinish + CONST_H_CODE_BASE );

    let loc_optle_ret: JaisocxTokenTellRet              = ( new JaisocxTokenTellRet() );

    loc_optle_ret = this.optimizedOneTokenLookupIncl (
      locm_optle_bbuf,
      locm_optle_token,
      locm_optle_bbufOffsetStart,
      arg_optle_bbufOffsetFinish,
      locm_optle_tokenOffsetStart,
      arg_optle_tokenOffsetFinish
    );


    return loc_optle_ret;
  }



  optimizedOneTokenLookupByLength (
    in_optll_bbuf: Uint8Array,
    in_optll_token: Uint8Array,
    in_optll_bbufOffsetStart: number,
    in_optll_bbufNumberOfChars: number,
    in_optll_tokenOffsetStart: number,
    in_optll_tokenNumberOfChars: number
  ): JaisocxTokenTellRet {

    let locm_optll_bbuf: Uint8Array                     = in_optll_bbuf;
    let locm_optll_token: Uint8Array                    = in_optll_token;

    let locm_optll_bbufOffsetStart: number              = in_optll_bbufOffsetStart;
    let locm_optll_bbufNumberOfChars: number            = in_optll_bbufNumberOfChars;

    let locm_optll_tokenOffsetStart: number             = in_optll_tokenOffsetStart;
    let locm_optll_tokenNumberOfChars: number           = in_optll_tokenNumberOfChars;

    const CONST_H_CODE_BASE: number                     = 1;

    let arg_optll_bbufOffsetFinish: number              = ( locm_optll_bbufOffsetStart  + locm_optll_bbufNumberOfChars  - CONST_H_CODE_BASE );
    let arg_optll_tokenOffsetFinish: number             = ( locm_optll_tokenOffsetStart + locm_optll_tokenNumberOfChars - CONST_H_CODE_BASE );

    let loc_optll_ret: JaisocxTokenTellRet              = ( new JaisocxTokenTellRet() );

    loc_optll_ret = this.optimizedOneTokenLookupIncl (
      locm_optll_bbuf,
      locm_optll_token,
      locm_optll_bbufOffsetStart,
      arg_optll_bbufOffsetFinish,
      locm_optll_tokenOffsetStart,
      arg_optll_tokenOffsetFinish
    );


    return loc_optll_ret;
  }



  tokenLookup (
    in_tl_bbuf: Uint8Array,
    in_tl_tokens: Uint8Array[],
    in_tl_bbufOffsetStart: number
  ): JaisocxTokenTellRet[] {

    let locm_tl_bbuf: Uint8Array                      = in_tl_bbuf;
    let locm_tl_tokens: Uint8Array[]                  = in_tl_tokens;
    let locm_tl_bbufOffsetStart: number               = in_tl_bbufOffsetStart;

    const CONST_H_CODE_BASE: number                   = 1;

    let arg_tl_bbufOffsetFinish: number               = ( this.#MAX_BBUF_SIZE - locm_tl_bbufOffsetStart - CONST_H_CODE_BASE );

    let loc_tl_ret: JaisocxTokenTellRet[]             = ( ( new Array(0) ) as JaisocxTokenTellRet[] );

    loc_tl_ret = this.optimizedTokenLookupIncl (
      locm_tl_bbuf,
      locm_tl_tokens,
      locm_tl_bbufOffsetStart,
      arg_tl_bbufOffsetFinish
    );


    return loc_tl_ret;
  }



  // @ts-ignore
  optimizedTokenLookupIncl (
    // @ts-ignore
    in_tlincl_bbuf: Uint8Array,
    // @ts-ignore
    in_tlincl_tokens: Uint8Array[],
    // @ts-ignore
    in_tlincl_bbufOffsetStart: number,
    // @ts-ignore
    in_tlincl_bbufOffsetFinish: number
  ): JaisocxTokenTellRet[] {

    throw new Error ( "Method wasn't written." );

  }



  optimizedTokenLookupExcl (
    in_tx_bbuf: Uint8Array,
    in_tx_tokens: Uint8Array[],
    in_tx_bbufOffsetStart: number,
    in_tx_bbufOffsetFinish: number
  ): JaisocxTokenTellRet[] {

    let locm_tx_bbuf: Uint8Array                      = in_tx_bbuf;
    let locm_tx_tokens: Uint8Array[]                  = in_tx_tokens;

    let locm_tx_bbufOffsetStart: number               = in_tx_bbufOffsetStart;
    let locm_tx_bbufOffsetFinish: number              = in_tx_bbufOffsetFinish;

    const CONST_H_CODE_BASE: number                   = 1;

    let arg_tx_bbufOffsetFinish: number               = ( locm_tx_bbufOffsetFinish + CONST_H_CODE_BASE );

    let loc_tx_ret: JaisocxTokenTellRet[]             = ( ( new Array(0) ) as JaisocxTokenTellRet[] );

    loc_tx_ret = this.optimizedTokenLookupIncl (
      locm_tx_bbuf,
      locm_tx_tokens,
      locm_tx_bbufOffsetStart,
      arg_tx_bbufOffsetFinish
    );


    return loc_tx_ret;
  }



  optimizedTokenLookupByLength (
    in_tll_bbuf: Uint8Array,
    in_tll_tokens: Uint8Array[],
    in_tll_bbufOffsetStart: number,
    in_tll_bbufNumberOfChars: number
  ): JaisocxTokenTellRet[] {

    let locm_tll_bbuf: Uint8Array                     = in_tll_bbuf;
    let locm_tll_tokens: Uint8Array[]                 = in_tll_tokens;

    let locm_tll_bbufOffsetStart: number              = in_tll_bbufOffsetStart;
    let locm_tll_bbufNumberOfChars: number            = in_tll_bbufNumberOfChars;

    const CONST_H_CODE_BASE: number                   = 1;

    let arg_tll_bbufOffsetFinish: number              = ( locm_tll_bbufOffsetStart  + locm_tll_bbufNumberOfChars  - CONST_H_CODE_BASE );

    let loc_tll_ret: JaisocxTokenTellRet[]            = ( ( new Array(0) ) as JaisocxTokenTellRet[] );

    loc_tll_ret = this.optimizedTokenLookupIncl (
      locm_tll_bbuf,
      locm_tll_tokens,
      locm_tll_bbufOffsetStart,
      arg_tll_bbufOffsetFinish
    );


    return loc_tll_ret;
  }



  // @ts-ignore
  offsetsTbTokenLookup (
    // @ts-ignore
    in_otb_bbuf: Uint8Array,
    // @ts-ignore
    in_otb_tokens: Uint8Array[],
    // @ts-ignore
    in_otb_ixTbTokenFirstSymbol: number[],
    // @ts-ignore
    in_otb_bbufOffsetStart: number,
    // @ts-ignore
    in_otb_bbufOffsetFinish: number,
    // @ts-ignore
    in_otb_tokenOffsetStart: number,
    // @ts-ignore
    in_otb_tokenOffsetFinish: number,
    // @ts-ignore
    in_otb_ixTbStart: number,
    // @ts-ignore
    in_otb_ixTbFinish: number,
    // @ts-ignore
    in_otb_maxFound: number,
    // @ts-ignore
    in_otb_maxLenCi: number
    // @ts-ignore
  ): JaisocxTokenTellRet[][] {

    throw new Error ( "Method wasn't written." );

    /* let loc_otb_bbuf: Uint8Array = in_otb_bbuf;
    let loc_otb_token: Uint8Array = in_otb_token;
    let loc_otb_ixTbTokenFirstSymbol: number[] = in_otb_ixTbTokenFirstSymbol;
    let loc_otb_bbufOffsetStart: number = in_otb_bbufOffsetStart;
    let loc_otb_bbufOffsetFinish: number = in_otb_bbufOffsetFinish;
    let loc_otb_tokenOffsetStart: number = in_otb_tokenOffsetStart;
    let loc_otb_tokenOffsetFinish: number = in_otb_tokenOffsetFinish;
    let loc_otb_ixTbStart: number = in_otb_ixTbStart;
    let loc_otb_ixTbFinish: number = in_otb_ixTbFinish;
    let loc_otb_maxFound: number = in_otb_maxFound;
    let loc_otb_maxLenCi: number = in_otb_maxLenCi;


    let loc_charsFound: JaisocxTokenLookupRet[]  = ( ( new Array(1) ) as JaisocxTokenLookupRet[] );


    return loc_charsFound; */
  }

}


