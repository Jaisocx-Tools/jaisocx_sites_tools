import { TextEncoder, TextDecoder } from "util";
import { FileWriterConstants } from "./FileWriterConstants.js";
import { FileDataRecord } from "./FileDataRecord.js";
export declare class FileWriter {
    debug: boolean;
    fileWriterConstants: FileWriterConstants;
    poc_fileDataRecords: FileDataRecord[];
    textDecoder: TextDecoder;
    textEncoder: TextEncoder;
    constructor();
    setDebug(inDebug: boolean): FileWriter;
    initFileHandleOrExit(inFilePath: string, mode: string): Promise<FileDataRecord>;
    initFileHandleOrCreate(inFilePath: string, mode: string, toCleanup: boolean): Promise<FileDataRecord>;
    toAddToFileInLoop_CleanupFileAndGetNewFileHandle(inFilePath: string): Promise<FileDataRecord>;
    rewriteFileWithBitsbuf(filePath: string, content: Uint8Array): Promise<number>;
    rewriteFileWithBitsbufByRange(filePath: string, content: Uint8Array, range: number[]): Promise<number>;
    rewriteFileWithMixedArray(filePath: string, content: (Uint8Array | Uint8Array[])[]): Promise<number>;
    appendFlatArrayToFile(in_fileDaataRecord: FileDataRecord, bitbufs: Uint8Array[]): Promise<number>;
    appendMixedArrayToFile(in_fileDaataRecord: FileDataRecord, bitbufs: (Uint8Array | Uint8Array[])[]): Promise<number>;
    appendTextArrayToFile(in_fileDaataRecord: FileDataRecord, textArray: (string[] | string)[]): Promise<number>;
    appendTextToFile(in_fileDaataRecord: FileDataRecord, content: string): Promise<number>;
    appendBitsbufToFile(in_fileDaataRecord: FileDataRecord, bitsbuf: Uint8Array): Promise<number>;
    appendToFile(in_fileDaataRecord: FileDataRecord, in_bitsbuf: Uint8Array, in_range: number[]): Promise<number>;
    concatUint8Arrays(arrays: Uint8Array[]): Uint8Array;
    filehandleClose(in_fileDataRecord: FileDataRecord, to_cleanup: boolean): Promise<number>;
}
//# sourceMappingURL=FileWriter.d.ts.map