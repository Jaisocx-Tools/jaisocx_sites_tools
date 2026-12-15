// @jaisocx OptimizedLookup/test/JaisocxOptimizedLookupCls_oneCharLookupTest.ts
import { TextEncoder } from "node:util";
import { JaisocxCharLookupRet } from "../types_ooptimized_lookup/JaisocxCharLookupRet.js";
import { JaisocxOptimizedLookupCls } from "../classes_optimized_lookup/JaisocxOptimizedLookupCls.js";
export class JaisocxOptimizedLookupCls_oneCharLookupTest {
    ITERATIONS_MAX = 1;
    //@ts-ignore
    _textEncoder = (new Object());
    // @ts-ignore
    #testsResults = (new Object());
    // @ts-ignore
    testAssertions = (new Array());
    constructor() {
        this.ITERATIONS_MAX = 5;
        this._textEncoder = (new TextEncoder());
        this.#testsResults = (new Object({ ok: 0, no: 0, sum: 0 }));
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
        let jaisocxOptimizedLookup = (new JaisocxOptimizedLookupCls());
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
        let ci_lookupRet = (new JaisocxCharLookupRet());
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
                testNum = this.#testsResults["no"];
                this.#testsResults["no"] = (testNum + 1);
                console.error("⛔ NOT EQUAL", { ci_equals, ci_foundOffsetsArray }, JSON.stringify(testNum, null, 2));
            }
            else {
                testNum = this.#testsResults["ok"];
                this.#testsResults["ok"] = (testNum + 1);
                console.info("✅ Equals", { ci_equals, ci_foundOffsetsArray });
            }
            testNum = this.#testsResults["sum"];
            this.#testsResults["sum"] = (testNum + 1);
            continue ci_level_a;
        }
        return 5;
    }
    printTestsResults() {
        let symbolOK = "✅";
        let symbolNO = "⛔";
        if (this.#testsResults["ok"] === this.#testsResults["sum"]) {
            symbolNO = "❎";
        }
        let percentageOK = 0;
        let percentageNO = 0;
        if (this.#testsResults["sum"] !== 0) {
            if (this.#testsResults["ok"] !== 0) {
                percentageOK = Math.round(((this.#testsResults["ok"] / this.#testsResults["sum"]) * 100));
            }
            if (this.#testsResults["ok"] !== 0) {
                percentageNO = Math.round(((this.#testsResults["no"] / this.#testsResults["sum"]) * 100));
            }
        }
        let testsResult = [
            "TESTS",
            "\n",
            "   ", symbolOK, " ok:  ", this.#testsResults["ok"], " of sum ", this.#testsResults["sum"], ", or ", percentageOK, "%",
            "\n",
            "   ", symbolNO, " no:  ", this.#testsResults["no"], " of sum ", this.#testsResults["sum"], ", or ", percentageNO, "%",
            "\n",
            "   💶 sum: ", this.#testsResults["sum"], " 100%",
            "\n",
            "\n",
        ].join('');
        console.info("\n\n");
        console.info(testsResult);
        return 5;
    }
}
//# sourceMappingURL=JaisocxOptimizedLookupCls_oneCharLookupTest.js.map