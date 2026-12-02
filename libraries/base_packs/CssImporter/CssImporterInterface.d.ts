import { ParsedResultDTO } from "./ParsedResultDTO.js";
export interface CssImporterInterface {
    setDebug(inDebug: boolean): CssImporterInterface;
    setPackagePath(packagePath: string): CssImporterInterface;
    getPackagePath(): string;
    setCssFilePath(cssFilePath: string): CssImporterInterface;
    getCssFilePath(): string;
    setCssTargetFilePath(cssTargetFilePath: string): CssImporterInterface;
    getCssTargetFilePath(): string;
    readJsonFile(filePath: string): any;
    getWebpackAliases(): object | false;
    setWebpackAliases(aliasesObject: any, packageRoot: string): CssImporterInterface;
    resolveUrlBitsbufWithWebpackAlias(inBitsbuf: Uint8Array, filePathTextRefs: number[], webpackAliases: any): string;
    build(): Promise<number>;
    bundle(toExcludeComments: boolean): Promise<number>;
    cssBundleMake(inParsedResultDTO: ParsedResultDTO, inFilePath: string, counterStop: number, toExcludeComments: boolean): number;
}
//# sourceMappingURL=CssImporterInterface.d.ts.map