"use strict";
// @jaisocx OptimizedLookup/src/optimized_lookup/JaisocxOptimizedLookupCls.ts
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _JaisocxOptimizedLookupCls_MAX_BBUF_SIZE;
Object.defineProperty(exports, "__esModule", { value: true });
exports.JaisocxOptimizedLookupCls = void 0;
const node_util_1 = require("node:util");
const JaisocxCharLookupRet_ts_1 = require("../types_ooptimized_lookup/JaisocxCharLookupRet.js");
/**  @class JaisocxOptimizedLookup
* for a C base library, returns tb of offsets of found char, by numerique equality of symbols.
*/
class JaisocxOptimizedLookupCls {
    constructor() {
        _JaisocxOptimizedLookupCls_MAX_BBUF_SIZE.set(this, 1);
        //@ts-ignore
        this._textEncoder = (new Object());
        __classPrivateFieldSet(this, _JaisocxOptimizedLookupCls_MAX_BBUF_SIZE, 5000, "f");
        this._textEncoder = (new node_util_1.TextEncoder());
    }
    /**
    * @method MAX_BBUF_SIZE() returns class field MAX_BBUF_SIZE = 5000;
    */
    MAX_BBUF_SIZE() {
        const locm_maxBbufSize = __classPrivateFieldGet(this, _JaisocxOptimizedLookupCls_MAX_BBUF_SIZE, "f");
        return locm_maxBbufSize;
    }
    /**
    * @setter setMaxBbufSize for the field MAX_BBUF_SIZE = 5000;
    */
    setMaxBbufSize(maxBbufSize) {
        __classPrivateFieldSet(this, _JaisocxOptimizedLookupCls_MAX_BBUF_SIZE, maxBbufSize, "f");
        return this;
    }
    /**
    * @method lookupOneChar
    */
    lookupOneChar(in_bitsbuf, in_charCode, in_bbufOffsetStart, in_bbufOffsetFinish, in_maxFound, in_maxCi) {
        /**
        * @lines 105 til 112 no_relay_on_stack.
        * @aim no relay on stack, method's local variables declared.
        */
        let locm_bitsbuf = in_bitsbuf;
        let locm_charCode = in_charCode;
        let locm_bbufOffsetStart = in_bbufOffsetStart;
        let locm_bbufOffsetFinish = in_bbufOffsetFinish;
        let locm_maxFound = in_maxFound;
        let locm_maxCi = in_maxCi;
        /**
        * @const   increasing to, or decreasing from, counters. The counters, for having tasks easier, are declared like unsigned number one.
        * @aim     For the very normal code, the (ci_ Ix) variables have Zero CODE_BASE. e.g. like variables for offsets.
        * @story   For secure envelope,
        *  a. the counters increase on the very first code instruction.
        *  b. any other allowed just after, and the fine-tuning if blocks, like for the break or continue instructions.
        * same like CODE_BASE of counters, zero or one. in our method, 2 ( two ).
        * in order to set other variables, where we need their Zero CODE_BASE.
        */
        const CONST_CI_COUNTER_CODE_BASE = 2;
        const CONST_H_CODE_BASE = 1;
        /**
        * @const CONST_CI_MOREOREQUAL_FINETUNER
        * @story MoreOrEqual | LessOrEqual more CPU tacts than just 1 CPU tact for more | less .
        * @aim just for explaintory name, to know for where plus one or minus one.
        *         adding or subtracting number one before iterations start,
        *         in order to compare by more | less in iterations,
        *         saving up on every iteration CPU tacts.
        */
        const CONST_CI_MOREOREQUAL_FINETUNER = 1;
        /**
        * @if ( locm_maxCi > MAX_COUNTER )
        * @aim aligning variables to max number of iterations and bitsbuf array bounds
        */
        if (locm_maxCi > __classPrivateFieldGet(this, _JaisocxOptimizedLookupCls_MAX_BBUF_SIZE, "f")) {
            locm_maxCi = __classPrivateFieldGet(this, _JaisocxOptimizedLookupCls_MAX_BBUF_SIZE, "f");
        }
        /**
        * @var locm_equals method's local variable, in order to set to returning object, after lookup finish.
        *         JaisocxCharLookupRet.whetherFound = loccm_equals;
        */
        let locm_equals = true;
        /**
        * @var locm_ret_val method's local variable of datatype class JaisocxCharLookupRet.
        *         the sence of the lookup the field JaisocxCharLookupRet.foundBbufOffsets
        *         of datatype Array of numbers, 32bit integers offsets of found char in the bbuf.
        */
        let locm_ret_val = (new JaisocxCharLookupRet_ts_1.JaisocxCharLookupRet());
        /**
        * @var locm_lenBbuf method's local variable the number of octets of the bbuf.
        */
        let locm_lenBbuf = locm_bitsbuf.length;
        /**
        * @check Array OutOfBounds
        */
        if (locm_lenBbuf < locm_bbufOffsetStart) {
            throw (new Error("Array OutOfBounds"));
            // return locm_ret_val;
        }
        /**
        * @if ( locm_maxCi > MAX_COUNTER )
        * @aim aligning variables to max number of iterations and bitsbuf array bounds
        */
        if (locm_lenBbuf < locm_bbufOffsetFinish) {
            locm_bbufOffsetFinish = (locm_lenBbuf - CONST_H_CODE_BASE);
        }
        /**
        * @check Array OutOfBounds
        */
        if ((locm_bbufOffsetFinish < locm_bbufOffsetStart)
            || (locm_bbufOffsetFinish === locm_bbufOffsetStart)) {
            throw (new Error("Array OutOfBounds"));
            // return locm_ret_val;
        }
        /**
        * @check Array OutOfBounds
        */
        if (locm_maxCi < 1) {
            throw (new Error("Array OutOfBounds"));
            // return locm_ret_val;
        }
        /**
        * @if ( locm_bbufOffsetFinish > ( locm_bbufOffsetStart + locm_maxCi ) )
        * @aim aligning variables to max number of iterations and bitsbuf array bounds
        */
        if (locm_bbufOffsetFinish > (locm_bbufOffsetStart + locm_maxCi - CONST_H_CODE_BASE)) {
            locm_bbufOffsetFinish = (locm_bbufOffsetStart + locm_maxCi - CONST_H_CODE_BASE);
        }
        /**
        * @var locm_untilCounter
        * @stroy the cnt until the iterations do. cnt=1; cnt++ => 2; 2-19; while ( cnt < locm_untilCounter ), while cnt(19) < 20;
        */
        let locm_untilCounter = (locm_maxCi + CONST_CI_COUNTER_CODE_BASE + CONST_CI_MOREOREQUAL_FINETUNER);
        /**
        * @var locm_maxCounter
        * @stroy the cnt max number iterations break. cnt=1; cnt++ => 2; 2-19; break => cnt > locm_maxCounter, if cnt(20) > 19; break;
        */
        let locm_maxCounter = (locm_maxCi + CONST_CI_COUNTER_CODE_BASE - CONST_CI_MOREOREQUAL_FINETUNER);
        locm_maxFound = (locm_maxFound - CONST_CI_MOREOREQUAL_FINETUNER);
        /**
        * @var  offset of a byte to compare, less than size of the token, or filesize, or bitsbuf size.
        */
        let locm_maxIxBbuf = 1;
        let locm_foundOffsets = locm_ret_val.foundBbufOffsets;
        let locci_equals = true;
        let locci_bbufIx = 1;
        let locci_bbufByte = 1;
        let locci_counter = 1;
        let locci_foundIx = 0;
        let locm_lastIx_FoundCharOffsets = 1;
        locci_counter = 1;
        locm_maxIxBbuf = locm_bbufOffsetFinish;
        locm_equals = false;
        locci_equals = false;
        ci_c_marker: while (locci_counter < locm_untilCounter) {
            locci_counter++;
            if (locci_counter > locm_maxCounter) {
                break ci_c_marker;
            }
            locci_bbufIx = (locm_bbufOffsetStart + (locci_counter - CONST_CI_COUNTER_CODE_BASE));
            if (locci_bbufIx > locm_maxIxBbuf) {
                break ci_c_marker;
            }
            locci_bbufByte = locm_bitsbuf[locci_bbufIx];
            locci_equals = (locm_charCode === locci_bbufByte);
            if (locci_equals === true) {
                locm_equals = true;
                locm_ret_val.whetherFound = true;
                locm_foundOffsets[locci_foundIx] = locci_bbufIx;
                locm_lastIx_FoundCharOffsets = locci_foundIx;
                locci_foundIx++;
                if (locci_foundIx > locm_maxFound) {
                    break ci_c_marker;
                }
            }
            continue ci_c_marker;
        }
        // @finish :ci_c_marker: bitsbuf char byte_by_byte
        locm_ret_val.whetherFound = locm_equals;
        locm_ret_val.bbufOffsetStart = locm_bbufOffsetStart;
        locm_ret_val.bbufOffetFinish = locm_bbufOffsetFinish;
        locm_ret_val.bbufPacketSize = (locci_counter - CONST_CI_COUNTER_CODE_BASE);
        locm_ret_val.foundBbufOffsets = locm_foundOffsets.slice(0, (locm_lastIx_FoundCharOffsets + CONST_H_CODE_BASE));
        return locm_ret_val;
    }
}
exports.JaisocxOptimizedLookupCls = JaisocxOptimizedLookupCls;
_JaisocxOptimizedLookupCls_MAX_BBUF_SIZE = new WeakMap();
//# sourceMappingURL=JaisocxOptimizedLookupCls.js.map