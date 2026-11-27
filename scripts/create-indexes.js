import dotenv from 'dotenv';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { MongoClient } from 'mongodb';

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, '..', '.env.local') });

async function createIndexes() {
  const uri = process.env.MONGODB_URI;
  const dbName = process.env.MONGODB_DB || 'cinemadb';

  if (!uri) {
    console.error('❌ ERRO: MONGODB_URI não encontrada no .env.local');
    process.exit(1);
  }

  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log('✅ Conectado ao MongoDB Atlas.\n');

    const db = client.db(dbName);
    const collection = db.collection('favoritos');

    // Índice composto único: garante performance nas buscas e evita duplicatas a nível de banco
    const result = await collection.createIndex(
      { usuario: 1, id_filme: 1 },
      { unique: true, name: 'idx_usuario_id_filme' }
    );

    console.log(`✅ Índice composto criado com sucesso: "${result}"`);
    console.log('   Campos: { usuario: 1, id_filme: 1 }');
    console.log('   Tipo: unique (impede duplicatas no banco)\n');

    // Listar todos os índices da collection para confirmar
    const indexes = await collection.indexes();
    console.log('📋 Índices ativos na collection "favoritos":');
    indexes.forEach((idx) => {
      console.log(`   - ${idx.name}: ${JSON.stringify(idx.key)}${idx.unique ? ' (unique)' : ''}`);
    });

    console.log('\n🎉 Setup de índices concluído!');
  } catch (err) {
    if (err.code === 85 || err.codeName === 'IndexOptionsConflict') {
      console.log('ℹ️  Índice já existia com essa configuração. Nenhuma alteração necessária.');
    } else {
      console.error('❌ Erro ao criar índice:', err);
      process.exit(1);
    }
  } finally {
    await client.close();
    process.exit(0);
  }
}

createIndexes();
