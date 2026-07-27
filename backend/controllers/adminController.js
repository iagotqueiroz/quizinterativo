const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/database');
const { cleanText, onlyDigits } = require('../utils/validators');
const { toCsv } = require('../utils/csvExporter');

exports.login = async (req, res) => {
  const usuario = cleanText(req.body.usuario);
  const senha = String(req.body.senha || '');
  const senhaCorreta = await bcrypt.compare(senha, process.env.ADMIN_PASSWORD_HASH || '');
  const credenciaisValidas = usuario === process.env.ADMIN_USER && senhaCorreta;

  if (!credenciaisValidas) {
    return res.status(401).json({ message: 'Usuário ou senha inválidos.' });
  }

  return res.json({
    token: jwt.sign({ user: usuario }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '8h',
    }),
  });
};

function buildFilters(query) {
  const where = [];
  const params = {};

  if (query.search) {
    where.push('(LOWER(nome) LIKE :search OR telefone LIKE :searchDigits OR telefone LIKE :search OR LOWER(email) LIKE :search)');
    params.search = `%${cleanText(query.search).toLowerCase()}%`;
    params.searchDigits = `%${onlyDigits(query.search)}%`;
  }

  if (query.data_inicio) {
    where.push('DATE(data_criacao) >= :dataInicio');
    params.dataInicio = query.data_inicio;
  }

  if (query.data_fim) {
    where.push('DATE(data_criacao) <= :dataFim');
    params.dataFim = query.data_fim;
  }

  if (query.diagnostico) {
    where.push('nivel_diagnostico = :diagnostico');
    params.diagnostico = cleanText(query.diagnostico);
  }

  if (query.intencao) {
    where.push('intencao_inicio = :intencao');
    params.intencao = cleanText(query.intencao);
  }

  return {
    whereClause: where.length ? ` WHERE ${where.join(' AND ')}` : '',
    params,
  };
}

function getPagination(query) {
  const limit = Math.min(Math.max(parseInt(query.limit, 10) || 10, 1), 100);
  const page = Math.max(parseInt(query.page, 10) || 1, 1);
  return { limit, page, offset: (page - 1) * limit };
}

exports.list = async (req, res, next) => {
  try {
    const { whereClause, params } = buildFilters(req.query);
    const { limit, page, offset } = getPagination(req.query);

    // LIMIT/OFFSET são números sanitizados acima e interpolados para evitar falhas
    // de drivers/versões do MySQL com placeholders nessas cláusulas.
    const [rows] = await pool.execute(
      `SELECT id, nome, telefone, email, data_criacao, nivel_diagnostico, objetivo, principal_obstaculo, intencao_inicio, contatado, data_contato, origem, utm_source, utm_medium, utm_campaign
       FROM leads_quiz${whereClause}
       ORDER BY data_criacao DESC
       LIMIT ${limit} OFFSET ${offset}`,
      params,
    );

    const [[{ total }]] = await pool.execute(
      `SELECT COUNT(*) AS total FROM leads_quiz${whereClause}`,
      params,
    );

    const [[stats]] = await pool.query(
      `SELECT
        COUNT(*) AS total,
        COALESCE(SUM(DATE(data_criacao) = CURDATE()), 0) AS hoje,
        COALESCE(SUM(data_criacao >= DATE_SUB(NOW(), INTERVAL 7 DAY)), 0) AS ultimos7
       FROM leads_quiz`,
    );

    return res.json({ rows, total, page, limit, stats });
  } catch (error) {
    return next(error);
  }
};

exports.get = async (req, res, next) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM leads_quiz WHERE id = ?', [req.params.id]);

    if (!rows[0]) {
      return res.status(404).json({ message: 'Lead não encontrado.' });
    }

    return res.json(rows[0]);
  } catch (error) {
    return next(error);
  }
};

exports.toggleContacted = async (req, res, next) => {
  try {
    const contatado = Boolean(req.body.contatado);
    const [result] = await pool.execute(
      'UPDATE leads_quiz SET contatado = ?, data_contato = CASE WHEN ? = 1 THEN NOW() ELSE NULL END WHERE id = ?',
      [contatado ? 1 : 0, contatado ? 1 : 0, req.params.id],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Lead não encontrado.' });
    }

    return res.json({ success: true, contatado });
  } catch (error) {
    return next(error);
  }
};

exports.removeLead = async (req, res, next) => {
  try {
    const [result] = await pool.execute('DELETE FROM leads_quiz WHERE id = ?', [req.params.id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Lead não encontrado.' });
    }

    return res.json({ success: true });
  } catch (error) {
    return next(error);
  }
};

exports.csv = async (req, res, next) => {
  try {
    const { whereClause, params } = buildFilters(req.query);
    const [rows] = await pool.execute(
      `SELECT * FROM leads_quiz${whereClause} ORDER BY data_criacao DESC LIMIT 1000`,
      params,
    );

    res.header('Content-Type', 'text/csv; charset=utf-8');
    res.attachment('leads-quiz.csv');
    return res.send(toCsv(rows));
  } catch (error) {
    return next(error);
  }
};
