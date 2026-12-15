"use strict";
// @jaisocx OptimizedLookup/test/JaisocxOptimizedLookupCls_oneCharLookupTest.ts
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _JaisocxOptimizedLookupCls_oneCharLookupTest_testsResults;
Object.defineProperty(exports, "__esModule", { value: true });
exports.JaisocxOptimizedLookupCls_oneCharLookupTest = void 0;
const node_util_1 = require("node:util");
const JaisocxCharLookupRet_ts_1 = require("../types_ooptimized_lookup/JaisocxCharLookupRet.js");
const JaisocxOptimizedLookupCls_ts_1 = require("../classes_optimized_lookup/JaisocxOptimizedLookupCls.js");
class JaisocxOptimizedLookupCls_oneCharLookupTest {
    constructor() {
        this.ITERATIONS_MAX = 1;
        //@ts-ignore
        this._textEncoder = (new Object());
        // @ts-ignore
        _JaisocxOptimizedLookupCls_oneCharLookupTest_testsResults.set(this, (new Object()));
        // @ts-ignore
        this.testAssertions = (new Array());
        this.ITERATIONS_MAX = 5;
        this._textEncoder = (new node_util_1.TextEncoder());
        __classPrivateFieldSet(this, _JaisocxOptimizedLookupCls_oneCharLookupTest_testsResults, (new Object({ ok: 0, no: 0, sum: 0 })), "f");
        this.testAssertions = {
            "first_token_byte": {
                "text": '<html lang="en" class="clean_start"><body><site><h1> Hello </h1></site></body></html>',
                "text_length": 85,
                "tokens_found": {
                    "left_arrow": {
                        "tokens": ["<"],
                        "occurencies_array": [
                            0,
                            36,
                            42,
                            48,
                            59,
                            64,
                            71,
                            78
                        ],
                        "occurencies_number": 8
                    },
                    "right_arrow": {
                        "tokens": [">"],
                        "occurencies_array": [
                            35,
                            41,
                            47,
                            51,
                            63,
                            70,
                            77,
                            84
                        ],
                        "occurencies_number": 8
                    },
                    "html_end_tag_left_arrow": {
                        "tokens": ["</"],
                        "occurencies_array": [
                            0,
                            36,
                            42,
                            48,
                            59,
                            64,
                            71,
                            78
                        ],
                        "occurencies_number": 8
                    },
                    "attr_start_quote": {
                        "tokens": ['<', ' ', '="'],
                        "occurencies_array": [
                            0,
                            36,
                            42,
                            48,
                            59,
                            64,
                            71,
                            78
                        ],
                        "occurencies_number": 8
                    },
                    "attr_end_quote": {
                        "tokens": [' ', '="', '"'],
                        "occurencies_array": [
                            5, 15, 52, 58
                        ],
                        "occurencies_number": 4
                    }
                }
            }
        };
    }
    test(data, maxFound) {
        let testNum = 0;
        let jaisocxOptimizedLookup = (new JaisocxOptimizedLookupCls_ts_1.JaisocxOptimizedLookupCls());
        let loc_text = data["text"];
        let arg_buffer = this._textEncoder.encode(loc_text);
        let arg_startPos = 0;
        let arg_endPos = (arg_buffer.byteLength - 1);
        let arg_tokenChar = (new String("<")).charCodeAt(0);
        let arg_maxFound = maxFound;
        let arg_maxIterations = 400;
        let ci_assertion = (new Object());
        let ci_tokens = (new Array());
        let ci_equals = (new Array());
        let ci_lookupRet = (new JaisocxCharLookupRet_ts_1.JaisocxCharLookupRet());
        let ci_foundOffsetsArray = (new Array(0));
        let counter = 1;
        let id = 1;
        // @ts-ignore
        let assertions = Object.values(data["tokens_found"]);
        console.log(assertions);
        // @ts-ignore
        let elemsNumber = assertions.length;
        let maxNumber = (elemsNumber);
        if (this.ITERATIONS_MAX < maxNumber) {
            maxNumber = this.ITERATIONS_MAX;
        }
        let locm_untilMaxCnt = (maxNumber + 2 + 1);
        let locm_maxCnt = (maxNumber + 2 - 1);
        ci_level_a: while (counter < locm_untilMaxCnt) {
            counter++;
            if (counter > locm_maxCnt) {
                break ci_level_a;
            }
            id = (counter - 2);
            // @ts-ignore
            ci_assertion = assertions[id];
            // @ts-ignore
            ci_tokens = ci_assertion["tokens"];
            console.info({ ci_tokens });
            // @ts-ignore
            ci_equals = ci_assertion["occurencies_array"];
            if (arg_maxFound !== 0) {
                // @ts-ignore
                ci_equals = ci_assertion["occurencies_array"].slice(0, arg_maxFound);
            }
            arg_tokenChar = ci_tokens[0].charCodeAt(0);
            console.info({ arg_tokenChar });
            ci_lookupRet = jaisocxOptimizedLookup
                .lookupOneChar(arg_buffer, arg_tokenChar, arg_startPos, arg_endPos, arg_maxFound, arg_maxIterations);
            ci_foundOffsetsArray = ci_lookupRet.foundBbufOffsets;
            console.info("\n\n");
            console.info({ ci_lookupRet });
            if (ci_equals === undefined) {
                continue ci_level_a;
            }
            if (ci_foundOffsetsArray.length != ci_equals.length) {
                testNum = __classPrivateFieldGet(this, _JaisocxOptimizedLookupCls_oneCharLookupTest_testsResults, "f")["no"];
                __classPrivateFieldGet(this, _JaisocxOptimizedLookupCls_oneCharLookupTest_testsResults, "f")["no"] = (testNum + 1);
                console.error("⛔ NOT EQUAL", { ci_equals, ci_foundOffsetsArray }, JSON.stringify(testNum, null, 2));
            }
            else {
                testNum = __classPrivateFieldGet(this, _JaisocxOptimizedLookupCls_oneCharLookupTest_testsResults, "f")["ok"];
                __classPrivateFieldGet(this, _JaisocxOptimizedLookupCls_oneCharLookupTest_testsResults, "f")["ok"] = (testNum + 1);
                console.info("✅ Equals", { ci_equals, ci_foundOffsetsArray });
            }
            testNum = __classPrivateFieldGet(this, _JaisocxOptimizedLookupCls_oneCharLookupTest_testsResults, "f")["sum"];
            __classPrivateFieldGet(this, _JaisocxOptimizedLookupCls_oneCharLookupTest_testsResults, "f")["sum"] = (testNum + 1);
            continue ci_level_a;
        }
        return 5;
    }
    printTestsResults() {
        let symbolOK = "✅";
        let symbolNO = "⛔";
        if (__classPrivateFieldGet(this, _JaisocxOptimizedLookupCls_oneCharLookupTest_testsResults, "f")["ok"] === __classPrivateFieldGet(this, _JaisocxOptimizedLookupCls_oneCharLookupTest_testsResults, "f")["sum"]) {
            symbolNO = "❎";
        }
        let percentageOK = 0;
        let percentageNO = 0;
        if (__classPrivateFieldGet(this, _JaisocxOptimizedLookupCls_oneCharLookupTest_testsResults, "f")["sum"] !== 0) {
            if (__classPrivateFieldGet(this, _JaisocxOptimizedLookupCls_oneCharLookupTest_testsResults, "f")["ok"] !== 0) {
                percentageOK = Math.round(((__classPrivateFieldGet(this, _JaisocxOptimizedLookupCls_oneCharLookupTest_testsResults, "f")["ok"] / __classPrivateFieldGet(this, _JaisocxOptimizedLookupCls_oneCharLookupTest_testsResults, "f")["sum"]) * 100));
            }
            if (__classPrivateFieldGet(this, _JaisocxOptimizedLookupCls_oneCharLookupTest_testsResults, "f")["ok"] !== 0) {
                percentageNO = Math.round(((__classPrivateFieldGet(this, _JaisocxOptimizedLookupCls_oneCharLookupTest_testsResults, "f")["no"] / __classPrivateFieldGet(this, _JaisocxOptimizedLookupCls_oneCharLookupTest_testsResults, "f")["sum"]) * 100));
            }
        }
        let testsResult = [
            "TESTS",
            "\n",
            "   ", symbolOK, " ok:  ", __classPrivateFieldGet(this, _JaisocxOptimizedLookupCls_oneCharLookupTest_testsResults, "f")["ok"], " of sum ", __classPrivateFieldGet(this, _JaisocxOptimizedLookupCls_oneCharLookupTest_testsResults, "f")["sum"], ", or ", percentageOK, "%",
            "\n",
            "   ", symbolNO, " no:  ", __classPrivateFieldGet(this, _JaisocxOptimizedLookupCls_oneCharLookupTest_testsResults, "f")["no"], " of sum ", __classPrivateFieldGet(this, _JaisocxOptimizedLookupCls_oneCharLookupTest_testsResults, "f")["sum"], ", or ", percentageNO, "%",
            "\n",
            "   💶 sum: ", __classPrivateFieldGet(this, _JaisocxOptimizedLookupCls_oneCharLookupTest_testsResults, "f")["sum"], " 100%",
            "\n",
            "\n",
        ].join('');
        console.info("\n\n");
        console.info(testsResult);
        return 5;
    }
}
exports.JaisocxOptimizedLookupCls_oneCharLookupTest = JaisocxOptimizedLookupCls_oneCharLookupTest;
_JaisocxOptimizedLookupCls_oneCharLookupTest_testsResults = new WeakMap();
//# sourceMappingURL=JaisocxOptimizedLookupCls_oneCharLookupTest.js.map