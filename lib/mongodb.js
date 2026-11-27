import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
const options = {};

let client;
let clientPromise;

if (!process.env.MONGODB_URI) {
  throw new Error('Por favor, defina a variável de ambiente MONGODB_URI no arquivo .env.local ou na Vercel.');
}

if (process.env.NODE_ENV === 'development') {
  // Em desenvolvimento, usa variável global para manter a conexão ativa durante hot reload
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri, options);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  // Em produção, cria normalmente reutilizando o escopo da função serverless
  client = new MongoClient(uri, options);
  clientPromise = client.connect();
}

export default clientPromise;
