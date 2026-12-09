# Versailles

Fontes de customização do TOTVS Protheus (AdvPL/TLPP) do projeto Versailles.

## Estrutura

```
Fontes/    → Fontes AdvPL (.prw) e TLPP (.tlpp)
Testes/    → Testes automatizados TIR (Python)
```

## Padrões

- Fontes em codificação **Windows-1252 (CP-1252)**.
- Customizações usam `User Function` ou `Static Function`, nunca `Function`.
- Pontos de entrada: nome do arquivo igual ao nome do PE (ex.: `MT410INC.prw`).
- Include padrão: `#include "totvs.ch"` (TLPP: `#include "tlpp-core.th"` antes).

## Compilação

Compilar pelo VS Code com a extensão **TOTVS Developer Studio** (`tds-vscode`).
