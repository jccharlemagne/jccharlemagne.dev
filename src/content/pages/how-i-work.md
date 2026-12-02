---
title: Ma façon de travailler
summary: >-
  Partir du métier, décider en équipe, livrer par itérations, faire de la qualité une habitude et
  faire grandir l'équipe : comment je dirige une équipe tech.
---

## Partir du métier

**L'équipe technique ne sait pas mieux que le métier ce dont il a besoin.**

Avant de lire une demande produit, je cherche à comprendre le problème métier qu'elle doit
résoudre. C'est ce qui permet de la challenger : proposer plus simple, ou découvrir que le vrai
besoin est ailleurs. Je travaille donc au plus près du produit. Une coordination totale entre
produit et tech est pour moi la condition pour proposer le meilleur produit.

## Décider ensemble, trancher quand il le faut

**Les choix structurants se prennent en équipe et laissent une trace.**

Une décision d'architecture fait l'objet d'un ADR : le contexte, les options envisagées, la
décision et ses conséquences. L'équipe la valide ensemble. En cas de désaccord, je tranche, et
l'ADR garde la trace de la décision comme de ses raisons.

## Livrer par itérations

**Pas de tunnel, pas de mise en production big-bang.**

Itérer permet d'aller au bout d'un sujet sans tout livrer d'un coup à la fin. Sur
l'[Identity Provider](/projects/identity-provider/), les comptes ont migré au fil des connexions
et la bascule s'est faite par drapeau, utilisateur par utilisateur, pendant que l'équipe
continuait à livrer de nouvelles fonctionnalités.

## La qualité comme habitude

**Une revue de code systématique, des tests là où ils comptent.**

Toute modification passe par une revue de code, avec un nombre d'approbations adapté à la taille
de l'équipe. Je reste attentif aux principes SOLID.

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
