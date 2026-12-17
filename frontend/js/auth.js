document.querySelectorAll("[data-auth-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const feedback = form.querySelector(".form-feedback");
    if (!(feedback instanceof HTMLElement)) return;
    feedback.classList.remove("is-error");
    feedback.textContent = "A interface está pronta, mas o backend de autenticação ainda não foi conectado. Nenhum dado foi enviado.";
  });
});