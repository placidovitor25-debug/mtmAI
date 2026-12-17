const fileInput = document.querySelector("#video-file");
const dropzone = document.querySelector("#dropzone");
const fileInfo = document.querySelector("#file-info");
const fileName = document.querySelector("#file-name");
const fileSize = document.querySelector("#file-size");
const removeFileButton = document.querySelector("#remove-file");
const preview = document.querySelector("#video-preview");
const placeholder = document.querySelector(".video-placeholder");
const prepareButton = document.querySelector("#prepare-analysis");
const feedback = document.querySelector("#analysis-feedback");
const maxFileSize = 200 * 1024 * 1024;
const allowedTypes = new Set(["video/mp4", "video/quicktime", "video/webm"]);
const allowedExtensions = new Set([".mp4", ".mov", ".webm"]);
let previewUrl = null;

function showFeedback(message, isError = false) {
  if (!(feedback instanceof HTMLElement)) return;
  feedback.textContent = message;
  feedback.classList.toggle("is-error", isError);
}

function clearVideo() {
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  previewUrl = null;
  if (fileInput instanceof HTMLInputElement) fileInput.value = "";
  if (fileInfo instanceof HTMLElement) fileInfo.hidden = true;
  if (preview instanceof HTMLVideoElement) {
    preview.pause();
    preview.onloadedmetadata = null;
    preview.onerror = null;
    preview.removeAttribute("src");
    preview.load();
    preview.hidden = true;
  }
  if (placeholder instanceof HTMLElement) placeholder.hidden = false;
  if (prepareButton instanceof HTMLButtonElement) prepareButton.disabled = true;
  showFeedback("");
}

function showPreviewError() {
  if (preview instanceof HTMLVideoElement) preview.hidden = true;
  if (placeholder instanceof HTMLElement) placeholder.hidden = false;
  if (prepareButton instanceof HTMLButtonElement) prepareButton.disabled = true;
  showFeedback("Não foi possível reproduzir este arquivo como vídeo. Tente outro vídeo MP4, MOV ou WebM.", true);
}

function loadVideo(file) {
  const extension = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
  if (!allowedExtensions.has(extension) || (file.type && !allowedTypes.has(file.type))) {
    clearVideo();
    showFeedback("Formato não suportado. Selecione um vídeo MP4, MOV ou WebM.", true);
    return;
  }
  if (file.size === 0) {
    clearVideo();
    showFeedback("O arquivo selecionado está vazio. Escolha outro vídeo.", true);
    return;
  }
  if (file.size > maxFileSize) {
    clearVideo();
    showFeedback("O vídeo ultrapassa o limite de 200 MB.", true);
    return;
  }
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  previewUrl = URL.createObjectURL(file);
  if (fileName instanceof HTMLElement) fileName.textContent = file.name;
  if (fileSize instanceof HTMLElement) fileSize.textContent = `${(file.size / (1024 * 1024)).toFixed(1)} MB`;
  if (fileInfo instanceof HTMLElement) fileInfo.hidden = false;
  if (preview instanceof HTMLVideoElement) {
    const currentPreviewUrl = previewUrl;
    preview.onloadedmetadata = () => {
      if (previewUrl !== currentPreviewUrl) return;
      if (preview.videoWidth === 0 || preview.videoHeight === 0) {
        showPreviewError();
        return;
      }
      if (prepareButton instanceof HTMLButtonElement) prepareButton.disabled = false;
      showFeedback("Pré-visualização carregada. Vídeo pronto para preparação.");
    };
    preview.onerror = () => {
      if (previewUrl === currentPreviewUrl) showPreviewError();
    };
    preview.src = currentPreviewUrl;
    preview.hidden = false;
    preview.load();
  }
  if (placeholder instanceof HTMLElement) placeholder.hidden = true;
  if (prepareButton instanceof HTMLButtonElement) prepareButton.disabled = true;
  showFeedback("Carregando pré-visualização do vídeo...");
}

if (fileInput instanceof HTMLInputElement) {
  fileInput.addEventListener("change", () => {
    const [file] = fileInput.files ?? [];
    if (file) loadVideo(file);
  });
}

if (removeFileButton instanceof HTMLButtonElement) removeFileButton.addEventListener("click", clearVideo);

if (dropzone instanceof HTMLElement) {
  for (const eventName of ["dragenter", "dragover"]) {
    dropzone.addEventListener(eventName, (event) => {
      event.preventDefault();
      dropzone.classList.add("is-dragging");
    });
  }
  for (const eventName of ["dragleave", "drop"]) {
    dropzone.addEventListener(eventName, (event) => {
      event.preventDefault();
      dropzone.classList.remove("is-dragging");
    });
  }
  dropzone.addEventListener("drop", (event) => {
    const [file] = event.dataTransfer?.files ?? [];
    if (file) loadVideo(file);
  });
}

if (prepareButton instanceof HTMLButtonElement) {
  prepareButton.addEventListener("click", () => {
    showFeedback("Pré-visualização validada. O processamento só poderá começar quando a API de análise estiver conectada.");
  });
}

window.addEventListener("pagehide", () => {
  if (previewUrl) URL.revokeObjectURL(previewUrl);
});