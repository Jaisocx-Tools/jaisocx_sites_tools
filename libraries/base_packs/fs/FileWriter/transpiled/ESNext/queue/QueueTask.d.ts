export declare class QueueTask {
    #private;
    constructor(inBitsbuf: Uint8Array, inRange: number[], inName: string);
    getBitsbuf(): Uint8Array;
    getRange(): number[];
    getName(): string;
    getStart(): number;
    getEnd(): number;
    setBitsbuf(bitsbuf: Uint8Array): QueueTask;
    setRange(range: number[]): QueueTask;
    setName(name: string): QueueTask;
    setStart(start: number): QueueTask;
    setEnd(end: number): QueueTask;
    toObject(): any;
    toString(): string;
}
//# sourceMappingURL=QueueTask.d.ts.map