// src/pages/api/contact.js

export async function POST({ request }) {
  console.log("🔔 [contact] POST reçu sur /api/contact");

  // 1) Lire le formData venant du formulaire
  const formData = await request.formData();
  console.log("📥 [contact] formData brut :", Object.fromEntries(formData.entries()));

  // 2) Extraire et nettoyer les champs
  const firstname = (formData.get("firstname") || "").toString().trim();
  const lastname = (formData.get("lastname") || "").toString().trim();
  const company = (formData.get("company") || "").toString().trim();
  const email = (formData.get("email") || "").toString().trim();
  const phone = (formData.get("phone") || "").toString().trim();
  const requestType = (formData.get("request_type") || "").toString().trim();
  const message = (formData.get("message") || "").toString().trim();
  const websiteHp = (formData.get("website") || "").toString().trim(); // honeypot

  const contactData = {
    firstname,
    lastname,
    company,
    email,
    phone,
    requestType,
    message,
    websiteHp,
  };

  console.log("🧾 [contact] Données normalisées :", contactData);

  // 3) Honeypot anti-spam
  if (websiteHp) {
    console.log("🕷 [contact] Honeypot rempli → spam probable, on répond ok mais on ne traite pas.");
    return new Response(JSON.stringify({ ok: true, spam: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  // 4) Validation simple
  const errors = [];

  if (!firstname) errors.push("firstname manquant");
  if (!lastname) errors.push("lastname manquant");
  if (!company) errors.push("company manquant");
  if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) errors.push("email invalide");
  if (!phone) errors.push("phone manquant");
  if (!requestType) errors.push("request_type manquant");
  if (!message || message.length < 5) errors.push("message trop court");

  if (errors.length > 0) {
    console.log("⛔ [contact] Erreurs de validation :", errors);
    return new Response(JSON.stringify({ ok: false, errors }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  // 5) Succès logique (pour l'instant sans email)
  console.log("✅ [contact] Données valides. Réponse JSON ok:true (email à ajouter plus tard)");

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

// Si quelqu'un fait GET sur /api/contact
export function GET() {
  console.log("ℹ️ [contact] GET sur /api/contact → méthode non autorisée");
  return new Response("Utilisez POST pour le formulaire.", {
    status: 405,
    headers: { "Content-Type": "text/plain" },
  });
}
