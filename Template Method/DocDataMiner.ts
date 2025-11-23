import { DataMiner } from "./DataMiner";

export class DocDataMiner extends DataMiner {

    protected openFile(path: string): string {
        return "...file content DOC";
    }

    protected extractData(fileContent: string): string[] {
        return ["raw_data_doc => ..."];
    }

    protected parseData(rawData: string[]): string[] {
        return ["parsed_data_doc => ..."];
    }
}
