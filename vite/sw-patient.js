// Service worker de l'app patient, écrit à la main (aucune dépendance).
// Les deux valeurs ci-dessous sont remplacées au build par vite/pwaPatient.ts :
// la liste des fichiers à précacher, et une version (hachage de la liste et de ce gabarit).

const VERSION = '__PRECACHE_VERSION__'
const LISTE = __PRECACHE_LISTE__

const PREFIXE_CACHE = 'etp-patient-'
const NOM_CACHE = PREFIXE_CACHE + VERSION
const ENTREE = '/patient/index.html'
const DELAI_RESEAU_MS = 3000

// Installation : tout le nécessaire est téléchargé d'un coup. Pas de skipWaiting :
// une nouvelle version attend la fermeture de l'app et s'applique au lancement suivant.
self.addEventListener('install', (evenement) => {
  evenement.waitUntil(caches.open(NOM_CACHE).then((cache) => cache.addAll(LISTE)))
})

// Activation : on retire les caches des versions précédentes. Pas de clients.claim.
self.addEventListener('activate', (evenement) => {
  evenement.waitUntil(
    caches
      .keys()
      .then((noms) =>
        Promise.all(
          noms
            .filter((nom) => nom.startsWith(PREFIXE_CACHE) && nom !== NOM_CACHE)
            .map((nom) => caches.delete(nom)),
        ),
      ),
  )
})

// Réseau d'abord (3 s au plus) ; sinon l'entrée de l'app, quelle que soit l'URL demandée.
// La réponse réseau d'une navigation n'est jamais écrite dans le cache : un index récent
// pointerait vers des fichiers absents du cache.
async function repondreNavigation(requete) {
  let reponse = null
  try {
    reponse = await Promise.race([
      fetch(requete),
      new Promise((_, rejeter) => setTimeout(() => rejeter(new Error('delai')), DELAI_RESEAU_MS)),
    ])
    if (reponse.status < 500) return reponse
  } catch {
    // réseau absent ou trop lent : repli sur le cache
  }
  const cache = await caches.open(NOM_CACHE)
  const entree = await cache.match(ENTREE, { ignoreSearch: true })
  return entree || reponse || Response.error()
}

// Autres requêtes de même origine : cache d'abord, sinon réseau.
async function repondreCacheDAbord(requete) {
  const cache = await caches.open(NOM_CACHE)
  const enCache = await cache.match(requete, { ignoreVary: true })
  return enCache || fetch(requete)
}

self.addEventListener('fetch', (evenement) => {
  const requete = evenement.request
  if (requete.method !== 'GET') return
  if (new URL(requete.url).origin !== self.location.origin) return
  evenement.respondWith(
    requete.mode === 'navigate' ? repondreNavigation(requete) : repondreCacheDAbord(requete),
  )
})
