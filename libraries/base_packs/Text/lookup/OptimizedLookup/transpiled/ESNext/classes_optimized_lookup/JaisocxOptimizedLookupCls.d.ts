import { TextEncoder } from "node:util";
import { JaisocxCharLookupRet } from "../types_ooptimized_lookup/JaisocxCharLookupRet.ts";
import { JaisocxOptimizedLookupInterface } from "../interfaces_optimized_lookup/JaisocxOptimizedLookupInterface.ts";
/**  @class JaisocxOptimizedLookup
* for a C base library, returns tb of offsets of found char, by numerique equality of symbols.
*/
export declare class JaisocxOptimizedLookupCls implements JaisocxOptimizedLookupInterface {
    #private;
    _textEncoder: TextEncoder;
    constructor();
    /**
    * @method MAX_BBUF_SIZE() returns class field MAX_BBUF_SIZE = 5000;
    */
    MAX_BBUF_SIZE(): number;
    /**
    * @setter setMaxBbufSize for the field MAX_BBUF_SIZE = 5000;
    */
    setMaxBbufSize(maxBbufSize: number): JaisocxOptimizedLookupInterface;
    /**
    * @method lookupOneChar
    */
    lookupOneChar(in_bitsbuf: Uint8Array, in_charCode: number, in_bbufOffsetStart: number, in_bbufOffsetFinish: number, in_maxFound: number, in_maxCi: number): JaisocxCharLookupRet;
}
//# sourceMappingURL=JaisocxOptimizedLookupCls.d.ts.map