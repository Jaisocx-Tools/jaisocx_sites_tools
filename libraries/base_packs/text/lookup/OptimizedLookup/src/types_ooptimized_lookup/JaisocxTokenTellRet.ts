// @jaisocx OptimizedLookup/types_ooptimized_lookup/JaisocxTokenTellRet.ts

export class JaisocxTokenTellRet {

  wasLookupShorter: boolean      = false;
  wasLookupUnbroken: boolean     = false;
  wasTokenFound: boolean         = false;
  unbrokenNumberOfBytes: number  = 0;

  tokenLength: number            = 0;
  tokenOffsetStart: number       = 0;
  tokenOffsetFinish: number      = 0;

  tokenLookupFinish: number      = 0;

  offsetBbufTokenStart: number   = 0;
  offsetBbufTokenFinish: number  = 0;

  bbufOffset: number             = 0;
  bbufLength: number             = 0;


  constructor() {
    this.wasLookupShorter        = false;
    this.wasLookupUnbroken       = false;
    this.wasTokenFound           = false;
    this.unbrokenNumberOfBytes   = 0;

    this.tokenLength             = 0;
    this.tokenOffsetStart        = 0;
    this.tokenOffsetFinish       = 0;
    this.tokenLookupFinish       = 0;

    this.offsetBbufTokenStart    = 0;
    this.offsetBbufTokenFinish   = 0;

    this.bbufOffset              = 0;
    this.bbufLength              = 0;
  }

}


