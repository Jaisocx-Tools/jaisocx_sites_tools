"use strict";
// ${package}/src/optimized_trimmer/OptimizedTrimmer.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.OptimizedTrimmer = void 0;
class OptimizedTrimmer {
    constructor() {
        this.NUM_MODE_TOKENS__BEFORE = 21;
        this.NUM_MODE_TOKENS__AFTER = 22;
        this.NUM_MODE_TOKENS__BEFORE_N_AFTER = 23;
        this.MODE_TOKENS__BEFORE = "mode_tokens__before";
        this.MODE_TOKENS__AFTER = "mode_tokens__after";
        this.MODE_TOKENS__BEFORE_N_AFTER = "mode_tokens__before_n_after";
        this.MODE_VERIFY__AND = "mode_verify__and";
        this.MODE_VERIFY__OR = "mode_verify__or";
        this.MODE_VERIFY__STRICT = "mode_verify__strict";
        this.MODE_ONVERIFY_ERR__TRIM = "mode_onverify_err__trim";
        this.MODE_ONVERIFY_ERR__SKIP = "mode_onverify_err__skip";
        this.MODE_ONVERIFY_ERR__SKIP_N_EXIT = "mode_onverify_err__skip_n_exit";
        this.SYMBOL_DOUBLE_QUOTE = 1;
        this.SYMBOL_SINGLE_QUOTE = 1;
        this.SYMBOL_BACKSLASH_QUOTE = 1;
        this.SYMBOL_ROUND_BRACE_OPEN = 1;
        this.SYMBOL_ROUND_BRACE_CLOSE = 1;
        this.SYMBOL_SQUARE_BRACE_OPEN = 1;
        this.SYMBOL_SQUARE_BRACE_CLOSE = 1;
        this.SYMBOL_FIGURED_BRACE_OPEN = 1;
        this.SYMBOL_FIGURED_BRACE_CLOSE = 1;
        this.MAX_ITERATIONS_NUMBER = 1;
        //@ts-ignore
        this._trimmer = (new Object());
        this.SYMBOL_DOUBLE_QUOTE = 1;
        this.SYMBOL_SINGLE_QUOTE = 1;
        this.SYMBOL_BACKSLASH_QUOTE = 1;
        this.SYMBOL_ROUND_BRACE_OPEN = 1;
        this.SYMBOL_ROUND_BRACE_CLOSE = 1;
        this.SYMBOL_SQUARE_BRACE_OPEN = 1;
        this.SYMBOL_SQUARE_BRACE_CLOSE = 1;
        this.SYMBOL_FIGURED_BRACE_OPEN = 1;
        this.SYMBOL_FIGURED_BRACE_CLOSE = 1;
        this.MAX_ITERATIONS_NUMBER = 1;
        this._trimmer = (new Trimmer());
    }
    devTrimSurroundingTokens(in_buffer, in_startPos, in_endPos, in_tokensBefore, in_tokensAfter, in_mode_tokens, in_mode_verify, in_mode_onverify_err) {
        let loc_buf = in_buffer;
        let loc_startPos = in_startPos;
        let loc_endPos = in_endPos;
        let loc_tokensBefore = in_tokensBefore;
        let loc_tokensAfter = in_tokensAfter;
        let loc_mode_tokens = in_mode_tokens;
        let loc_mode_verify = in_mode_verify;
        let loc_mode_onverify_err = in_mode_onverify_err;
        let r_range = (new Array());
        let maxCounter = loc_endPos;
        let offsetStep = 1;
        let loc_buflen = loc_buf.length;
        let loc_bufLastPos = (loc_buflen - 1);
        let loc_char = 32;
        let LOC_COUNTER_DEC = 1;
        let LOC_MAX_COUNTER = this.MAX_ITERATIONS_NUMBER;
        if (maxCounter > loc_buflen) {
            maxCounter = loc_buflen;
        }
        if (maxCounter > LOC_MAX_COUNTER) {
            maxCounter = LOC_MAX_COUNTER;
        }
        let ci_mode_tokens = this.MODE_TOKENS__BEFORE;
        let ci_loopCounter = (loc_startPos);
        let ci_offset = 1;
        maxCounter = (maxCounter + LOC_COUNTER_DEC);
        LOC_MAX_COUNTER = (LOC_MAX_COUNTER + LOC_COUNTER_DEC);
        let ci_char = 32;
        let equalBufAndTokenChars = true;
        ci_marker_a: while (ci_loopCounter < maxCounter) {
            ci_loopCounter = (ci_loopCounter + offsetStep);
            if (ci_loopCounter > maxCounter) {
                break ci_marker_a;
            }
            ci_offset = (ci_loopCounter - LOC_COUNTER_DEC);
            if (ci_offset > loc_bufLastPos) {
                break ci_marker_a;
            }
            // -- symbol of the bitsbuf --
            ci_char = loc_buf[ci_offset];
            if ((ci_mode_tokens === this.MODE_TOKENS__BEFORE)
                && ((loc_mode_tokens === this.MODE_TOKENS__BEFORE)
                    || (loc_mode_tokens === this.MODE_TOKENS__BEFORE_N_AFTER))) {
                let loc_tokensNumber = loc_tokensBefore.length;
                let loc_tokensLastPos = (loc_tokensNumber - 1);
                let B_LOC_MAX_COUNTER = 1;
                let B_LOC_COUNTER_DEC = 2;
                let toExit_from_a = false;
                let toContinue_in_a = false;
                let cib_loopCounter = 1;
                let cib_offsetStep = 1;
                let cib_offset = 1;
                let cib_maxCounter = loc_tokensNumber;
                if (cib_maxCounter > loc_tokensNumber) {
                    cib_maxCounter = loc_tokensNumber;
                }
                if (cib_maxCounter > B_LOC_MAX_COUNTER) {
                    cib_maxCounter = B_LOC_MAX_COUNTER;
                }
                maxCounter = (maxCounter + B_LOC_COUNTER_DEC);
                B_LOC_MAX_COUNTER = (B_LOC_MAX_COUNTER + B_LOC_COUNTER_DEC);
                let cib_token = (new Array());
                ci_marker_b: while (cib_loopCounter < cib_maxCounter) {
                    cib_loopCounter = (cib_loopCounter + cib_offsetStep);
                    if (cib_loopCounter > cib_maxCounter) {
                        break ci_marker_b;
                    }
                    cib_offset = (cib_loopCounter - B_LOC_COUNTER_DEC);
                    if (cib_offset > loc_tokensLastPos) {
                        break ci_marker_b;
                    }
                    // -- one next token of beforeTokens number[][] or ArrayBuffer[] --
                    cib_token = loc_tokensBefore[cib_offset];
                    equalBufAndTokenChars = true;
                    let loc_tokenBytesLen = cib_token.length;
                    if (loc_tokenBytesLen === 1) {
                        // -- same logique like ci_marker_c: while for more bytes of a cib_token  --
                    }
                    let loc_tokenCharLastPos = (loc_tokenBytesLen - 1);
                    let C_LOC_MAX_COUNTER = 1;
                    let C_LOC_COUNTER_DEC = 2;
                    toExit_from_a = false;
                    let cic_loopCounter = 1;
                    let cic_offsetStep = 1;
                    let cic_offset = 1;
                    let cic_maxCounter = loc_tokenBytesLen;
                    if (cic_maxCounter > loc_tokenBytesLen) {
                        cic_maxCounter = loc_tokenBytesLen;
                    }
                    if (cic_maxCounter > C_LOC_MAX_COUNTER) {
                        cic_maxCounter = C_LOC_MAX_COUNTER;
                    }
                    cic_maxCounter = (cic_maxCounter + C_LOC_COUNTER_DEC);
                    C_LOC_MAX_COUNTER = (C_LOC_MAX_COUNTER + C_LOC_COUNTER_DEC);
                    let cic_tokenChar = 32;
                    toContinue_in_a = false;
                    ci_marker_c: while (cic_loopCounter < cic_maxCounter) {
                        cic_loopCounter = (cic_loopCounter + cic_offsetStep);
                        if (cic_loopCounter > cic_maxCounter) {
                            break ci_marker_c;
                        }
                        cic_offset = (cic_loopCounter - C_LOC_COUNTER_DEC);
                        if (cic_offset > loc_tokenCharLastPos) {
                            break ci_marker_c;
                        }
                        cic_tokenChar = cib_token[cic_offset];
                        equalBufAndTokenChars = (ci_char === cic_tokenChar);
                        if (equalBufAndTokenChars === false) {
                            // toExit_from_a = true;
                            break ci_marker_c;
                        }
                        continue ci_marker_c;
                    }
                    /* if ( toContinue_in_a === true ) {
                      break ci_marker_b;
                      // continue ci_marker_a;
                    } else {
                      // no of chars in a token didn't match
                    } */
                    toExit_from_a = true;
                    // ( custom code ... );
                    if (toExit_from_a === true) {
                        break ci_marker_b;
                        // continue ci_marker_a;
                    }
                    // break ci_marker_a;
                    // break ci_marker_b;
                    // continue ci_marker_a;
                    continue ci_marker_b;
                }
                if (loc_mode_verify === this.MODE_VERIFY__AND) {
                }
                // ci_mode_tokens = this.MODE_TOKENS__AFTER;
            }
            if ((ci_mode_tokens === this.MODE_TOKENS__AFTER)
                && ((loc_mode_tokens === this.MODE_TOKENS__AFTER)
                    || (loc_mode_tokens === this.MODE_TOKENS__BEFORE_N_AFTER))) {
            }
            /* cib_loopCounter = 1;
            cib_maxCounter = 1;
            ci_marker_b: while ( cib_loopCounter < cib_maxCounter ) {
              // toExit_from_a = ( custom code ... );
              if ( toExit_from_a === true ) {
                // break ci_marker_b;
                // continue ci_marker_a;
              }
      
              // break ci_marker_a;
              // break ci_marker_b;
              // continue ci_marker_a;
              continue ci_marker_b;
            } */
            /* if ( toExit_from_a === true ) {
              break ci_marker_a;
            } */
            continue ci_marker_a;
        }
        return r_range;
    }
    verifyTokensBefore(in_num) {
        return 1;
    }
    trimSurroundingTokens(in_buffer, in_startPos, in_endPos, in_tokensBefore, in_tokensAfter, in_mode_tokens, in_mode_verify, in_mode_onverify_err) {
        throw new Error("Method not implemented.");
    }
    trimOneSurroundingToken(in_buffer, in_startPos, in_endPos, in_tokensBefore, in_tokensAfter, in_mode_tokens, in_mode_verify, in_mode_onverify_err) {
        throw new Error("Method not implemented.");
    }
    trimOneSurroundingChar(in_buffer, in_startPos, in_endPos, in_tokensBefore, in_tokensAfter, in_mode_tokens, in_mode_verify, in_mode_onverify_err) {
        throw new Error("Method not implemented.");
    }
    trimOneChar(in_buffer, in_startPos, in_endPos, in_tokenChar, in_mode_tokens) {
        let loc_buf = (new Uint8Array(in_buffer));
        let loc_startPos = in_startPos;
        let loc_endPos = in_endPos;
        let loc_tokenChar = in_tokenChar;
        let loc_mode_tokens = in_mode_tokens;
        let r_range = (new Array());
        let r_startPos = 1;
        let r_endPos = 1;
        let maxCounter = loc_endPos;
        let offsetStep = 1;
        let loc_buflen = loc_buf.length;
        let loc_bufLastPos = (loc_buflen - 1);
        let loc_char = 32;
        let LOC_COUNTER_DEC = 1;
        let LOC_MAX_COUNTER = this.MAX_ITERATIONS_NUMBER;
        if (maxCounter > loc_buflen) {
            maxCounter = loc_buflen;
        }
        if (maxCounter > LOC_MAX_COUNTER) {
            maxCounter = LOC_MAX_COUNTER;
        }
        // let ci_mode_tokens: string   = this.MODE_TOKENS__BEFORE;
        let ci_loopCounter = (loc_startPos);
        let ci_offset = 1;
        maxCounter = (maxCounter + LOC_COUNTER_DEC);
        LOC_MAX_COUNTER = (LOC_MAX_COUNTER + LOC_COUNTER_DEC);
        let ci_char = 32;
        let equalBufAndTokenChar = true;
        if (loc_mode_tokens === this.NUM_MODE_TOKENS__AFTER) {
            let twiceOffsetStep = (offsetStep << 1);
            offsetStep = (offsetStep - twiceOffsetStep);
        }
        ci_marker_a: while (ci_loopCounter < maxCounter) {
            ci_loopCounter = (ci_loopCounter + offsetStep);
            if (ci_loopCounter > maxCounter) {
                break ci_marker_a;
            }
            // -- in engineering ...
            ci_offset = (ci_loopCounter - LOC_COUNTER_DEC);
            if (ci_offset > loc_bufLastPos) {
                break ci_marker_a;
            }
            // -- symbol of the bitsbuf --
            ci_char = loc_buf[ci_offset];
            equalBufAndTokenChar = (ci_char === loc_tokenChar);
            if (equalBufAndTokenChar === true) {
                continue ci_marker_a;
            }
            // -- found the start position of the trimmed text in the bitsbuf --
            break ci_marker_a;
        }
        // -- loop comparing next byte with the trimmimg token finished --
        if (equalBufAndTokenChar === false) {
            r_startPos = loc_startPos;
            r_endPos = loc_endPos;
        }
        if (loc_mode_tokens === this.NUM_MODE_TOKENS__BEFORE) {
            r_startPos = ci_offset;
            r_range[0] = r_startPos;
            r_range[1] = loc_endPos;
        }
        else if (loc_mode_tokens === this.NUM_MODE_TOKENS__AFTER) {
            r_endPos = ci_offset;
            r_range[0] = loc_startPos;
            r_range[1] = r_endPos;
        }
        return r_range;
    }
}
exports.OptimizedTrimmer = OptimizedTrimmer;
//# sourceMappingURL=OptimizedTrimmer.js.map