import clientPromise from '../lib/mongodb.js';

export default async function handler(req, res) {
  // CORS
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    const client = await clientPromise;
    const dbName = process.env.MONGODB_DB || 'cinemadb';
    const db = client.db(dbName);
    const favoritosCollection = db.collection('favoritos');

    // POST /favoritos -> Salva um filme nos favoritos
    // Body: { "usuario": "11111111", "id_filme": "222222222" }
    if (req.method === 'POST') {
      const { usuario, id_filme } = req.body || {};

      if (!usuario || !id_filme) {
        return res.status(400).json({
          error: 'Campos obrigatórios ausentes: informe "usuario" e "id_filme".'
        });
      }

      const usuarioStr = String(usuario);
      const idFilmeStr = String(id_filme);

      // Usando upsert para garantir unicidade e evitar duplicatas
      const resultado = await favoritosCollection.updateOne(
        { usuario: usuarioStr, id_filme: idFilmeStr },
        {
          $setOnInsert: {
            usuario: usuarioStr,
            id_filme: idFilmeStr,
            criado_em: new Date()
          }
        },
        { upsert: true }
      );

      return res.status(201).json({
        message: resultado.upsertedCount > 0
          ? 'Filme adicionado aos favoritos com sucesso!'
          : 'Filme já se encontrava na lista de favoritos.',
        favorito: { usuario: usuarioStr, id_filme: idFilmeStr }
      });
    }

    // GET /favoritos?usuario=11111111 -> Retorna lista de filmes favoritos do usuário
    if (req.method === 'GET') {
      const { usuario } = req.query;

      if (!usuario) {
        return res.status(400).json({
          error: 'Parâmetro de busca obrigatório: informe "?usuario=<id_do_usuario>".'
        });
      }

      const favoritos = await favoritosCollection
        .find({ usuario: String(usuario) })
        .project({ id_filme: 1, _id: 0 })
        .toArray();

      const filmes = favoritos.map((item) => item.id_filme);

      return res.status(200).json({
        usuario: String(usuario),
        filmes: filmes
      });
    }

    // DELETE /favoritos -> Remove um filme dos favoritos
    // Body: { "usuario": "11111111", "id_filme": "222222222" }
    if (req.method === 'DELETE') {
      const { usuario, id_filme } = req.body || {};

      if (!usuario || !id_filme) {
        return res.status(400).json({
          error: 'Campos obrigatórios ausentes: informe "usuario" e "id_filme".'
        });
      }

      const resultado = await favoritosCollection.deleteOne({
        usuario: String(usuario),
        id_filme: String(id_filme)
      });

      if (resultado.deletedCount === 0) {
        return res.status(404).json({
          error: 'Favorito não encontrado para este usuário e filme.'
        });
      }

      return res.status(200).json({
        message: 'Filme removido dos favoritos com sucesso!',
        removido: { usuario: String(usuario), id_filme: String(id_filme) }
      });
    }

    return res.status(405).json({ error: `Método ${req.method} não permitido.` });
  } catch (error) {
    console.error('Erro na rota /favoritos:', error);
    return res.status(500).json({
      error: 'Erro interno no servidor ao processar a requisição.',
      detalhes: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
}
