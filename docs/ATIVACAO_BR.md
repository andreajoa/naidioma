# NAidioma · acompanhamento da primeira semana

## Medição no painel

Use uma janela de 30 dias para comparar cadastros com o retorno após 7 dias. O relatório semanal usa apenas a semana selecionada. Consulte também o painel ao vivo para acompanhar coortes mais antigas.

- O funil mede alunos distintos entre os novos cadastros do período. A primeira resposta considera 60 segundos a partir da criação da conta. Abrir duas lições distintas inclui quem alternou entre aulas sem concluir a primeira.
- D1 e D7 contam uma resposta no dia correspondente, pelo calendário de Brasília. O denominador inclui apenas contas para as quais esse dia inteiro já passou. A coleta depende dos eventos recebidos. Não trate uma janela anterior à instrumentação como referência de retenção.
- A abertura A/B usa o identificador do navegador. A mostra “Uma palavra hoje”, B mostra “Aprenda do zero”. O denominador considera exposições à abertura dentro da janela. A inscrição precisa ocorrer depois da exposição e na mesma janela. Os guias que levam direto ao cadastro ficam fora do teste de abertura. Avalie proporções e incerteza antes de escolher uma variante.
- Em Guias do Brasil, verifique as entradas no app, os cadastros e as ativações. As visitas no servidor podem incluir robôs. Não some visitas a cliques nem use uma referência de IA como prova de citação.

## Crescimento orgânico

No Google Search Console e Bing Webmaster Tools filtre o país Brasil. Compare consultas, páginas, impressões e cliques em períodos completos. Registre separadamente as citações reportadas pelo Bing em AI Performance. Priorize dúvidas com impressões recorrentes e poucos cliques. Atualize primeiro a resposta, o exemplo e o exercício do guia que já cobre o assunto. Crie outra página apenas para uma intenção diferente. O arquivo apps/api/src/services/guias-br.ts abastece a busca, os guias e o tutor.

## Recompensas e validação

O registro diário começa com a implantação. O histórico da trilha continua valendo para os baús e as medalhas. A missão é de uma a três lições diferentes de acordo com a meta de minutos. A semana começa na segunda-feira em Brasília. O horário do lembrete é o escolhido na assinatura push. A reserva do envio evita repetição mesmo em caso de falha do provedor.

Rode pnpm build e python3 scripts/evals/activation.py com Playwright e Chrome. Os três casos compartilham um servidor e um SQLite temporário para detectar limites de requisições em redes compartilhadas. Para pnpm test, use DATABASE_URL apontando para uma base descartável já preparada com prisma db push e NODE_ENV=test. Os testes de integração alteram dados de administração nessa base.
