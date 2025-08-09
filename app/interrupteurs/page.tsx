"use client";

import { useEffect, useState } from "react";

type Connection = {
  title: string;
  description: string;
  image: string;
  steps: string[];
  tips: string[];
};

export default function InterrupteursPage() {
  const [connections, setConnections] = useState<Connection[]>([]);
  const [newTitle, setNewTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchConnections = async () => {
      try {
        setLoading(true);
        const res = await fetch("/api/interrupteurs");
        if (!res.ok) {
          throw new Error(`Erreur ${res.status}: ${res.statusText}`);
        }
        const data = await res.json();
        setConnections(data);
        setError(null);
      } catch (err: any) {
        setError(err.message);
        console.error("Erreur lors du chargement:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchConnections();
  }, []);

  const addConnection = async () => {
    if (!newTitle.trim()) {
      alert("Veuillez entrer un titre");
      return;
    }

    try {
      const newConnection: Connection = {
        title: newTitle,
        description: "Nouvelle connexion ajoutée via Next.js",
        image: "/images/default.jpg",
        steps: ["Étape 1: À définir"],
        tips: ["Conseil: À définir"],
      };

      const res = await fetch("/api/interrupteurs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newConnection),
      });

      if (!res.ok) {
        throw new Error(`Erreur ${res.status}: ${res.statusText}`);
      }

      const saved = await res.json();
      setConnections((prev) => [...prev, saved]);
      setNewTitle("");
    } catch (err: any) {
      console.error("Erreur lors de l'ajout:", err);
      alert(`Erreur: ${err.message}`);
    }
  };

  if (loading) {
    return (
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-4">Connexions Électriques</h1>
        <p>Chargement...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-4">Connexions Électriques</h1>
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          <p className="font-bold">Erreur de chargement:</p>
          <p>{error}</p>
          <p className="text-sm mt-2">Utilisation des données de test...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Guide des Connexions Électriques
      </h1>

      {/* Liste des connexions */}
      <div className="grid gap-6 mb-8">
        {connections.map((connection, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-lg shadow-sm p-6"
          >
            <h2 className="text-xl font-semibold mb-2 text-gray-800">
              {connection.title}
            </h2>
            <p className="text-gray-600 mb-4">{connection.description}</p>

            {connection.steps && connection.steps.length > 0 && (
              <div className="mb-4">
                <h3 className="font-medium text-gray-700 mb-2">Étapes :</h3>
                <ol className="list-decimal list-inside space-y-1 text-sm text-gray-600">
                  {connection.steps.map((step, stepIndex) => (
                    <li key={stepIndex}>{step}</li>
                  ))}
                </ol>
              </div>
            )}

            {connection.tips && connection.tips.length > 0 && (
              <div>
                <h3 className="font-medium text-gray-700 mb-2">Conseils :</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                  {connection.tips.map((tip, tipIndex) => (
                    <li key={tipIndex}>{tip}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Formulaire d'ajout */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          Ajouter une nouvelle connexion
        </h2>
        <div className="flex gap-3">
          <input
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Nom de la nouvelle connexion"
            className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            onKeyPress={(e) => e.key === "Enter" && addConnection()}
          />
          <button
            onClick={addConnection}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded transition-colors"
          >
            Ajouter
          </button>
        </div>
      </div>
    </div>
  );
}
