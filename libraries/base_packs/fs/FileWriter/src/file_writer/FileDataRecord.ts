
//@ts-ignore
import { FileHandle } from "node:fs/promises";



export class FileDataRecord {
  #poc_dataRecordId: any = 0;
  #poc_offsetInFile: number = 0;
  #poc_fileHandle: FileHandle|null = null;
  #poc_filePath: String = ( new String("") );



  constructor() {
    this.#poc_offsetInFile = 0;
    this.#poc_fileHandle = null;
    this.#poc_filePath = "";
  }



  getDataRecordId(): any {
    const loc_id: any = this.#poc_dataRecordId;


    return loc_id;
  }



  getOffsetInFile(): number {
    const loc_offset: number = this.#poc_offsetInFile;


    return loc_offset;
  }



  getFileHandle(): FileHandle|null {
    const loc_fhandle: FileHandle|null = this.#poc_fileHandle;


    return loc_fhandle;
  }



  getFilePath(): String {
    const loc_fpath: String = this.#poc_filePath;


    return loc_fpath;
  }



  setDataRecordId( id: any ): FileDataRecord {
    this.#poc_dataRecordId = id;


    return this;
  }



  setOffsetInFile( in_offset: number ): FileDataRecord {
    this.#poc_offsetInFile = in_offset;


    return this;
  }



  setFileHandle( in_fhandle: FileHandle ): FileDataRecord {
    this.#poc_fileHandle = in_fhandle;


    return this;
  }



  setFilePath( in_fpath: String ): FileDataRecord {
    this.#poc_filePath = in_fpath;


    return this;
  }



  async filehandleClose(): Promise<number> {

    if ( this.#poc_fileHandle === null ) {
      return 0;
    }

    try {

      // @ts-ignore
      await this.#poc_fileHandle.close();
    } catch (err) {}


    return 1;
  }

}


