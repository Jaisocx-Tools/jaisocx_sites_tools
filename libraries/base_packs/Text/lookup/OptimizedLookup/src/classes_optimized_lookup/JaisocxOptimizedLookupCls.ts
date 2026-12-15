// @jaisocx OptimizedLookup/src/optimized_lookup/JaisocxOptimizedLookupCls.ts

import { TextEncoder } from "node:util";

import { JaisocxCharLookupRet } from "../types_ooptimized_lookup/JaisocxCharLookupRet.ts";
import { JaisocxOptimizedLookupInterface } from "../interfaces_optimized_lookup/JaisocxOptimizedLookupInterface.ts";



/**  @class JaisocxOptimizedLookup
* for a C base library, returns tb of offsets of found char, by numerique equality of symbols.
*/
export class JaisocxOptimizedLookupCls implements JaisocxOptimizedLookupInterface {

  #MAX_BBUF_SIZE: number                       = 1;

  //@ts-ignore
  _textEncoder: TextEncoder                    = ( new Object() );


  constructor() {
    this.#MAX_BBUF_SIZE                        = 5000;
    this._textEncoder                          = ( new TextEncoder() );
  }


  /**
  * @method MAX_BBUF_SIZE() returns class field MAX_BBUF_SIZE = 5000;
  */
  MAX_BBUF_SIZE(): number {
    const locm_maxBbufSize: number = this.#MAX_BBUF_SIZE;
    return locm_maxBbufSize;
  }


  /**
  * @setter setMaxBbufSize for the field MAX_BBUF_SIZE = 5000;
  */
  setMaxBbufSize ( maxBbufSize: number ): JaisocxOptimizedLookupInterface {
    this.#MAX_BBUF_SIZE = maxBbufSize;

    return this;
  }


  /**
  * @method lookupOneChar
  */
  lookupOneChar (
    in_bitsbuf: Uint8Array,
    in_charCode: number,
    in_bbufOffsetStart: number,
    in_bbufOffsetFinish: number,
    in_maxFound: number,
    in_maxCi: number
  ): JaisocxCharLookupRet {

    /**
    * @lines 105 til 112 no_relay_on_stack.
    * @aim no relay on stack, method's local variables declared.
    */
    let locm_bitsbuf: Uint8Array                   = in_bitsbuf;
    let locm_charCode: number                      = in_charCode;
    let locm_bbufOffsetStart: number               = in_bbufOffsetStart;
    let locm_bbufOffsetFinish: number              = in_bbufOffsetFinish;
    let locm_maxFound: number                      = in_maxFound;
    let locm_maxCi: number                         = in_maxCi;


    /**
    * @const   increasing to, or decreasing from, counters. The counters, for having tasks easier, are declared like unsigned number one.
    * @aim     For the very normal code, the (ci_ Ix) variables have Zero CODE_BASE. e.g. like variables for offsets.
    * @story   For secure envelope,
    *  a. the counters increase on the very first code instruction.
    *  b. any other allowed just after, and the fine-tuning if blocks, like for the break or continue instructions.
    * same like CODE_BASE of counters, zero or one. in our method, 2 ( two ).
    * in order to set other variables, where we need their Zero CODE_BASE.
    */
    const CONST_CI_COUNTER_CODE_BASE: number       = 2;
    const CONST_H_CODE_BASE: number                = 1;

    /**
    * @const CONST_CI_MOREOREQUAL_FINETUNER
    * @story MoreOrEqual | LessOrEqual more CPU tacts than just 1 CPU tact for more | less .
    * @aim just for explaintory name, to know for where plus one or minus one.
    *         adding or subtracting number one before iterations start,
    *         in order to compare by more | less in iterations,
    *         saving up on every iteration CPU tacts.
    */
    const CONST_CI_MOREOREQUAL_FINETUNER: number   = 1;


    /**
    * @if ( locm_maxCi > MAX_COUNTER )
    * @aim aligning variables to max number of iterations and bitsbuf array bounds
    */
    if ( locm_maxCi > this.#MAX_BBUF_SIZE ) {
      locm_maxCi = this.#MAX_BBUF_SIZE;
    }


    /**
    * @var locm_equals method's local variable, in order to set to returning object, after lookup finish.
    *         JaisocxCharLookupRet.whetherFound = loccm_equals;
    */
    let locm_equals: boolean                      = true;


    /**
    * @var locm_ret_val method's local variable of datatype class JaisocxCharLookupRet.
    *         the sence of the lookup the field JaisocxCharLookupRet.foundBbufOffsets
    *         of datatype Array of numbers, 32bit integers offsets of found char in the bbuf.
    */
    let locm_ret_val: JaisocxCharLookupRet = ( new JaisocxCharLookupRet() );


    /**
    * @var locm_lenBbuf method's local variable the number of octets of the bbuf.
    */
    let locm_lenBbuf: number                       = locm_bitsbuf.length;

    /**
    * @check Array OutOfBounds
    */
    if ( locm_lenBbuf < locm_bbufOffsetStart ) {
      throw ( new Error( "Array OutOfBounds" ) );
      // return locm_ret_val;
    }

    /**
    * @if ( locm_maxCi > MAX_COUNTER )
    * @aim aligning variables to max number of iterations and bitsbuf array bounds
    */
    if ( locm_lenBbuf < locm_bbufOffsetFinish ) {
      locm_bbufOffsetFinish = ( locm_lenBbuf - CONST_H_CODE_BASE );
    }

    /**
    * @check Array OutOfBounds
    */
    if (
      ( locm_bbufOffsetFinish < locm_bbufOffsetStart )
      || ( locm_bbufOffsetFinish === locm_bbufOffsetStart )
    ) {
      throw ( new Error( "Array OutOfBounds" ) );
      // return locm_ret_val;
    }

    /**
    * @check Array OutOfBounds
    */
    if ( locm_maxCi < 1 ) {
      throw ( new Error( "Array OutOfBounds" ) );
      // return locm_ret_val;
    }

    /**
    * @if ( locm_bbufOffsetFinish > ( locm_bbufOffsetStart + locm_maxCi ) )
    * @aim aligning variables to max number of iterations and bitsbuf array bounds
    */
    if ( locm_bbufOffsetFinish > ( locm_bbufOffsetStart + locm_maxCi - CONST_H_CODE_BASE ) ) {
      locm_bbufOffsetFinish = ( locm_bbufOffsetStart + locm_maxCi - CONST_H_CODE_BASE );
    }


    /**
    * @var locm_untilCounter
    * @stroy the cnt until the iterations do. cnt=1; cnt++ => 2; 2-19; while ( cnt < locm_untilCounter ), while cnt(19) < 20;
    */
    let locm_untilCounter: number                  = ( locm_maxCi + CONST_CI_COUNTER_CODE_BASE + CONST_CI_MOREOREQUAL_FINETUNER );

    /**
    * @var locm_maxCounter
    * @stroy the cnt max number iterations break. cnt=1; cnt++ => 2; 2-19; break => cnt > locm_maxCounter, if cnt(20) > 19; break;
    */
    let locm_maxCounter: number                    = ( locm_maxCi + CONST_CI_COUNTER_CODE_BASE - CONST_CI_MOREOREQUAL_FINETUNER );
    locm_maxFound                                  = ( locm_maxFound - CONST_CI_MOREOREQUAL_FINETUNER );

    /**
    * @var  offset of a byte to compare, less than size of the token, or filesize, or bitsbuf size.
    */
    let locm_maxIxBbuf: number                     = 1;
    let locm_foundOffsets: number[]                = locm_ret_val.foundBbufOffsets;

    let locci_equals: boolean                      = true;
    let locci_bbufIx: number                       = 1;
    let locci_bbufByte: number|undefined           = 1;

    let locci_counter: number                      = 1;
    let locci_foundIx: number                      = 0;
    let locm_lastIx_FoundCharOffsets: number       = 1;


    locci_counter      = 1;
    locm_maxIxBbuf     = locm_bbufOffsetFinish;
    locm_equals        = false;
    locci_equals       = false;
    ci_c_marker:  while ( locci_counter < locm_untilCounter ) {

      locci_counter++;
      if ( locci_counter > locm_maxCounter ) {
        break ci_c_marker;
      }


      locci_bbufIx                  = ( locm_bbufOffsetStart + ( locci_counter - CONST_CI_COUNTER_CODE_BASE ) );

      if ( locci_bbufIx > locm_maxIxBbuf ) {
        break ci_c_marker;
      }


      locci_bbufByte                = locm_bitsbuf[ locci_bbufIx ];
      locci_equals                  = ( locm_charCode === locci_bbufByte );

      if ( locci_equals === true ) {
        locm_equals                        = true;
        locm_ret_val.whetherFound          = true;
        locm_foundOffsets[ locci_foundIx ] = locci_bbufIx;
        locm_lastIx_FoundCharOffsets       = locci_foundIx;
        locci_foundIx++;

        if ( locci_foundIx > locm_maxFound ) {
          break ci_c_marker;
        }
      }


      continue ci_c_marker;
    }
    // @finish :ci_c_marker: bitsbuf char byte_by_byte

    locm_ret_val.whetherFound          = locm_equals;
    locm_ret_val.bbufOffsetStart       = locm_bbufOffsetStart;
    locm_ret_val.bbufOffetFinish       = locm_bbufOffsetFinish;
    locm_ret_val.bbufPacketSize        = ( locci_counter - CONST_CI_COUNTER_CODE_BASE );
    locm_ret_val.foundBbufOffsets      = locm_foundOffsets.slice (
                                            0,
                                            ( locm_lastIx_FoundCharOffsets + CONST_H_CODE_BASE )
                                          );

    return locm_ret_val;
  }

}


