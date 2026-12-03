# Ordre d'exécution

## Exercice 1
Ma prédiction : A, C, B
Résultat réel : A, C, B
Explication : L'ordre A, C, B s'explique par la fonction setTimeout(), cette fonction fait un callback pour B

## Exercice 2
Ma prédiction : A, C, B
Résultat réel : A, C, B
Explication : A s'affiche en 1er car il n'est pas dans une fonction setTimeout(), C s'affiche avant B car on a un temps de 1s dans le setTimeout() de B.

## Exercice 3
Ma prédiction : A, B, C
Résultat réel : A, B, C
Explication : A s'affiche en 1er car il n'est ni dans une promesse ni dans un setTimeout, ensuite le B car la promesse est terminée et à la fin le C.

## Exercice 4
Ma prédiction : A, B, C, D
Résultat réel : A, B, C, D
Explication : A s'affiche d'abord car c'est un code normal, ensuite le B, le D ne s'affiche pas car nous avons await donc c'est le C qui s'affiche avant le D.

## Exercice 5
Ma prédiction : Fin du fichier, Début, Après 500 ms
Résultat réel : Début, Fin du fichier, Après 500ms
Explication : Fin du fichier s'affiche il n'est pas dans une file d'attente, ensuite Début et à la fin vient Après 500ms. 