# Code Crush · Plan produit et protocole d’étude CC8.1

**Question de départ.** Quand l’IA prend une partie du geste de développement, qu’a-t-on envie de garder, qu’est-on curieux de découvrir et quelle occasion l’organisation peut-elle offrir ? Le premier bénéficiaire est le développeur, y compris celui qui utilise peu l’IA ou qui se sent inquiet. Il reçoit son bilan même s’il garde toutes ses réponses pour lui.

## Plan de réalisation et décisions

| Étape | Livrable ou action | Critère pour avancer |
| --- | --- | --- |
| 1 · Capitaliser | Garder les éditions V1 à V7 jouables, les 12 profils, les duos, les exemples techniques et les pistes métier. | Vérifier les tests de portraits, de carrière et de rendu sur la version courante. |
| 2 · Simplifier | V8 : 13 choix, une carte modifiable et une expérience. Le bilan approfondi reste disponible sur demande. | Un développeur comprend le résultat sans explication du coach. |
| 3 · Préparer la recherche | Instrument daté, dictionnaire de six variables, export individuel volontaire, agrégateur local, trame d’invitation et de suivi. | Vérifier que les fichiers du pilote correspondent à la même version. |
| 4 · Prétester | Porteur produit et animateur : recruter environ 8 à 12 volontaires, profils techniques et usages IA variés. Faire penser à voix haute, chronométrer, relever les incompréhensions et abandons. | Priorité : les personnes expliquent leur choix par une envie personnelle. Réviser tout item régulièrement interprété comme une évaluation ; figer ensuite une version identifiée. |
| 5 · Pilote en équipes | Sponsor, équipes volontaires et analyste : proposer un essai réel, recueillir le bilan initial et reprendre contact à J+30 avec accord. | Revue des non-réponses et de l’utilité des pistes. Décision documentée de poursuivre, réviser ou arrêter. |
| 6 · Campagne et restitution | Après accord interne : inviter la population éligible, publier d’abord une restitution interne, puis envisager une publication externe avec méthode, limites et enseignements. | Canal approuvé, effectifs vérifiés, qualité suffisante et validation des communications par l’organisation. |

Les étapes 1 à 3 sont livrées dans le dépôt. Les étapes 4 à 6 nécessitent des participants, une responsabilité interne identifiée et des décisions du sponsor.

## Pourquoi ces choix

Moving Motivators inspire la succession « ce qui compte pour moi → effet vécu du changement ». DevQuiz inspire les options en scènes et le résultat immédiat. Working Genius nourrit la distinction entre reconnaissance et énergie. Fuel50 inspire le passage d’un rôle possible à une mission à essayer. MuchSkills et Whoz éclairent la piste future de composition d’équipe. Les questionnaires, leurs illustrations et les barèmes de ces produits ne sont pas repris. Les vidéos listées dans le README nourrissent les expériences proposées. La recherche Microsoft *The SPACE of AI* fournit un point de comparaison méthodologique sur les dimensions humaines et les entretiens.

## Avant la campagne

- **Population cible** : développeuses et développeurs en activité sur le périmètre défini avec le sponsor. Inclure les non-utilisateurs d’IA. Fixer la date, les métiers et entités éligibles, le nombre de personnes effectivement invitées et les canaux. L’hypothèse d’environ 3 000 personnes accessibles est un ordre de grandeur à confirmer.
- **Invitation** : « Comment évolue ton plaisir de développer avec l’IA ? Essaie Code Crush et garde ta carte personnelle. Si tu le souhaites, contribue à notre étude via [canal interne]. Les résultats seront restitués sous forme agrégée le [date]. » Compléter le nom du responsable, les destinataires, la conservation et le contact dans l’invitation officielle.
- **Collecte** : pendant le prototype, aucun envoi automatique. Le participant peut copier six réponses codées depuis le résultat. Utiliser uniquement un dispositif interne autorisé, séparé du site public et des managers. Organiser la prévention des doubles participations à la collecte ; deux combinaisons de réponses identiques peuvent correspondre à deux personnes. Ne jamais déposer d’exports individuels dans GitHub.
- **Instrument** : voir [le dictionnaire exact](../etude/codage.json). Une question sur l’usage récent ; une sur le plaisir à garder ; une sur le changement ressenti ; une sur l’inquiétude ; une sur la délégation préférée dans une scène d’incident ; une sur l’envie de continuer à développer. Le choix « je manque de recul » est prévu. Les sept scènes du radar servent au portrait individuel. Une forte inquiétude et une forte envie de continuer peuvent coexister.

## Analyse annoncée avant collecte

1. Publier invités, répondants valides, période et taux de participation. Documenter les exclusions et les réponses ouvertes (« passer », « sans comparaison »). Si la campagne relève du volontariat ouvert, préciser quand le dénominateur est inconnu.
2. **Indicateur principal** : distribution du changement d’occasions de vivre le plaisir choisi. Pour les pourcentages directionnels, base = réponses 0 à 4 à « change » chez les utilisateurs récents (usage 1 à 3) ayant indiqué un plaisir (pleasure ≥ 0). Donner séparément les effectifs hors base, dont les réponses variables et sans recul.
3. **Indicateurs secondaires** : répartitions d’usage, inquiétude, envie de continuer et répartition préférée des tâches. Présenter les effectifs avec chaque pourcentage. Une préférence déclarée pour continuer à développer ne mesure ni un départ effectif ni la fidélité à un employeur. Décrire les associations éventuelles comme exploratoires. Les modes d’usage reflètent aussi les outils disponibles et les tâches confiées.
4. **Terrain qualitatif** : comparer entretiens de personnes enthousiastes, inquiètes, peu utilisatrices et expérimentées. Demander un épisode précis et chercher aussi les cas qui contredisent la tendance majoritaire. Obtenir l’accord avant d’utiliser un verbatim.
5. **Suivi J+30 séparé** : « As-tu eu l’occasion d’essayer la piste ? Oui / non / pas encore. Si oui : quel moment as-tu voulu refaire ? Si non : qu’est-ce qui a manqué (temps, appui, occasion, envie, autre) ? » Rapporter le taux de suivi et le nombre ayant essayé parmi ceux qui répondent. Distinguer une piste peu attractive d’une occasion jamais offerte.
6. **Précautions de publication** : définir avec les responsables internes un seuil minimal d’effectif par cellule, regrouper ou masquer les petits groupes, éviter les citations réidentifiantes. Documenter biais de volontariat, de mémoire, d’accès aux outils et de non-réponse. Une grande DSI décrit son terrain ; une tendance de marché demande une réplication sur d’autres organisations.

## Exploitation et communication

Sur un poste autorisé, réunir les exports CC8.1 dans un tableau JSON privé et exécuter `node scripts/bilan-etude.cjs reponses.json`. Le script contrôle le format, fournit les distributions et la base de l’indicateur principal. Le nombre d’invités, les contrôles de participation et le suivi J+30 proviennent du dispositif de campagne.

**Trame de restitution** : 1. Qui a répondu et comment ; 2. Quels plaisirs gagnent ou perdent de la place ; 3. Ce que les personnes inquiètes souhaitent garder en main ; 4. Expériences réellement tentées et obstacles ; 5. Actions prises par les équipes ; 6. Limites et prochaine réplication. Pour la marque employeur, privilégier les actions vérifiables et donner la parole aux développeurs volontaires. Prévoir une relecture méthode et communication avant diffusion externe.

Le simulateur entre managers reste une piste ultérieure, à tester sur des équipes fictives. Les réponses d’étude individuelle ne sont pas une base nominative de staffing.
