# Historique des versions — Forge des Héros

Chaque version correspond à un commit Git dont le message commence par son numéro. Pour revenir en arrière, voir la section en bas.

## 1.18.1 — 18 décembre 2026
- Forme sauvage : les **PV temporaires sont modifiables pour chaque forme connue** (règle de table). La valeur choisie est appliquée à la transformation et affichée sur la fiche de la bête ; le bouton ↺ revient à la règle normale (niveau du druide, ou 3 × niveau pour le Cercle de la Lune).

## 1.18.0 — 18 décembre 2026
- **Effets des objets magiques** : l'app lit la description des objets et applique leurs bonus quand ils sont actifs (harmonisés s'il le faut, et en main pour une arme ou un bâton) : attaque des sorts, DD des sorts, CA et sauvegardes d'un bâton tenu, résistances.
- **La source est toujours affichée** : « Attaque de sort +5 — dont +2 Bâton des forêts », note de CA, et un panneau « Objets magiques » (onglets Actions et Sorts, mode Combat) qui liste chaque objet, ses bonus, et s'il est actif ou ce qu'il lui manque (« à harmoniser », « à prendre en main »).
- **Charges et sorts d'objets** : jauge de charges (dépenser / rendre), sorts lançables grâce à l'objet avec leur coût (ex. Bâton des forêts : Peau d'écorce 2, Mur d'épines 6…) et bouton Lancer qui dépense les charges ; recharge à l'aube appliquée au repos long (ex. 1d6).
- Les bâtons magiques se manient comme un bâton de combat (bonus au toucher et aux dégâts compris). Bouton ✦ d'harmonisation directement sur la ligne des armes magiques.

## 1.17.4 — 18 décembre 2026
- **Connexion toujours possible** : si le mode invité ne démarre pas (trop de tentatives, réseau), le formulaire de connexion au compte reste affiché au lieu du message « connexion pas disponible ». Une connexion réussie remet l'app en ligne sans la recharger.
- Si le serveur est injoignable, Compte et réglages affiche la vraie raison et un bouton « Réessayer la connexion ».

## 1.17.3 — 18 décembre 2026
- Connexion : en cas de mot de passe refusé, l'app rappelle d'utiliser « Continuer avec Google » si le compte a été créé ainsi, ou « Mot de passe oublié ».

## 1.17.2 — 18 décembre 2026
- **Fiches absentes d'un appareil** : une fiche qui n'était jamais arrivée dans le compte (envoi échoué) est maintenant renvoyée à la synchronisation au lieu d'être retirée. Les suppressions laissent une trace dans le compte, pour que les autres appareils sachent qu'elles sont voulues.
- Compte et réglages : état de chaque fiche (« Dans le compte », « Pas encore envoyé », « Envoi échoué » avec la raison), bouton « Envoyer toutes mes fiches au compte », et identifiant du compte pour vérifier que tous vos appareils utilisent le même.

## 1.17.1 — 18 décembre 2026
- **Sécurité des fiches** : une fiche n'est marquée « synchronisée » qu'après confirmation de son envoi au compte. Avant, une fiche dont l'envoi avait échoué pouvait passer pour supprimée sur un autre appareil et disparaître au rechargement suivant.
- La synchronisation au démarrage lit toujours le serveur, jamais le cache : une connexion instable ne peut plus vider la liste.
- Nouveau filet de sécurité « Personnages retirés » (Compte et réglages) : toute fiche supprimée ou retirée de l'appareil y est gardée et peut être restaurée d'un toucher.

## 1.17.0 — 18 décembre 2026
- **Distances en cases** (1 case = 1,5 m ; 5 ft en anglais) : vitesses, portées des armes et des sorts, allonges et vitesses des créatures s'affichent aussi en cases, par exemple « 9 m (6 cases) » ou « portée 24/96 m (16/64 cases) ».
- Nouveau réglage « Distances » (Compte et réglages) : Mètres, Cases ou Mètres et cases (par défaut). Le réglage est propre à chaque appareil.

## 1.16.0 — 18 décembre 2026
- Forme sauvage : dans l'onglet Actions et en mode Combat, les attaques de la bête (Déchirure de l'ours-hibou, Morsure du loup…) remplacent celles du personnage, avec leurs boutons de jet d'attaque et de dégâts (dégâts en plus compris, ex. poison de l'araignée géante) et le rappel de l'Attaque multiple.
- Sous forme sauvage, les sorts ne sont plus proposés en combat (ils reviennent au niveau 18 du druide).

## 1.15.2 — 18 décembre 2026
- Mode combat et onglet Actions : toucher le nom d'un sort (y compris les tours de magie comme Main de mage) ouvre sa description complète, avec le bouton Lancer pour les sorts à emplacement.
- Correction : les sorts sans attaque (Main de mage, Lumière, Bouclier…) n'affichent plus de bouton d'attaque, et les tours de magie utilitaires apparaissent bien dans « Sorts (1 action) ».

## 1.15.1 — 18 décembre 2026
- Forme sauvage : option **« Règle maison du MJ »** dans « Mes formes connues ». Activée, elle propose toutes les créatures du bestiaire (ours-hibou…), pas seulement les bêtes, jusqu'au FP maximum fixé par le MJ. Désactivée, les formes hors règle restent dans la liste mais ne sont plus utilisables.

## 1.15.0 — 18 novembre 2026
- **Forme sauvage du druide** (onglet Actions et mode Combat) : choisissez vos formes connues parmi les bêtes du SRD autorisées à votre niveau (4, 6 puis 8 formes ; FP 1/4, 1/2 puis 1 ; vol à partir du niveau 8), puis « Se transformer » : une utilisation est dépensée et les PV temporaires sont ajoutés.
- Sous forme sauvage : la fiche affiche la bête (CA, vitesse, Force, Dextérité et Constitution de la bête, sauvegardes avec le meilleur bonus) avec ses attaques à lancer d'un toucher, et un rappel des règles. « Reprendre ma forme » pour revenir ; retour automatique à 0 PV et au repos long.
- Cercle de la Lune : FP maximum égal au tiers du niveau, CA d'au moins 13 + Sagesse, PV temporaires égaux à 3 × le niveau.

## 1.14.2 — 3 novembre 2026
- Étape Sorts : rappel sous « Sorts préparés » des emplacements de sorts du personnage (ex. druide niveau 6 : 4 de niveau 1, 3 de niveau 2, 3 de niveau 3), pour ne plus confondre les deux. Le nombre de sorts préparés suit la table des règles 2024 (druide niveau 6 : 10).

## 1.14.1 — 19 octobre 2026
- **Accès à l'écran du MJ** : au lieu d'un « Accès refusé » sans issue ou d'un « Chargement… » sans fin, l'app explique ce qui se passe (aventure créée sous une autre identité, aventure supprimée ou code inconnu, pas de connexion) et propose une solution.
- **Clé de MJ** (écran du MJ › Groupe) : reprendre une aventure depuis un autre appareil, navigateur ou compte. La clé utilisée est aussitôt remplacée.
- Accueil : bouton « Ouvrir avec un code » pour retrouver une aventure dont vous êtes MJ sur un nouvel appareil.
- Joueurs : message clair si l'aventure rejointe a été supprimée, avec le bouton pour la quitter.
- ⚠️ Règles Firestore modifiées : recopiez `firestore.rules` dans la console Firebase (Firestore › Règles › Publier).

## 1.14.0 — 19 octobre 2026
- **Équipement** : dans l'onglet Sac, une section « Équipé » (armure, bouclier, armes en main, objets harmonisés, CA détaillée) et une recherche unique « Ajouter de l'équipement » : armes, armures, matériel d'aventurier (corde, torche, poison basique, feu grégeois…), objets magiques et créations, avec ajout libre si l'objet n'est pas au catalogue.
- **Armes et armures magiques équipables** : une Dague venimeuse, une Épée longue +1 ou un Bouclier +1 se rangent sous leur arme ou armure de base et comptent dans les attaques (bonus au toucher et aux dégâts) et dans la CA. Pour une « Arme +1 » ou « Armure +1 », l'app demande laquelle.
- **Détail et réglages d'un objet** (toucher son nom) : description, statistiques avec votre bonus, Équiper / S'harmoniser, et « Personnaliser » : nom, arme ou armure de base, bonus magique, dégâts en plus (ex. 2d10 poison, avec son propre bouton de jet en combat), notes.
- Un objet saisi à la main dont le nom commence par une arme (« Dague empoisonnée ») est reconnu comme cette arme.
- Cape et anneau de protection harmonisés : +1 à la CA et aux jets de sauvegarde.

## 1.13.0 — 19 octobre 2026
- **Mode combat du joueur** (bouton Combat sur la fiche) : tout ce que le personnage peut faire, classé par Action, Action bonus et Réaction (attaques, sorts, aptitudes, actions de base) ; suivi du tour (action, action bonus, mouvement, réaction) ; PV, ressources, emplacements et états à portée de main ; ordre d'initiative de l'aventure en direct avec « À vous de jouer ! ».
- **Mode combat du MJ** (onglet Initiative › Mode combat plein écran) : ordre des tours, fiche du combattant en cours, dégâts et soins, états, actions du monstre avec jets cliquables.
- **Personnages illustrés** : portrait (photo ou dessin) dans l'étape Identité, emblème et couleur propres à chaque classe, bannière en tête de fiche, barre de PV sur l'accueil.
- **Dés animés** : le dé roule avant d'afficher le résultat, éclat sur un critique, secousse sur un échec critique, vibration sur téléphone (désactivé si le mouvement réduit est demandé).
- Version anglaise : « Lancer » correctement traduit selon le sens (Cast, Roll, Thrown).

## 1.12.0 — 19 octobre 2026
- **Téléphone** : barre d'onglets en bas de la fiche, avec icônes, à portée de pouce ; caractéristiques sur une seule rangée ; l'onglet commence dès le premier écran ; lignes de sorts plus aérées.
- **Tablette en paysage et ordinateur** : fiche en deux colonnes, PV et caractéristiques toujours visibles à gauche.
- Bloc **Dons** dans l'onglet Aptitudes, avec la source de chaque don, un bouton « Changer » et le prochain don possible.
- Écran du MJ : grand code d'aventure avec boutons Partager et Copier.
- Créateur : résumé compact et historiques repliés sur téléphone ; la barre de dés n'apparaît plus là où elle ne sert pas.

## 1.11.1 — 19 octobre 2026
- Import Excel plus tolérant : les sorts toujours préparés et l'incantation d'une sous-classe sont lus sur n'importe quelle ligne de la sous-classe, et une sous-classe peut utiliser un sort créé dans l'onglet Sorts du même fichier.

## 1.11.0 — 19 octobre 2026
- Catalogue complété : **8 styles de combat** et **5 faveurs épiques** du Manuel des joueurs (à compléter), proposés dans les choix de style et de faveur ; ajout de la Faveur de l'esprit nocturne (SRD).
- Export Excel amélioré : onglet **Mode d'emploi** détaillé, 4 lignes vides au niveau 3 et 2 aux autres niveaux pour chaque sous-classe, pièces d'or des historiques laissées vides à compléter.

## 1.10.0 — 19 octobre 2026
- **Incantation de sous-classe** : l'Arnaqueur arcanique et le Chevalier occulte lancent des sorts (progression de tiers-lanceur : emplacements, tours de magie, sorts préparés, liste du magicien). Option disponible pour toute sous-classe créée.
- Les **sorts toujours préparés** d'une sous-classe apparaissent dans l'onglet Sorts (une ligne sans niveau compte pour le niveau 3).
- Bouton **Modifier** sur une sous-classe, un historique ou un don déjà complété (créateur et onglet Aptitudes).
- **Import / export** dans Livres et créations : fichier Excel (toutes les entrées du Manuel des joueurs à compléter et les créations) et sauvegarde .json. Les lignes vides sont ignorées.
- Livres et créations accessibles hors aventure depuis Compte et réglages.

## 1.9.0 — 19 octobre 2026
- **Catalogue du Manuel des joueurs intégré** : les 36 autres sous-classes, 12 historiques et 47 dons apparaissent dans le créateur comme les options du SRD, avec leurs niveaux, caractéristiques, compétences et don d'origine.
- Leur texte n'est pas fourni : un bouton **Compléter** permet de le recopier une fois depuis son livre. Il est partagé avec toute l'aventure (ou gardé sur l'appareil hors aventure).
- « Contenu maison » devient **Livres et créations**, avec un filtre « À compléter » ; l'étiquette « Maison » disparaît, le contenu de l'aventure est au même rang que le reste.

## 1.8.0 — 19 octobre 2026
- **Contenu maison partagé par l'aventure** : sous-classes, historiques, dons, sorts et objets à ajouter depuis l'onglet Aventure d'une fiche ou l'écran du MJ. Ils apparaissent dans le créateur et sur les fiches de tous les membres (nouvelles règles Firestore nécessaires).
- **Bestiaire du SRD 5.2** dans l'écran du MJ : 330+ créatures en français, recherche, blocs de statistiques avec jets cliquables, ajout direct au combat (PV moyens ou lancés).
- **Objets magiques** du SRD dans l'inventaire : recherche, description, harmonisation (3 maximum).
- **109 sorts du SRD ajoutés** (Maléfice, Châtiment ardent, Orbe chromatique, Appel de familier…) : 341 sorts au total.

## 1.7.1 — 18 octobre 2026
- Champ **Divinité ou foi** dans l'identité du personnage (mis en avant pour les clercs et les paladins), visible dans les notes et par le MJ.

## 1.7.0 — 18 octobre 2026
- **Version anglaise** complète (interface et contenu SRD 5.2 avec la terminologie officielle, distances en pieds).
- Choix de la langue dans Compte et réglages ; détection automatique de la langue du téléphone à la première visite.
- Les personnages, aventures et comptes sont partagés entre les deux langues.
- Code source ajouté au dépôt (dossier `_source`).

## 1.6.0 — 18 octobre 2026
- Page **Compte et réglages** (bouton en haut à droite de l'accueil).
- **Mode clair** « parchemin », mode sombre et mode automatique.
- **Support** : signaler un problème ou proposer une amélioration (messages dans Firebase › Firestore › `feedback`).
- Choix de la langue préparé (français ; anglais, allemand et espagnol à venir).

## 1.5.1 — 18 octobre 2026
- Cause précise affichée si la synchronisation échoue, réessai automatique.

## 1.5.0 — 18 octobre 2026
- **Comptes** (Google ou e-mail) et synchronisation des personnages entre appareils.

## 1.4.0 — 17 octobre 2026
- **Mode aventure** : code d'aventure, écran du maître du jeu, initiative, notes de campagne.
- Niveaux 1 à 20, sorts jusqu'au niveau 9.

## Revenir à une version précédente
Demandez simplement à Claude : « reviens à la version 1.5.1 ». Il publie l'ancienne version
comme une nouvelle mise à jour ; l'historique est conservé et l'on peut revenir en avant à tout moment.
