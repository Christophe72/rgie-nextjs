-- CreateTable
CREATE TABLE "RegleRGIE" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "domaine" TEXT NOT NULL,
    "exigence" TEXT NOT NULL,
    "valeur" TEXT NOT NULL,
    "reference" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
