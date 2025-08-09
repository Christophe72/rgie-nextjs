export default function Page() {
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-4xl font-bold mb-8 text-gray-800">
        Guide Électrique RGIE
      </h1>

      <div className="grid gap-6 max-w-2xl">
        <Link
          href="/interrupteurs"
          className="block p-6 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors"
        >
          <h2 className="text-xl font-semibold text-blue-900 mb-2">
            📌 Connexions Électriques
          </h2>
          <p className="text-blue-700">
            Guide des connexions pour prises et interrupteurs
          </p>
        </Link>

        <Link
          href="/regles"
          className="block p-6 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors"
        >
          <h2 className="text-xl font-semibold text-green-900 mb-2">
            📋 Règles RGIE
          </h2>
          <p className="text-green-700">
            Règles et réglementations électriques
          </p>
        </Link>

        <div className="mt-8 p-4 bg-gray-50 rounded-lg">
          <h3 className="font-semibold text-gray-700 mb-2">
            APIs disponibles :
          </h3>
          <ul className="space-y-1 text-sm text-gray-600">
            <li>
              •{" "}
              <Link
                href="/api/interrupteurs"
                className="text-blue-600 hover:underline"
              >
                API Interrupteurs
              </Link>
            </li>
            <li>
              •{" "}
              <Link
                href="/api/regles"
                className="text-blue-600 hover:underline"
              >
                API Règles
              </Link>
            </li>
            <li>
              •{" "}
              <Link
                href="/api/regles/1"
                className="text-blue-600 hover:underline"
              >
                API Règle 1
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}
import Link from "next/link";
