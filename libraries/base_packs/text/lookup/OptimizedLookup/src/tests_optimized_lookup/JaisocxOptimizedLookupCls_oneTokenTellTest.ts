// @jaisocx OptimizedLookup/tests_optimized_lookup/JaisocxOptimizedLookupCls_oneTokenTellTest.ts

import { TextEncoder } from "node:util";

import { JaisocxOptimizedLookupTokenTellCls } from "../classes_optimized_lookup/JaisocxOptimizedLookupTokenTellCls.ts";
import { JaisocxOptimizedLookupOneCharCls } from "../classes_optimized_lookup/JaisocxOptimizedLookupOneCharCls.ts";

import { JaisocxTokenTellRet } from "../types_optimized_lookup/JaisocxTokenTellRet.ts";
import { JaisocxCharLookupRet } from "../types_optimized_lookup/JaisocxCharLookupRet.ts";

import { JaisocxTestResult } from "./JaisocxTestResult.ts";
import { JaisocxTestI } from "./JaisocxTestI.ts";



export class JaisocxOptimizedLookupCls_oneTokenTellTest implements JaisocxTestI {

  ITERATIONS_MAX: number            = 1;

  //@ts-ignore
  _textEncoder: TextEncoder         = ( new Object() );

  // @ts-ignore
  #testsResults: JaisocxTestResult  = ( new Object() );

  tokenLookupAssertions: any        = ( new Object() );
  oneCharLookupAssertions: any      = ( new Object() );



  constructor() {

    this.ITERATIONS_MAX    = 10;

    this._textEncoder      = ( new TextEncoder() );

    this.#testsResults     = ( new Object( { ok: 0, no: 0, sum: 0 } ) ) as JaisocxTestResult;

    this.tokenLookupAssertions = {
      "one_token": {
        "text": '<html lang="en" class="clean_start"><body><site><h1> Hello </h1></site></body></html>',
        "text_length": 85,
        "tokens_found": {
          "html_tag": {
            "tokens": [ "html" ],
            "occurencies_array": [ 1, 80 ],
            "occurencies_number": 2
          },
          "body_tag": {
            "tokens": [ "body>" ],
            "occurencies_array": [ 37, 73 ],
            "occurencies_number": 2
          },
          "site_tag": {
            "tokens": [ "<site>" ],
            "occurencies_array": [ 42 ],
            "occurencies_number": 1
          },
          "h_tag": {
            "tokens": [ "h1>" ],
            "occurencies_array": [ 49, 61 ],
            "occurencies_number": 2
          },
        }
      }
    };


    this.oneCharLookupAssertions = {
      "first_token_byte": {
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
            "tokens": [ '<', ' ', '="' ],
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
            "tokens": [ ' ', '="', '"' ],
            "occurencies_array": [
              5, 15, 52, 58
            ],
            "occurencies_number": 4
          }
        }
      }
    };

  }


  // @ts-ignore
  test (
    // @ts-ignore
    data: any,
    // @ts-ignore
    maxFound: number
  ): number {

    console.log( "Not implementsd." );

    return 1;
  }



  oneCharLookupTest (
    data: any,
    maxFound: number
  ): number {

    let testNum: number = 0;

    let optimizedLookupTokenTellCls: JaisocxOptimizedLookupTokenTellCls = ( new JaisocxOptimizedLookupTokenTellCls() );
    optimizedLookupTokenTellCls
      .setMaxBbufSize( 85 )
      .setMaxLenCi( 3 )
      .setOptimizedLookupOneCharCls( new JaisocxOptimizedLookupOneCharCls() );

    let loc_text: string = data["text"];
    let arg_bbuf: Uint8Array = this._textEncoder.encode ( loc_text );
    let arg_startPos: number = 0;
    let arg_endPos: number = ( arg_bbuf.byteLength - 1 );
    let arg_tokenChar: number = ( new String( "<" ) ).charCodeAt (0);
    let arg_maxFound: number = maxFound;
    let arg_maxIterations: number = 85;

    let ci_assertion: object = ( new Object() );
    let ci_tokens: any[] = ( new Array() );
    let ci_equals: any[] = ( new Array() );
    let ci_lookupRet: JaisocxCharLookupRet = ( new JaisocxCharLookupRet() );
    let ci_foundOffsetsArray: number[] = ( ( new Array(0) ) as number[] );


    let counter: number = 1;
    let id: number = 1;

    // @ts-ignore
    let assertions: any[] = Object.values( data["tokens_found"] );

    console.log( assertions );

    // @ts-ignore
    let elemsNumber: number = assertions.length;

    let maxNumber: number = ( elemsNumber );

    if ( this.ITERATIONS_MAX < maxNumber ) {
      maxNumber = this.ITERATIONS_MAX;
    }


    let locm_untilMaxCnt: number = ( maxNumber + 2 + 1 );
    let locm_maxCnt: number = ( maxNumber + 2 - 1 );


    ci_a_marker: while ( counter < locm_untilMaxCnt ) {
      counter++;
      if ( counter > locm_maxCnt ) {
        break ci_a_marker;
      }

      id = ( counter - 2 );

      // @ts-ignore
      ci_assertion = assertions[ id ];

      // @ts-ignore
      ci_tokens = ci_assertion[ "tokens" ];
      console.info( { ci_tokens } );

      // @ts-ignore
      ci_equals = ci_assertion[ "occurencies_array" ];
      if ( arg_maxFound !== 0 ) {
        // @ts-ignore
        ci_equals = ci_assertion[ "occurencies_array" ].slice( 0, arg_maxFound );
      }

      arg_tokenChar = ci_tokens[0].charCodeAt(0);
      console.info( { arg_tokenChar } );

      ci_lookupRet = optimizedLookupTokenTellCls
        .lookupOneChar (
          arg_bbuf,
          arg_tokenChar,
          arg_startPos,
          arg_endPos,
          arg_maxFound,
          arg_maxIterations
        );

      ci_foundOffsetsArray = ci_lookupRet.foundBbufOffsets;


      console.info( "\n\n" );

      console.info( { ci_lookupRet } );

      if ( ci_equals === undefined ) {
        continue ci_a_marker;
      }



      let ci_equal_arrays: boolean = ( ci_foundOffsetsArray.length === ci_equals.length );

      if ( ci_equal_arrays === true ) {
        let ci_json_found: string     = JSON.stringify( ci_foundOffsetsArray);
        let ci_json_assertion: string = JSON.stringify( ci_equals );

        ci_equal_arrays = ( ci_json_found === ci_json_assertion );
      }



      if ( ci_equal_arrays === false ) {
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


      continue ci_a_marker;
    }

    return 5;
  }



  oneTokenTellTest (
    data: any,
    maxFound: number
  ): number {

    let testNum: number = 0;

    let optimizedLookupTokenTellCls: JaisocxOptimizedLookupTokenTellCls = ( new JaisocxOptimizedLookupTokenTellCls() );
    optimizedLookupTokenTellCls
      .setMaxBbufSize ( 100 )
      .setMaxLenCi ( 20 )
      .setOptimizedLookupOneCharCls ( new JaisocxOptimizedLookupOneCharCls() );

    let loc_text: string = data["text"];
    let arg_bbuf: Uint8Array = this._textEncoder.encode ( loc_text );
    let arg_startPos: number = 0;
    let arg_endPos: number = ( arg_bbuf.byteLength - 1 );
    let arg_tokenChar: number | undefined = ( new String( "<" ) ).charCodeAt (0);
    let arg_maxFound: number = maxFound;
    let arg_maxIterations: number = 85;

    let ci_assertion: object = ( new Object() );
    let ci_tokens: any[] = ( new Array() );
    // let ci_equals: any[] = ( new Array() );
    let ci_lookupRet: JaisocxCharLookupRet = ( new JaisocxCharLookupRet() );
    let ci_foundOneCharOffsetsArray: number[] = ( ( new Array() ) as number[] );
    let ci_foundOneTokenOffsetsArray: number[] = ( ( new Array() ) as number[] );


    let counter: number = 1;
    let id: number = 1;

    // @ts-ignore
    let assertions: any[] = Object.values( data[ "tokens_found" ] );

    console.log ( assertions );

    // @ts-ignore
    let elemsNumber: number = assertions.length;

    let maxNumber: number = ( elemsNumber );

    if ( this.ITERATIONS_MAX < maxNumber ) {
      maxNumber = this.ITERATIONS_MAX;
    }


    let locm_untilMaxCnt: number = ( maxNumber + 2 + 1 );
    let locm_maxCnt: number = ( maxNumber + 2 - 1 );


    ci_a_marker: while ( counter < locm_untilMaxCnt ) {
      counter++;
      if ( counter > locm_maxCnt ) {
        break ci_a_marker;
      }
      console.info ( "\n\n" );



      id = ( counter - 2 );

      // @ts-ignore
      ci_assertion = assertions[ id ];

      // @ts-ignore
      ci_tokens = ci_assertion[ "tokens" ];
      console.info ( { ci_tokens } );

      // @ts-ignore
      let arrayOccurencies: number[] = ci_assertion[ "occurencies_array" ];
      let lenArrayOccurencies: number = arrayOccurencies.length;
      if ( arg_maxFound !== 0 ) {
        // @ts-ignore
        arrayOccurencies = ci_assertion[ "occurencies_array" ].slice ( 0, Math.min ( arg_maxFound, lenArrayOccurencies ) );
        lenArrayOccurencies = arrayOccurencies.length;
      }

      let ci_Token: Uint8Array = this._textEncoder.encode ( ci_tokens[0] );
      arg_tokenChar = ci_Token[0];
      if ( arg_tokenChar === undefined ) {
        break ci_a_marker;
      }


      ci_lookupRet = optimizedLookupTokenTellCls
        .lookupOneChar (
          arg_bbuf,
          arg_tokenChar,
          arg_startPos,
          arg_endPos,
          arg_maxFound,
          arg_maxIterations
        );

      console.info (
        {
          "tokenChar": ci_tokens[0].charAt(0),
          arg_bbuf,
          arg_tokenChar,
          arg_startPos,
          arg_endPos,
          arg_maxFound,
          arg_maxIterations,
          "ci_lookupRet": ci_lookupRet
        }
      );


      ci_foundOneCharOffsetsArray               = ci_lookupRet.foundBbufOffsets;
      ci_foundOneTokenOffsetsArray              = ( ( new Array() ) as number[] );
      let arrayTokenTell: JaisocxTokenTellRet[] = ( ( new Array() ) as JaisocxTokenTellRet[] );
      let ci_tokenOffset: number | undefined    = 1;
      let ci_ixTokenOffset: number              = 1;

      let ci_b_untilCunter: number              = ( ci_foundOneCharOffsetsArray.length + 2 );
      let ci_b_maxCounter: number               = ( ci_foundOneCharOffsetsArray.length + 1 );
      let ci_b_counter: number                  = 1;

      ci_b_marker: while ( ci_b_counter < ci_b_untilCunter ) {
        ci_b_counter++;
        if ( ci_b_counter > ci_b_maxCounter ) {
          break ci_b_marker;
        }

        ci_ixTokenOffset = ( ci_b_counter - 2 );
        ci_tokenOffset   = ci_foundOneCharOffsetsArray[ ci_ixTokenOffset ];

        const ci_tokenTell: JaisocxTokenTellRet = optimizedLookupTokenTellCls
          .oneTokenTell (
            arg_bbuf,
            ci_Token,
            ( ci_tokenOffset as number )
          );

        if ( ci_tokenTell.wasTokenFound && ci_tokenTell.wasLookupUnbroken ) {
          ci_foundOneTokenOffsetsArray.push ( ci_tokenTell.offsetBbufTokenStart );
        }
        arrayTokenTell.push ( ci_tokenTell );


        continue ci_b_marker;
      }
      // @finish ci_b_marker


      console.info ( { arrayTokenTell } );
      console.info ( { ci_foundOneTokenOffsetsArray } );



      let ci_equal_arrays: boolean = ( ci_foundOneTokenOffsetsArray.length === arrayOccurencies.length );

      if ( ci_equal_arrays === true ) {
        let ci_json_found: string     = JSON.stringify( ci_foundOneTokenOffsetsArray);
        let ci_json_assertion: string = JSON.stringify( arrayOccurencies );

        ci_equal_arrays = ( ci_json_found === ci_json_assertion );
      }



      if ( ci_equal_arrays === false ) {
        testNum = this.#testsResults[ "no" ];
        this.#testsResults[ "no" ] = ( testNum + 1 );

        console.error ( "⛔ NOT EQUAL", { arrayOccurencies, ci_foundOneTokenOffsetsArray }, JSON.stringify ( testNum, null, 2 ) );

      } else {
        testNum = this.#testsResults[ "ok" ];
        this.#testsResults[ "ok" ] = ( testNum + 1 );

        console.info ( "✅ Equals", { arrayOccurencies, ci_foundOneTokenOffsetsArray } );
      }

      testNum = this.#testsResults[ "sum" ];
      this.#testsResults[ "sum" ] = ( testNum + 1 );


      continue ci_a_marker;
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


