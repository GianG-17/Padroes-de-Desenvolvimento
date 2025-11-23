# Engenharia de Software II – Trabalho de Padrões de Desenvolvimento

## Padrão Escolhido:

- **Template Method**

### Descrição do Template Method

O Template Method é um padrão que define o esqueleto de um algoritmo em uma classe base, permitindo que subclasses sobrescrevam apenas partes específicas do algoritmo sem mudar sua estrutura geral.  

No trabalho, ele foi aplicado para simular um sistema de mineração de dados que processa arquivos em formatos diferentes:

- CSV  
- DOC  
- PDF  

O fluxo principal de mineração é sempre o mesmo:

1. Abrir arquivo  
2. Extrair dados  
3. Interpretar/parsing dos dados  
4. Analisar dados  
5. Enviar relatório  

Com o Template Method, conseguimos evitar duplicação de código e deixar o sistema mais organizado.

---

## Implementações

### Versão Sem Padrão

Na pasta **Sem Padrão**, cada classe (`CsvDataMiner`, `DocDataMiner`, `PdfDataMiner`) possui todo o fluxo completo, repetindo código em cada classe.  
Embora funcione, essa abordagem gera:

- Código duplicado
- Manutenção mais difícil
- Dificuldade de expansão para novos formatos

### Versão com Template Method

Na pasta **Template Method**, existe a classe abstrata `DataMiner` que contém o fluxo principal do algoritmo.  
As subclasses implementam apenas as etapas específicas de cada tipo de arquivo (`CsvDataMiner`, `DocDataMiner`, `PdfDataMiner`).  

Benefícios:

- Código mais limpo
- Facilita manutenção
- Facilita adição de novos tipos de arquivo
- Melhora a organização do projeto

---

## Pontos Fortes do Template Method

- Evita repetição de código  
- Facilita manutenção  
- Clarifica o que é comum e o que muda entre as subclasses  
- Permite fácil expansão para novos formatos

## Pontos Fracos

- Pode gerar muitas subclasses  
- A ordem do algoritmo é fixa  
- Depende da classe base para funcionar corretamente

---

## Conclusão

O Template Method é um padrão de desenvolvimento útil para organizar algoritmos que possuem um fluxo fixo, permitindo que as subclasses implementem apenas partes específicas sem alterar a estrutura principal. Ele ajuda a reduzir duplicação de código e facilita a manutenção.

No entanto, possui limitações: pode gerar muitas subclasses quando há muitas variações do algoritmo, e a ordem das etapas do processo é fixa, reduzindo a flexibilidade.

Em resumo, o Template Method é ideal para garantir consistência e reaproveitamento de código, mas deve ser usado com cuidado em sistemas que exigem alta flexibilidade ou muitas variações de comportamento.
