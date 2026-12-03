---
title: Ma façon de travailler
summary: >-
  Partir du métier, éclairer les décisions de la direction, décider en équipe, livrer par
  itérations, faire de la qualité une habitude et faire grandir l'équipe : comment je dirige une
  équipe tech.
---

## Partir du métier

**L'équipe technique ne sait pas mieux que le métier ce dont il a besoin.**

Avant de lire une demande produit, je cherche à comprendre le problème métier qu'elle doit
résoudre. C'est ce qui permet de la challenger : proposer plus simple, ou découvrir que le vrai
besoin est ailleurs. Je travaille donc au plus près du produit. Une coordination totale entre
produit et tech est pour moi la condition pour proposer le meilleur produit. C'est vrai aussi
avec les autres équipes, quand un sujet les concerne : le métier d'abord, le produit ensuite.

## Éclairer les décisions de la direction

**Je ne dis pas non d'emblée : j'éclaire la décision, la direction arbitre.**

Je participe aux réunions de priorisation. Je ne sais pas mieux qu'un dirigeant quel enjeu
business compte le plus. Face à une demande, j'écoute, je conseille et je donne une visibilité
claire sur ce que coûte sa mise en place, en temps humain comme en outils, pour discuter d'un
retour sur investissement réaliste. Les priorités s'orientent ensuite selon les objectifs
business.

Quand produit et tech partagent le même langage métier, un choix technique s'explique par ses
conséquences : ce qu'il coûte, ce qu'il risque, ce qu'il débloque. Pour
l'[Identity Provider](/projects/identity-provider/), nous avons écarté Auth0 pour son coût par
utilisateur, et l'IdP s'est justifié par ce qu'il débloquait : les services partagés entre nos
logiciels.

Je rends aussi des comptes sur ce que coûte la tech : j'ai monté un outil de pilotage des coûts
AWS, ventilés par application, et j'envoyais chaque mois un reporting à la direction.

La transparence vaut pour les retards : je les explique par leur contexte et je propose une
solution, un rétro-planning ou une itération allégée. Quand on itère petit, on peut alerter tôt.

## Décider ensemble, trancher quand il le faut

**Les choix structurants se prennent en équipe et laissent une trace.**

Une décision d'architecture fait l'objet d'un ADR : le contexte, les options envisagées, la
décision et ses conséquences. L'équipe la valide ensemble. En cas de désaccord, je tranche, et
l'ADR garde la trace de la décision comme de ses raisons.

## Livrer par itérations

**Pas de tunnel, pas de mise en production big-bang.**

Itérer permet d'aller au bout d'un sujet sans tout livrer d'un coup à la fin. Les feature flags
permettent de livrer du code avant de l'activer, puis de l'ouvrir progressivement. Sur l'Identity
Provider, les comptes ont migré au fil des connexions et la bascule s'est faite par drapeau,
utilisateur par utilisateur, pendant que l'équipe continuait à livrer de nouvelles
fonctionnalités.

L'équilibre entre dette technique, nouvelles fonctionnalités et urgences se trouve au fil de
l'eau : on traite la dette quand on touche au code concerné, en le laissant plus propre qu'on l'a
trouvé. Celle qui demande un vrai chantier devient un ticket, priorisé avec le produit comme le
reste.

## La qualité comme habitude

**Une revue de code systématique, des tests là où ils comptent.**

Toute modification passe par une revue de code, avec un nombre d'approbations adapté à la taille
de l'équipe. La CI bloque la fusion si les tests, l'analyse statique (Psalm) ou le formatage
(PHP-CS-Fixer) échouent : la revue porte alors sur la conception, pas sur le style. Je reste
attentif aux principes SOLID, et les messages de commit suivent Conventional Commits, pour un
historique lisible.

J'ai amené le TDD par l'exemple : des scénarios Behat sur le code métier, couche par couche
(domaine, application, infrastructure, puis bout en bout), et des tests unitaires sur les
services critiques. Je ne vise pas 100 % de couverture : un test doit protéger un comportement
qui compte.

## Faire grandir l'équipe

**Recruter une façon de réfléchir, transmettre en codant ensemble.**

En recrutement, l'entretien technique est avant tout une discussion : je cherche à comprendre
comment la personne réfléchit, plus que la manière dont elle s'y prendrait.

Au quotidien, les revues de code me montrent où chacun a des manques. Sur une fonctionnalité
complexe, je préfère parfois le pair-programming à une revue sur GitHub : l'équipe voit le
chemin à prendre, pas seulement le résultat.

Je reste hands-on, surtout sur l'architecture et les mises en place structurantes, mais rarement
seul : j'embarque une personne ou toute l'équipe.
