/** Articles masqués (aucun pour l'instant) : ajoutez une référence MGI pour en masquer un. */
export const HIDDEN_SKUS = new Set<string>(['MGI-MO-216', 'MGI-MO-221']);

/** Prix manifestement erronés à la source : affichés « sur demande » en attendant vérification. */
export const PRICE_TO_CHECK_SKUS = new Set(['MGI-MO-164']);
