/**
 * Les étapes de chaque substitut, une image et une légende par geste (plan P20/S2, décision
 * docs/decisions/2026-12-19-app-patient-integration-illustrations.md, « Légendes des étapes »).
 * Les légendes sont celles de la décision, mot pour mot : elles découlent de `bonnesPratiques` et
 * `erreurs` de `src/content/tabac/substituts.ts` et ne disent rien de plus. `fichier` est le nom du
 * WebP sous `public/patient/illustrations/substituts/`, sans extension.
 */
import type { FormeId } from '../../content/tabac/substituts';

export interface EtapeSubstitut {
  fichier: string;
  legende: string;
}

export const ETAPES_SUBSTITUT: Record<FormeId, readonly EtapeSubstitut[]> = {
  patch: [
    { fichier: 'substitut-patch-1', legende: 'Le matin au réveil, posez un patch et lissez-le avec la paume.' },
    { fichier: 'substitut-patch-2', legende: 'Gardez-le la nuit, pour ne pas manquer de nicotine au réveil.' },
    { fichier: 'substitut-patch-3', legende: 'Le lendemain, changez de place : jamais deux jours au même endroit.' },
  ],
  gomme: [
    { fichier: 'substitut-gomme-1', legende: 'Mâchez lentement, 5 à 6 fois.' },
    { fichier: 'substitut-gomme-2', legende: 'Puis gardez la gomme contre la joue environ 2 minutes.' },
    { fichier: 'substitut-gomme-3', legende: 'Recommencez ce cycle pendant environ 30 minutes.' },
  ],
  pastille: [
    { fichier: 'substitut-pastille-1', legende: 'Placez la pastille contre la joue (ou sous la langue).' },
    { fichier: 'substitut-pastille-2', legende: "Laissez-la fondre en la déplaçant d'un côté à l'autre, sans la croquer." },
  ],
  sublingual: [
    { fichier: 'substitut-sublingual-1', legende: 'Placez le comprimé sous la langue.' },
    { fichier: 'substitut-sublingual-2', legende: "Laissez-le fondre quelques minutes, sans le croquer ni l'avaler." },
  ],
  spray: [
    { fichier: 'substitut-spray-1', legende: "Spray un peu de côté : pulvérisez sur l'intérieur de la joue." },
    { fichier: 'substitut-spray-2', legende: "Répartissez avec la langue sur l'intérieur des joues." },
    { fichier: 'substitut-spray-3', legende: 'À éviter : viser le fond de la gorge ou inspirer en même temps.' },
  ],
  vapoteuse: [
    { fichier: 'substitut-vapoteuse-1', legende: 'Tirez lentement, en bouffées longues.' },
    { fichier: 'substitut-vapoteuse-2', legende: 'Espacez les bouffées de quelques minutes.' },
  ],
};
