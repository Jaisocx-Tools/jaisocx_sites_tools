// @jaisocx OptimizedLookup/classes_optimized_lookup/JaisocxOptimizedLookupTokenTellCls.ts

import { JaisocxOptimizedLookupOneCharInterface } from "../interfaces_optimized_lookup/JaisocxOptimizedLookupOneCharInterface.ts";
import { JaisocxOptimizedLookupTokenTellInterface } from "../interfaces_optimized_lookup/JaisocxOptimizedLookupTokenTellInterface.ts";
import { JaisocxOptimizedLookupOneCharCls } from "./JaisocxOptimizedLookupOneCharCls.ts";
import { JaisocxTokenTellRet } from "../types_optimized_lookup/JaisocxTokenTellRet.ts";
import { JaisocxCharLookupRet } from "../types_optimized_lookup/JaisocxCharLookupRet.ts";



/**  @class JaisocxOptimizedLookupTokenTellCls
* parses the optimized efficient fast way, by numerique equality of symbols
*/
export class JaisocxOptimizedLookupTokenTellCls implements JaisocxOptimizedLookupTokenTellInterface {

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
  setMaxBbufSize ( maxBbufSize: number ): JaisocxOptimizedLookupTokenTellInterface {
    this.#MAX_BBUF_SIZE = maxBbufSize;

    return this;
  }


  /**
  * @setter setMaxLenCi for the field MAX_COUNTER = 1;
  */
  setMaxLenCi ( maxLenCi: number ): JaisocxOptimizedLookupTokenTellInterface {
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
  setOptimizedLookupOneCharCls ( cls: JaisocxOptimizedLookupOneCharInterface ): JaisocxOptimizedLookupTokenTellInterface {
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



  oneTokenTell (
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



    loc_ret = this.tellOneTokenIncl (
      locm_otl_buffer,
      locm_otl_token,
      arg_otl_bbufOffsetStart,
      arg_otl_bbufOffsetFinish,
      arg_optl_tokenOffsetStart,
      arg_optl_tokenOffsetFinish
    );


    return loc_ret;
  }



  tellOneTokenIncl (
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
    const CONST_CI_COUNTER_CODE_BASE: number            = 2;
    const CONST_H_CODE_BASE: number                     = 1;

    /**
     * @const CONST_CI_MOREOREQUAL_FINETUNER
     * @story MoreOrEqual | LessOrEqual more CPU tacts than just 1 CPU tact for more | less .
     * @aim just for explaintory name, to know for where plus one or minus one.
     *         adding or subtracting number one before iterations start,
     *         in order to compare by more | less in iterations,
     *         saving up on every iteration CPU tacts.
     */
    const CONST_CI_MOREOREQUAL_FINETUNER: number        = 1;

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



  tellOneTokenExcl (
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

    let arg_optle_bbufOffsetFinish: number              = ( locm_optle_bbufOffsetFinish  - CONST_H_CODE_BASE );
    let arg_optle_tokenOffsetFinish: number             = ( locm_optle_tokenOffsetFinish - CONST_H_CODE_BASE );

    let loc_optle_ret: JaisocxTokenTellRet              = ( new JaisocxTokenTellRet() );

    loc_optle_ret = this.tellOneTokenIncl (
      locm_optle_bbuf,
      locm_optle_token,
      locm_optle_bbufOffsetStart,
      arg_optle_bbufOffsetFinish,
      locm_optle_tokenOffsetStart,
      arg_optle_tokenOffsetFinish
    );


    return loc_optle_ret;
  }



  tellOneTokenByLength (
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

    loc_optll_ret = this.tellOneTokenIncl (
      locm_optll_bbuf,
      locm_optll_token,
      locm_optll_bbufOffsetStart,
      arg_optll_bbufOffsetFinish,
      locm_optll_tokenOffsetStart,
      arg_optll_tokenOffsetFinish
    );


    return loc_optll_ret;
  }



  offsetsTbTokenLookup (
    in_otb_bbuf: Uint8Array,
    in_otb_token: Uint8Array,
    in_otb_ixTbTokenFirstSymbol: number[],
    in_otb_bbufOffsetStart: number,
    in_otb_bbufOffsetFinish: number,
    in_otb_tokenOffsetStart: number,
    in_otb_tokenOffsetFinish: number,
    in_otb_ixTbStart: number,
    in_otb_ixTbFinish: number,
    in_otb_maxFound: number,
    in_otb_maxLenCi: number
  ): JaisocxTokenTellRet[] {

    let loc_otb_bbuf: Uint8Array = in_otb_bbuf;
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


    const CONST_CI_COUNTER_CODE_BASE: number            = 2;
    const CONST_H_CODE_BASE: number                     = 1;
    const CONST_CI_MOREOREQUAL_FINETUNER: number        = 1;

    let locm_tlincl_lenTb: number                       = loc_otb_ixTbTokenFirstSymbol.length;
    let loc_tlincl_arrayTokenTellRet: JaisocxTokenTellRet[] = ( ( new Array(locm_tlincl_lenTb) ) as JaisocxTokenTellRet[] );
    let loc_tlincl_ret: JaisocxTokenTellRet[]           = ( ( new Array(0) ) as JaisocxTokenTellRet[] );

    let locm_tlincl_untilCounter: number                = 1;
    let locm_tlincl_maxCounter: number                  = 1;
    let locm_tlincl_maxIxBbufChar: number               = 1;
    let locm_tlincl_maxIxTokenChar: number              = 1;

    let locci_tlincl_counter: number                    = 1;
    let locci_tlincl_offsetBbufChar: number             = 1;
    let locci_tlincl_offsetTokenChar: number            = 1;
    let locci_tlincl_ixToken: number                    = 1;

    let locci_tlincl_BbufChar: number|undefined          = 1;
    let locci_tlincl_TokenChar: number|undefined         = 1;

    let locci_tlincl_equals: boolean                    = false;
    let locci_tlincl_found: boolean                     = false;
    let locm_tlincl_found: boolean                      = false;


    locm_tlincl_untilCounter                            = ( locm_tlincl_lenTb + CONST_CI_COUNTER_CODE_BASE + CONST_CI_MOREOREQUAL_FINETUNER );
    locm_tlincl_maxCounter                              = ( locm_tlincl_lenTb + CONST_CI_COUNTER_CODE_BASE );
    locm_tlincl_maxIxBbufChar                           = loc_otb_bbufOffsetFinish;
    locm_tlincl_maxIxTokenChar                          = ( loc_otb_token.length - CONST_H_CODE_BASE );
    locci_tlincl_counter                                = 1;

    if ( locm_tlincl_maxCounter > ( this.#MAX_COUNTER + CONST_CI_COUNTER_CODE_BASE ) ) {
      locm_tlincl_maxCounter     = ( this.#MAX_COUNTER + CONST_CI_COUNTER_CODE_BASE );
      locm_tlincl_untilCounter   = ( this.#MAX_COUNTER + CONST_CI_COUNTER_CODE_BASE + CONST_CI_MOREOREQUAL_FINETUNER );
      locm_tlincl_maxIxTokenChar = this.#MAX_COUNTER;
    }

    locci_tlincl_singleTokenLookupRet.offsetBbufTokenStart  = locm_tlincl_bbufOffsetStart;
    locci_tlincl_singleTokenLookupRet.offsetBbufTokenFinish = ( locm_tlincl_bbufOffsetStart - 1 );


    /* @start ci_tlincl_marker lookup by many tokens */
    ci_tlincl_marker: while ( locci_tlincl_counter < locm_tlincl_untilCounter ) {

      locci_tlincl_counter++;
      if ( locci_tlincl_counter > locm_tlincl_maxCounter ) {
        break ci_tlincl_marker;
      }


      locci_tlincl_offsetBbufChar = ( loc_otb_bbufOffsetStart + locci_tlincl_counter - CONST_CI_COUNTER_CODE_BASE );
      if ( locci_tlincl_offsetBbufChar > locm_tlincl_maxIxBbufChar ) {
        break ci_tlincl_marker;
      }



      continue ci_tlincl_marker;
    }


    return loc_charsFound;
  }

}


