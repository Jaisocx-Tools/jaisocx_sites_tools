/**

  ## ./.env: IN_DOCKER_WORKSPACE_VOLUME="/opt/jaisocx/sites_docker_environment/workspace/dc_ts"
  --Root="${IN_DOCKER_WORKSPACE_VOLUME}" \

  --BuildData="${IN_DOCKER_WORKSPACE_VOLUME}/dc_ts/BuildData.json" \

  ## this package's 2 paths, of the folder and of the script being invoked by bash script "./commandbase/js_invoke.sh"
  --packagePath="dc_ts/cloned_repos/jaisocx_sitestools/console/JsInvoke" \
  --script="invokeCssImporter.js" \

  // path of the sites tool to build together the entry .css with imports by the @jaisocx/css-importer
      --sitesToolPath="dc_ts/cloned_repos/jaisocx_sitestools/libraries/sites_tools/css_tools/CssCleanStart_2" \

  // the entry .css file of a tool produced by SitesToolAutomation is on relative path
  // MediaAndStyles/${SitesTool_Name}_main_Webpack.css
      --cssFilePath="MediaAndStyles/CssCleanStart_2_main_Webpack.css" \

  // the resulting .css file built together by @jaisocx/css-importer
  // MediaAndStyles/${SitesTool_Name}_main_resolved.css
      --cssTargetFilePath="MediaAndStyles/CssCleanStart_2_main_resolved.css"

*/
export type CommandArgsObject = {
    Root: "";
    BuildData: "";
    packagePath: "";
    script: "";
    sitesToolPath: "";
    cssFilePath: "";
    cssTargetFilePath: "";
    toExcludeComments: "";
};
export declare function invokeCssImporter(): Promise<number>;
//# sourceMappingURL=invokeCssImporter.d.ts.map