//@ts-ignore
import fs from "node:fs";
//@ts-ignore
import { TextEncoder, TextDecoder } from "util";
import { FileWriterConstants } from "./FileWriterConstants.js";
import { FileDataRecord } from "./FileDataRecord.js";
export class FileWriter {
    debug;
    fileWriterConstants;
    poc_fileDataRecords = (new Array());
    /* offsetInFile: number;
    fileHandle: FileHandle|null;
    filePath: string; */
    textDecoder;
    textEncoder;
    constructor() {
        this.debug = false;
        this.fileWriterConstants = new FileWriterConstants();
        this.poc_fileDataRecords = (new Array());
        this.textDecoder = new TextDecoder("utf-8");
        this.textEncoder = new TextEncoder();
    }
    setDebug(inDebug) {
        this.debug = inDebug;
        return this;
    }
    async initFileHandleOrExit(inFilePath, mode) {
        let fe = fs.existsSync(inFilePath);
        if (fe === false) {
            throw new Error(`File not found: ${inFilePath}`);
        }
        let loc_fileDataRecord = (new FileDataRecord());
        loc_fileDataRecord.setFilePath(inFilePath);
        // ask how normal without asynchronous
        let locFileHandle = await fs.promises.open(inFilePath, mode);
        if (this.debug === true) {
            console.log(`File opened: ${inFilePath}`);
        }
        loc_fileDataRecord.setFileHandle(locFileHandle);
        let loc_fileDataRecordId = (this.poc_fileDataRecords.length);
        loc_fileDataRecord.setDataRecordId(loc_fileDataRecordId);
        this.poc_fileDataRecords.push(loc_fileDataRecord);
        return loc_fileDataRecord;
    }
    async initFileHandleOrCreate(inFilePath, mode, toCleanup) {
        let loc_fileDataRecord = (new FileDataRecord());
        loc_fileDataRecord
            .setOffsetInFile(0)
            .setFilePath(inFilePath);
        let loc_fileExists = fs.existsSync(inFilePath);
        let loc_fileToCreate = (loc_fileExists === false);
        let loc_fileWasCleanedUp = false;
        if (loc_fileExists && toCleanup) {
            //@ts-ignore
            let unl = await fs.promises.unlink(inFilePath);
            if (this.debug === true) {
                console.log(`File deleted: ${inFilePath}`);
            }
            loc_fileWasCleanedUp = true;
        }
        if (loc_fileToCreate || loc_fileWasCleanedUp) {
            // ask create new file
            //@ts-ignore
            let fw = fs.writeFileSync(inFilePath, "");
            if (this.debug === true) {
                console.log(`File touched: ${inFilePath}`);
            }
        }
        loc_fileDataRecord = await this.initFileHandleOrExit(inFilePath, mode);
        return loc_fileDataRecord;
    }
    // TASK: few chars methods names and doc comments.
    async toAddToFileInLoop_CleanupFileAndGetNewFileHandle(inFilePath) {
        let loc_toCleanup_yes = true;
        let loc_fileDataRecord = await this.initFileHandleOrCreate(inFilePath, this.fileWriterConstants.getFHandleModeAdd(), loc_toCleanup_yes);
        return loc_fileDataRecord;
    }
    async rewriteFileWithBitsbuf(filePath, content) {
        let loc_toCleanup_yes = true;
        //@ts-ignore
        let loc_fileDataRecord = await this.initFileHandleOrCreate(filePath, this.fileWriterConstants.getFHandleModeWrite(), loc_toCleanup_yes);
        //@ts-ignore
        let loc_offsetInFile = await this.appendBitsbufToFile(loc_fileDataRecord, content);
        //@ts-ignore
        let closed = await loc_fileDataRecord.filehandleClose();
        return loc_offsetInFile;
    }
    async rewriteFileWithBitsbufByRange(filePath, content, range) {
        let loc_toCleanup_yes = true;
        //@ts-ignore
        let loc_fileDataRecord = await this.initFileHandleOrCreate(filePath, this.fileWriterConstants.getFHandleModeWrite(), loc_toCleanup_yes);
        //@ts-ignore
        let loc_offsetInFile = await this.appendToFile(loc_fileDataRecord, content, range);
        //@ts-ignore
        let closed = await loc_fileDataRecord.filehandleClose();
        return loc_offsetInFile;
    }
    async rewriteFileWithMixedArray(filePath, content) {
        //@ts-ignore
        let loc_fileDataRecord = await this.toAddToFileInLoop_CleanupFileAndGetNewFileHandle(filePath);
        //@ts-ignore
        let loc_offsetInFile = await this.appendMixedArrayToFile(loc_fileDataRecord, content);
        //@ts-ignore
        let closed = await loc_fileDataRecord.filehandleClose();
        return 1;
    }
    // not as flexible like <Mixed>, however little bit faster.
    async appendFlatArrayToFile(in_fileDaataRecord, bitbufs) {
        let i = 0;
        let textArrayLen = bitbufs.length;
        let content;
        let loc_offsetInFile = in_fileDaataRecord.getOffsetInFile();
        for (i = 0; i < textArrayLen; i++) {
            content = bitbufs[i];
            if (this.debug === true) {
                let text = this.textDecoder.decode(content);
                console.info(text);
            }
            loc_offsetInFile = await this.appendBitsbufToFile(in_fileDaataRecord, content);
        }
        return loc_offsetInFile;
    }
    async appendMixedArrayToFile(in_fileDaataRecord, bitbufs) {
        let i = 0;
        let textArrayLen = bitbufs.length;
        let content;
        let joinedArray = new Uint8Array();
        let loc_offsetInFile = in_fileDaataRecord.getOffsetInFile();
        for (i = 0; i < textArrayLen; i++) {
            content = bitbufs[i];
            if (typeof content[0] === "number") {
                // UintArray
                // @ts-ignore
                joinedArray = content;
                // @ts-ignore
            }
            else if (typeof content[0][0] === "number") {
                // UintArray[]
                // @ts-ignore
                joinedArray = this.concatUint8Arrays(content);
            }
            if (this.debug === true) {
                let mediaConstantLineText = this.textDecoder.decode(joinedArray);
                console.info(mediaConstantLineText);
            }
            loc_offsetInFile = await this.appendBitsbufToFile(in_fileDaataRecord, joinedArray);
        }
        return loc_offsetInFile;
    }
    async appendTextArrayToFile(in_fileDaataRecord, textArray) {
        let content;
        let textArrayLen = textArray.length;
        let i = 0;
        let loc_offsetInFile = in_fileDaataRecord.getOffsetInFile();
        for (i = 0; i < textArrayLen; i++) {
            content = textArray[i];
            if (Array.isArray(content)) {
                loc_offsetInFile = await this.appendTextArrayToFile(in_fileDaataRecord, content);
            }
            else {
                loc_offsetInFile = await this.appendTextToFile(in_fileDaataRecord, content);
            }
        }
        return loc_offsetInFile;
    }
    async appendTextToFile(in_fileDaataRecord, content) {
        let loc_offsetInFile = in_fileDaataRecord.getOffsetInFile();
        let bitsbuf = this.textEncoder.encode(content);
        let range = new Array();
        range[0] = 0;
        range[1] = bitsbuf.byteLength;
        loc_offsetInFile = await this.appendToFile(in_fileDaataRecord, bitsbuf, range);
        return loc_offsetInFile;
    }
    async appendBitsbufToFile(in_fileDaataRecord, bitsbuf) {
        let loc_offsetInFile = in_fileDaataRecord.getOffsetInFile();
        let bitsbufLen = bitsbuf.byteLength;
        let range = [0, bitsbufLen];
        loc_offsetInFile = await this.appendToFile(in_fileDaataRecord, bitsbuf, range);
        return loc_offsetInFile;
    }
    async appendToFile(in_fileDaataRecord, in_bitsbuf, in_range) {
        let loc_fileDataRecord = in_fileDaataRecord;
        let loc_bitsbuf = in_bitsbuf;
        let loc_range = in_range;
        let isError = false;
        let loc_offsetInFile = loc_fileDataRecord.getOffsetInFile();
        let loc_filePath = loc_fileDataRecord.getFilePath();
        let loc_fileHandle = loc_fileDataRecord.getFileHandle();
        if ((loc_fileHandle !== null) && (loc_offsetInFile === 0)) {
            // @ts-ignore
            const stats = await loc_fileHandle.stat();
            // get current file size
            loc_offsetInFile = stats.size;
        }
        if (this.debug === true) {
            console.log("FileWriter.appendToFile()", "Before file write", loc_range, loc_filePath);
        }
        let len = (loc_range[1] - loc_range[0]);
        try {
            // @ts-ignore
            let loc_fwrite = await loc_fileHandle.write(loc_bitsbuf, loc_range[0], len, loc_offsetInFile);
        }
        catch (err) {
            isError = true;
            console.log(err);
        }
        if (this.debug === true) {
            console.log("FileWriter.appendToFile()", "After file write", loc_range, loc_filePath);
        }
        if (isError === true) {
            // @ts-ignore
            let loc_fclose = await loc_fileDataRecord.filehandleClose();
            throw new Error("Error writing file");
        }
        loc_offsetInFile += (loc_range[1] - loc_range[0]);
        loc_fileDataRecord.setOffsetInFile(loc_offsetInFile);
        return loc_offsetInFile;
    }
    concatUint8Arrays(arrays) {
        const totalLength = arrays.reduce((sum, arr) => {
            return (sum + arr.length);
        }, 0);
        // ret value
        let result = new Uint8Array(totalLength);
        let arr = new Uint8Array();
        let offset = 0;
        for (arr of arrays) {
            result.set([...arr], offset);
            offset += arr.length;
        }
        return result;
    }
    async filehandleClose(in_fileDataRecord, to_cleanup) {
        let r_closed = await in_fileDataRecord.filehandleClose();
        if (to_cleanup === true) {
            let loc_dataRecordId = in_fileDataRecord.getDataRecordId();
            let loc_one_recordToRemove = 1;
            // @ts-ignore
            let loc_removedRecords = this.poc_fileDataRecords.splice(loc_dataRecordId, loc_one_recordToRemove);
        }
        return r_closed;
    }
}
//# sourceMappingURL=FileWriter.js.map