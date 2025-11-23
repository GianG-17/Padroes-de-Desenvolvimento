import { DataMiner } from "./DataMiner";

export class CsvDataMiner extends DataMiner {

    protected openFile(path: string): string {
        return "...file content CSV";
    }

    protected extractData(fileContent: string): string[] {
        return ["raw_data_csv => ..."];
    }

    protected parseData(rawData: string[]): string[] {
        return ["parsed_data_csv => ..."];
    }
}
