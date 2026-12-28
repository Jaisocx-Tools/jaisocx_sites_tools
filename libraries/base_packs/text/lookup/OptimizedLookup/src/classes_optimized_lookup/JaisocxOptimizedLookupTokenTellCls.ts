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
    let arg_otl_bbufOffsetFinishIncl: number           = ( locm_otl_bbufOffsetStart + locm_otl_lenToken - CONST_H_CODE_BASE );

    let arg_optl_tokenOffsetStart: number              = 0;
    let arg_optl_tokenOffsetFinishIncl: number         = ( locm_otl_lenToken - CONST_H_CODE_BASE );



    loc_ret = this.tellOneTokenIncl (
      locm_otl_buffer,
      locm_otl_token,
      arg_otl_bbufOffsetStart,
      arg_otl_bbufOffsetFinishIncl,
      arg_optl_tokenOffsetStart,
      arg_optl_tokenOffsetFinishIncl
    );


    return loc_ret;
  }



  tellOneTokenIncl (
    in_optli_bbuf: Uint8Array,
    in_optli_token: Uint8Array,
    in_optli_bbufOffsetStart: number,
    in_optli_bbufOffsetFinishIncl: number,
    in_optli_tokenOffsetStart: number,
    in_optli_tokenOffsetFinishIncl: number
  ): JaisocxTokenTellRet {

    let locm_optli_bbuf: Uint8Array                     = in_optli_bbuf;
    let locm_optli_token: Uint8Array                    = in_optli_token;

    let locm_optli_bbufOffsetStart: number              = in_optli_bbufOffsetStart;
    let locm_optli_bbufOffsetFinish: number             = in_optli_bbufOffsetFinishIncl;

    let locm_optli_tokenOffsetStart: number             = in_optli_tokenOffsetStart;
    let locm_optli_tokenOffsetFinish: number            = in_optli_tokenOffsetFinishIncl;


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
    in_optle_bbufOffsetFinishExcl: number,
    in_optle_tokenOffsetStart: number,
    in_optle_tokenOffsetFinishExcl: number
  ): JaisocxTokenTellRet {

    let locm_optle_bbuf: Uint8Array                     = in_optle_bbuf;
    let locm_optle_token: Uint8Array                    = in_optle_token;

    let locm_optle_bbufOffsetStart: number              = in_optle_bbufOffsetStart;
    let locm_optle_bbufOffsetFinishExcl: number         = in_optle_bbufOffsetFinishExcl;

    let locm_optle_tokenOffsetStart: number             = in_optle_tokenOffsetStart;
    let locm_optle_tokenOffsetFinishExcl: number        = in_optle_tokenOffsetFinishExcl;

    const CONST_H_CODE_BASE: number                     = 1;

    let arg_optle_bbufOffsetFinishIncl: number          = ( locm_optle_bbufOffsetFinishExcl  - CONST_H_CODE_BASE );
    let arg_optle_tokenOffsetFinishIncl: number         = ( locm_optle_tokenOffsetFinishExcl - CONST_H_CODE_BASE );

    let loc_optle_ret: JaisocxTokenTellRet              = ( new JaisocxTokenTellRet() );

    loc_optle_ret = this.tellOneTokenIncl (
      locm_optle_bbuf,
      locm_optle_token,
      locm_optle_bbufOffsetStart,
      arg_optle_bbufOffsetFinishIncl,
      locm_optle_tokenOffsetStart,
      arg_optle_tokenOffsetFinishIncl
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

    let arg_optll_bbufOffsetFinishIncl: number          = ( locm_optll_bbufOffsetStart  + locm_optll_bbufNumberOfChars  - CONST_H_CODE_BASE );
    let arg_optll_tokenOffsetFinishIncl: number         = ( locm_optll_tokenOffsetStart + locm_optll_tokenNumberOfChars - CONST_H_CODE_BASE );

    let loc_optll_ret: JaisocxTokenTellRet              = ( new JaisocxTokenTellRet() );

    loc_optll_ret = this.tellOneTokenIncl (
      locm_optll_bbuf,
      locm_optll_token,
      locm_optll_bbufOffsetStart,
      arg_optll_bbufOffsetFinishIncl,
      locm_optll_tokenOffsetStart,
      arg_optll_tokenOffsetFinishIncl
    );


    return loc_optll_ret;
  }



  tokenTellTbTokenLookupIncl (
    in_otb_bbuf: Uint8Array,
    in_otb_token: Uint8Array,
    in_otb_TbOfIxTokenFirstSymbol: number[],
    in_otb_maxFound: number
  ): number[][] {

    let arg_otb_bbufOffsetStart: number        = ( in_otb_TbOfIxTokenFirstSymbol[0] || 0 );
    let arg_otb_bbufOffsetFinishIncl: number   = ( in_otb_bbuf.length - 1 );
    let arg_otb_tokenOffsetStart: number       = 0;
    let arg_otb_tokenOffsetFinishIncl: number  = ( in_otb_token.length - 1 );
    let arg_otb_ixTbStart: number              = 0;
    let arg_otb_ixTbFinishIncl: number         = ( in_otb_TbOfIxTokenFirstSymbol.length - 1 );
    let arg_otb_lenTokenFirstSymbol: number    = 1;
    let arg_otb_maxLenCi: number               = this.#MAX_COUNTER;

    let locm_foundTokenOffsets: number[][] = this.foundOffsetsTbTokenLookupIncl (
      in_otb_bbuf,
      in_otb_token,
      in_otb_TbOfIxTokenFirstSymbol,
      arg_otb_bbufOffsetStart,
      arg_otb_bbufOffsetFinishIncl,
      arg_otb_tokenOffsetStart,
      arg_otb_tokenOffsetFinishIncl,
      arg_otb_ixTbStart,
      arg_otb_ixTbFinishIncl,
      arg_otb_lenTokenFirstSymbol,
      in_otb_maxFound,
      arg_otb_maxLenCi
    );


    return locm_foundTokenOffsets;
  }



  lookupOneNextTokenIncl (
    in_otb_bbuf: Uint8Array,
    in_otb_token: Uint8Array,
    in_otb_bbufOffsetStart: number,
    in_otb_bbufOffsetFinishIncl: number
  ): number[] {

    let ret_foundTokenOffset: number[] = ( ( new Array(2) ) as number[] );

    let nextTokenFirstCharLookupRet: JaisocxCharLookupRet = this.lookupOneChar (
      in_otb_bbuf,
      // @ts-ignore
      in_otb_token[0],
      in_otb_bbufOffsetStart,
      in_otb_bbufOffsetFinishIncl,
      ( in_otb_bbufOffsetFinishIncl - in_otb_bbufOffsetStart ),
      ( in_otb_bbufOffsetFinishIncl - in_otb_bbufOffsetStart )
    );

    let locm_foundTokenOffsets: number[][] = this.foundOffsetsTbTokenLookupIncl (
      in_otb_bbuf,
      in_otb_token,
      nextTokenFirstCharLookupRet.foundBbufOffsets,
      in_otb_bbufOffsetStart,
      in_otb_bbufOffsetFinishIncl,
      0,
      ( in_otb_token.length - 1 ),
      0,
      ( nextTokenFirstCharLookupRet.foundBbufOffsets.length - 1 ),
      1,
      1,
      nextTokenFirstCharLookupRet.foundBbufOffsets.length
    );

    // @ts-ignore
    ret_foundTokenOffset = locm_foundTokenOffsets[0];


    return ret_foundTokenOffset;
  }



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
  ): JaisocxTokenTellRet[] {

    let ret_foundTokenOffsets: JaisocxTokenTellRet[]  = ( ( new Array(0) ) as JaisocxTokenTellRet[] );

    let nextTokenFirstCharLookupRet: JaisocxCharLookupRet = this.lookupOneChar (
      in_otb_bbuf,
      // @ts-ignore
      in_otb_token[0],
      in_otb_bbufOffsetStart,
      in_otb_bbufOffsetFinishIncl,
      ( in_otb_bbufOffsetFinishIncl - in_otb_bbufOffsetStart ),
      ( in_otb_bbufOffsetFinishIncl - in_otb_bbufOffsetStart )
    );

    let locm_foundTokenOffsets: JaisocxTokenTellRet[] = this.foundTokenTellTbTokenLookupIncl (
      in_otb_bbuf,
      in_otb_token,
      nextTokenFirstCharLookupRet.foundBbufOffsets,
      in_otb_bbufOffsetStart,
      in_otb_bbufOffsetFinishIncl,
      in_otb_tokenOffsetStart,
      in_otb_tokenOffsetFinishIncl,
      0,
      ( nextTokenFirstCharLookupRet.foundBbufOffsets.length - 1 ),
      in_otb_lenTokenFirstSymbol,
      in_otb_maxFound,
      in_otb_maxLenCi
    );

    ret_foundTokenOffsets = locm_foundTokenOffsets;


    return ret_foundTokenOffsets;
  }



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
  ): JaisocxTokenTellRet[] {

    let loc_otb_bbuf: Uint8Array = in_otb_bbuf;
    let loc_otb_token: Uint8Array = in_otb_token;
    let loc_otb_TbOfIxTokenFirstSymbol: number[] = in_otb_TbOfIxTokenFirstSymbol;
    let loc_otb_bbufOffsetStart: number = in_otb_bbufOffsetStart;
    let loc_otb_bbufOffsetFinish: number = in_otb_bbufOffsetFinishIncl;
    let loc_otb_tokenOffsetStart: number = in_otb_tokenOffsetStart;
    let loc_otb_tokenOffsetFinish: number = in_otb_tokenOffsetFinishIncl;
    let loc_otb_ixTbStart: number = in_otb_ixTbStart;
    let loc_otb_ixTbFinish: number = in_otb_ixTbFinishIncl;
    let loc_otb_lenTokenFirstSymbol: number = in_otb_lenTokenFirstSymbol;
    let loc_otb_maxFound: number = in_otb_maxFound;
    let loc_otb_maxLenCi: number = in_otb_maxLenCi;


    const CONST_CI_COUNTER_CODE_BASE: number            = 2;
    const CONST_H_CODE_BASE: number                     = 1;
    const CONST_CI_MOREOREQUAL_FINETUNER: number        = 1;

    let locm_otb_lenBbuf: number                        = in_otb_bbuf.length;
    let locm_otb_lenToken: number                       = in_otb_token.length;
    let locm_otb_lenTb: number                          = loc_otb_TbOfIxTokenFirstSymbol.length;

    let loc_otb_arrayTokenTellRet: JaisocxTokenTellRet[] = ( ( new Array(locm_otb_lenTb) ) as JaisocxTokenTellRet[] );
    let loc_otb_ret: JaisocxTokenTellRet[]              = ( ( new Array(0) ) as JaisocxTokenTellRet[] );
    let locci_otb_tokenTellRet: JaisocxTokenTellRet|undefined = ( new JaisocxTokenTellRet() );

    let locm_otb_untilCounter: number                = 1;
    let locm_otb_maxCounter: number                  = 1;
    let locm_otb_maxIxTb: number                     = 1;
    let locm_otb_maxIxBbufChar: number               = 1;
    let locm_otb_maxIxTokenChar: number              = 1;
    let locm_otb_finetunedMaxFound: number            = 1;


    let locci_otb_counter: number                    = 1;
    let locci_otb_ixTb: number                       = 1;
    let locci_otb_offsetBbufChar: number|undefined    = 1;
    // let locci_otb_offsetTokenChar: number            = 1;
    let locci_otb_ixTokenTellRet: number             = 1;
    let locci_otb_ixFoundTokenTellRet: number        = 1;

    // let locci_otb_BbufChar: number|undefined          = 1;
    // let locci_otb_TokenChar: number|undefined         = 1;

    // let locci_otb_equals: boolean                    = false;
    // let locci_otb_found: boolean                     = false;
    // let locm_otb_found: boolean                      = false;



    locci_otb_counter                                = ( loc_otb_ixTbStart + CONST_H_CODE_BASE );

    locm_otb_untilCounter                            = ( locm_otb_lenTb + CONST_CI_COUNTER_CODE_BASE + CONST_CI_MOREOREQUAL_FINETUNER );
    locm_otb_maxCounter                              = ( locm_otb_lenTb + CONST_CI_COUNTER_CODE_BASE );
    locm_otb_maxIxTb                                 = ( locm_otb_lenTb - CONST_H_CODE_BASE );

    if ( locm_otb_maxIxTb > loc_otb_ixTbFinish ) {
      locm_otb_untilCounter                            = ( loc_otb_ixTbFinish + CONST_CI_COUNTER_CODE_BASE + CONST_CI_MOREOREQUAL_FINETUNER );
      locm_otb_maxCounter                              = ( loc_otb_ixTbFinish + CONST_CI_COUNTER_CODE_BASE );
      locm_otb_maxIxTb                                 = loc_otb_ixTbFinish;
    }

    if ( loc_otb_maxLenCi > this.#MAX_COUNTER ) {
      loc_otb_maxLenCi = this.#MAX_COUNTER;
    }

    if ( locm_otb_maxCounter > ( loc_otb_maxLenCi + CONST_CI_COUNTER_CODE_BASE ) ) {
      locm_otb_untilCounter   = ( loc_otb_maxLenCi + CONST_CI_COUNTER_CODE_BASE + CONST_CI_MOREOREQUAL_FINETUNER );
      locm_otb_maxCounter     = ( loc_otb_maxLenCi + CONST_CI_COUNTER_CODE_BASE );
      locm_otb_maxIxTb        = ( loc_otb_maxLenCi - CONST_H_CODE_BASE );
    }

    if ( loc_otb_ixTbStart > locm_otb_maxIxTb ) {
      throw new Error( "Array OutOfBounds!" );
    }



    locm_otb_maxIxBbufChar      = ( locm_otb_lenBbuf - CONST_H_CODE_BASE );

    if ( loc_otb_bbufOffsetStart > locm_otb_maxIxBbufChar ) {
      throw new Error( "Array OutOfBounds!" );
    }

    if ( locm_otb_maxIxBbufChar > loc_otb_bbufOffsetFinish ) {
      locm_otb_maxIxBbufChar    = loc_otb_bbufOffsetFinish;
    }

    if ( locm_otb_maxIxBbufChar > ( loc_otb_bbufOffsetStart + this.#MAX_BBUF_SIZE - CONST_H_CODE_BASE ) ) {
      locm_otb_maxIxBbufChar    = ( loc_otb_bbufOffsetStart + this.#MAX_BBUF_SIZE - CONST_H_CODE_BASE );
    }



    /* adds to offset the number of bytes already compared. The first one byte of bbuf and token are compared, or 2 bytes, 4 or 8 ( for example REP CMP by 64bits long integer ). */
    locci_otb_offsetBbufChar += loc_otb_lenTokenFirstSymbol;
    if ( loc_otb_tokenOffsetStart === ( locm_otb_lenToken - CONST_H_CODE_BASE ) ) {
      /* have to return the array of TokenTellRet by a subcall. */
      throw new Error( "One Symbol Token! already found in Tb." );
    }

    if ( loc_otb_tokenOffsetStart > ( locm_otb_lenToken - CONST_H_CODE_BASE ) ) {
      throw new Error( "Array OutOfBounds!" );
    }

    locm_otb_maxIxTokenChar = ( locm_otb_lenToken - CONST_H_CODE_BASE );

    if ( locm_otb_maxIxTokenChar > loc_otb_tokenOffsetFinish ) {
      locm_otb_maxIxTokenChar = loc_otb_tokenOffsetFinish;
    }

    let loc_wasLookupShorter: boolean = false;
    if ( locm_otb_maxIxTokenChar > ( loc_otb_tokenOffsetStart + this.#MAX_BBUF_SIZE - CONST_H_CODE_BASE ) ) {
      locm_otb_maxIxTokenChar = ( loc_otb_tokenOffsetStart + this.#MAX_BBUF_SIZE - CONST_H_CODE_BASE );
      loc_wasLookupShorter = true;
    }



    locm_otb_finetunedMaxFound = ( loc_otb_maxFound - CONST_CI_MOREOREQUAL_FINETUNER );
    locci_otb_ixFoundTokenTellRet = 0;

    /* @start ci_otb_marker lookup by many tokens */
    ci_otb_marker: while ( locci_otb_counter < locm_otb_untilCounter ) {

      locci_otb_counter++;
      if ( locci_otb_counter > locm_otb_maxCounter ) {
        break ci_otb_marker;
      }

      locci_otb_ixTb = ( loc_otb_ixTbStart + locci_otb_counter - CONST_CI_COUNTER_CODE_BASE );
      if ( locci_otb_ixTb > locm_otb_maxIxTb ) {
        break ci_otb_marker;
      }

      locci_otb_offsetBbufChar = loc_otb_TbOfIxTokenFirstSymbol[ locci_otb_ixTb ];
      if ( locci_otb_offsetBbufChar === undefined ) {
        throw new Error( "wrong ix in Tb of ixTokenFirstSymbol!" );
      }

      /* adds to offset the number of bytes already compared. The first one byte of bbuf and token are compared, or 2 bytes, 4 or 8 ( for example REP CMP by 64bits long integer ). */
      locci_otb_offsetBbufChar += loc_otb_lenTokenFirstSymbol;
      if ( locci_otb_offsetBbufChar > locm_otb_maxIxBbufChar ) {
        break ci_otb_marker;
      }

      locci_otb_ixTokenTellRet = ( locci_otb_counter - CONST_CI_COUNTER_CODE_BASE );
      loc_otb_arrayTokenTellRet[ locci_otb_ixTokenTellRet ] = this.tellOneTokenIncl (
          loc_otb_bbuf,
          loc_otb_token,
          locci_otb_offsetBbufChar,
          locm_otb_maxIxBbufChar,
          loc_otb_tokenOffsetStart,
          locm_otb_maxIxTokenChar
        );

      locci_otb_tokenTellRet                       = loc_otb_arrayTokenTellRet[ locci_otb_ixTokenTellRet ];
      if ( locci_otb_tokenTellRet === undefined ) {
        throw new Error( "Array OutOfBounds!" );
      }

      if (loc_wasLookupShorter === true ) {
        locci_otb_tokenTellRet.wasLookupShorter = true;
      }

      locci_otb_tokenTellRet.tokenOffsetStart      = ( locci_otb_tokenTellRet.tokenOffsetStart      - loc_otb_lenTokenFirstSymbol );
      locci_otb_tokenTellRet.offsetBbufTokenStart  = ( locci_otb_tokenTellRet.offsetBbufTokenStart  - loc_otb_lenTokenFirstSymbol );
      locci_otb_tokenTellRet.unbrokenNumberOfBytes = ( locci_otb_tokenTellRet.unbrokenNumberOfBytes + loc_otb_lenTokenFirstSymbol );
      locci_otb_tokenTellRet.tokenLength           = ( locci_otb_tokenTellRet.tokenLength           + loc_otb_lenTokenFirstSymbol );

      if ( locci_otb_tokenTellRet.wasTokenFound === true ) {
        locci_otb_ixFoundTokenTellRet++;
      }

      if ( locci_otb_ixFoundTokenTellRet > locm_otb_finetunedMaxFound ) {
        break ci_otb_marker;
      }



      continue ci_otb_marker;
    }

    loc_otb_ret = loc_otb_arrayTokenTellRet
      .slice (
        0,
        ( locci_otb_ixTokenTellRet + CONST_H_CODE_BASE )
      );


    return loc_otb_ret;
  }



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
  ): JaisocxTokenTellRet[] {

    let arrayOfTokenTellRet: JaisocxTokenTellRet[] = this.optimizedTokenTellTbTokenLookupIncl (
      in_otb_bbuf,
      in_otb_token,
      in_otb_TbOfIxTokenFirstSymbol,
      in_otb_bbufOffsetStart,
      in_otb_bbufOffsetFinishIncl,
      in_otb_tokenOffsetStart,
      in_otb_tokenOffsetFinishIncl,
      in_otb_ixTbStart,
      in_otb_ixTbFinishIncl,
      in_otb_lenTokenFirstSymbol,
      in_otb_maxFound,
      in_otb_maxLenCi
    );

    let arrayOfFoundTokenTellRet: JaisocxTokenTellRet[]|undefined = ( ( new Array(0) ) as JaisocxTokenTellRet[] );
    arrayOfFoundTokenTellRet = arrayOfTokenTellRet.filter (
      ( ci_tokenTellRet: JaisocxTokenTellRet ): boolean => ci_tokenTellRet.wasTokenFound
    );

    let ret_arrayOfFoundTokenTellRet: JaisocxTokenTellRet[] = ( ( new Array(0) ) as JaisocxTokenTellRet[] );
    if ( arrayOfFoundTokenTellRet !== undefined ) {
      ret_arrayOfFoundTokenTellRet = arrayOfFoundTokenTellRet;
    }


    return ret_arrayOfFoundTokenTellRet;
  }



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
  ): number[][] {

    let arrayOfFoundTokenTellRet: JaisocxTokenTellRet[] = this.foundTokenTellTbTokenLookupIncl (
      in_otb_bbuf,
      in_otb_token,
      in_otb_TbOfIxTokenFirstSymbol,
      in_otb_bbufOffsetStart,
      in_otb_bbufOffsetFinishIncl,
      in_otb_tokenOffsetStart,
      in_otb_tokenOffsetFinishIncl,
      in_otb_ixTbStart,
      in_otb_ixTbFinishIncl,
      in_otb_lenTokenFirstSymbol,
      in_otb_maxFound,
      in_otb_maxLenCi
    );

    let ret_arrayOfFoundTokenTellRet: number[][] = ( ( new Array(0) ) as number[][] );

    if ( arrayOfFoundTokenTellRet.length === 0 ) {
      return ret_arrayOfFoundTokenTellRet;
    }

    ret_arrayOfFoundTokenTellRet = arrayOfFoundTokenTellRet.map (
      ( ci_tokenTellRet: JaisocxTokenTellRet ): number[] => {
        let ci_array: number[] = ( ( new Array(2) ) as number[] );
        ci_array[0] = ci_tokenTellRet.offsetBbufTokenStart;
        ci_array[1] = ci_tokenTellRet.offsetBbufTokenFinish;

        return ci_array;
      }
    );


    return ret_arrayOfFoundTokenTellRet;
  }

}


