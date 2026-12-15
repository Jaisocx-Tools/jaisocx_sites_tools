// @jaisocx OptimizedLookup/src/types_ooptimized_lookup/JaisocxCharLookupRet.ts
/**
* @class JaisocxCharLookupRet datatype
*          for returning value of method JaisocxOptimizedLookupCls.lookupOneChar
*/
export class JaisocxCharLookupRet {
    /**
    * @field whetherFound tells, whether the char was found in the bitsbuffer.
    */
    whetherFound = false;
    /**
    * @field foundBbufOffsets stores the offsets of the char, found in the bitsbuffer.
    */
    foundBbufOffsets = (new Array());
    /**
    * @field bbufOffsetStart offset start of the lookup in the bitsbuffer.
    */
    bbufOffsetStart = 1;
    /**
    * @field bbufOffetFinish offset finish of the lookup in the bitsbuffer.
    */
    bbufOffetFinish = 1;
    /**
    * @field bbufPacketSize tells the size in octets of the packet, from bbufOffsetStart til bbufOffetFinish,
    *          where the lookup was made.
    */
    bbufPacketSize = 1;
    /**
    * @field lookupSymbolOctetsNumber tells the datatype of the char in octets number. byte 1, short int 2, int 4, long integer 8.
    */
    lookupSymbolOctetsNumber = 1; // 1 || 2 || 4 || 8
    constructor() {
        this.whetherFound = false;
        this.foundBbufOffsets = (new Array());
        this.bbufOffsetStart = 1;
        this.bbufOffetFinish = 1;
        this.bbufPacketSize = 1;
        this.lookupSymbolOctetsNumber = 1; // 1 || 2 || 4 || 8
    }
}
//# sourceMappingURL=JaisocxCharLookupRet.js.map