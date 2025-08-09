import { NextResponse } from "next/server";

const SPRINGBOOT_URL = "http://localhost:8080/api/interrupteurs";

export async function GET() {
  // Mode fallback : retourner des données de test si Spring Boot n'est pas disponible
  console.log(
    `[${new Date().toISOString()}] Tentative de connexion à: ${SPRINGBOOT_URL}`
  );

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000); // Timeout réduit à 3s

    const res = await fetch(SPRINGBOOT_URL, {
      signal: controller.signal,
      headers: {
        Accept: "application/json",
        "User-Agent": "NextJS-App",
      },
      cache: "no-store",
    });

    clearTimeout(timeoutId);
    console.log(
      `[${new Date().toISOString()}] Réponse Spring Boot - Status: ${
        res.status
      }, OK: ${res.ok}`
    );

    if (res.ok) {
      const data = await res.json();
      console.log(
        `[${new Date().toISOString()}] Données Spring Boot reçues:`,
        data
      );
      return NextResponse.json(data);
    }
  } catch (error: any) {
    console.warn(
      `[${new Date().toISOString()}] Spring Boot indisponible:`,
      error.message
    );
  }

  // Fallback : données de test
  console.log(`[${new Date().toISOString()}] Utilisation des données de test`);
  const testData = [
    {
      title: "Connexion d'une prise",
      description: "Comment connecter une prise murale standard.",
      image: "/images/prise.jpg",
      steps: [
        "Coupez l'alimentation électrique.",
        "Dénudez les fils sur une longueur de 10 mm.",
        "Branchez le fil de terre sur la borne centrale.",
        "Connectez les fils phase et neutre selon le schéma.",
      ],
      tips: [
        "Toujours vérifier la tension avec un multimètre.",
        "Utilisez un tournevis isolé pour la sécurité.",
      ],
    },
    {
      title: "Installation d'un interrupteur simple",
      description:
        "Guide pour installer un interrupteur simple pour un point lumineux.",
      image: "/images/interrupteur.jpg",
      steps: [
        "Coupez l'alimentation électrique.",
        "Connectez le fil phase à la borne L.",
        "Reliez le fil de retour lampe à la borne 1 ou 2.",
        "connecter le neutre à la borne N si bi polaire.",
        "connecter les neutres sur wago si non bi polaire.",
        "connecter toutes les terres ensembles sur wago.",
        "Vissez l'interrupteur dans le boîtier mural.",
      ],
      tips: [
        "Assurez-vous que les connexions sont bien serrées.",
        "Évitez de tordre les fils trop fortement.",
      ],
    },
  ];

  return NextResponse.json(testData);
}

export async function POST(request: Request) {
  try {
    console.log(
      `[${new Date().toISOString()}] Tentative POST vers: ${SPRINGBOOT_URL}`
    );

    let body;
    try {
      body = await request.json();
    } catch (e) {
      throw new Error("Corps de requête JSON invalide");
    }

    console.log("Données à envoyer:", body);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    const res = await fetch(SPRINGBOOT_URL, {
      method: "POST",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
      cache: "no-store",
    });

    clearTimeout(timeoutId);

    console.log(
      `[${new Date().toISOString()}] Réponse Spring Boot POST - Status: ${
        res.status
      }, OK: ${res.ok}`
    );

    if (!res.ok) {
      let errorText;
      try {
        errorText = await res.text();
      } catch (e) {
        errorText = `Impossible de lire la réponse d'erreur: ${e}`;
      }
      console.error(`Erreur Spring Boot POST:`, errorText);
      throw new Error(`Spring Boot Error ${res.status}: ${errorText}`);
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error: any) {
    console.error(`[${new Date().toISOString()}] Erreur complète POST:`, {
      message: error.message,
      name: error.name,
      stack: error.stack,
    });

    if (error.name === "AbortError") {
      return NextResponse.json(
        {
          error: "Timeout: Spring Boot ne répond pas",
          url: SPRINGBOOT_URL,
          timestamp: new Date().toISOString(),
        },
        { status: 504 }
      );
    }

    if (error.message.includes("fetch")) {
      return NextResponse.json(
        {
          error: "Impossible de se connecter à Spring Boot",
          details: error.message,
          url: SPRINGBOOT_URL,
          timestamp: new Date().toISOString(),
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      {
        error: error.message || "Erreur interne du serveur",
        url: SPRINGBOOT_URL,
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
