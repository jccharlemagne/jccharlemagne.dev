---
title: Ma façon de travailler
summary: >-
  Comprendre le métier avant de construire, chiffrer avant de décider, livrer par petites étapes et
  faire grandir l'équipe : comment je dirige une équipe tech.
---

## Partir du métier

**Comprendre le problème avant de lire la demande.**

Le métier connaît ses besoins mieux que l'équipe technique. Une demande produit est une solution
proposée à l'un de ces besoins : je commence donc par le problème qu'elle doit résoudre. C'est lui
qui permet de challenger la demande, de proposer plus simple ou de découvrir que le vrai besoin
est ailleurs.

C'est pour ça que je travaille au plus près du produit : le meilleur produit naît d'une
coordination étroite entre produit et tech. Il en va de même avec les autres équipes, dès qu'un
sujet les concerne : la discussion part de leur métier avant d'aboutir à un produit.

## Éclairer les décisions de la direction

**Je chiffre et je conseille, la direction arbitre.**

Je rends des comptes sur ce que coûte la tech. J'ai construit un outil de pilotage des coûts AWS,
ventilés par application, et j'adressais chaque mois un reporting à la direction.

Je participe aux réunions de priorisation. Arbitrer entre deux enjeux business revient à la
direction ; mon rôle est de lui donner de quoi le faire. Face à une demande, j'écoute, je conseille
et je chiffre sa mise en place, en temps humain comme en outils, pour discuter d'un retour sur
investissement réaliste.

Sur la plupart des sujets, je chiffre et la direction arbitre. Sur quelques-uns, la sécurité, les
données et la stabilité de la production, je pose une limite : ce sont des risques qu'aucun délai
ne justifie.

Quand produit et tech partagent le même langage métier, un choix technique se défend par ses
conséquences : ce qu'il coûte, ce qu'il risque, ce qu'il débloque. Pour
l'[Identity Provider](/projects/identity-provider/), nous avons écarté Auth0 pour son coût par
utilisateur, et l'IdP s'est imposé par ce qu'il débloquait : les services partagés entre nos
logiciels.

Un retard s'annonce tôt et s'accompagne d'une solution : un rétro-planning ou une itération
allégée. C'est l'avantage d'itérer petit : on voit venir les écarts.

## Décider ensemble, trancher quand il le faut

**Les choix structurants se prennent en équipe et laissent une trace.**

Une décision d'architecture fait l'objet d'un ADR : le contexte, les options envisagées, la
décision et ses conséquences. L'équipe la valide ensemble. En cas de désaccord, je tranche, et
l'ADR conserve la décision avec ses raisons.

Un ADR peut aussi en remplacer un autre quand les faits changent, y compris l'un des miens : sur le
[centre de notifications](/projects/notifications-hub/), j'ai renoncé à la file de messages que
j'avais retenue au cadrage, après avoir constaté que personne dans le groupe ne l'exploitait.

## Livrer par itérations

**Avancer par petites livraisons plutôt que viser le grand soir.**

Chaque itération livre quelque chose d'utilisable, au lieu d'accumuler le travail jusqu'à une
grosse mise en production. Les feature flags y aident : le code part en production avant d'être
activé, puis s'ouvre progressivement. Sur l'Identity Provider, les comptes ont migré au fil des
connexions et la bascule s'est faite par drapeau, utilisateur par utilisateur, pendant que
l'équipe continuait à livrer de nouvelles fonctionnalités. Sur le
[centre de notifications](/projects/notifications-hub/), chaque jalon durait trois semaines au plus
et apportait quelque chose au gestionnaire ; ce qui n'apportait rien de visible devenait un
prérequis.

La dette technique se traite au fil de l'eau : quand on touche au code concerné, on le laisse plus
propre qu'on l'a trouvé. Quand elle demande un vrai chantier, elle devient un ticket, priorisé avec
le produit comme une fonctionnalité.

## La qualité comme habitude

**Une revue de code systématique, des tests là où ils comptent.**

Toute modification passe par une revue de code, avec un nombre d'approbations adapté à la taille
de l'équipe. La CI se charge du reste (tests, analyse statique avec Psalm, formatage avec
PHP-CS-Fixer) et bloque la fusion en cas d'échec : la revue peut alors se concentrer sur la
conception plutôt que sur le style. C'est là que je veille aux principes SOLID. Les messages de
commit suivent Conventional Commits, pour un historique qui se lit comme un journal.

J'ai amené le TDD par l'exemple : des scénarios Behat sur le code métier, couche par couche
(domaine, application, infrastructure, puis bout en bout), complétés par des tests unitaires sur
les services critiques. Je ne vise pas 100 % de couverture : un test doit protéger un comportement
qui compte.

Quand la production tombe, j'interviens et je réunis une équipe à la mesure du problème : parfois,
deux personnes suffisent. L'une corrige et livre le correctif. Vient ensuite le post-mortem, pour
comprendre ce qui s'est passé, et une communication claire sur l'incident.

## Faire grandir l'équipe

**Recruter une façon de réfléchir, transmettre en codant ensemble.**

En recrutement, l'entretien technique est avant tout une discussion : je m'intéresse au
raisonnement de la personne plus qu'à sa réponse.

Chaque mois, je prends un temps avec chaque personne, puis avec toute l'équipe : comment chacun se
sent, ce qui freine au quotidien, ce que je peux faire pour lever ces freins, et les idées de
chacun pour faire progresser l'équipe, dans le code ou ailleurs.

Les revues de code me montrent où chacun peut progresser. Sur une fonctionnalité complexe, je
préfère parfois le pair-programming à une revue sur GitHub : l'équipe voit le chemin, pas
seulement la destination.

Je reste hands-on, surtout sur l'architecture et les mises en place structurantes, et rarement
seul : j'embarque une personne ou toute l'équipe.
