
`Jaisocx Sites Tools`


  ⛔  `in engineering`


# JaisocxOptimizedLookupTs

  >  💡  The base for a C library for the very quick parsing 
  >        in the base method by the REP CMP instruction 
  >        of nearly just one CPU tact on a RAM block every one byte)).
  
  

  | 🗂  **Library**  | `@jaisocx/optimized_lookup` | 🏷  **ver.**: `1.0.1` |

  | 🗓  **Updated**  | 🌾 Autumn 2026 | `10. Sep AD 2026 20:02:20 UTC` |

  | 📐  **Size**     | 🗂 Folder: 36 KB | 📦 Tarball: 5 KB | 📄 .js: 12 KB |

  | ⚡  **just JS Base Engine required** | ✅ yes | 
  
  | ⚡  **Support by JS Engines** | 🌐 Browser: ✅ yes | 🧭 Server-side Express: ✅ yes | 🖥️ Command Line: ✅ yes |

  | ⚡  **JS Calls** | Network(fetch): ❌ no | 🌐 Browser(DOM): ❌ no | 🧭 Server-side Express(FS | DB): ❌ no | 🖥️ Command Line: ❌ no | 

---





## The aim of the setup. The JaisocxOptimizedLookupTs

  >  💡  The base for a C library for the very quick parsing
  >        in the base method by the REP CMP instruction
  >        of nearly just one CPU tact on a RAM block every one byte)).
  > 
  >  `<html lang="en" class="clean_start"><body><site><h1> Hello </h1></site></body></html>`
  > 
  >  **arrayOfFoundPos**: `number[] = JaisocxOptimizedLookup.lookupOneChar( text, symbol )`
  >
  >  💡  small table of numbers is very fast for other parsers, SAX algorythms, too, in this example, no 85 symbols loop, but 8 numbers loop.
  > 
  >     35  "><b
  >     41  y><s
  >     47  e><h
  >     51  1> H
  >     63  1></s
  >     70  e></b
  >     77  y></h
  >     84  /html>
  > 

  
  The JaisocxOptimizedLookupTs class is the pack of base methods for symbol-based markup parsing
  like splitting by text lines, text lines' columns by tabs or spaces, parsers for xml, html, json.

  By the base parser, later we might lookup, parse and trim,
  being sure we've done coding tasks due to modern CPU's opcodes supported.

  Like a code snippet, or the very small bibliotheque to install and import,
  reviewed for the code transparency, quality and efficiency.





## Story. The JaisocxOptimizedLookupTs

  >  💡  Keeping in mind CPU tacts for the base actions of a bibliotheque, when engineering software.



### Story. The Base Idea
  
  The modern CPUs, since years AD 2000-ieths the Intel Pentium, and since 2010-ieths all,
  support the REP opcode prefix, that does massbatch actions by the base CPU opcodes much faster,
  due to thought through algorythms for just pair of dedicated actions by opcodes with the REP,
  like REP CMP, comparing one single byte in a RAM space,
  delivering just the RAM address to the array of offsets of the being compared byte's entries.



```text
const textToLookupSymbol: string = <html lang="en" class="clean_start"><body><site><h1> Hello </h1></site></body></html>

// where to store found offsets of a symbol, for example > the right triangle html brace.
let arrayOfFoundRightHtmlBraces: number[] = new Array();
```



```text
let symbolToLookup: byte = ( new String(">") ).charAt(0)

nextPos += 1
let nextByte: byte = textToLookupSymbol[ nextPos ]

// like ASM CMP
if ( nextByte === symbolToLookup ) {
  // stores the position ( nextPos )
  //   of the next found right triangle html brace:
  arrayOfFoundRightHtmlBraces.push( nextPos );
}
```

**Symbols number**: 85

**US_ASCII bytes number**: 85

**One ASM CMP opcode CPU tacts**: 1

**One next byte compared CPU tacts, conditions, saving found offset**: 4_000

Few ASM code lines explained:

  - MOV both compared bytes, 6 tacts
  
  - MOV step value to add: 3
  
  - MOV offset to ADD: 3
  
  - ADD next offset: 1
  

**C++ method under ts interpreter, having precompiled the for or the while code block**: 4_000 x 85 = 340_000 CPU tacts, 1GHz CPU Core time estimation: 340 microseconds, 0.0004 of a second

**C++ method with ASM code REP CMP**: ( the very low multiplication number ) x 85 = pair tens times fewer CPU tacts ( maybe 200 CPU tacts! ), 0.2 of a microsecond.


85 symbols, in US_ASCII charset 85 bytes.
In theory, the very low multiplication number by one CPU tact comparing ASM opcode CMP,
nearly 85 CPU tacts for the ASM opcode REP CMP on the 85 bytes long RAM block of variable textToRepCMP of datatype byte[]



  Then, comparing bytes before or after the found entries,
  we minimize the subcalls number of the parser's or trimmer's methods,
  just thanks to the smaller number of the iterations on the several times smaller RAM block,
  the array of offsets of symbol's entries.
  
  The CMP and other 1 tact opcodes number for comparing one byte before or after,
  becomes tens times more, but, still the nice choice.
  
  
  


### Parsers. Theories


#### Types of Parsers

  1. **Old Good Style, Data Packets**.

  2. **MarkUp via Text Symbols**: text lines, columns by tabs, xml, html, json, code syntax.



##### Old Good Style, Data Packets

  One CPU tact opcodes allow to access data the fastest way,
  having known the data address,
  by offset number from a file's start,
  and the number of symbols of a data block,
  text, image or sound.



##### MarkUp via Text Symbols

  Secure, like data remains usable for the future regardless of software bibs for the markup, 
  thanks to the same byte codes of the symbols in markups via text symbols 
  in every one-byte charset encoding,
  seen in all IDE's or text viewers under every OS,
  printed or saved to the harddrive.

  >  💡  why still http/1.1 remains of great choice.

  The symbols in every one-byte charset encoding for other countries' alphabets 
  have numbers of ranges more than 90 or 100 dg)) and less than 255 or 360,
  approximately round or square and good.





##  Structure. The JaisocxOptimizedLookupTs

```ls
32_000  📚  OptimizedLookup/
          🗂 src/
            🗂 optimized_lookup/
  12_633      📄 JaisocxOptimizedLookup.ts.tmp
   2_918      📄 JaisocxOptimizedLookupInterface.ts
     238    📄 index.ts
          📊 test/
   5_837    📄 JaisocxOptimizedLookupCls_TestTs.ts
          🗂 transpiled/
            🗂 CommonJS/
            🗂 ESNext/
            🗂 Resolved/
              📄 jaisocx_optimized_lookup_resolved.js
            🗂 Simple/
              🗂 optimized_lookup/
                📄 JaisocxOptimizedLookupTs.js
          📄 index_preview.html
          📄 optimized_lookup_preview.html
   1_235  📄 package.json
     223  📄 package-lock.json
   4_178  📦 jaisocx-optimized_lookup-1.0.1.tgz
   5_912  📒 README.md
          📄 README.html

```





## Interfaces. The JaisocxOptimizedLookupTs

### Interface for the JaisocxOptimizedLookupTs.ts

  **JaisocxOptimizedLookupInterface**

  ```typescript
    // ${package}/src/optimized_lookup/JaisocxOptimizedLookupInterface.ts

    /**  @class JaisocxOptimizedLookupTs
    * 💡 the parser does the optimized efficient fast way, by numerique equality of symbols
    */
    export interface JaisocxOptimizedLookupInterface {

      /**
      * 💡 for the easier debug, string values of modes like "mode_tokens__before", "mode_tokens__after"
      * @method devTrimSurroundingTokens( ...@args ): number[]
      */
      devTrimSurroundingTokens (
        in_buffer: Uint8Array,
        in_startPos: number,
        in_endPos: number,
        in_tokensBefore: number[][]
      ): number[];

    }
  ```





## Examples

  **JaisocxOptimizedLookupTs**

  **IDE, js**

  ```javascript
    // ...
  ```



## Test

  **terminal**

  ```bash
    node "./test/JaisocxOptimizedLookupCls_Test.ts.tmp"
  ```



### Docker

  **terminal**

  ```bash
    docker compose exec ts bash
    
    # cd "/opt/jaisocx/sites_docker_environment/workspace/ts/cloned_repos/jaisocx_sites_tools/libraries/base_packs/text/lookup/OptimizedLookup"
    # cd "./cloned_repos/jaisocx_sites_tools/libraries/base_packs/text/lookup/OptimizedLookup"
    # cd libraries/base_packs/text/lookup/OptimizedLookup
    
    node "./test/JaisocxOptimizedLookupCls_Test.ts.tmp"
  ```



---



Have a nice day,

Jaisocx Software Architect I.P.


