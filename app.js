/* Cambia este PIN antes de publicar la aplicación. El PIN en el navegador es una barrera básica, no autenticación segura. */
const SUPERVISOR_PIN = "2468";
const STORAGE_KEY = "base-coba-data-v1";

const baseData = window.BASE_COBA_DATA;
baseData.portfolios.forEach(portfolio => {
  baseData.tabs.forEach(tab => {
    const records = baseData.content[portfolio.id][tab.id];
    records.forEach((record, index) => {
      if (!record.id) record.id = `${portfolio.id}-${tab.id}-${index + 1}`;
    });
  });
});
const elements = {
  welcome: document.querySelector("#welcome-view"),
  workspace: document.querySelector("#workspace-view"),
  supervisor: document.querySelector("#supervisor-view"),
  welcomeForm: document.querySelector("#portfolio-form"),
  welcomePortfolio: document.querySelector("#portfolio-select"),
  welcomeError: document.querySelector("#welcome-error"),
  activePortfolio: document.querySelector("#active-portfolio-select"),
  tabs: document.querySelector("#tabs"),
  sectionTitle: document.querySelector("#section-title"),
  sectionDescription: document.querySelector("#section-description"),
  recordList: document.querySelector("#record-list"),
  emptyState: document.querySelector("#empty-state"),
  noResults: document.querySelector("#no-results"),
  search: document.querySelector("#search-input"),
  supervisorOpen: document.querySelector("#supervisor-open"),
  supervisorClose: document.querySelector("#supervisor-close"),
  pinDialog: document.querySelector("#pin-dialog"),
  pinForm: document.querySelector("#pin-form"),
  pinInput: document.querySelector("#pin-input"),
  pinError: document.querySelector("#pin-error"),
  pinCancel: document.querySelector("#pin-cancel"),
  editorPortfolio: document.querySelector("#editor-portfolio"),
  editorTab: document.querySelector("#editor-tab"),
  editorForm: document.querySelector("#record-form"),
  editorFormTitle: document.querySelector("#editor-form-title"),
  editorRecordId: document.querySelector("#record-id"),
  editorTitle: document.querySelector("#record-title"),
  editorSummary: document.querySelector("#record-summary"),
  editorDetail: document.querySelector("#record-detail"),
  editorValidity: document.querySelector("#record-validity"),
  editorLink: document.querySelector("#record-link"),
  editorList: document.querySelector("#editor-record-list"),
  recordCount: document.querySelector("#record-count"),
  editorError: document.querySelector("#editor-error"),
  editorSuccess: document.querySelector("#editor-success"),
  cancelEdit: document.querySelector("#cancel-edit"),
  importFile: document.querySelector("#import-file"),
  toast: document.querySelector("#toast")
};

let data = clone(baseData);
let activePortfolioId = "";
let activeTabId = baseData.tabs[0].id;
let toastTimer;

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function validDatabase(candidate) {
  if (!candidate || candidate.version !== 1 || !Array.isArray(candidate.portfolios) ||
      !Array.isArray(candidate.tabs) || candidate.portfolios.length === 0 || candidate.tabs.length === 0 ||
      !candidate.content || typeof candidate.content !== "object") return false;
  const portfolioIds = new Set(candidate.portfolios.map(portfolio =>
    portfolio && typeof portfolio.id === "string" && typeof portfolio.name === "string" ? portfolio.id : ""
  ));
  const tabIds = new Set(candidate.tabs.map(tab =>
    tab && typeof tab.id === "string" && typeof tab.label === "string" ? tab.id : ""
  ));
  if (portfolioIds.size !== candidate.portfolios.length || tabIds.size !== candidate.tabs.length ||
      portfolioIds.has("") || tabIds.has("")) return false;
  return candidate.portfolios.every(portfolio => {
    const portfolioContent = candidate.content[portfolio.id];
    return portfolioContent && typeof portfolioContent === "object" &&
      candidate.tabs.every(tab => Array.isArray(portfolioContent[tab.id]) &&
        portfolioContent[tab.id].every(record => record && typeof record.id === "string" &&
          typeof record.title === "string" && ["summary", "detail", "validity", "link"]
            .every(field => record[field] === undefined || typeof record[field] === "string")));
  });
}

function normalizeDatabase(candidate) {
  const normalized = clone(baseData);
  normalized.portfolios.forEach(portfolio => {
    normalized.tabs.forEach(tab => {
      const savedRecords = candidate.content[portfolio.id] && candidate.content[portfolio.id][tab.id];
      if (Array.isArray(savedRecords)) normalized.content[portfolio.id][tab.id] = savedRecords;
    });
  });
  return normalized;
}

function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return clone(baseData);
    const parsed = JSON.parse(saved);
    if (!validDatabase(parsed)) {
      console.error("La base local de BASE COBA no tiene un formato válido; se usarán los datos de ejemplo.");
      return clone(baseData);
    }
    return normalizeDatabase(parsed);
  } catch (error) {
    console.error("No se pudo leer la base local de BASE COBA; se usarán los datos de ejemplo.", error);
    return clone(baseData);
  }
}

function persistData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error("No se pudo guardar la base local de BASE COBA.", error);
    showToast("No se pudo guardar. Revisa el almacenamiento disponible del navegador.");
    return false;
  }
}

function populatePortfolioSelect(select, selectedId) {
  select.replaceChildren();
  if (select === elements.welcomePortfolio) {
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Selecciona una cartera";
    placeholder.disabled = true;
    placeholder.selected = !selectedId;
    select.append(placeholder);
  }
  data.portfolios.forEach(portfolio => {
    const option = document.createElement("option");
    option.value = portfolio.id;
    option.textContent = portfolio.name;
    option.selected = portfolio.id === selectedId;
    select.append(option);
  });
}

function renderTabs() {
  elements.tabs.replaceChildren();
  data.tabs.forEach(tab => {
    const button = document.createElement("button");
    button.className = "tab";
    button.type = "button";
    button.textContent = tab.label;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", String(tab.id === activeTabId));
    button.addEventListener("click", () => {
      activeTabId = tab.id;
      renderTabs();
      renderContent();
    });
    elements.tabs.append(button);
  });
}

function escapeText(value) {
  return String(value || "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function safeLink(value) {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

function getRecords(portfolioId, tabId) {
  return data.content[portfolioId] && Array.isArray(data.content[portfolioId][tabId])
    ? data.content[portfolioId][tabId] : [];
}

function renderContent() {
  const portfolio = data.portfolios.find(item => item.id === activePortfolioId);
  const tab = data.tabs.find(item => item.id === activeTabId);
  if (!portfolio || !tab) return;
  elements.sectionTitle.textContent = tab.label;
  elements.sectionDescription.textContent = tab.description || "";
  const query = elements.search.value.trim().toLocaleLowerCase();
  const records = getRecords(activePortfolioId, activeTabId).filter(record =>
    [record.title, record.summary, record.detail, record.validity, record.link]
      .some(value => String(value || "").toLocaleLowerCase().includes(query))
  );
  elements.recordList.replaceChildren();
  records.forEach(record => {
    const card = document.createElement("article");
    card.className = "record-card";
    const link = safeLink(record.link);
    card.innerHTML = `<h3>${escapeText(record.title)}</h3>
      ${record.summary ? `<p>${escapeText(record.summary)}</p>` : ""}
      ${record.detail ? `<p class="record-detail">${escapeText(record.detail)}</p>` : ""}
      ${(record.validity || link) ? `<div class="record-meta">
        ${record.validity ? `<span class="record-tag">${escapeText(record.validity)}</span>` : ""}
        ${link ? `<a href="${escapeText(link)}" target="_blank" rel="noopener noreferrer">Abrir enlace ↗</a>` : ""}
      </div>` : ""}`;
    elements.recordList.append(card);
  });
  const allRecords = getRecords(activePortfolioId, activeTabId);
  elements.emptyState.hidden = allRecords.length !== 0;
  elements.noResults.hidden = allRecords.length === 0 || records.length !== 0;
}

function showWorkspace(portfolioId) {
  data = clone(baseData);
  if (!data.portfolios.some(portfolio => portfolio.id === portfolioId)) return;
  activePortfolioId = portfolioId;
  activeTabId = data.tabs.some(tab => tab.id === activeTabId) ? activeTabId : data.tabs[0].id;
  populatePortfolioSelect(elements.activePortfolio, portfolioId);
  elements.welcome.hidden = true;
  elements.supervisor.hidden = true;
  elements.workspace.hidden = false;
  elements.search.value = "";
  renderTabs();
  renderContent();
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { elements.toast.hidden = true; }, 3200);
}

function clearEditorMessages() {
  elements.editorError.hidden = true;
  elements.editorSuccess.hidden = true;
}

function resetEditor() {
  elements.editorForm.reset();
  elements.editorRecordId.value = "";
  elements.editorFormTitle.textContent = "Agregar información";
  elements.cancelEdit.hidden = true;
  clearEditorMessages();
}

function renderEditorRecords() {
  const records = getRecords(elements.editorPortfolio.value, elements.editorTab.value);
  elements.editorList.replaceChildren();
  elements.recordCount.textContent = `${records.length} ${records.length === 1 ? "elemento" : "elementos"}`;
  if (!records.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "Todavía no hay información para esta selección.";
    elements.editorList.append(empty);
    return;
  }
  records.forEach(record => {
    const row = document.createElement("article");
    row.className = "editor-item";
    const copy = document.createElement("div");
    const title = document.createElement("h3");
    const summary = document.createElement("p");
    title.textContent = record.title;
    summary.textContent = record.summary || "Sin resumen";
    copy.append(title, summary);

    const actions = document.createElement("div");
    actions.className = "editor-item-actions";
    const edit = document.createElement("button");
    edit.className = "small-button";
    edit.type = "button";
    edit.textContent = "Editar";
    edit.addEventListener("click", () => beginEdit(record));
    const remove = document.createElement("button");
    remove.className = "small-button danger";
    remove.type = "button";
    remove.textContent = "Eliminar";
    remove.addEventListener("click", () => deleteRecord(record.id));
    actions.append(edit, remove);
    row.append(copy, actions);
    elements.editorList.append(row);
  });
}

function beginEdit(record) {
  elements.editorRecordId.value = record.id;
  elements.editorTitle.value = record.title || "";
  elements.editorSummary.value = record.summary || "";
  elements.editorDetail.value = record.detail || "";
  elements.editorValidity.value = record.validity || "";
  elements.editorLink.value = record.link || "";
  elements.editorFormTitle.textContent = "Editar información";
  elements.cancelEdit.hidden = false;
  clearEditorMessages();
  elements.editorTitle.focus();
}

function deleteRecord(recordId) {
  const portfolioId = elements.editorPortfolio.value;
  const tabId = elements.editorTab.value;
  const previousData = clone(data);
  data.content[portfolioId][tabId] = getRecords(portfolioId, tabId).filter(record => record.id !== recordId);
  if (persistData()) {
    resetEditor();
    renderEditorRecords();
    if (activePortfolioId === portfolioId && activeTabId === tabId) renderContent();
    showToast("Información eliminada.");
  } else {
    data = previousData;
  }
}

function openSupervisor() {
  if (typeof elements.pinDialog.showModal === "function") elements.pinDialog.showModal();
  else {
    const pin = window.prompt("Ingresa el PIN de Supervisora");
    if (pin === SUPERVISOR_PIN) enterSupervisor();
    else showToast("PIN incorrecto.");
  }
}

function enterSupervisor() {
  elements.pinDialog.close();
  elements.pinInput.value = "";
  data = loadData();
  elements.workspace.hidden = true;
  elements.welcome.hidden = true;
  elements.supervisor.hidden = false;
  const portfolioId = data.portfolios.some(portfolio => portfolio.id === activePortfolioId)
    ? activePortfolioId : data.portfolios[0].id;
  populatePortfolioSelect(elements.editorPortfolio, portfolioId);
  populateTabSelect();
  renderEditorRecords();
  resetEditor();
}

function populateTabSelect() {
  const selectedTab = elements.editorTab.value || activeTabId;
  elements.editorTab.replaceChildren();
  data.tabs.forEach(tab => {
    const option = document.createElement("option");
    option.value = tab.id;
    option.textContent = tab.label;
    elements.editorTab.append(option);
  });
  if (data.tabs.some(tab => tab.id === selectedTab)) elements.editorTab.value = selectedTab;
}

function validateImportedData(candidate) {
  if (!validDatabase(candidate)) throw new Error("El archivo no tiene la estructura válida de BASE COBA.");
  return normalizeDatabase(candidate);
}

elements.welcomeForm.addEventListener("submit", event => {
  event.preventDefault();
  const portfolioId = elements.welcomePortfolio.value;
  if (!data.portfolios.some(portfolio => portfolio.id === portfolioId)) {
    elements.welcomeError.textContent = "Selecciona una cartera válida.";
    elements.welcomeError.hidden = false;
    return;
  }
  elements.welcomeError.hidden = true;
  showWorkspace(portfolioId);
});

elements.activePortfolio.addEventListener("change", () => showWorkspace(elements.activePortfolio.value));
elements.search.addEventListener("input", renderContent);
elements.supervisorOpen.addEventListener("click", openSupervisor);
elements.supervisorClose.addEventListener("click", () => {
  if (activePortfolioId) showWorkspace(activePortfolioId);
  else {
    data = clone(baseData);
    elements.supervisor.hidden = true;
    elements.welcome.hidden = false;
  }
});
document.querySelector("#home-link").addEventListener("click", event => {
  event.preventDefault();
  data = clone(baseData);
  elements.workspace.hidden = true;
  elements.supervisor.hidden = true;
  elements.welcome.hidden = false;
});
document.querySelector("#return-home").addEventListener("click", () => {
  data = clone(baseData);
  elements.workspace.hidden = true;
  elements.supervisor.hidden = true;
  elements.welcome.hidden = false;
  elements.welcomePortfolio.value = "";
});

elements.pinForm.addEventListener("submit", event => {
  event.preventDefault();
  if (elements.pinInput.value === SUPERVISOR_PIN) {
    elements.pinError.hidden = true;
    enterSupervisor();
  } else {
    elements.pinError.hidden = false;
    elements.pinInput.select();
  }
});
elements.pinCancel.addEventListener("click", () => elements.pinDialog.close());
elements.pinDialog.addEventListener("click", event => {
  if (event.target === elements.pinDialog) elements.pinDialog.close();
});

elements.editorPortfolio.addEventListener("change", () => {
  resetEditor();
  renderEditorRecords();
});
elements.editorTab.addEventListener("change", () => {
  resetEditor();
  renderEditorRecords();
});
elements.cancelEdit.addEventListener("click", resetEditor);
elements.editorForm.addEventListener("submit", event => {
  event.preventDefault();
  clearEditorMessages();
  const portfolioId = elements.editorPortfolio.value;
  const tabId = elements.editorTab.value;
  if (!data.content[portfolioId] || !Array.isArray(data.content[portfolioId][tabId])) {
    elements.editorError.textContent = "La selección de cartera o pestaña no es válida.";
    elements.editorError.hidden = false;
    return;
  }
  const link = elements.editorLink.value.trim();
  if (link && !safeLink(link)) {
    elements.editorError.textContent = "El enlace debe comenzar con http:// o https://.";
    elements.editorError.hidden = false;
    return;
  }
  const record = {
    id: elements.editorRecordId.value || (window.crypto && crypto.randomUUID
      ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`),
    title: elements.editorTitle.value.trim(),
    summary: elements.editorSummary.value.trim(),
    detail: elements.editorDetail.value.trim(),
    validity: elements.editorValidity.value.trim(),
    link
  };
  if (!record.title) {
    elements.editorError.textContent = "El título es obligatorio.";
    elements.editorError.hidden = false;
    return;
  }
  const records = getRecords(portfolioId, tabId);
  const existingIndex = records.findIndex(item => item.id === record.id);
  if (existingIndex === -1) records.push(record);
  else records[existingIndex] = record;
  const previousData = clone(data);
  data.content[portfolioId][tabId] = records;
  if (!persistData()) {
    data = previousData;
    return;
  }
  resetEditor();
  renderEditorRecords();
  if (activePortfolioId === portfolioId && activeTabId === tabId) renderContent();
  elements.editorSuccess.textContent = "Información guardada en este navegador.";
  elements.editorSuccess.hidden = false;
});

document.querySelector("#export-data").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "base-coba-backup.json";
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast("Respaldo exportado.");
});

document.querySelector("#export-source").addEventListener("click", () => {
  const source = `/* BASE COBA: datos operativos publicados. */\nwindow.BASE_COBA_DATA = ${JSON.stringify(data, null, 2)};\n`;
  const blob = new Blob([source], { type: "text/javascript;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "data.js";
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast("data.js descargado. Reemplázalo en el proyecto y publica los cambios.");
});

elements.importFile.addEventListener("change", async () => {
  const file = elements.importFile.files && elements.importFile.files[0];
  if (!file) return;
  try {
    const imported = validateImportedData(JSON.parse(await file.text()));
    if (!window.confirm("Esto reemplazará toda la base guardada en este navegador. ¿Deseas continuar?")) return;
    const previousData = data;
    data = imported;
    if (!persistData()) {
      data = previousData;
      return;
    }
    activePortfolioId = data.portfolios.some(portfolio => portfolio.id === activePortfolioId)
      ? activePortfolioId : "";
    activeTabId = data.tabs.some(tab => tab.id === activeTabId) ? activeTabId : data.tabs[0].id;
    populatePortfolioSelect(elements.welcomePortfolio, "");
    populatePortfolioSelect(elements.editorPortfolio, data.portfolios[0].id);
    populateTabSelect();
    resetEditor();
    renderEditorRecords();
    if (activePortfolioId) populatePortfolioSelect(elements.activePortfolio, activePortfolioId);
    showToast("Base importada correctamente.");
  } catch (error) {
    console.error("No se pudo importar la base BASE COBA.", error);
    showToast(error instanceof SyntaxError ? "El archivo no contiene JSON válido." : error.message);
  } finally {
    elements.importFile.value = "";
  }
});

populatePortfolioSelect(elements.welcomePortfolio, "");
