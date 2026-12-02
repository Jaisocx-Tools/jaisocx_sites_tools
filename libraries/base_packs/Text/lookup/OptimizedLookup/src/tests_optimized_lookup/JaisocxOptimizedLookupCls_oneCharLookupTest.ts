// @jaisocx OptimizedLookup/test/JaisocxOptimizedLookupCls_oneCharLookupTest.ts

import { TextEncoder } from "node:util";

import { JaisocxTestResult } from "./JaisocxTestResult.ts";
import { JaisocxTestI } from "./JaisocxTestI.ts";
import { JaisocxOptimizedLookupCls } from "../classes_optimized_lookup/JaisocxOptimizedLookupCls.ts";



export class JaisocxOptimizedLookupCls_oneCharLookupTest implements JaisocxTestI {

  ITERATIONS_MAX: number            = 1;

  //@ts-ignore
  _textEncoder: TextEncoder         = ( new Object() );

  // @ts-ignore
  #testsResults: JaisocxTestResult  = ( new Object() );

  // @ts-ignore
  testAssertions: any[]             = ( new Array() );



  constructor() {

    this.ITERATIONS_MAX    = 1;

    this._textEncoder      = ( new TextEncoder() );

    this.#testsResults     = ( new Object( { ok: 0, no: 0, sum: 0 } ) ) as JaisocxTestResult;

    this.testAssertions    = [
      {
        "text": '<html lang="en" class="clean_start"><body><site><h1> Hello </h1></site></body></html>',
        "text_length": 85,
        "tokens_found": {
          "left_arrow": {
            "tokens": [ "<" ],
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
            "tokens": [ ">" ],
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
            "tokens": [ "</" ],
            "occurencies_number": 4
          },
          "attr_start_quote": {
            "tokens": [ '<', ' ', '="' ],
            "occurencies_number": 2
          },
          "attr_end_quote": {
            "tokens": [ ' ', '="', '"' ],
            "occurencies_number": 2
          }
        }
      }
    ];

  }



  test ( assertions: any ): number {

    // let tokens: any[] = [];
    let foundOffsetsArray: any[] = ( new Array() );
    // let found: string = "";

    let testNum: number = 0;

    let jaisocxOptimizedLookup: JaisocxOptimizedLookupCls = ( new JaisocxOptimizedLookupCls() );

    let loc_text: string = assertions["text"];
    let arg_buffer: Uint8Array = this._textEncoder.encode( loc_text );
    let arg_startPos: number = 0;
    let arg_endPos: number = 10;
    let arg_tokenChar: number = ( new String( "<" ) ).charCodeAt (0);
    let arg_mode_tokens: number = jaisocxOptimizedLookup.NUM_MODE_TOKENS__BEFORE_N_AFTER;

    let ci_assertion: object = ( new Object() );
    let ci_tokens: any[] = ( new Array() );
    let ci_equals: any[] = ( new Array() );
    let ci_foundOffsetsArray: any[] = ( new Array() );


    let counter = 1;
    let id = 1;
    let elemsNumber = assertions.length;
    let maxNumber = ( elemsNumber + 2 );

    if ( this.ITERATIONS_MAX < maxNumber ) {
      maxNumber = this.ITERATIONS_MAX;
    }

    ci_level_a: while ( counter <= maxNumber ) {
      counter++;
      if ( counter >= maxNumber ) {
        break ci_level_a;
      }

      id = ( counter - 2 );
      ci_assertion = assertions[ id ];

      // @ts-ignore
      ci_tokens = ci_assertion[ "tokens" ];

      // @ts-ignore
      ci_equals = ci_assertion[ "occurencies_array" ];

      arg_tokenChar = ci_tokens[0].charCodeAt(0);

      ci_foundOffsetsArray = jaisocxOptimizedLookup
        .lookupOneChar (
          arg_buffer,
          arg_startPos,
          arg_endPos,
          arg_tokenChar,
          arg_mode_tokens
        );


      console.info( "\n\n" );

      if ( foundOffsetsArray.length !== ci_equals.length ) {
        testNum = this.#testsResults[ "no" ];
        this.#testsResults[ "no" ] = ( testNum + 1 );

        console.error ( "⛔ NOT EQUAL", { ci_equals, ci_foundOffsetsArray }, JSON.stringify( testNum, null, 2 ) );

      } else {
        testNum = this.#testsResults[ "ok" ];
        this.#testsResults[ "ok" ] = ( testNum + 1 );

        console.info ( "✅ Equals", { ci_equals, ci_foundOffsetsArray } );
      }

      testNum = this.#testsResults[ "sum" ];
      this.#testsResults[ "sum" ] = ( testNum + 1 );


      continue ci_level_a;
    }

    return 5;
  }


  printTestsResults(): number {

    let symbolOK = "✅";
    let symbolNO = "⛔";

    if ( this.#testsResults[ "ok" ] === this.#testsResults[ "sum" ] ) {
      symbolNO = "❎";
    }


    let percentageOK = 0;
    let percentageNO = 0;

    if ( this.#testsResults[ "sum" ] !== 0 ) {

      if ( this.#testsResults[ "ok" ] !== 0 ) {
        percentageOK = Math.round (
          ( ( this.#testsResults[ "ok" ] / this.#testsResults[ "sum" ] ) * 100 )
        );
      }

      if ( this.#testsResults[ "ok" ] !== 0 ) {
        percentageNO = Math.round (
          ( ( this.#testsResults[ "no" ] / this.#testsResults[ "sum" ] ) * 100 )
        );
      }

    }



    let testsResult = [
      "TESTS",
      "\n",
      "   ", symbolOK, " ok:  ", this.#testsResults[ "ok" ], " of sum ", this.#testsResults[ "sum" ], ", or ", percentageOK, "%",
      "\n",
      "   ", symbolNO, " no:  ", this.#testsResults[ "no" ], " of sum ", this.#testsResults[ "sum" ], ", or ", percentageNO, "%",
      "\n",
      "   💶 sum: ", this.#testsResults[ "sum" ], " 100%",
      "\n",
      "\n",
    ].join ( '' );

    console.info ( "\n\n" );

    console.info ( testsResult );

    return 5;
  }

}


