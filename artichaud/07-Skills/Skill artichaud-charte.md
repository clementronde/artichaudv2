---
tags: [skill, prompt, direction-artistique, charte-graphique, figma, outil]
maj: 2026-12-08
---

# Skill `/artichaud-charte`

Une commande Claude Code qui crée dans Figma la **charte graphique complète** d'un client en dupliquant le modèle
([[Modèle de charte — KillCal]], 67 diapos) : elle remplace les trois logos (complet, moyen, responsive), les
couleurs, les polices et tous les textes, refait les interdits, les zones de sécurité et les tailles minimum. Elle
ne fait pas les mockups (enseigne, mug, sac, goodies, print) : ces diapos restent vides. Méthode :
[[Charte graphique — méthode]].

- Fichier du skill : `.claude/skills/artichaud-charte/SKILL.md` (branche du vault `claude/serene-hopper-oo0762` du
  dépôt `artichaudv2`, copie sur la branche de travail du site). Depuis le 2026-12-10, il est aussi copié dans
  `.claude/skills/` du dépôt du site (`artichaudv2`, à côté de `artichaud-maquette`), pour que la commande soit
  proposée dans les sessions ouvertes sur le site. Les deux copies doivent rester identiques : après chaque
  modification du skill, recopier le dossier.
- À côté : `figma-snippets.md` (scripts Figma de remplacement des couleurs, polices, logos, et contrôle final),
  `scripts/planches.py` (planches de captures pour comparer au modèle)
- Savoir-faire : [[Compétences — charte graphique]]

## Utilisation

Dans une session Claude Code ouverte sur la branche du vault, ou sur un dépôt où le dossier du skill a été copié :

```
/artichaud-charte https://www.figma.com/design/XXXX/Client?node-id=1-2 Logos : composant « Logotypes » du fichier (complet, moyen, responsive). Couleurs : Framboise #25040F (fond), Rose #FF5588 (accent), Blanc #FFF9F0, Vert sapin #202304 ; secondaires : Bleu #BFE2FD, Jaune #FADF99, Vert #B2A837, Marron #210E02. Polices : titres <police> Regular, sous-titres <police> Regular, texte <police> Light / Regular / Bold. Gîte dans le Perche, ton chaleureux.
```

| Il faut donner | Forme |
|---|---|
| le fichier Figma de travail | une copie du modèle (Figma → Dupliquer) ou le fichier du client où la page du modèle a été collée |
| les 3 logos | calques Figma vectoriels ou SVG (pas de PNG) |
| les couleurs | nom + hex, principales et secondaires |
| les polices | titre, sous-titre, texte courant, avec les graisses ; présentes dans Figma |
| le client | nom, métier, ville, ton ; photos si possible |

Ce qui manque est demandé en une seule fois. Le skill livre le lien de la page Figma, la liste de ce qui reste à
fournir (photos, choix à valider) et une fiche projet dans `05-Projets/`.

## Prompt équivalent (si la commande n'est pas disponible)

```
Crée la charte graphique complète de <client> dans <lien Figma> en dupliquant le modèle KillCal : lis d'abord, dans
le vault (branche claude/serene-hopper-oo0762), 08-Direction-artistique/Modèle de charte — KillCal.md, Charte
graphique — méthode.md et 06-Competences/Compétences — charte graphique.md. Remplace les 3 logos (complet → logotype,
moyen → logotype secondaire, responsive → monogramme), les couleurs (variables locales, jamais la bibliothèque du
modèle), les polices et tous les textes ; refais zones de sécurité, tailles minimum et interdits ; ne fais aucun
mockup. Vérifie avec le script de contrôle et des planches de captures, puis donne-moi le lien.
```

Liens : [[Charte graphique — méthode]] · [[Modèle de charte — KillCal]] · [[Compétences — charte graphique]]
