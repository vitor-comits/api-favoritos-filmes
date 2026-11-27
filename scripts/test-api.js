import dotenv from 'dotenv';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, '..', '.env.local') });

// Import dinâmico para garantir que as variáveis de ambiente já estejam carregadas
const { default: handler } = await import('../api/favoritos.js');

// Utilitário para simular requisição e resposta Serverless localmente
function createMockRes() {
  const res = {
    statusCode: 200,
    headers: {},
    body: null,
    setHeader(key, value) {
      this.headers[key] = value;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(data) {
      this.body = data;
      return this;
    },
    end() {
      return this;
    }
  };
  return res;
}

async function runTests() {
  console.log('--- Iniciando Testes da API de Favoritos ---\n');

  // 1. Teste POST /favoritos
  console.log('1. Testando POST /favoritos...');
  const postReq = {
    method: 'POST',
    body: {
      usuario: '11111111',
      id_filme: '222222222'
    }
  };
  const postRes = createMockRes();

  await handler(postReq, postRes);
  console.log(`Status: ${postRes.statusCode}`);
  console.log('Resposta:', JSON.stringify(postRes.body, null, 2));

  if (postRes.statusCode !== 201) {
    console.error('❌ Falha no teste de POST');
    process.exit(1);
  }
  console.log('✅ POST executado com sucesso!\n');

  // 2. Teste GET /favoritos?usuario=11111111
  console.log('2. Testando GET /favoritos?usuario=11111111...');
  const getReq = {
    method: 'GET',
    query: {
      usuario: '11111111'
    }
  };
  const getRes = createMockRes();

  await handler(getReq, getRes);
  console.log(`Status: ${getRes.statusCode}`);
  console.log('Resposta:', JSON.stringify(getRes.body, null, 2));

  const contemFilme = getRes.body?.filmes?.includes('222222222');
  if (getRes.statusCode === 200 && contemFilme) {
    console.log('✅ GET executado com sucesso e filme encontrado nos favoritos!\n');
  } else {
    console.error('❌ Filme não encontrado na resposta do GET');
    process.exit(1);
  }

  // 3. Teste DELETE /favoritos
  console.log('3. Testando DELETE /favoritos...');
  const deleteReq = {
    method: 'DELETE',
    body: {
      usuario: '11111111',
      id_filme: '222222222'
    }
  };
  const deleteRes = createMockRes();

  await handler(deleteReq, deleteRes);
  console.log(`Status: ${deleteRes.statusCode}`);
  console.log('Resposta:', JSON.stringify(deleteRes.body, null, 2));

  if (deleteRes.statusCode !== 200) {
    console.error('❌ Falha no teste de DELETE');
    process.exit(1);
  }
  console.log('✅ DELETE executado com sucesso!\n');

  // 4. Teste GET após DELETE (deve retornar lista vazia)
  console.log('4. Testando GET /favoritos após DELETE (deve estar vazio)...');
  const getRes2 = createMockRes();
  await handler(getReq, getRes2);
  console.log(`Status: ${getRes2.statusCode}`);
  console.log('Resposta:', JSON.stringify(getRes2.body, null, 2));

  if (getRes2.statusCode === 200 && !getRes2.body?.filmes?.includes('222222222')) {
    console.log('✅ Filme não está mais nos favoritos após DELETE!\n');
    console.log('🎉 Todos os testes passaram com sucesso!');
  } else {
    console.error('❌ Filme ainda aparece nos favoritos após DELETE');
    process.exit(1);
  }

  process.exit(0);
}

runTests().catch((err) => {
  console.error('❌ Erro durante a execução dos testes:', err);
  process.exit(1);
});
