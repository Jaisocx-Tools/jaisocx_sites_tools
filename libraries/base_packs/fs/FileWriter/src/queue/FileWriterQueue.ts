// import { FileHandle } from "fs/promises";
import { EventEmitter } from "@jaisocx/event-emitter";

import { FileDataRecord } from "../file_writer/FileDataRecord.js";
import { FileWriter } from "../file_writer/FileWriter.js";

import { QueueTask } from "./QueueTask.js";



export class FileWriterQueue extends EventEmitter {

  eventEOF: any;

  // @ts-overrides
  // debug: boolean;
  fileWriter: FileWriter;
  isWriting: boolean;
  hasToStop: boolean;
  namedBitsbufs: any;
  queue: (QueueTask|number)[]|null;
  enqueuedId: number;
  workingQueueId: number;
  queueSizeExtendBy: number;
  poc_fileDataRecord: FileDataRecord|undefined;


  // future task for the fine tuning of the queue array growth.
  // the idea is to estimate the intensity of writing tasks,
  // the fixed queue array size to have an imagination on RAM usage extensivity,
  // and when the new task id is over the queue array size,
  // and the working tasks still left and are writing,
  // whether to place the new tasks into the slower queueTasks array,
  // this uses dynamic reallocation algorythm just via .push() without methods for a software engineer
  // to enborder precise the queue array growth.
  //
  // for now, the fixed size queue array grows automatique on the event,
  // that the new task id is above queue array size,
  // and there are still some enqueued tasks set to be written,
  // and they are not written at this moment.
  // for the file writing task this would let us know,
  // the writing task intensity is high,
  // and the queue array size grows.
  // toWaitWhenLeftPercentage: number;
  // toWaitWhenLeftTasksNumber: number;
  constructor(
    inFileWriter: FileWriter,
    queueSize: number,
    extendBy: number
  ) {
    super();

    this.eventEOF = {
      eventName: "EOF",
      eventDescription: "File was written until EOF."
    };

    this.queueSizeExtendBy = 120;

    if ( extendBy >= 1 ) {
      this.queueSizeExtendBy = extendBy;
    }

    if ( queueSize === 0 ) {
      queueSize = this.queueSizeExtendBy;
    }

    this.queue = new Array( queueSize ) as (QueueTask|number)[];
    this.enqueuedId = 0;
    this.workingQueueId = 0;

    this.debug = false;
    this.fileWriter = inFileWriter;
    this.poc_fileDataRecord = ( new FileDataRecord() );
    this.isWriting = false;
    this.hasToStop = false;
    this.namedBitsbufs = new Object();
  }


  // method to write to the console infos from methods.
  setDebug( inDebug: boolean ): FileWriterQueue {
    this.debug = inDebug;


    return this;
  }



  setHasToStop( toStop: boolean ): FileWriterQueue {
    this.hasToStop = toStop;

    if ( this.debug === true ) {
      console.log( `FileWriterQueue.setHasToStop( ${toStop} )` );
    }


    return this;
  }



  getFileDataRecord(): FileDataRecord|undefined {
    let loc_fileDataRecord: FileDataRecord|undefined = this.poc_fileDataRecord;


    return loc_fileDataRecord;
  }



  setFileDataRecord( in_fileDataRecord: FileDataRecord ): FileWriterQueue {
    this.poc_fileDataRecord = in_fileDataRecord;

    if ( this.debug === true ) {
      console.log( `FileWriterQueue.setFileDataRecord( ${in_fileDataRecord.getFilePath()} )` );
    }


    return this;
  }


  // fine tuning mehod
  setQueueSizeExtendBy( extendBy: number ): FileWriterQueue {
    this.queueSizeExtendBy = extendBy;


    return this;
  }


  /**
   * @description instantiates the new QueueTasks array of bigger size,
   *                previous tasks waiting, not written, are copied to this new array.
   *                When this method called on queue overflow,
   *                extendBy is set by value this.queueSizeExtendBy: number
   *                value set in the constructor = 102.
   *                set method is .setQueueSizeExtendBy( extendBy: number );
   *
   * @param extendBy
   * @returns
   */



  extendQueue( extendBy: number ): number {

    // @ts-ignore
    let queueSize: number = this.queue.length;
    let extendedSize: number = queueSize + extendBy;
    let extendedQueue: QueueTask[] = new Array( extendedSize ) as QueueTask[];

    let queueTask: QueueTask = new Object() as QueueTask;
    let firstQueueTaskId: number = this.workingQueueId;
    let lastSetQueueTaskId: number = this.enqueuedId;
    let i: number = 0;

    for ( i = firstQueueTaskId; i < lastSetQueueTaskId; i++ ) {

      // @ts-ignore
      queueTask = this.queue[i];
      extendedQueue[i] = {...queueTask} as QueueTask;
    }

    this.queue = null;
    this.queue = extendedQueue;


    return this.queue.length;
  }



  cleanupQueue(
    start: number,
    end: number
  ): void {

    if ( start < 0 ) {
      start = 0;
    }


    // @ts-ignore
    if ( ( end === 0 ) || ( end > ( this.queue.length - 1 ) ) ) {

      // @ts-ignore
      end = ( this.queue.length - 1 );
    }

    let queuTaskId: number = start;
    const cleanupValue: number = 1;

    for ( queuTaskId = start; queuTaskId < end; queuTaskId++ ) {

      // @ts-ignore
      this.queue[queuTaskId] = cleanupValue;
    }

  }



  validateOnEnqueueTask (
    bitsbuf: Uint8Array,
    range: number[]
  ): void {
    if ( range[0] === range[1] ) {
      console.error("Range start and end are the same. Skipping enqueueing and writing of this range...");


      return;
    }

    if ( range[0] < 0 || range[0] > range[1] || range[1] > bitsbuf.byteLength ) {
      throw new Error("Start or End boundaries are out of bitsbuf size.");
    }


    // @ts-ignore
    if ( this.enqueuedId === this.queue.length ) {

      // @ts-ignore
      if ( this.workingQueueId === this.queue.length ) {
        this.workingQueueId = 0;
        this.enqueuedId = 0;
      } else {
        this.extendQueue( this.queueSizeExtendBy );
      }
    }

  }



  enqueue (
    bitsbufName: string,
    range: number[]
  ): void {
    let bitsbuf: Uint8Array = this.namedBitsbufs[bitsbufName];

    if ( bitsbuf === undefined ) {
      throw new Error(`Named bits buf "${bitsbufName}" was not set in this queue.`);
    }

    try {
      this.validateOnEnqueueTask (
        bitsbuf,
        range
      );
    } catch (err) {
      console.error(
        err,
        bitsbufName,
        bitsbuf,
        bitsbuf.length,
        range
      );

      throw err;
    }

    if ( this.debug === true ) {

      // @ts-ignore
      this.queue[this.enqueuedId] = ( new QueueTask( bitsbuf, range, bitsbufName ) );
    } else {

      // @ts-ignore
      this.queue[this.enqueuedId] = ( new QueueTask( bitsbuf, range, "" ) );
    }

    this.enqueuedId++;

    if (!this.isWriting) {
      this.processQueue();
    }

  }



  processQueue(): void {

    // @ts-ignore
    this.isWriting = true;


    // @ts-ignore
    const queueTask: QueueTask = this.queue[this.workingQueueId];

    let loc_fileDataRecord: FileDataRecord|undefined = this.poc_fileDataRecord;

    if ( ! loc_fileDataRecord ) {
      throw ( new Error("for writes, the FileDataRecord wasn't set") );
    }

    if ( this.debug === true ) {
      console.log (
        "FileWriterQueue.processQueue()",
        "Before fileWriter.appendToFile()",
        queueTask
      );
    }

    this.fileWriter
      .appendToFile (
        loc_fileDataRecord,
        queueTask.getBitsbuf(),
        queueTask.getRange()
      )
      .then (
        // @ts-ignore
        ( _arg1: number ) => {
          this.workingQueueId++;


          // checks, whether last written was the last task in the queue.
          if ( this.workingQueueId === this.enqueuedId ) {
            this.isWriting = false;

            if ( this.hasToStop === true ) {
              this.fileWriter.filehandleClose( loc_fileDataRecord, false )
                .then (
                  ( _arg2: number ) => {

                    // emit event "File was written until EOF."
                    this.emitEvent (
                      this.eventEOF.eventName,
                      { eventDescription: "in FileWriterQueue.processQueue() on hasToStop = true, " + this.eventEOF.eventDescription }
                    );
                  }
                );
            }


            return 1;
          }

          this.processQueue();
        }
      );

  }



  filehandleClose(): number {
    const loc_queuIdInWork: number = this.workingQueueId;

    if ( this.isWriting === true ) {
      this.setHasToStop ( true );
    }

    if ( ( loc_queuIdInWork > this.enqueuedId ) === false ) {

      if ( this.debug === true ) {
        console.error(
          "FileWriterQueue.filehandleClose(): ",
          "setHasToStop(true), and exists, since the queue was not written to the target file.",
          loc_queuIdInWork,
          this.enqueuedId
        );
      }


      return 2;
    }


    let loc_fileDataRecord: FileDataRecord|undefined = this.poc_fileDataRecord;

    if ( ! loc_fileDataRecord ) {
      throw ( new Error("for writes, the FileDataRecord wasn't set") );
    }

    this.fileWriter.filehandleClose( loc_fileDataRecord, false )
      .then (
        ( _arg: number ) => {

          // emit event "File was written until EOF."
          this.emitEvent (
            this.eventEOF.eventName,
            { eventDescription: "in FileWriterQueue.filehandleClose(), " + this.eventEOF.eventDescription }
          );
        }
      );


    return 1;
  }
}




