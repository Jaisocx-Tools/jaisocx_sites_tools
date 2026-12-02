import { EventEmitter } from "@jaisocx/event-emitter";
import { FileDataRecord } from "../file_writer/FileDataRecord.js";
import { FileWriter } from "../file_writer/FileWriter.js";
import { QueueTask } from "./QueueTask.js";
export declare class FileWriterQueue extends EventEmitter {
    eventEOF: any;
    fileWriter: FileWriter;
    isWriting: boolean;
    hasToStop: boolean;
    namedBitsbufs: any;
    queue: (QueueTask | number)[] | null;
    enqueuedId: number;
    workingQueueId: number;
    queueSizeExtendBy: number;
    poc_fileDataRecord: FileDataRecord | undefined;
    constructor(inFileWriter: FileWriter, queueSize: number, extendBy: number);
    setDebug(inDebug: boolean): FileWriterQueue;
    setHasToStop(toStop: boolean): FileWriterQueue;
    getFileDataRecord(): FileDataRecord | undefined;
    setFileDataRecord(in_fileDataRecord: FileDataRecord): FileWriterQueue;
    setQueueSizeExtendBy(extendBy: number): FileWriterQueue;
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
    extendQueue(extendBy: number): number;
    cleanupQueue(start: number, end: number): void;
    validateOnEnqueueTask(bitsbuf: Uint8Array, range: number[]): void;
    enqueue(bitsbufName: string, range: number[]): void;
    processQueue(): void;
    filehandleClose(): number;
}
//# sourceMappingURL=FileWriterQueue.d.ts.map