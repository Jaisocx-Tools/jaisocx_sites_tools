import { FileHandle } from "node:fs/promises";
export declare class FileDataRecord {
    #private;
    constructor();
    getDataRecordId(): any;
    getOffsetInFile(): number;
    getFileHandle(): FileHandle | null;
    getFilePath(): String;
    setDataRecordId(id: any): FileDataRecord;
    setOffsetInFile(in_offset: number): FileDataRecord;
    setFileHandle(in_fhandle: FileHandle): FileDataRecord;
    setFilePath(in_fpath: String): FileDataRecord;
    filehandleClose(): Promise<number>;
}
//# sourceMappingURL=FileDataRecord.d.ts.map