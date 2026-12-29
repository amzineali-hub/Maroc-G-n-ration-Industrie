/**
 * Articles de l'ancien site sans rapport avec l'équipement industriel.
 * Masqués, pas supprimés : retirez un numéro de cette liste pour réafficher l'article.
 */
const HIDDEN_NUMBERS = [
  143, 145, 146, 166, 167, 172, 173, 174, 175, 176, 177, 178, 179, 186, 190, 192, 194, 195, 196, 198,
  ...Array.from({ length: 21 }, (_, i) => 202 + i), // 202 à 222 : papier peint et bateau
  226, 227, 229, 231, 232, 233, 234, 235, 236, 238, 240,
];

export const HIDDEN_SKUS = new Set(HIDDEN_NUMBERS.map((n) => `MGI-MO-${n}`));

/** Prix manifestement erronés à la source : affichés « sur demande » en attendant vérification. */
export const PRICE_TO_CHECK_SKUS = new Set(['MGI-MO-164']);
