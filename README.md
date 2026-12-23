# Code Crush ♥
[Ouvrir le questionnaire](https://benjsei.github.io/code-crush/) · [Comparer les éditions jouables](https://benjsei.github.io/code-crush/versions/)

## Intention produit
Donner aux personnes qui développent un instantané de ce qui leur plaît dans le travail. Le persona illustré ouvre la conversation. La question décisive vient ensuite : **« Si je délègue une partie de ce travail à l’IA, quel moment ai-je envie de garder, et comment puis-je le retrouver ? »**

Le lecteur doit pouvoir repartir avec un plaisir nommé dans ses mots, une friction possible, une expérience à tenter sur un vrai sujet et une direction à explorer. Les surnoms restent ludiques et révisables. La reconnaissance par les collègues, l’envie personnelle et la compétence sont trois notions distinctes. Le prototype sert à tester le rendu et la compréhension individuelle, sans consolidation des réponses.

## Parcours et règles actuelles
- 25 questions. Sept scènes avant l’IA et sept avec l’IA alimentent deux radars. Chaque scène propose six moments associés à deux thèmes chacun. Chaque thème apparaît une fois par question. Les réponses neutres ne donnent aucun point. La période avant l’IA peut être passée.
- Les questions 15 à 17 distinguent les sollicitations réelles des collègues et celles que la personne aimerait recevoir. Les questions 18 à 20 portent sur la délégation, le plaisir à préserver et les freins. Les trois suivantes explorent l’orientation. Les deux dernières confrontent temps réellement libéré et demi-journée idéale.
- Le surnom vient du radar actuel. Il faut au moins quatre scènes retenues et trois mentions du thème de tête. Deux thèmes de tête à égalité donnent un duo illustré. Des résultats plus dispersés ou trop peu de scènes donnent le Caméléon. Zéro scène retenue donne le Joker.
- Douze thèmes : expertise technique (Mécano), diagnostic (Détective), craft (Plume), rigueur (Crash-testeur), automatisation (Machine), livraison (Pilote d’essai), usages (Ethnologue), métier (Décodeur), architecture (Architecte), veille (Tête chercheuse), transmission (Prof), décisions collectives (Chef d’orchestre).
- En V4, après la carte « Tu es… », le choix explicite de la question 19 prime sur le surnom pour proposer un essai. À défaut, un thème dominant qualifié peut suggérer une piste. Dans les autres cas, le bilan propose une expérience ouverte. La friction déclarée est citée séparément de la perte hypothétique. Deux choix d’orientation concordants sur trois priment sur la direction associée à l’expérience.
- Les radars et les scènes choisies permettent de comprendre d’où vient le portrait. Les écarts entre périodes se lisent avec le nombre de réponses. Le barème est exploratoire et ne mesure ni niveau technique, ni personnalité stable, ni aptitude à un métier.

## Tester une édition
Ouvrir « Exemple » pour consulter un résultat fictif. Pour tester la pertinence, répondre avec une situation vécue, puis demander : « Est-ce que le surnom te ressemble ? Quel moment crains-tu de perdre ? Est-ce que tu aurais envie d’essayer la piste proposée ? » Vérifier aussi un duo, l’absence d’expérience avant l’IA et les réponses sans préférence.

## V5 · Retrouver et découvrir

La V5 conserve les 25 questions et le calcul des personas pour comparer les bilans à réponses identiques. Le premier essai part du plaisir explicitement choisi (question 19) ; le second explore un plaisir voisin du profil actuel. Les duos reçoivent une découverte pour chaque facette. Le Joker et le Caméléon reçoivent une invitation ouverte. Les conseils sont des expériences à essayer, sans prédiction individuelle. Le mode Exemple permet de simuler les douze profils en changeant les scènes actuelles et le plaisir déclaré du personnage fictif.

Les inspirations vidéo sont consultables depuis le bilan. IA Pau nourrit la correction des conditions de génération. Benjamin Code inspire les idées oubliées et la gestion de l’attention. Maggie Appleton explore le logiciel sur mesure et le prototypage manipulable, Shreya Shankar l’enquête sur les erreurs, Daniel Shiffman la création collective et Andrej Karpathy l’expérimentation autour des tokens. Les activités proposées par Code Crush sont des extrapolations éditoriales.

## Éditions conservées

- [V5 · Deux façons de kiffer](https://benjsei.github.io/code-crush/versions/v5/) — Un plaisir familier et une découverte par profil.
- [V4 · Le plaisir à garder](https://benjsei.github.io/code-crush/versions/v4/) — Après le persona, découvre ce qui pourrait te manquer et une expérience à tenter avec l’IA.
- [V3 · Les mascottes par profil](https://benjsei.github.io/code-crush/versions/v3/) — Retrouve les douze illustrations, les duos et le bilan avec les radars.
- [V2 · La révélation « Tu es… »](https://benjsei.github.io/code-crush/versions/v2/) — Le surnom passe au premier plan avec une mascotte commune.
- [V1 · Les premiers personas](https://benjsei.github.io/code-crush/versions/v1/) — Le questionnaire à 25 questions, ses deux radars et ses premiers surnoms.

## Publication et retour à une version
Le site est statique. GitHub Pages sert la racine de `main`. Le questionnaire et ses illustrations sont intégrés dans `index.html`. La galerie est dans `versions/index.html`. Chaque édition porte un numéro et possède sa copie autonome dans `versions/vN/index.html`.

À chaque évolution publiée : relire cette spécification, faire évoluer le bilan ou le parcours, tester les profils et les cas limites concernés, créer un **nouveau dossier d’édition** et mettre à jour ensemble la racine, la galerie et ce README. Conserver les dossiers déjà publiés tels quels. Vérifier les liens publics après le déploiement. Pour remettre une ancienne édition à l’accueil, recopier son HTML dans l’index racine dans un nouveau commit et documenter le changement. Les liens permanents et l’historique Git restent disponibles.
