import React from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        {/* En-tête ou barre de navigation ici */}
        {children}
        {/* Pied de page ici */}
      </body>
    </html>
  );
}
