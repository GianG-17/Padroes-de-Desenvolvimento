export abstract class DataMiner {
    public mine(path: string): void {
        const fileContent = this.openFile(path);
        const rawData = this.extractData(fileContent);
        const data = this.parseData(rawData);
        const analysisResult = this.analyzeData(data);
        this.sendReport(analysisResult);
    }

    protected abstract openFile(path: string): string;

    protected abstract extractData(fileContent: string): string[];
    
    protected abstract parseData(rawData: string[]): string[];


    protected analyzeData(data: string[]): string[] {
        return [`analyzed_data => ${data}`];
    }

    protected sendReport(analysisResult: string[]): void 
    {
        // SIMULAÇÃO: enviando relatório...
    }
}