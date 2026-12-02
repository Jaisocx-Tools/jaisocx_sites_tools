export type DataRecordLabel = {
    id: string;
    ix: number;
    isActive: boolean;
};
export type DataRecordType = {
    isNumber: boolean;
    isCode: boolean;
    isScience: boolean;
    mimeType: string;
    dataType: any;
    dataValueUnit: any;
    dataValueBitsNumber: any;
    dataValueOctetsNumber: any;
    scienceNamespace: any;
    scienceArt: any;
    codeProgrammingLanguage: any;
    isRemotePublished: boolean;
    centralCodeRepo_ProgrammingLanguage_Url: any;
    codeRepo_Urls: any;
    namespace: any;
    className: any;
};
export type DataRecordSignature = {
    signature: any;
    keys: any;
    info: any;
    hints: any;
};
export type LiteDataRecord = {
    recordLabel: DataRecordLabel;
    recordType: string;
    data: any;
};
export type TypedDataRecord = {
    recordLabel: DataRecordLabel;
    recordType: DataRecordType;
    data: any;
};
export type SignedDataRecord = {
    recordLabel: DataRecordLabel;
    recordType: DataRecordType;
    data: any;
    recordSignature: DataRecordSignature;
};
//# sourceMappingURL=DataRecordTypes.d.ts.map