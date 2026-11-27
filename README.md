# API de Favoritos de Filmes (Vercel Serverless + MongoDB Atlas)

API serverless desenvolvida para deploy na **Vercel** integrada com **MongoDB Atlas** para persistência de dados.

- **URL em Produção**: `https://api-favoritos-filmes.vercel.app`

---

## ⚙️ Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto (ou configure nas variáveis da Vercel em *Settings > Environment Variables*):

```env
MONGODB_URI=mongodb+srv://<seu_usuario>:<sua_senha>@cluster0.exemplo.mongodb.net/?retryWrites=true&w=majority
MONGODB_DB=cinemadb
```

---

## 🛠️ Endpoints

### 1. Salvar Filme nos Favoritos
- **Método**: `POST`
- **URL**: `/favoritos`
- **Headers**: `Content-Type: application/json`
- **Body**:
```json
{
  "usuario": "11111111",
  "id_filme": "222222222"
}
```
- **Resposta Sucesso (201)**:
```json
{
  "message": "Filme adicionado aos favoritos com sucesso!",
  "favorito": {
    "usuario": "11111111",
    "id_filme": "222222222"
  }
}
```

---

### 2. Listar Favoritos de um Usuário
- **Método**: `GET`
- **URL**: `/favoritos?usuario=11111111`
- **Resposta Sucesso (200)**:
```json
{
  "usuario": "11111111",
  "filmes": [
    "222222222"
  ]
}
```

---

### 3. Remover Filme dos Favoritos
- **Método**: `DELETE`
- **URL**: `/favoritos`
- **Headers**: `Content-Type: application/json`
- **Body**:
```json
{
  "usuario": "11111111",
  "id_filme": "222222222"
}
```
- **Resposta Sucesso (200)**:
```json
{
  "message": "Filme removido dos favoritos com sucesso!",
  "removido": {
    "usuario": "11111111",
    "id_filme": "222222222"
  }
}
```
- **Resposta Não Encontrado (404)**:
```json
{
  "error": "Favorito não encontrado para este usuário e filme."
}
```

---

## 🚀 Como testar e publicar na Vercel

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Para rodar em ambiente local (com Vercel CLI):
   ```bash
   vercel dev
   ```
3. Para publicar na Vercel:
   ```bash
   vercel --prod
   ```
   *(Lembre-se de adicionar `MONGODB_URI` no dashboard da Vercel!)*
