// /public/scripts/contact-form.js

console.log("contact-form.js chargé");

document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM prêt dans contact-form.js");

  const form = document.querySelector("form[aria-label='Formulaire de contact']");
  if (!form) {
    console.warn("Formulaire de contact non trouvé");
    return;
  }
  console.log("Formulaire détecté:", form);

  const noteEl = form.querySelector(".form-note");
  if (!noteEl) {
    console.warn("Élément .form-note non trouvé dans le formulaire");
  } else {
    console.log("Élément .form-note détecté:", noteEl);
  }

  // Bloco de sucesso fora do form
  const successBox = document.querySelector(".form-success");
  if (!successBox) {
    console.warn("Bloc .form-success non trouvé");
  } else {
    console.log("Bloc .form-success détecté:", successBox);
  }

  // Texto padrão da nota
  const defaultNoteText = "* Champs obligatoires";
  if (noteEl) {
    noteEl.textContent = defaultNoteText;
    noteEl.classList.remove("form-note--success");
  }

  // Handler de submit com fetch
  form.addEventListener("submit", async (e) => {
    console.log("📝 [contact-form] Submit détecté");
    e.preventDefault(); // vamos sempre controlar o envio

    // 1) Validação HTML5
    if (!form.checkValidity()) {
      console.log("⛔ [contact-form] Formulaire invalide → blocage & reportValidity()");
      form.reportValidity();
      return;
    }
    console.log("✅ [contact-form] Formulaire valide côté client");

    // 2) Preparar UI (mensagem + desativar botão)
    const submitBtn = form.querySelector("button[type='submit']");
    if (submitBtn) {
      console.log("🔒 [contact-form] Désactivation du bouton de submit pendant l'envoi");
      submitBtn.disabled = true;
    }
    if (noteEl) {
      noteEl.textContent = "Envoi en cours…";
      noteEl.classList.remove("form-note--success");
    }

    // 3) Construir FormData
    const formData = new FormData(form);
    console.log("📦 [contact-form] FormData construit :", Object.fromEntries(formData.entries()));

    const action = form.getAttribute("action") || "/api/contact";
    const method = (form.getAttribute("method") || "POST").toUpperCase();
    console.log(`🌐 [contact-form] Envoi via fetch → ${method} ${action}`);

    try {
      const response = await fetch(action, {
        method,
        body: formData,
      });
      console.log("📡 [contact-form] Réponse reçue du backend, status:", response.status);

      let data = null;
      try {
        data = await response.json();
        console.log("📨 [contact-form] JSON décodé depuis la réponse:", data);
      } catch (err) {
        console.warn("⚠️ [contact-form] Impossible de décoder le JSON de la réponse:", err);
      }

      // 4) Se backend respondeu com erro (HTTP ou JSON)
      if (!response.ok || !data || data.ok !== true) {
        console.log("⛔ [contact-form] Erreur côté backend ou données invalides dans la réponse");

        if (noteEl) {
          noteEl.textContent = "Une erreur est survenue lors de l’envoi. Merci de réessayer plus tard.";
          noteEl.classList.remove("form-note--success");
        }

        if (submitBtn) {
          console.log("🔓 [contact-form] Réactivation du bouton de submit (erreur backend)");
          submitBtn.disabled = false;
        }

        // Logs adicionais de detalhe
        if (data && data.errors) {
          console.log("🧩 [contact-form] Détails des erreurs renvoyées par l'API:", data.errors);
        }

        return;
      }

      // 5) Sucesso → esconder formulário e mostrar caixa de sucesso
      console.log("🎉 [contact-form] Envoi réussi, affichage du message de confirmation");

      if (form) {
        form.classList.add("is-hidden");
      }
      if (successBox) {
        successBox.classList.remove("is-hidden");
      }
      if (noteEl) {
        noteEl.textContent = "";
      }
    } catch (err) {
      console.error("💥 [contact-form] Erreur réseau ou fetch:", err);

      if (noteEl) {
        noteEl.textContent = "Une erreur réseau est survenue lors de l’envoi. Merci de réessayer plus tard.";
        noteEl.classList.remove("form-note--success");
      }

      if (submitBtn) {
        console.log("🔓 [contact-form] Réactivation du bouton de submit (erreur réseau)");
        submitBtn.disabled = false;
      }
    }
  });
  // Bouton "Envoyer un autre message"
  const againBtn = document.querySelector(".form-success__again");
  if (againBtn) {
    console.log("🔁 Bouton 'Envoyer un autre message' détecté");

    againBtn.addEventListener("click", () => {
      console.log("🔁 Clic → réafficher le formulaire et réinitialiser");

      // esconder a mensagem de sucesso
      successBox.classList.add("is-hidden");

      // limpar e mostrar o formulário novamente
      form.reset();
      form.classList.remove("is-hidden");

      // restaurar o texto da nota
      if (noteEl) {
        noteEl.textContent = defaultNoteText;
        noteEl.classList.remove("form-note--success");
      }

      // reativar o botão de submit
      const submitBtn = form.querySelector("button[type='submit']");
      if (submitBtn) submitBtn.disabled = false;
    });
  }
});
