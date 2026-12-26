import { LiteDataRecord } from "./types/DataRecordTypes.ts";
export interface EngineDataRecordsBaseInterface {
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
//# sourceMappingURL=EngineDataRecordsBaseInterface.d.ts.map