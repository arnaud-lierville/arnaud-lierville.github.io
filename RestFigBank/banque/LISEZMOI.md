# Banque de fiches

- `fiches.json` : la liste des fiches, dans l'ordre d'affichage du site.
- `pdfs/` : un PDF par fiche.
- `vignettes/` : dessinées toutes seules à chaque publication, absentes du dépôt.

## Ajouter une fiche

1. Déposer le PDF dans `pdfs/`.
2. Copier une fiche voisine dans `fiches.json`, puis changer :
   - `id` : un identifiant court, jamais utilisé, qui ne changera plus (les figures en ligne s'en servent) ;
   - `title` : ce qu'on voit d'abord, la référence ensuite, comme « Triangle isocèle (IREM 5.2) » ;
   - `path` : `/pdfs/` suivi du nom exact du fichier, majuscules comprises ;
   - le reste : niveaux, instruments, mots-clés, source.
3. Pousser sur `main`. Le site est republié en deux ou trois minutes.

## Si la publication échoue

La liste est contrôlée avant chaque publication : PDF présent, pas deux fois le même identifiant ou le
même titre, figures reliées à une fiche qui existe. En cas d'erreur, le site en ligne ne change pas, et
l'onglet « Actions » de GitHub dit ce qu'il faut corriger. Pour le savoir avant de pousser :
`npm run banque`.

Chaque document garde les droits de ses auteurs : voir la page Licence du site.
