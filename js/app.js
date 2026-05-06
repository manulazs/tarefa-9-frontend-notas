const elements = {
  apiStatus: document.getElementById("apiStatus"),
  noteForm: document.getElementById("noteForm"),
  noteId: document.getElementById("noteId"),
  titulo: document.getElementById("titulo"),
  conteudo: document.getElementById("conteudo"),
  formTitle: document.getElementById("formTitle"),
  submitButton: document.getElementById("submitButton"),
  cancelEditButton: document.getElementById("cancelEditButton"),
  refreshButton: document.getElementById("refreshButton"),
  feedback: document.getElementById("feedback"),
  notesCount: document.getElementById("notesCount"),
  notesList: document.getElementById("notesList")
};

let notas = [];
let loading = false;

elements.apiStatus.textContent = API_BASE_URL;

function setLoading(value) {
  loading = value;
  elements.submitButton.disabled = value;
  elements.refreshButton.disabled = value;
}

function showFeedback(message, type = "info") {
  elements.feedback.textContent = message;
  elements.feedback.className = `feedback visible ${type}`;
}

function clearFeedback() {
  elements.feedback.textContent = "";
  elements.feedback.className = "feedback";
}

function formatDate(value) {
  if (!value) {
    return "Nao informado";
  }

  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short"
  }).format(new Date(value));
}

async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });

  const text = await response.text();
  const data = text ? JSON.parse(text) : null;

  if (!response.ok) {
    throw new Error(data?.erro || "A API retornou uma resposta inesperada.");
  }

  return data;
}

function createMeta(label, value) {
  const item = document.createElement("span");
  item.textContent = `${label}: ${formatDate(value)}`;
  return item;
}

function renderNotes() {
  elements.notesList.innerHTML = "";
  elements.notesCount.textContent = `${notas.length} ${notas.length === 1 ? "nota" : "notas"}`;

  if (notas.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "Nenhuma nota cadastrada.";
    elements.notesList.appendChild(empty);
    return;
  }

  notas.forEach((nota) => {
    const card = document.createElement("article");
    card.className = "note-card";

    const title = document.createElement("h3");
    title.textContent = nota.titulo;

    const content = document.createElement("p");
    content.textContent = nota.conteudo;

    const meta = document.createElement("div");
    meta.className = "note-meta";
    meta.append(createMeta("Criada", nota.criadoEm), createMeta("Atualizada", nota.atualizadoEm));

    card.append(title, content, meta);
    elements.notesList.appendChild(card);
  });
}

async function loadNotes() {
  setLoading(true);
  showFeedback("Carregando notas...", "info");

  try {
    notas = await apiRequest("/notas");
    renderNotes();
    clearFeedback();
  } catch (error) {
    showFeedback(error.message || "Nao foi possivel carregar as notas.", "error");
  } finally {
    setLoading(false);
  }
}

async function handleSubmit(event) {
  event.preventDefault();

  const payload = {
    titulo: elements.titulo.value,
    conteudo: elements.conteudo.value
  };

  setLoading(true);

  try {
    await apiRequest("/notas", {
      method: "POST",
      body: JSON.stringify(payload)
    });

    elements.noteForm.reset();
    showFeedback("Nota criada com sucesso.", "success");
    await loadNotes();
  } catch (error) {
    showFeedback(error.message || "Nao foi possivel salvar a nota.", "error");
  } finally {
    setLoading(false);
  }
}

elements.noteForm.addEventListener("submit", handleSubmit);
elements.refreshButton.addEventListener("click", loadNotes);

loadNotes();
