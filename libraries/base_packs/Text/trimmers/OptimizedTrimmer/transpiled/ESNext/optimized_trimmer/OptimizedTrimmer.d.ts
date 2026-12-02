import { OptimizedTrimmerInterface } from "./OptimizedTrimmerInterface.js";
export declare class OptimizedTrimmer implements OptimizedTrimmerInterface {
    NUM_MODE_TOKENS__BEFORE: number;
    NUM_MODE_TOKENS__AFTER: number;
    NUM_MODE_TOKENS__BEFORE_N_AFTER: number;
    MODE_TOKENS__BEFORE: string;
    MODE_TOKENS__AFTER: string;
    MODE_TOKENS__BEFORE_N_AFTER: string;
    MODE_VERIFY__AND: string;
    MODE_VERIFY__OR: string;
    MODE_VERIFY__STRICT: string;
    MODE_ONVERIFY_ERR__TRIM: string;
    MODE_ONVERIFY_ERR__SKIP: string;
    MODE_ONVERIFY_ERR__SKIP_N_EXIT: string;
    SYMBOL_DOUBLE_QUOTE: number;
    SYMBOL_SINGLE_QUOTE: number;
    SYMBOL_BACKSLASH_QUOTE: number;
    SYMBOL_ROUND_BRACE_OPEN: number;
    SYMBOL_ROUND_BRACE_CLOSE: number;
    SYMBOL_SQUARE_BRACE_OPEN: number;
    SYMBOL_SQUARE_BRACE_CLOSE: number;
    SYMBOL_FIGURED_BRACE_OPEN: number;
    SYMBOL_FIGURED_BRACE_CLOSE: number;
    MAX_ITERATIONS_NUMBER: number;
    _trimmer: Trimmer;
    constructor();
    devTrimSurroundingTokens(in_buffer: Uint8Array, in_startPos: number, in_endPos: number, in_tokensBefore: number[][], in_tokensAfter: number[][], in_mode_tokens: string, in_mode_verify: string, in_mode_onverify_err: string): number[];
    verifyTokensBefore(in_num: number): number;
    trimSurroundingTokens(in_buffer: ArrayBuffer, in_startPos: number, in_endPos: number, in_tokensBefore: number[][], in_tokensAfter: number[][], in_mode_tokens: number, in_mode_verify: number, in_mode_onverify_err: number): number[];
    trimOneSurroundingToken(in_buffer: ArrayBuffer, in_startPos: number, in_endPos: number, in_tokensBefore: number[][], in_tokensAfter: number[][], in_mode_tokens: number, in_mode_verify: number, in_mode_onverify_err: number): number[];
    trimOneSurroundingChar(in_buffer: ArrayBuffer, in_startPos: number, in_endPos: number, in_tokensBefore: number[][], in_tokensAfter: number[][], in_mode_tokens: number, in_mode_verify: number, in_mode_onverify_err: number): number[];
    trimOneChar(in_buffer: ArrayBuffer, in_startPos: number, in_endPos: number, in_tokenChar: number, in_mode_tokens: number): number[];
}
//# sourceMappingURL=OptimizedTrimmer.d.ts.map