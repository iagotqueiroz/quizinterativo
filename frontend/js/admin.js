let token = localStorage.getItem('adminToken') || '';
let page = 1;
let total = 0;
let limit = 10;

const $ = (selector) => document.querySelector(selector);

if (token) {
  showDashboard();
}

$('#login form').addEventListener('submit', async (event) => {
  event.preventDefault();
  $('#loginMsg').textContent = '';

  const formData = Object.fromEntries(new FormData(event.target));
  const response = await fetch('/api/admin/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  });
  const data = await response.json();

  if (!response.ok) {
    $('#loginMsg').textContent = data.message || 'Não foi possível entrar.';
    return;
  }

  token = data.token;
  localStorage.setItem('adminToken', token);
  showDashboard();
});

function showDashboard() {
  $('#login').hidden = true;
  $('#dash').hidden = false;
  loadLeads();
}

$('#logout').addEventListener('click', () => {
  localStorage.removeItem('adminToken');
  location.reload();
});

$('#filters').addEventListener('submit', (event) => {
  event.preventDefault();
  page = 1;
  loadLeads();
});

$('#prev').addEventListener('click', () => {
  if (page > 1) {
    page -= 1;
    loadLeads();
  }
});

$('#next').addEventListener('click', () => {
  if (page * limit < total) {
    page += 1;
    loadLeads();
  }
});

$('#csv').addEventListener('click', () => {
  const query = buildParams();
  query.set('token', token);
  location.href = `/api/admin/leads/export?${query.toString()}`;
});

function buildParams() {
  const params = new URLSearchParams(new FormData($('#filters')));
  params.set('page', page);
  params.set('limit', limit);
  return params;
}

async function api(url) {
  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await response.json();

  if (response.status === 401) {
    localStorage.removeItem('adminToken');
    location.reload();
    return null;
  }

  if (!response.ok) {
    throw new Error(data.message || 'Erro ao carregar dados do painel.');
  }

  return data;
}

function formatDate(value) {
  if (!value) return '-';
  return new Date(value).toLocaleString('pt-BR');
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function formatValue(value) {
  return value ? escapeHtml(value) : '-';
}

function whatsappLink(phone) {
  return `https://wa.me/55${String(phone || '').replace(/\D/g, '')}`;
}

async function loadLeads() {
  const tbody = $('#rows');
  tbody.innerHTML = '<tr><td colspan="9">Carregando leads...</td></tr>';

  try {
    const data = await api(`/api/admin/leads?${buildParams().toString()}`);
    if (!data) return;

    total = Number(data.total || 0);
    limit = Number(data.limit || limit);

    $('#sTotal').textContent = data.stats?.total || 0;
    $('#sHoje').textContent = data.stats?.hoje || 0;
    $('#s7').textContent = data.stats?.ultimos7 || 0;
    $('#page').textContent = `${page} de ${Math.max(Math.ceil(total / limit), 1)}`;

    if (!data.rows || data.rows.length === 0) {
      tbody.innerHTML = '<tr><td colspan="9">Nenhum lead encontrado com os filtros atuais.</td></tr>';
      return;
    }

    tbody.innerHTML = data.rows.map((lead) => `
      <tr>
        <td>${formatDate(lead.data_criacao)}</td>
        <td>${formatValue(lead.nome)}</td>
        <td>${formatValue(lead.telefone)}</td>
        <td>${formatValue(lead.email)}</td>
        <td>${formatValue(lead.nivel_diagnostico)}</td>
        <td>${formatValue(lead.objetivo)}</td>
        <td>${formatValue(lead.principal_obstaculo)}</td>
        <td>${formatValue(lead.intencao_inicio)}</td>
        <td>
          <button type="button" data-id="${lead.id}">Ver</button>
          <a target="_blank" rel="noopener" href="${whatsappLink(lead.telefone)}">WhatsApp</a>
        </td>
      </tr>
    `).join('');

    document.querySelectorAll('[data-id]').forEach((button) => {
      button.addEventListener('click', async () => {
        const lead = await api(`/api/admin/leads/${button.dataset.id}`);
        $('#modal pre').textContent = JSON.stringify(lead, null, 2);
        $('#modal').showModal();
      });
    });
  } catch (error) {
    tbody.innerHTML = `<tr><td colspan="9">${error.message}</td></tr>`;
  }
}
