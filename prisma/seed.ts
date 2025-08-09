import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

const reglesRGIE = [
  {
    domaine: "Tension TBTS",
    exigence: "Limite de tension de sécurité",
    valeur: "≤ 50 V AC ou ≤ 120 V DC lisse (TBTS), ≤ 25 V AC ou ≤ 60 V DC en zones humides",
    reference: "Chap. 2.3 + 4.1"
  },
  {
    domaine: "Protection contre contacts directs",
    exigence: "Isolation, barrières ou enveloppes",
    valeur: "IP2X minimum (IPXXB)",
    reference: "4.2.2"
  },
  {
    domaine: "Protection contre contacts indirects",
    exigence: "Mise à la terre ou double isolation",
    valeur: "DDR ≤ 30 mA si masse reliée à la terre",
    reference: "4.2.4"
  },
  {
    domaine: "Surcharge et court-circuit",
    exigence: "Protection par disjoncteur ou fusible",
    valeur: "Calibre adapté à la section du conducteur (voir tableau 4.11)",
    reference: "4.4.1"
  },
  {
    domaine: "Section minimale conducteurs cuivre",
    exigence: "Selon usage",
    valeur: "1,5 mm² (éclairage), 2,5 mm² (prises), <1,5 mm² possible en TBTS sous conditions",
    reference: "5.2.1"
  },
  {
    domaine: "Identification conducteurs",
    exigence: "Couleur normalisée",
    valeur: "Vert/jaune : terre, Bleu clair : neutre, Autre : phase",
    reference: "5.1.3"
  },
  {
    domaine: "Indice de protection IP",
    exigence: "Selon environnement",
    valeur: "IP44 minimum en extérieur, IPX4 dans douches, piscines",
    reference: "7.1, 7.2"
  },
  {
    domaine: "Liaison équipotentielle",
    exigence: "Obligatoire en locaux spéciaux",
    valeur: "Toutes masses métalliques reliées à la terre",
    reference: "5.4.2"
  },
  {
    domaine: "Locaux avec baignoire/douche",
    exigence: "Zones de volumes et matériel autorisé",
    valeur: "Matériel TBTS ou IPX4/IPX5 selon volume",
    reference: "7.1"
  },
  {
    domaine: "Piscines",
    exigence: "Distances de sécurité",
    valeur: "Volume 0 : uniquement TBTS, IPX5",
    reference: "7.2"
  },
  {
    domaine: "Contrôle initial",
    exigence: "Avant mise en service",
    valeur: "Par organisme agréé avec rapport",
    reference: "6.4"
  },
  {
    domaine: "Contrôles périodiques",
    exigence: "Fréquence",
    valeur: "Domestique : tous les 25 ans, non-domestique : 5 ans",
    reference: "6.5"
  },
  {
    domaine: "Documentation obligatoire",
    exigence: "Schéma unifilaire et plan de position",
    valeur: "À jour et disponible lors du contrôle",
    reference: "3.1.2"
  },
  {
    domaine: "Signalisation",
    exigence: "Panneaux, étiquettes circuits",
    valeur: "Obligatoire selon danger",
    reference: "9.4"
  }
]

async function main() {
  console.log('Seeding RGIE...')
  for (const r of reglesRGIE) {
    // create if not exists approximation by checking same domaine+exigence
    const exists = await prisma.regleRGIE.findFirst({
      where: { domaine: r.domaine, exigence: r.exigence }
    })
    if (!exists) {
      await prisma.regleRGIE.create({ data: r })
    } else {
      await prisma.regleRGIE.update({ where: { id: exists.id }, data: r })
    }
  }
  console.log('Seed terminé.')
}

main()
  .catch(e => { console.error(e); process.exit(1) })
  .finally(async () => { await prisma.$disconnect() })
