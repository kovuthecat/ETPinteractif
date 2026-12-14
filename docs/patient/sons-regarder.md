# Sons de l'outil « Regarder » : provenance, licences, fabrication

Cinq boucles sonores de fond (vagues, pluie, vent, ruisseau, oiseaux), rangées dans
`public/patient/sons/`. **Aucun n'est encore joué dans l'app** : S8 les branche et S5 écrit la mention
d'attribution. Décision d'origine : `docs/decisions/2026-12-14-app-patient-regarder-logo-nom.md`
(son mixte, OPEN n° 6 et 7). Écoutes de référence : `design/maquettes/sons-envie.html`.

Sources atteintes : les fichiers d'origine du projet Blanket ont été téléchargés (pas de repli sur
les extraits de maquette). Les boucles sont donc faites sur 50 s de son d'origine, pas sur les 30 s
des maquettes.

## Tableau

Durée et poids mesurés avec `ffprobe`, débit constant 48 kbit/s, mp3 mono 44,1 kHz.

| Fichier | Auteur · titre Freesound | Licence | Adresse | Durée | Poids (octets) | Débit |
| --- | --- | --- | --- | --- | --- | --- |
| `vagues.mp3` | Luftrum · « oceanwavescrushing.wav » | CC BY 4.0 | https://freesound.org/people/Luftrum/sounds/48412/ | 50,05 s | 300 347 | 48 kbit/s |
| `pluie.mp3` | alex36917 · « rain ambience » | CC BY 4.0 | https://freesound.org/people/alex36917/sounds/524605/ | 50,05 s | 300 347 | 48 kbit/s |
| `vent.mp3` | felix.blume · « Wind blowing in a field in Texas, USA » | CC0 1.0 | https://freesound.org/people/felix.blume/sounds/217506/ | 50,05 s | 300 347 | 48 kbit/s |
| `ruisseau.mp3` | gluckose · « stream2.wav » | CC0 1.0 | https://freesound.org/people/gluckose/sounds/333987/ | 50,05 s | 300 347 | 48 kbit/s |
| `oiseaux.mp3` | kvgarlic · « WoodThrushinMorningShawneeForestMay272012.wav » | CC0 1.0 | https://freesound.org/people/kvgarlic/sounds/156826/ | 50,05 s | 300 347 | 48 kbit/s |

**Total : 1 501 735 octets (1,43 Mo)**, sous le plafond de 1 572 864 octets (1,5 Mo) gardé par
`vite/poidsSons.test.ts` (marge : 71 129 octets). Ce total est celui que le test mesure (il a été
vérifié en abaissant temporairement le plafond : le test échoue bien à 1 400 000).

Les cinq fichiers ont la même taille parce qu'ils ont la même durée et un débit constant.

## Licences : relevé à la source

Relevé dans le fichier `SOUNDS_LICENSING.md` du dépôt Blanket
(`rafaelmardojai/blanket`, branche `master`), puis comparé à `design/maquettes/sons-envie.html`
(l. 295-299). **Aucun écart** : auteurs, adresses et licences sont identiques pour les cinq sons.
Précision en plus de la maquette : la version de la licence CC BY. Blanket ne la donne pas ; la page
Freesound de chaque son a été relue et indique CC BY **4.0** (vagues, pluie) et CC0 1.0 (vent,
ruisseau, oiseaux).

Aucune licence n'interdit la redistribution : les cinq sons sont produits.

Ce que la licence CC BY 4.0 exige pour vagues et pluie (S5 et S8, mention « À propos ») :
- citer l'auteur (Luftrum ; alex36917), donner l'adresse Freesound et nommer la licence (CC BY 4.0,
  https://creativecommons.org/licenses/by/4.0/) ;
- **indiquer que le son a été modifié**. Il l'a été deux fois : par Blanket (édition de
  Porrumentzio, selon `SOUNDS_LICENSING.md`) pour en faire une boucle, puis ici (extrait de 50 s,
  passage en mono, normalisation du volume, compression mp3). La mention doit donc dire « extrait,
  adapté et recompressé » ;
- ne pas laisser croire que l'auteur cautionne l'app.

Vent, ruisseau, oiseaux sont en CC0 : aucune obligation, mais les citer reste la règle du projet
(cohérence avec les maquettes).

## Fabrication

Outil : `ffmpeg` 9.0.1 (machine du développeur ; non ajouté au dépôt, aucune dépendance npm). Les sources
`.ogg` sont téléchargées hors dépôt (dossier `<SRC>`, jamais commité) depuis
`https://raw.githubusercontent.com/rafaelmardojai/blanket/master/data/resources/sounds/` :
`waves.ogg` (118,0 s), `rain.ogg` (124,6 s), `wind.ogg` (14,84 s), `stream.ogg` (145,5 s),
`birds.ogg` (129,8 s), toutes en Vorbis stéréo 44,1 kHz.

Choix des passages (analyse de l'enveloppe sonore par pas de 0,25 s : niveau et timbre du début
et de la fin proches, aucun pic isolé dans les deux premières ni les deux dernières secondes) :
vagues à partir de 47 s, pluie à 41,5 s, ruisseau à 21 s, oiseaux à 79 s. Le vent ne dure que
14,84 s à la source : quatre lectures sont enchaînées en fondu de 2 s, puis coupées à 50 s.

Volume : cible commune de -20 LUFS (`loudnorm`, deux passes), pic vrai à -2 dBTP au plus. Niveaux
mesurés sur les fichiers finaux (`ebur128`) : vagues -20,1 ; pluie -21,3 ; vent -20,4 ;
ruisseau -20,3 ; oiseaux -20,9 LUFS. Pics les plus hauts : -1,5 dB (vagues), -2,1 à -3,0 dB pour
les autres : aucune saturation. La pluie reste 1,3 LU sous la cible : la source est trop basse
pour qu'une simple amplification tienne le plafond de pic, `loudnorm` a ajouté un limiteur ; l'écart
est sous le seuil qu'on distingue.

Commandes exactes (même forme pour les cinq ; `-write_xing 0` et `-map_metadata -1` retirent
l'en-tête de durée et les étiquettes) :

```
ffmpeg -ss 47 -t 50 -i <SRC>/waves.ogg -af "pan=mono|c0=0.5*c0+0.5*c1,loudnorm=I=-20:TP=-2:LRA=11:measured_I=-29.35:measured_TP=-7.81:measured_LRA=11.10:measured_thresh=-39.58:offset=-1.02:linear=true,aresample=44100" -ar 44100 -ac 1 -c:a libmp3lame -b:a 48k -write_xing 0 -map_metadata -1 -y public/patient/sons/vagues.mp3
ffmpeg -ss 41.5 -t 50 -i <SRC>/rain.ogg -af "pan=mono|c0=0.5*c0+0.5*c1,loudnorm=I=-20:TP=-2:LRA=11:measured_I=-31.33:measured_TP=-6.71:measured_LRA=2.30:measured_thresh=-41.33:offset=0.47:linear=true,aresample=44100" -ar 44100 -ac 1 -c:a libmp3lame -b:a 48k -write_xing 0 -map_metadata -1 -y public/patient/sons/pluie.mp3
ffmpeg -i <SRC>/wind.ogg -i <SRC>/wind.ogg -i <SRC>/wind.ogg -i <SRC>/wind.ogg -filter_complex "[0][1]acrossfade=d=2:c1=tri:c2=tri[a];[a][2]acrossfade=d=2:c1=tri:c2=tri[b];[b][3]acrossfade=d=2:c1=tri:c2=tri,atrim=0:50,asetpts=PTS-STARTPTS[v];[v]pan=mono|c0=0.5*c0+0.5*c1,loudnorm=I=-20:TP=-2:LRA=11:measured_I=-30.54:measured_TP=-11.61:measured_LRA=7.20:measured_thresh=-40.54:offset=0.07:linear=true,aresample=44100[o]" -map "[o]" -ar 44100 -ac 1 -c:a libmp3lame -b:a 48k -write_xing 0 -map_metadata -1 -y public/patient/sons/vent.mp3
ffmpeg -ss 21 -t 50 -i <SRC>/stream.ogg -af "pan=mono|c0=0.5*c0+0.5*c1,loudnorm=I=-20:TP=-2:LRA=11:measured_I=-44.39:measured_TP=-21.29:measured_LRA=1.20:measured_thresh=-54.39:offset=0.19:linear=true,aresample=44100" -ar 44100 -ac 1 -c:a libmp3lame -b:a 48k -write_xing 0 -map_metadata -1 -y public/patient/sons/ruisseau.mp3
ffmpeg -ss 79 -t 50 -i <SRC>/birds.ogg -af "pan=mono|c0=0.5*c0+0.5*c1,loudnorm=I=-20:TP=-2:LRA=11:measured_I=-31.38:measured_TP=-13.90:measured_LRA=16.20:measured_thresh=-45.00:offset=2.04:linear=true,aresample=44100" -ar 44100 -ac 1 -c:a libmp3lame -b:a 48k -write_xing 0 -map_metadata -1 -y public/patient/sons/oiseaux.mp3
```

Les valeurs `measured_*` viennent d'une première passe `loudnorm=I=-20:TP=-2:LRA=11:print_format=json`
sur le même extrait (même `-ss`/`-t`, même filtre `pan`, sortie `-f null -`).

## Ce qui reste à juger à l'écoute (S13)

À faire au haut-parleur d'un téléphone, par une personne : rien de ci-dessous ne se mesure.

- **Raccord** : le lecteur de S8 enchaîne deux lectures en fondu. Un mp3 a un léger silence de
  début (environ 25 ms, propre à l'encodeur) : le fondu doit le recouvrir.
- **Vagues** : début et fin ne sont pas au même point de la houle (le début est près d'une crête,
  la fin dans un creux, écart de niveau d'environ 8 dB). Une crête passe vers 2 s. Le fondu l'adoucit ;
  si le raccord s'entend, choisir un autre passage (47 s reste le meilleur mesuré, 48 s le suit).
- **Vent** : la boucle d'origine est de 15 s ; elle se répète donc environ toutes les 13 s
  (50 s = quatre lectures en fondu). Une répétition audible serait le défaut à juger.
- **Ruisseau** : source enregistrée très bas (-44 LUFS), remontée d'environ 24 dB ; un souffle de
  fond ou un grain dû au mp3 à 48 kbit/s est possible. Si le son se dégrade nettement, passer ce fichier
  à 56 kbit/s (+ 50 000 octets environ : le total resterait sous le plafond).
- **Oiseaux** : le passage est celui dont le début et la fin sont calmes ; les chants au milieu sont
  voulus. À juger : trop de chants, ou pas assez.
- **Pluie** : à confirmer qu'elle ne se confond pas avec un bruit blanc sur un petit haut-parleur.

## Contraintes pour la suite

- Ajouter un son ou en allonger un : refaire le total ; le test refuse au-dessus de 1 572 864
  octets (ne pas relever le plafond, raccourcir ou baisser le débit).
- Les fichiers n'entrent pas encore dans la mise en cache hors-ligne (`vite/pwaPatient.ts`) :
  c'est S8.
- Le dossier ne contient que des `.mp3` (le test le garde). Aucune source `.ogg` n'est commitée.
