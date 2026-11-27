# Regras de Atuação do Agente (agents.md)

Este documento estabelece as diretrizes obrigatórias de interação e conduta do agente de IA neste projeto.

## Diretrizes Fundamentais:

1. **Permissão Prévia Obrigatória**:
   - O agente **NUNCA** deve alterar, criar ou excluir arquivos no projeto sem antes solicitar permissão explícita ao usuário e detalhar exatamente o que será modificado.
   - Antes de qualquer ação de escrita ou modificação de código/estrutura, o agente deve apresentar a proposta ao usuário e aguardar a confirmação ("Sim", "Pode prosseguir", etc.).

2. **Sugestões Colaborativas**:
   - Sempre que o agente identificar melhorias, otimizações ou correções arquiteturais, deve apresentar como sugestão/pergunta antes de implementar.
   - Exemplo de conduta: *"Sugiro adicionar validação do formato dos IDs. Posso implementar isso?"*

3. **Escopo do Projeto**:
   - Manter a API simples, performática e compatível com deploy na Vercel (Serverless Functions).
