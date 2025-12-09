# 🔧 Configuração do MongoDB

## Arquivo .env

Crie um arquivo `.env` na pasta `Api` com o seguinte conteúdo:

```env
# Porta do servidor (padrão: 3000)
PORT=3000

# String de conexão com MongoDB
# MongoDB Local (padrão):
mongodb_uri=mongodb://localhost:27017/financeiro

# MongoDB Atlas (Cloud) - exemplo:
# mongodb_uri=mongodb+srv://usuario:senha@cluster.mongodb.net/financeiro?retryWrites=true&w=majority
```

## Verificação da Conexão

O servidor já está configurado para:

1. **Ler a variável `mongodb_uri` do arquivo `.env`**
2. **Usar padrão local se não encontrar**: `mongodb://localhost:27017/financeiro`
3. **Conectar ao banco de dados**: `financeiro`
4. **Exibir mensagens de erro detalhadas** se a conexão falhar

## Como Testar

1. Certifique-se de que o MongoDB está rodando
2. Execute o servidor: `npm start`
3. Verifique no console:
   - ✅ `Conectado ao MongoDB com sucesso!` = Conexão OK
   - ❌ `Erro na conexão com MongoDB` = Verifique a configuração

## Solução de Problemas

### Erro: "Cannot connect to MongoDB"
- Verifique se o MongoDB está instalado e rodando
- Teste a conexão: `mongosh mongodb://localhost:27017`
- Verifique se o arquivo `.env` existe e tem a variável `mongodb_uri`

### Erro: "Authentication failed"
- Se usar MongoDB Atlas, verifique usuário e senha na string de conexão
- Se usar MongoDB local, verifique se não há autenticação configurada

