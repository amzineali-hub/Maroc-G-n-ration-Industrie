/** Articles masqués (aucun pour l'instant) : ajoutez une référence MGI pour en masquer un. */
export const HIDDEN_SKUS = new Set<string>([]);

/** Prix manifestement erronés à la source : affichés « sur demande » en attendant vérification. */
export const PRICE_TO_CHECK_SKUS = new Set(['MGI-MO-164']);
