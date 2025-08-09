# Guide Électrique RGIE - Next.js

Une application web moderne pour consulter et gérer les guides de connexions électriques selon le règlement RGIE (Règlement Général sur les Installations Électriques).

## 🚀 Fonctionnalités

- **Guide des connexions électriques** : Instructions détaillées pour prises et interrupteurs
- **Interface utilisateur moderne** : Interface clean et responsive avec Tailwind CSS
- **API REST** : Endpoints pour gérer les connexions et règles
- **Intégration Spring Boot** : Backend optionnel avec fallback sur données de test
- **Architecture App Router** : Utilise Next.js 13+ avec App Router

## 📁 Structure du projet

```
app/
├── page.tsx                    # 🏠 Page d'accueil avec navigation
├── layout.tsx                  # Layout principal de l'application
├── interrupteurs/
│   └── page.tsx               # 📱 Interface pour les connexions électriques
├── regles/
│   └── page.tsx               # 📋 Interface pour les règles RGIE
└── api/
    ├── interrupteurs/
    │   └── route.ts           # 🔌 API des connexions électriques
    └── regles/
        └── route.ts           # 📝 API des règles
```

## 🛠️ Installation

1. **Cloner le repository**

```bash
git clone https://github.com/Christophe72/rgie-nextjs.git
cd rgie-nextjs
```

2. **Installer les dépendances**

```bash
npm install
```

3. **Démarrer le serveur de développement**

```bash
npm run dev
```

4. **Ouvrir dans le navigateur**

```
http://localhost:3000
```

## 🌐 Pages disponibles

| URL              | Description                      |
| ---------------- | -------------------------------- |
| `/`              | Page d'accueil avec navigation   |
| `/interrupteurs` | Guide des connexions électriques |
| `/regles`        | Règles et réglementations RGIE   |

## 🔌 API Endpoints

| Endpoint             | Méthode | Description                     |
| -------------------- | ------- | ------------------------------- |
| `/api/interrupteurs` | GET     | Récupérer toutes les connexions |
| `/api/interrupteurs` | POST    | Ajouter une nouvelle connexion  |
| `/api/regles`        | GET     | Récupérer toutes les règles     |
| `/api/regles/[id]`   | GET     | Récupérer une règle spécifique  |

## 🔧 Backend Spring Boot (Optionnel)

L'application peut se connecter à un backend Spring Boot sur `http://localhost:8080`. Si le backend n'est pas disponible, l'application utilise automatiquement des données de test.

### Configuration du backend Spring Boot

Le contrôleur attendu :

```java
@RestController
@RequestMapping("/api/interrupteurs")
@CrossOrigin(origins = "*")
public class ConnectionController {

    @GetMapping
    public List<Connection> getAllConnections() {
        // Votre logique ici
    }

    @PostMapping
    public Connection addConnection(@RequestBody Connection connection) {
        // Votre logique ici
    }
}
```

## 📊 Données de test

L'application inclut des données de test pour :

- **Connexion d'une prise** : Guide complet avec étapes et conseils
- **Installation d'un interrupteur simple** : Instructions détaillées

## 🎨 Technologies utilisées

- **Next.js 14** - Framework React
- **TypeScript** - Typage statique
- **Tailwind CSS** - Framework CSS utilitaire
- **App Router** - Nouveau système de routage Next.js
- **Spring Boot** - Backend optionnel (Java)

## 🚀 Déploiement

### Vercel (Recommandé)

```bash
npm run build
```

### Autres plateformes

```bash
npm run build
npm start
```

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📝 License

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 👨‍💻 Auteur

**Christophe72** - [GitHub](https://github.com/Christophe72)

## 🐛 Rapporter un bug

Si vous trouvez un bug, merci de créer une issue avec :

- Description du problème
- Étapes pour reproduire
- Comportement attendu vs observé
- Screenshots si applicable
