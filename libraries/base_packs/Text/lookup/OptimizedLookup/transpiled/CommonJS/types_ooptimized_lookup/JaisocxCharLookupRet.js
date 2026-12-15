"use strict";
// @jaisocx OptimizedLookup/src/types_ooptimized_lookup/JaisocxCharLookupRet.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.JaisocxCharLookupRet = void 0;
/**
* @class JaisocxCharLookupRet datatype
*          for returning value of method JaisocxOptimizedLookupCls.lookupOneChar
*/
class JaisocxCharLookupRet {
    constructor() {
        /**
        * @field whetherFound tells, whether the char was found in the bitsbuffer.
        */
        this.whetherFound = false;
        /**
        * @field foundBbufOffsets stores the offsets of the char, found in the bitsbuffer.
        */
        this.foundBbufOffsets = (new Array());
        /**
        * @field bbufOffsetStart offset start of the lookup in the bitsbuffer.
        */
        this.bbufOffsetStart = 1;
        /**
        * @field bbufOffetFinish offset finish of the lookup in the bitsbuffer.
        */
        this.bbufOffetFinish = 1;
        /**
        * @field bbufPacketSize tells the size in octets of the packet, from bbufOffsetStart til bbufOffetFinish,
        *          where the lookup was made.
        */
        this.bbufPacketSize = 1;
        /**
        * @field lookupSymbolOctetsNumber tells the datatype of the char in octets number. byte 1, short int 2, int 4, long integer 8.
        */
        this.lookupSymbolOctetsNumber = 1; // 1 || 2 || 4 || 8
        this.whetherFound = false;
        this.foundBbufOffsets = (new Array());
        this.bbufOffsetStart = 1;
        this.bbufOffetFinish = 1;
        this.bbufPacketSize = 1;
        this.lookupSymbolOctetsNumber = 1; // 1 || 2 || 4 || 8
    }
}
exports.JaisocxCharLookupRet = JaisocxCharLookupRet;
//# sourceMappingURL=JaisocxCharLookupRet.js.map