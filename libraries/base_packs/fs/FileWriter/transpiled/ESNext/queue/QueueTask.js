export class QueueTask {
    #poc_bitsbuf;
    #poc_range;
    #poc_name = "";
    constructor(inBitsbuf, inRange, inName) {
        this.#poc_bitsbuf = inBitsbuf;
        this.#poc_range = inRange;
        this.#poc_name = inName;
    }
    getBitsbuf() {
        let loc_bitsbuf = this.#poc_bitsbuf;
        return loc_bitsbuf;
    }
    getRange() {
        let loc_range = this.#poc_range;
        return loc_range;
    }
    getName() {
        let loc_name = this.#poc_name;
        return loc_name;
    }
    getStart() {
        let loc_start = this.#poc_range[0];
        return loc_start;
    }
    getEnd() {
        let loc_end = this.#poc_range[1];
        return loc_end;
    }
    setBitsbuf(bitsbuf) {
        this.#poc_bitsbuf = bitsbuf;
        return this;
    }
    setRange(range) {
        this.#poc_range = range;
        return this;
    }
    setName(name) {
        this.#poc_name = name;
        return this;
    }
    setStart(start) {
        this.#poc_range[0] = start;
        return this;
    }
    setEnd(end) {
        this.#poc_range[1] = end;
        return this;
    }
    toObject() {
        let loc_taskAsObject = {
            "name": this.#poc_name,
            "bitsbuf": this.#poc_bitsbuf,
            "range": this.#poc_range,
            "start": this.#poc_range[0],
            "end": this.#poc_range[1]
        };
        return loc_taskAsObject;
    }
    toString() {
        const taskAsObject = this.toObject();
        const bitsbufAsText = (new TextDecoder()).decode(taskAsObject.bitsbuf);
        taskAsObject["contents"] = bitsbufAsText;
        const taskAsJson = JSON.stringify(taskAsObject);
        return taskAsJson;
    }
}
//# sourceMappingURL=QueueTask.js.map