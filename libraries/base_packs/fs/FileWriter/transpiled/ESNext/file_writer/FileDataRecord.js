export class FileDataRecord {
    #poc_dataRecordId = 0;
    #poc_offsetInFile = 0;
    #poc_fileHandle = null;
    #poc_filePath = (new String(""));
    constructor() {
        this.#poc_offsetInFile = 0;
        this.#poc_fileHandle = null;
        this.#poc_filePath = "";
    }
    getDataRecordId() {
        const loc_id = this.#poc_dataRecordId;
        return loc_id;
    }
    getOffsetInFile() {
        const loc_offset = this.#poc_offsetInFile;
        return loc_offset;
    }
    getFileHandle() {
        const loc_fhandle = this.#poc_fileHandle;
        return loc_fhandle;
    }
    getFilePath() {
        const loc_fpath = this.#poc_filePath;
        return loc_fpath;
    }
    setDataRecordId(id) {
        this.#poc_dataRecordId = id;
        return this;
    }
    setOffsetInFile(in_offset) {
        this.#poc_offsetInFile = in_offset;
        return this;
    }
    setFileHandle(in_fhandle) {
        this.#poc_fileHandle = in_fhandle;
        return this;
    }
    setFilePath(in_fpath) {
        this.#poc_filePath = in_fpath;
        return this;
    }
    async filehandleClose() {
        if (this.#poc_fileHandle === null) {
            return 0;
        }
        try {
            // @ts-ignore
            await this.#poc_fileHandle.close();
        }
        catch (err) { }
        return 1;
    }
}
//# sourceMappingURL=FileDataRecord.js.map