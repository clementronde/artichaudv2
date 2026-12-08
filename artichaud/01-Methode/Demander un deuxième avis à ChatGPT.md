---
tags: [methode, seo, contenu, chatgpt, a-reproduire]
maj: 2026-12-09
source: session du 2026-12-09 (stratégie éditoriale du site Artichaud, GPT-6.2 en réflexion moyenne, compte de Clément)
---

# Demander un deuxième avis à ChatGPT

À utiliser sur une décision de stratégie (contenu, niches, rythme), pas sur un fait : ChatGPT donne un point de vue,
qu'il faut vérifier comme le reste.

## Étapes

1. **Faire notre analyse d'abord**, avec nos données (Search Console, CRM, résultats Google, benchmark).
2. **Ouvrir ChatGPT dans le navigateur intégré**, avec le compte de Clément.
   - Clément se connecte lui-même : jamais de mot de passe saisi par Claude.
   - Modèle choisi par Clément le 09/12/2026 : **GPT-6.2, réflexion « Medium »**. La puissance la plus haute était
     verrouillée (« limite d'utilisation atteinte »).
   - Sans compte, la page s'est bloquée en cours de réponse.
3. **Première question, à l'aveugle** : décrire l'offre (prix, délai, cibles) et poser les questions, sans donner
   notre conclusion ni nos données privées. Demander :
   - des recherches sur le web et les sources ;
   - les points de vue contradictoires ;
   - de séparer les faits de l'avis.
4. **Deuxième question : la critique de notre plan.** Donner nos points de décision avec un ou deux chiffres agrégés
   (jamais de données personnelles du CRM). Demander pour chaque point « garder, changer ou retirer, et pourquoi »,
   plus 3 leviers oubliés.
5. **Lire la réponse en entier.** Le texte est hors de `<main>` : `get_page_text` ne le voit pas. Il faut lire
   `document.body.innerText` par morceaux de ~14 000 caractères.
6. **Trier** dans un tableau :
   - d'accord ;
   - ce qu'on change grâce à lui ;
   - ce qu'on ne retient pas, et pourquoi ;
   - chiffres à vérifier.

   Ouvrir soi-même les pages qu'il cite avant de les reprendre.

## Ce qu'on a appris le 09/12/2026

- **Sur nos données, il a retiré trois de ses propres recommandations** : 2 articles par semaine, santé en 2ᵉ niche,
  « faut-il un site » à 8/10. Sans données, ses conseils suivent les recettes du marché. La critique de notre plan a
  été plus utile que sa première réponse.
- **Ses apports réels** :
  - les liens depuis d'autres sites, que notre plan oubliait ;
  - les études de cas ;
  - une étude propriétaire ;
  - un encadré prix placé selon le type d'article ;
  - une validation de niche sans s'appuyer sur un seul article ;
  - la mesure de la source des prospects ;
  - deux concurrents qui faisaient déjà notre article « achat ou abonnement » (Traxo, Devantio).
- **Ses erreurs** :
  - il a cité un « électricien à Nantes » comme projet du studio, alors que ce cas n'existe pas ;
  - il écrit « Artichaut ».

  La mémoire du compte influence ses réponses : vérifier tout ce qu'il dit du studio.
- **Ses chiffres** (France Num, Afnic, La Fabrique du Net) sont plausibles mais restent à vérifier à la source avant
  d'être publiés.

Lié : [[Stratégie éditoriale d'un site vitrine]] · [[Site Artichaud — SEO]].
