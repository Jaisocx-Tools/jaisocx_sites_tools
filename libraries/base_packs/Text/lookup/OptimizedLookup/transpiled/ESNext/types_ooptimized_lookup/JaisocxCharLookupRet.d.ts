/**
* @class JaisocxCharLookupRet datatype
*          for returning value of method JaisocxOptimizedLookupCls.lookupOneChar
*/
export declare class JaisocxCharLookupRet {
    /**
    * @field whetherFound tells, whether the char was found in the bitsbuffer.
    */
    whetherFound: boolean;
    /**
    * @field foundBbufOffsets stores the offsets of the char, found in the bitsbuffer.
    */
    foundBbufOffsets: number[];
    /**
    * @field bbufOffsetStart offset start of the lookup in the bitsbuffer.
    */
    bbufOffsetStart: number;
    /**
    * @field bbufOffetFinish offset finish of the lookup in the bitsbuffer.
    */
    bbufOffetFinish: number;
    /**
    * @field bbufPacketSize tells the size in octets of the packet, from bbufOffsetStart til bbufOffetFinish,
    *          where the lookup was made.
    */
    bbufPacketSize: number;
    /**
    * @field lookupSymbolOctetsNumber tells the datatype of the char in octets number. byte 1, short int 2, int 4, long integer 8.
    */
    lookupSymbolOctetsNumber: number;
    constructor();
}
//# sourceMappingURL=JaisocxCharLookupRet.d.ts.map