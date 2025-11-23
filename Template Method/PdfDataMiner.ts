import { DataMiner } from "./DataMiner";

export class PdfDataMiner extends DataMiner {

    protected openFile(path: string): string {
        return "...file content PDF";
    }

    protected extractData(fileContent: string): string[] {
        return ["raw_data_pdf => ..."];
    }

    protected parseData(rawData: string[]): string[] {
        return ["parsed_data_pdf => ..."];
    }
}