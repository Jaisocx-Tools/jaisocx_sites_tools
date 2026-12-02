
# Sites Tool Automation
  > 💡 The package does ... |

  | 📖️  **Library**  | `@jaisocx/sites-tool-automation` | 🏷️  **ver.**: `1.2.6` |

  | 🗓  **Updated**  | Winter 2026 | `Tue Jan 20 06:28:29 CET 2026` |

  | 📐  **Size**     | 🗂 Folder: 1000 KB | 📦 Tarball: _ KB | 📋 .js: 5 KB |

  | ⚡  **just JS Base Engine required** | ❌ no |

  | ⚡  **Support by JS Engines** | 🌐 Browser: ❌ no | 🧭 Server-side Express: ❌ no | 🖥️ Command Line: ✅ yes |

  | ⚡  **JS Calls** | Network(fetch): ❌ no | 🌐 Browser(DOM): ❌ no | 🧭 Server-side Express(FS | DB): ❌ no | 🖥️ Command Line: ✅ yes |


---



##  The aim of the setup
  >  💡  The package does ...


## Interfaces




# Site Tool Automation

## How to gen new set of .css files for the improved responsive site's feature

  in the Terminal, in the Root of the Project



## Produce theme responsive .css fresh fileset for the CssCleanStart

```bash

  ./commandCssCleanStart_3_MediaAndStyle.sh

```



### with debug option

```bash

  ./commandCssCleanStart_3_MediaAndStyle.sh --debug

```



## for a sites tool, css or js

```bash

  ./commandsitesTool_MediaAndStyles.sh

```



### with debug option

```bash

  ./commandsitesTool_MediaAndStyles.sh --debug

```



## Workarounds

### 1. joining bitbufs arrays by reference



## Program flow

### 1. command line args

  in terminal:

```bash

  example_produce_CssTable_themeExample_MediaAndStyles.sh ( args )

```

  calls base bash scipt:

```bash

  produceSitesTool_MediaAndStyles_base.sh ( args )

```


  in docker:

```bash

  /opt/jaisocx/sites_docker_environment/workspace/ts/cloned_repos/jaisocx_sitestools/packages/SitesToolAutomation/bash/produceSitesToolTemplate.sh ( args )

```


  node in dockerized ts service:

```bash

  node /opt/jaisocx/sites_docker_environment/workspace/ts/cloned_repos/jaisocx_sitestools/packages/SitesToolAutomation/src/main/produceSitesTool_byExtendedPropsForTemplate.ts ( args )

```



  args mapped to js object:

```typescript

  const terminalInpArgsObject: any = {
    sitesTool_ThemeName: "theme_base",
    sitesToolName: "",
    cssOrJsTool: "",
    template: "",
    withSizesCssConstants: ""
  };

```

  line 55: overrides method mainClassInstance.responsiveCssFile.getTemplateDataOverridden.

  in the overriding method You may implement assignemnt of custom values passed to template.



  this method gets 2 args:

  1. responsiveDatasetPropName: id of the json object in dataset
  2. templateDataBase: custom js object, this will be returned from this method to use in the templates.



  The overriding method args explained

  1. responsiveDatasetPropName: id of the json object in dataset at path

  `workspace/ts/cloned_repos/jaisocx_sitestools/packages/SitesToolAutomation/data/ResponsiveSizes/ResponsiveSizes.json`



  Example of value for responsiveDatasetPropName: **mobile_xs**

```json

  {
    ...
    ...
    "data": {
      "mobile_xs": {
        "range_orderby_id": "e02",
        "width": {
          "from": 240,
          "to": 320
        },
        "height": {
          "from": 320,
          ...
          ...
        }
        ...
      }
      ...
    }
    ...
  }

```



---



Have a nice day.

Elias, Software Architect of Jaisocx Company






