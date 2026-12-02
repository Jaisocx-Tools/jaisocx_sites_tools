"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EngineDataRecordsBase = void 0;
class EngineDataRecordsBase {
    constructor(inDataRecordsNumber) {
        this._debug = true;
        this._activeDataRecordId = "";
        this._activeDataRecord_numIx = (-1);
        this._dataRecordsCapacity = inDataRecordsNumber;
        this._dataRecordsAmount = 0;
        if (inDataRecordsNumber === false) {
            this._dataRecordsCapacity = (-1);
            this._dataRecords = (new Array());
        }
        else {
            this._dataRecords = (new Array(this._dataRecordsCapacity));
        }
    }
    setDebug(inDebug) {
        this._debug = inDebug;
        const cls = this;
        return cls;
    }
    addNewDataRecord() {
        let dataRecord = (new Object());
        dataRecord.recordLabel = (new Object());
        this._dataRecordsAmount += 1;
        let numIx = (this._dataRecordsAmount - 1);
        dataRecord.recordLabel.ix = numIx;
        dataRecord.recordLabel.id = "d_" + (new Date()).getTime() + "_" + Math.round(Math.random() * 1000) + "_" + numIx;
        this._activeDataRecord_numIx = numIx;
        this._activeDataRecordId = dataRecord.recordLabel.id;
        this._dataRecords[numIx] = dataRecord;
        this.setActiveRecordIx(numIx);
        let ret_val = this._dataRecords[numIx];
        return ret_val;
    }
    getActiveRecordId() {
        return this._activeDataRecordId;
    }
    getActiveRecordIx() {
        return this._activeDataRecord_numIx;
    }
    getActiveDataRecord() {
        let numIx = this._activeDataRecord_numIx;
        let dataRecord = (new Object());
        if (this._dataRecordsAmount === 0) {
            dataRecord = this.addNewDataRecord();
        }
        else {
            // @ts-ignore
            dataRecord = this._dataRecords[numIx];
        }
        return dataRecord;
    }
    getDataRecordById(id) {
        let loc_Id = id;
        let foundDataRecord = this._dataRecords
            .find((ci_item) => {
            return (ci_item.recordLabel.id === loc_Id);
        });
        if (foundDataRecord === undefined) {
            console.log("Error: Data Record Not Found");
        }
        return foundDataRecord;
    }
    getDataRecordByIx(ix) {
        let dataRecord = this._dataRecords[ix];
        if (dataRecord === undefined) {
            console.log("Error: Data Record Not Found");
        }
        return dataRecord;
    }
    setActiveRecordId(id) {
        let foundDataRecord = this.getDataRecordById(id);
        if (foundDataRecord === undefined) {
            console.log("Error: Data Record Not Found");
            return foundDataRecord;
        }
        // @ts-ignore
        foundDataRecord = this.setActiveRecordIx(foundDataRecord.recordLabel.ix);
        return foundDataRecord;
    }
    setActiveRecordIx(ix) {
        if (ix >= this._dataRecordsAmount) {
            console.log("Error: Data Record Ix Not Found");
            return undefined;
        }
        this._dataRecords
            .forEach((item) => {
            if (item.recordLabel) {
                item.recordLabel.isActive = false;
            }
        });
        let foundDataRecord = this._dataRecords[ix];
        if (foundDataRecord !== undefined) {
            this._activeDataRecordId = foundDataRecord.recordLabel.id;
            this._activeDataRecord_numIx = foundDataRecord.recordLabel.ix;
            foundDataRecord.recordLabel.isActive = true;
        }
        return foundDataRecord;
    }
    setActiveDataRecord(dataRecord) {
        let id = dataRecord.recordLabel.id;
        let loc_dataRecord = this.setActiveRecordId(id);
        if (loc_dataRecord !== undefined) {
            console.log("Error: Data Record Id Not Found");
        }
        return true;
    }
    setData(inData) {
        let dataRecord = this.getActiveDataRecord();
        dataRecord.data = inData;
        // why rt dis: imagine code, then very easily explained:
        // engine
        //   .setActiveRecordId( "record with data about my task num. 2345" )
        //   .setData( data )
        //   .doSmth();
        return this;
    }
}
exports.EngineDataRecordsBase = EngineDataRecordsBase;
//# sourceMappingURL=EngineDataRecordsBase.js.map