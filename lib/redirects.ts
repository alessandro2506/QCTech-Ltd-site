/**
 * Redirect 301 da export 404 di Google Search Console.
 * Vuoto di proposito: Alex fornirà l'export 404. Per ogni riga aggiungere
 * { source: "/vecchio-percorso", destination: "/it/nuovo-percorso" }.
 * Regole: solo destinazioni esistenti (mai verso 404/loop), nessuna cancellazione URL
 * senza redirect, approvazione Alessandro + Vincenzo prima del merge in produzione.
 */
export type LegacyRedirect = { source: string; destination: string };

export const SEARCH_CONSOLE_REDIRECTS: LegacyRedirect[] = [];
