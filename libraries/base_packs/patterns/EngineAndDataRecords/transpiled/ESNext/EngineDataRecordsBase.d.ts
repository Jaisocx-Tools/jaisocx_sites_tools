import { LiteDataRecord } from "./types/DataRecordTypes.ts";
import { EngineDataRecordsBaseInterface } from "./EngineDataRecordsBaseInterface.ts";
export declare class EngineDataRecordsBase implements EngineDataRecordsBaseInterface {
    protected _debug: boolean;
    protected _activeDataRecordId: string;
    protected _activeDataRecord_numIx: number;
    protected _dataRecordsCapacity: number;
    protected _dataRecordsAmount: number;
    protected _dataRecords: LiteDataRecord[];
    constructor(inDataRecordsNumber: number | boolean);
    setDebug(inDebug: boolean): EngineDataRecordsBaseInterface;
    addNewDataRecord(): LiteDataRecord;
    getActiveRecordId(): string;
    getActiveRecordIx(): number;
    getActiveDataRecord(): LiteDataRecord;
    getDataRecordById(id: string): LiteDataRecord | undefined;
    getDataRecordByIx(ix: number): LiteDataRecord | undefined;
    setActiveRecordId(id: string): LiteDataRecord | undefined;
    setActiveRecordIx(ix: number): LiteDataRecord | undefined;
    setActiveDataRecord(dataRecord: LiteDataRecord): boolean;
    setData(inData: any): EngineDataRecordsBaseInterface;
}
//# sourceMappingURL=EngineDataRecordsBase.d.ts.map