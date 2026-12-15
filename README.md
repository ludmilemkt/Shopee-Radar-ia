# Shopee Radar AI

MVP Next.js para importar relatórios CSV e priorizar produtos com pontuação explicável.

## Executar localmente
1. Instale Node.js 20 ou superior.
2. Execute `npm install`.
3. Execute `npm run dev`.
4. Abra `http://localhost:3000`.

## Netlify
Build command: `npm run build`. Conecte o repositório GitHub ao Netlify e deixe a configuração Next.js ser detectada.

## Limitações
- Os três produtos iniciais são exemplos fictícios de demonstração.
- O painel usa somente os dados presentes no CSV importado.
- Este MVP não consulta todos os produtos da Shopee e ainda não está conectado à API oficial.
- A integração oficial exige acesso autorizado e credenciais protegidas no servidor.
- Nunca publique senhas, cookies ou tokens em arquivos do repositório ou variáveis `NEXT_PUBLIC_*`.
