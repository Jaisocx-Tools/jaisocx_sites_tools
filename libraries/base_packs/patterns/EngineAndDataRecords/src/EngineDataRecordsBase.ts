import { DataRecordLabel, LiteDataRecord } from "./types/DataRecordTypes.ts";
import { EngineDataRecordsBaseInterface } from "./EngineDataRecordsBaseInterface.ts";



export class EngineDataRecordsBase implements EngineDataRecordsBaseInterface {

  protected _debug: boolean;


  protected _activeDataRecordId: string;
  protected _activeDataRecord_numIx: number;

  protected _dataRecordsCapacity: number;
  protected _dataRecordsAmount: number;

  protected _dataRecords: LiteDataRecord[];



  constructor( inDataRecordsNumber: number|boolean ) {
    this._debug = true;

    this._activeDataRecordId = "";
    this._activeDataRecord_numIx = (-1);

    this._dataRecordsCapacity = inDataRecordsNumber as number;
    this._dataRecordsAmount = 0;

    if ( inDataRecordsNumber === false ) {
      this._dataRecordsCapacity = (-1);
      this._dataRecords = ( ( new Array() ) as LiteDataRecord[] );
    } else {
      this._dataRecords = ( ( new Array( this._dataRecordsCapacity ) ) as LiteDataRecord[] );
    }

  }



  setDebug( inDebug: boolean ): EngineDataRecordsBaseInterface {
    this._debug = inDebug;
    const cls: EngineDataRecordsBase = this;


    return cls;
  }



  addNewDataRecord(): LiteDataRecord {

    let dataRecord: LiteDataRecord = ( ( new Object() ) as LiteDataRecord );
    dataRecord.recordLabel = ( ( new Object() ) as DataRecordLabel );

    this._dataRecordsAmount += 1;
    let numIx = ( this._dataRecordsAmount - 1 );

    dataRecord.recordLabel.ix = numIx;
    dataRecord.recordLabel.id = "d_" + (new Date()).getTime() + "_" + Math.round( Math.random() * 1000 ) + "_" + numIx;

    this._activeDataRecord_numIx = numIx;
    this._activeDataRecordId = dataRecord.recordLabel.id;

    this._dataRecords[numIx] = dataRecord;
    this.setActiveRecordIx( numIx );


    let ret_val: LiteDataRecord = this._dataRecords[numIx];

    return ret_val;
  }



  getActiveRecordId(): string {
    return this._activeDataRecordId;
  }



  getActiveRecordIx(): number {
    return this._activeDataRecord_numIx;
  }



  getActiveDataRecord(): LiteDataRecord {

    let numIx: number = this._activeDataRecord_numIx;
    let dataRecord: LiteDataRecord = (( new Object() ) as LiteDataRecord );

    if ( this._dataRecordsAmount === 0 ) {
      dataRecord = this.addNewDataRecord();
    } else {
      // @ts-ignore
      dataRecord = this._dataRecords[numIx];
    }


    return dataRecord;
  }



  getDataRecordById( id: string ): LiteDataRecord|undefined {

      let loc_Id: string = id;

      let foundDataRecord: LiteDataRecord|undefined = this._dataRecords
        .find (
            ( ci_item ) => {
              return ( ci_item.recordLabel.id === loc_Id );
            }
        );

        if ( foundDataRecord === undefined ) {
          console.log( "Error: Data Record Not Found" );
        }


        return foundDataRecord;
  }



  getDataRecordByIx ( ix: number ): LiteDataRecord|undefined {

    let dataRecord: LiteDataRecord|undefined = this._dataRecords[ix];

    if ( dataRecord === undefined ) {
      console.log( "Error: Data Record Not Found" );
    }

    return dataRecord;
  }



  setActiveRecordId ( id: string ): LiteDataRecord|undefined {

      let foundDataRecord: LiteDataRecord|undefined = this.getDataRecordById ( id );
      if ( foundDataRecord === undefined ) {
          console.log( "Error: Data Record Not Found" );
          return foundDataRecord;
      }

      // @ts-ignore
      foundDataRecord = this.setActiveRecordIx( foundDataRecord.recordLabel.ix );

      return foundDataRecord;
  }



  setActiveRecordIx ( ix: number ): LiteDataRecord|undefined {

    if ( ix >= this._dataRecordsAmount ) {
        console.log( "Error: Data Record Ix Not Found" );
        return undefined;
    }

    this._dataRecords
        .forEach(
            ( item ) => {
                if ( item.recordLabel ) {
                    item.recordLabel.isActive = false;
                }
            }
        );

    let foundDataRecord: LiteDataRecord|undefined = this._dataRecords[ix];

    if ( foundDataRecord !== undefined ) {
        this._activeDataRecordId = foundDataRecord.recordLabel.id;
        this._activeDataRecord_numIx = foundDataRecord.recordLabel.ix;
        foundDataRecord.recordLabel.isActive = true;
    }


    return foundDataRecord;
  }



  setActiveDataRecord ( dataRecord: LiteDataRecord ): boolean {

    let id: string = dataRecord.recordLabel.id;

    let loc_dataRecord: LiteDataRecord|undefined = this.setActiveRecordId( id );
    if  ( loc_dataRecord !== undefined ) {
        console.log( "Error: Data Record Id Not Found" );

    }


    return true;
  }



  setData ( inData: any ): EngineDataRecordsBaseInterface {
    let dataRecord: LiteDataRecord|undefined = this.getActiveDataRecord();
    dataRecord.data = inData;


    // why rt dis: imagine code, then very easily explained:
    // engine
    //   .setActiveRecordId( "record with data about my task num. 2345" )
    //   .setData( data )
    //   .doSmth();
    return this;

  }

}


