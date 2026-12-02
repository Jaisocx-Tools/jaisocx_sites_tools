//@ts-ignore
import fs from "node:fs";


//@ts-ignore
import { Stats } from "node:fs";


//@ts-ignore
import { FileHandle } from "node:fs/promises";


//@ts-ignore
import { TextEncoder, TextDecoder } from "util";



import { FileWriterConstants } from "./FileWriterConstants.js";
import { FileDataRecord } from "./FileDataRecord.js";



export class FileWriter {

  debug: boolean;
  fileWriterConstants: FileWriterConstants;
  poc_fileDataRecords: FileDataRecord[] = ( new Array() );


  /* offsetInFile: number;
  fileHandle: FileHandle|null;
  filePath: string; */
  textDecoder: TextDecoder;
  textEncoder: TextEncoder;



  constructor() {
    this.debug = false;
    this.fileWriterConstants = new FileWriterConstants();
    this.poc_fileDataRecords = ( new Array() ) as FileDataRecord[];
    this.textDecoder = new TextDecoder("utf-8");
    this.textEncoder = new TextEncoder();
  }



  setDebug( inDebug: boolean ): FileWriter {
    this.debug = inDebug;


    return this;
  }



  async initFileHandleOrExit (
    inFilePath: string,
    mode: string
  ): Promise<FileDataRecord> {
    let fe: boolean = fs.existsSync( inFilePath );

    if ( fe === false ) {
      throw new Error( `File not found: ${inFilePath}` );
    }

    let loc_fileDataRecord: FileDataRecord = ( new FileDataRecord() );
    loc_fileDataRecord.setFilePath( inFilePath );


    // ask how normal without asynchronous
    let locFileHandle: FileHandle = await fs.promises.open (
      inFilePath,
      mode
    );

    if ( this.debug === true ) {
      console.log( `File opened: ${inFilePath}` );
    }

    loc_fileDataRecord.setFileHandle( locFileHandle );

    let loc_fileDataRecordId: number = ( this.poc_fileDataRecords.length );
    loc_fileDataRecord.setDataRecordId( loc_fileDataRecordId );

    this.poc_fileDataRecords.push ( loc_fileDataRecord );


    return loc_fileDataRecord;
  }



  async initFileHandleOrCreate (
    inFilePath: string,
    mode: string,
    toCleanup: boolean
  ): Promise<FileDataRecord> {
    let loc_fileDataRecord: FileDataRecord = ( new FileDataRecord() );
    loc_fileDataRecord
      .setOffsetInFile( 0 )
      .setFilePath( inFilePath );


    let loc_fileExists: boolean = fs.existsSync( inFilePath );

    let loc_fileToCreate: boolean = ( loc_fileExists === false );
    let loc_fileWasCleanedUp: boolean = false;

    if ( loc_fileExists && toCleanup ) {

      //@ts-ignore
      let unl: any = await fs.promises.unlink( inFilePath );

      if ( this.debug === true ) {
        console.log( `File deleted: ${inFilePath}` );
      }

      loc_fileWasCleanedUp = true;
    }

    if ( loc_fileToCreate || loc_fileWasCleanedUp ) {

      // ask create new file
      //@ts-ignore
      let fw: any = fs.writeFileSync (
        inFilePath,
        ""
      );

      if ( this.debug === true ) {
        console.log( `File touched: ${inFilePath}` );
      }
    }


    loc_fileDataRecord = await this.initFileHandleOrExit (
      inFilePath,
      mode
    );


    return loc_fileDataRecord;
  }


  // TASK: few chars methods names and doc comments.
  async toAddToFileInLoop_CleanupFileAndGetNewFileHandle( inFilePath: string ): Promise<FileDataRecord> {
    let loc_toCleanup_yes: boolean = true;

    let loc_fileDataRecord: FileDataRecord = await this.initFileHandleOrCreate (
      inFilePath,
      this.fileWriterConstants.getFHandleModeAdd(),
      loc_toCleanup_yes
    );


    return loc_fileDataRecord;
  }



  async rewriteFileWithBitsbuf (
    filePath: string,
    content: Uint8Array
  ): Promise<number> {
    let loc_toCleanup_yes: boolean = true;


    //@ts-ignore
    let loc_fileDataRecord: FileDataRecord = await this.initFileHandleOrCreate (
      filePath,
      this.fileWriterConstants.getFHandleModeWrite(),
      loc_toCleanup_yes
    );


    //@ts-ignore
    let loc_offsetInFile: number = await this.appendBitsbufToFile( loc_fileDataRecord, content );


    //@ts-ignore
    let closed: number = await loc_fileDataRecord.filehandleClose();


    return loc_offsetInFile;
  }



  async rewriteFileWithBitsbufByRange (
    filePath: string,
    content: Uint8Array,
    range: number[]
  ): Promise<number> {
    let loc_toCleanup_yes: boolean = true;


    //@ts-ignore
    let loc_fileDataRecord: FileDataRecord = await this.initFileHandleOrCreate (
      filePath,
      this.fileWriterConstants.getFHandleModeWrite(),
      loc_toCleanup_yes
    );


    //@ts-ignore
    let loc_offsetInFile: number = await this.appendToFile (
      loc_fileDataRecord,
      content,
      range
    );


    //@ts-ignore
    let closed: number = await loc_fileDataRecord.filehandleClose();


    return loc_offsetInFile;
  }



  async rewriteFileWithMixedArray (
    filePath: string,
    content: (Uint8Array|Uint8Array[])[]
  ): Promise<number> {

    //@ts-ignore
    let loc_fileDataRecord: FileDataRecord = await this.toAddToFileInLoop_CleanupFileAndGetNewFileHandle( filePath );


    //@ts-ignore
    let loc_offsetInFile: number = await this.appendMixedArrayToFile( loc_fileDataRecord, content );


    //@ts-ignore
    let closed: number = await loc_fileDataRecord.filehandleClose();


    return 1;
  }


  // not as flexible like <Mixed>, however little bit faster.
  async appendFlatArrayToFile (
    in_fileDaataRecord: FileDataRecord,
    bitbufs: Uint8Array[]
  ): Promise<number> {
    let i: number = 0;
    let textArrayLen: number = bitbufs.length;
    let content: Uint8Array|Uint8Array[];

    let loc_offsetInFile: number = in_fileDaataRecord.getOffsetInFile();

    for ( i = 0; i < textArrayLen; i++ ) {
      content = bitbufs[i];

      if ( this.debug === true ) {
        let text: string = this.textDecoder.decode( content );
        console.info( text );
      }

      loc_offsetInFile = await this.appendBitsbufToFile( in_fileDaataRecord, content );
    }


    return loc_offsetInFile;
  }



  async appendMixedArrayToFile (
    in_fileDaataRecord: FileDataRecord,
    bitbufs: (Uint8Array|Uint8Array[])[]
  ): Promise<number> {
    let i: number = 0;
    let textArrayLen: number = bitbufs.length;
    let content: Uint8Array|Uint8Array[];
    let joinedArray: Uint8Array = new Uint8Array();

    let loc_offsetInFile: number = in_fileDaataRecord.getOffsetInFile();

    for ( i = 0; i < textArrayLen; i++ ) {
      content = bitbufs[i];

      if ( typeof content[0] === "number" ) {

        // UintArray
        // @ts-ignore
        joinedArray = content;


      // @ts-ignore
      } else if ( typeof content[0][0] === "number" ) {

        // UintArray[]
        // @ts-ignore
        joinedArray = this.concatUint8Arrays( content );
      }

      if ( this.debug === true ) {
        let mediaConstantLineText: string = this.textDecoder.decode( joinedArray );
        console.info( mediaConstantLineText );
      }

      loc_offsetInFile = await this.appendBitsbufToFile(
        in_fileDaataRecord,
        joinedArray
      );
    }


    return loc_offsetInFile;
  }



  async appendTextArrayToFile (
    in_fileDaataRecord: FileDataRecord,
    textArray: (string[]|string)[]
  ): Promise<number> {
    let content: string[]|string;
    let textArrayLen: number = textArray.length;
    let i = 0;

    let loc_offsetInFile: number = in_fileDaataRecord.getOffsetInFile();

    for ( i = 0; i < textArrayLen; i++ ) {
      content = textArray[i];

      if ( Array.isArray( content ) ) {
        loc_offsetInFile = await this.appendTextArrayToFile( in_fileDaataRecord, content );
      } else {
        loc_offsetInFile = await this.appendTextToFile( in_fileDaataRecord, content );
      }

    }


    return loc_offsetInFile;
  }



  async appendTextToFile (
    in_fileDaataRecord: FileDataRecord,
    content: string
  ): Promise<number> {
    let loc_offsetInFile: number = in_fileDaataRecord.getOffsetInFile();
    let bitsbuf: Uint8Array = this.textEncoder.encode( content );
    let range: number[] = new Array() as number[];

    range[0] = 0;
    range[1] = bitsbuf.byteLength;

    loc_offsetInFile = await this.appendToFile (
      in_fileDaataRecord,
      bitsbuf,
      range
    );


    return loc_offsetInFile;
  }



  async appendBitsbufToFile (
    in_fileDaataRecord: FileDataRecord,
    bitsbuf: Uint8Array
  ): Promise<number> {
    let loc_offsetInFile: number = in_fileDaataRecord.getOffsetInFile();
    let bitsbufLen: number = bitsbuf.byteLength;

    let range: number[] =   [0, bitsbufLen];

    loc_offsetInFile = await this.appendToFile (
      in_fileDaataRecord,
      bitsbuf,
      range
    );


    return loc_offsetInFile;
  }



  async appendToFile (
    in_fileDaataRecord: FileDataRecord,
    in_bitsbuf: Uint8Array,
    in_range: number[]
  ): Promise<number> {
    let loc_fileDataRecord: FileDataRecord = in_fileDaataRecord;
    let loc_bitsbuf: Uint8Array = in_bitsbuf;
    let loc_range: number[] = in_range;

    let isError: boolean = false;

    let loc_offsetInFile: number = loc_fileDataRecord.getOffsetInFile();
    let loc_filePath: String = loc_fileDataRecord.getFilePath();
    let loc_fileHandle: FileHandle = loc_fileDataRecord.getFileHandle() as FileHandle;

    if ( ( loc_fileHandle !== null ) && ( loc_offsetInFile === 0 ) ) {

      // @ts-ignore
      const stats: Stats = await loc_fileHandle.stat();


      // get current file size
      loc_offsetInFile = stats.size;
    }

    if ( this.debug === true ) {
      console.log(
        "FileWriter.appendToFile()",
        "Before file write",
        loc_range,
        loc_filePath
      );
    }
    let len: number = ( loc_range[1] - loc_range[0] );



    try {

      // @ts-ignore
      let loc_fwrite: { bytesWritten: number, buffer: Uint8Array<ArrayBufferLike> } = await loc_fileHandle.write (
        loc_bitsbuf,
        loc_range[0],
        len,
        loc_offsetInFile
      );

    } catch ( err ) {
      isError = true;
      console.log ( err );
    }

    if ( this.debug === true ) {
      console.log(
        "FileWriter.appendToFile()",
        "After file write",
        loc_range,
        loc_filePath
      );
    }

    if ( isError === true ) {

      // @ts-ignore
      let loc_fclose: number = await loc_fileDataRecord.filehandleClose();

      throw new Error( "Error writing file" );
    }

    loc_offsetInFile += ( loc_range[1] - loc_range[0] );
    loc_fileDataRecord.setOffsetInFile ( loc_offsetInFile );


    return loc_offsetInFile;
  }



  concatUint8Arrays(arrays: Uint8Array[]): Uint8Array {
    const totalLength: number = arrays.reduce (
      (sum: number, arr: Uint8Array) => {
        return ( sum + arr.length );
      },
      0
    );


    // ret value
    let result: Uint8Array = new Uint8Array( totalLength );

    let arr: Uint8Array = new Uint8Array();
    let offset: number = 0;

    for ( arr of arrays ) {
      result.set([...arr], offset);
      offset += arr.length;
    }


    return result;
  }



  async filehandleClose (
    in_fileDataRecord: FileDataRecord,
    to_cleanup: boolean
  ): Promise<number> {
    let r_closed: number = await in_fileDataRecord.filehandleClose();

    if ( to_cleanup === true ) {
      let loc_dataRecordId: number = in_fileDataRecord.getDataRecordId();
      let loc_one_recordToRemove: number = 1;


      // @ts-ignore
      let loc_removedRecords: FileDataRecord[] = this.poc_fileDataRecords.splice(
        loc_dataRecordId,
        loc_one_recordToRemove
      ) as FileDataRecord[];
    }


    return r_closed;
  }

}





