# Code Crush ♥
[Essayer la V6](https://benjsei.github.io/code-crush/versions/v6/) · [Voir les 12 profils illustrés](docs/profils.md) · [Comparer les versions](https://benjsei.github.io/code-crush/versions/)

**Qu’est-ce qui me plaît encore dans le développement avec l’IA, et quel travail ai-je envie d’essayer ensuite ?** Code Crush aide un développeur à répondre à cette question en partant de situations vécues. Le résultat sert aussi de support à un entretien de développement professionnel, si la personne souhaite le partager.

## Ce que la personne obtient aujourd’hui

En 28 questions, elle découvre un persona illustré, les moments qu’elle aime avant et avec l’IA, un plaisir à préserver et une expérience nouvelle à tenter. Trois dimensions donnent du relief au bilan :

| Dimension | Exemple |
| --- | --- |
| Le geste qui plaît | Organiser les modules selon le métier en DDD, isoler un ViewModel ou faire émerger une exception en EventStorming. |
| Le sujet qui attire | Réduire les ressources consommées (Green IT), le coût par dossier (FinOps), ou clarifier les droits d’approbation (SSI). Plusieurs profils peuvent aimer le même chantier. |
| Le parcours à essayer | Animer une guilde, accompagner une équipe, aller vers le produit, la chefferie de projet, la data, l’architecture ou l’évaluation de systèmes IA. Chaque piste choisie débouche sur une expérience concrète. |

Pour un manager, la conversation commence par **« Qu’as-tu envie d’essayer, et quelle occasion pouvons-nous te donner ? »** Le portrait exprime des préférences déclarées. Une évaluation de compétences ou de performance demanderait d’autres preuves.

<details><summary>Parcourir les 12 personas illustrés</summary>

| Profil | Ce qui plaît | Avec l’IA |
| --- | --- | --- |
| <img src="docs/personas/prof.webp" width="44" alt=""> **Le Prof** | Le déclic chez un collègue | Faire préparer le cas par l’IA et garder le moment de transmission. |
| <img src="docs/personas/machine.webp" width="44" alt=""> **La Machine** | La corvée qui disparaît | Construire un outil sur mesure avec la personne qui s’en sert. |
| <img src="docs/personas/chef-orchestre.webp" width="44" alt=""> **Le Chef d’orchestre** | Une décision collective | Faire préparer deux prototypes et animer leur confrontation. |
| <img src="docs/personas/detective.webp" width="44" alt=""> **Le Détective** | La cause enfin comprise | Déléguer la collecte des indices et choisir son hypothèse. |
| <img src="docs/personas/plume.webp" width="44" alt=""> **La Plume** | Le code qui se lit naturellement | Garder une règle à simplifier ou façonner le geste d’une interface. |
| <img src="docs/personas/crash-testeur.webp" width="44" alt=""> **Le Crash-testeur** | Le cas limite oublié | Faire générer les données et inventer le scénario de rejeu. |
| <img src="docs/personas/pilote-essai.webp" width="44" alt=""> **Le Pilote d’essai** | Le premier essai réel | Ressortir une idée du tiroir et observer sa première utilisation. |
| <img src="docs/personas/ethnologue.webp" width="44" alt=""> **L’Ethnologue** | Le détour de l’utilisateur | Transformer le raccourci observé en prototype avec la personne. |
| <img src="docs/personas/decodeur.webp" width="44" alt=""> **Le Décodeur** | L’exception qui éclaire la règle | Tester les mots du métier dans une simulation de cas concrets. |
| <img src="docs/personas/architecte.webp" width="44" alt=""> **L’Architecte** | La bonne frontière dans le code | Comparer deux découpages DDD sur la prochaine évolution. |
| <img src="docs/personas/tete-chercheuse.webp" width="44" alt=""> **La Tête chercheuse** | La découverte qui surprend | Mettre deux modèles à l’épreuve sur le même cas. |
| <img src="docs/personas/mecano.webp" width="44" alt=""> **Le Mécano** | Le mécanisme sous le capot | Faire isoler le cas minimal puis suivre l’exécution soi-même. |

</details>

## Pourquoi financer la prochaine étape ?

Le prototype public est jouable, individuel et sans base de réponses centralisée. **La décision proposée est de financer un pilote volontaire.** Vérifier d’abord trois choses : les personnes se reconnaissent-elles dans les scènes ? Repartent-elles avec une piste qu’elles ont envie d’essayer ? Quelques semaines après, ont-elles pu la tester ? Ces résultats guideront le prochain investissement.

Si le pilote confirme l’intérêt, étudier un espace d’enquêtes avec stockage, campagnes et tableaux de bord agrégés pour repérer les envies d’apprentissage d’un collectif. Définir au préalable la finalité, le volontariat, la confidentialité, les accès et les règles d’agrégation.

[Guide des profils et du barème](docs/profils.md) · [Historique des éditions jouables](https://benjsei.github.io/code-crush/versions/)

## Tests automatiques

[Exécutions GitHub Actions](https://github.com/benjsei/code-crush/actions/workflows/tests.yml) · [Jeux de réponses](tests/portraits.json) · [Tests du questionnaire](tests/code-crush.test.cjs)

Avec Node.js 24, lancer `node --test tests/*.test.cjs`. La suite charge le questionnaire courant depuis `index.html`. Pour chaque nouvelle règle ou nouveau profil, modifier dans la même proposition le code, les réponses représentatives et le résultat attendu. Le workflow lance la suite sur les push et les pull requests, et peut être relancé manuellement.
