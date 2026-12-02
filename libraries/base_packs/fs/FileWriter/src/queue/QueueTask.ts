
export class QueueTask {

  #poc_bitsbuf: Uint8Array;
  #poc_range: number[];
  #poc_name: string = "";



  constructor(
    inBitsbuf: Uint8Array,
    inRange: number[],
    inName: string
  ) {
    this.#poc_bitsbuf = inBitsbuf;
    this.#poc_range = inRange;
    this.#poc_name = inName;
  }



  getBitsbuf(): Uint8Array {
    let loc_bitsbuf: Uint8Array = this.#poc_bitsbuf;


    return loc_bitsbuf;
  }



  getRange(): number[] {
    let loc_range: number[] = this.#poc_range;


    return loc_range;
  }



  getName(): string {
    let loc_name: string = this.#poc_name;


    return loc_name;
  }



  getStart(): number {
    let loc_start: number = this.#poc_range[0];


    return loc_start;
  }



  getEnd(): number {
    let loc_end: number = this.#poc_range[1];


    return loc_end;
  }



  setBitsbuf( bitsbuf: Uint8Array ): QueueTask {
    this.#poc_bitsbuf = bitsbuf;


    return this;
  }



  setRange( range: number[] ): QueueTask {
    this.#poc_range = range;


    return this;
  }



  setName( name: string ): QueueTask {
    this.#poc_name = name;


    return this;
  }



  setStart( start: number ): QueueTask {
    this.#poc_range[0] = start;


    return this;
  }



  setEnd( end: number): QueueTask {
    this.#poc_range[1] = end;


    return this;
  }



  toObject(): any {
    let loc_taskAsObject: any = {
      "name": this.#poc_name,
      "bitsbuf": this.#poc_bitsbuf,
      "range": this.#poc_range,
      "start": this.#poc_range[0],
      "end": this.#poc_range[1]
    };


    return loc_taskAsObject;
  }



  toString(): string {
    const taskAsObject: any = this.toObject();

    const bitsbufAsText: string = (new TextDecoder()).decode( taskAsObject.bitsbuf );
    taskAsObject["contents"] = bitsbufAsText;

    const taskAsJson: string = JSON.stringify( taskAsObject );


    return taskAsJson;
  }
}