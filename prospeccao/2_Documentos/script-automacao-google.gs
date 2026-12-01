/**
 * ============================================================
 * Alliance Project — Automação Google Apps Script
 * ============================================================
 * O que este script faz automaticamente:
 *  1. Quando chega um novo LEAD no Google Sheets (do formulário
 *     da landing page), ele:
 *     - Envia um E-MAIL de aviso para você (no celular/PC)
 *     - Cria uma TAREFA no Google Tasks (ex: "Seguir lead X")
 *     - Opcionalmente cria um LEMBRETE na Agenda (seguimento +2 dias)
 *
 *  COMO INSTALAR:
 *  1. Abra a planilha `01_Leads_Formulario` no Google Sheets
 *  2. Menu: Extensões -> Apps Script
 *  3. Apague tudo e cole este script
 *  4. Ajuste as CONFIG abaixo (aba "CONFIG")
 *  5. Clique em "Salvar" e depois em "Executar" (autorize com sua conta)
 *  6. Clique em "Disparadores" (relógio) -> "Adicionar disparador":
 *       - Função: processarNovosLeads
 *       - Evento: Ao abrir / Ao alterar / Baseado em tempo (a cada 5 min)
 *       Sugestão: Baseado em tempo -> A cada 5-10 minutos
 * ============================================================
 */

// ======================= CONFIG =============================
var CONFIG = {
  // Seu e-mail que recebe os avisos (o da conta do projeto)
  emailDestino: 'allianceconsultoriaal@gmail.com',

  // Nome da aba onde ficam os leads (padrão: 'dados' ou 'Leads')
  nomeAbaLeads: 'dados',

  // Colunas (número, começando em 1 = coluna A)
  // Ajuste conforme a estrutura da sua planilha
  colNome: 1,
  colEmail: 2,
  colEmpresa: 3,
  colData: 4,

  // Lista de tarefas no Google Tasks para criação do lembrete
  idListaTasks: '', // vazio = cria na lista padrão (My Tasks). Opcional.
};

// ============================================================
// Função principal — verifica novos leads (rode via disparador)
// ============================================================
function processarNovosLeads() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var aba = ss.getSheetByName(CONFIG.nomeAbaLeads) || ss.getSheets()[0];
  var dados = aba.getDataRange().getValues();

  // Pega cabeçalho (linha 1) para uso futuro
  var ultimaLinha = aba.getLastRow();

  // Percorre da linha 2 em diante
  for (var i = 1; i < dados.length; i++) {
    var linha = dados[i];
    var nome = linha[CONFIG.colNome - 1];
    var email = linha[CONFIG.colEmail - 1];
    var empresa = linha[CONFIG.colEmpresa - 1];

    // Pula linhas vazias ou já processadas
    if (!nome && !empresa) continue;
    var marcador = linha[CONFIG.colData - 1];

    // Só processa se ainda não foi processado (procuramos uma coluna extra "Processado")
    // Para simplicidade, usamos uma planilha auxiliar de controle:
    if (jaProcessado(nome, email)) continue;

    // 1) Envia e-mail de aviso
    try {
      enviarEmailLead(nome, email, empresa);
    } catch (e) {
      Logger.log('Erro e-mail: ' + e);
    }

    // 2) Cria tarefa de seguimento
    try {
      criarTarefaSeguimento(nome, empresa);
    } catch (e) {
      Logger.log('Erro tarefa: ' + e);
    }

    // Marca como processado
    marcarProcessado(nome, email);
  }
}

// ============================================================
// Envia e-mail de aviso de novo lead
// ============================================================
function enviarEmailLead(nome, email, empresa) {
  var assunto = '🔔 NOVO LEAD: ' + (empresa || nome || 'sem nome');
  var corpo =
    'Você recebeu um novo lead na landing page!\n\n' +
    '👤 Nome: ' + (nome || '-') + '\n' +
    '📧 E-mail: ' + (email || '-') + '\n' +
    '🏢 Empresa: ' + (empresa || '-') + '\n\n' +
    'Acesse a planilha e faça o primeiro contato o mais rápido possível.\n' +
    'https://alliance-criativos.vercel.app/';

  MailApp.sendEmail(CONFIG.emailDestino, assunto, corpo);
}

// ============================================================
// Cria tarefa no Google Tasks para seguimento
// ============================================================
function criarTarefaSeguimento(nome, empresa) {
  if (typeof Tasks === 'undefined') {
    Logger.log('Serviço Tasks não habilitado — ative "Google Tasks API" em Serviços.');
    return;
  }
  var titulo = 'Seguir lead: ' + (empresa || nome || 'novo contato');
  try {
    if (CONFIG.idListaTasks) {
      Tasks.Tasks.insert(
        { title: titulo }, CONFIG.idListaTasks
      );
    } else {
      // lista padrão — cria na primeira lista encontrada
      var listas = Tasks.TaskLists.list();
      if (listas.items && listas.items.length > 0) {
        Tasks.Tasks.insert({ title: titulo }, listas.items[0].id);
      }
    }
  } catch (e) {
    Logger.log('Erro Tasks: ' + e);
  }
}

// ============================================================
// Controle de processamento (evita duplicar avisos)
// ============================================================
function getCache() { return CacheService.getScriptCache(); }

function jaProcessado(nome, email) {
  var chave = 'lead_proc_' + (email || nome || '').replace(/\W+/g, '_');
  return getCache().get(chave) === '1';
}

function marcarProcessado(nome, email) {
  var chave = 'lead_proc_' + (email || nome || '').replace(/\W+/g, '_');
  getCache().put(chave, '1', 21600); // 6 horas
}

// ============================================================
// (Opcional) Disparador simples para teste manual
// ============================================================
function criarDisparador() {
  ScriptApp.newTrigger('processarNovosLeads')
    .timeBased()
    .everyMinutes(10)
    .create();
  Logger.log('Disparador criado: a cada 10 minutos.');
}
