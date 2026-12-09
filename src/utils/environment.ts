function getFromEnv(key: string, defaultValue?: string): string {
  const value = import.meta.env[key];

  if (!value && !defaultValue)
    throw new Error(`Environment variable ${key} is not set`);

  return value || defaultValue;
}

export const config = {
  hemocioneEventsApi: getFromEnv("HEMOCIONE_EVENTS_API"),
  hemocioneEvents: getFromEnv("HEMOCIONE_EVENTS"),
  hemocioneApp: getFromEnv("HEMOCIONE_APP"),
  hemocioneDonation: getFromEnv("HEMOCIONE_DONATION"),
  hemocioneCompetitions: getFromEnv("HEMOCIONE_COMPETITIONS"),
  hemocioneCanDonate: getFromEnv(
    "HEMOCIONE_CAN_DONATE",
    "https://possodoar.hemocione.com.br"
  ),
  hemocioneInstitutions: getFromEnv(
    "HEMOCIONE_INSTITUTIONS",
    "https://instituicoes.hemocione.com.br"
  ),
  hemocioneColeta: getFromEnv(
    "HEMOCIONE_COLETA",
    "https://coleta.hemocione.com.br"
  ),
  hemocioneChat: getFromEnv(
    "HEMOCIONE_CHAT",
    "https://chat.hemocione.com.br"
  ),
  hemocioneGames: getFromEnv(
    "HEMOCIONE_GAMES",
    "https://jogos.hemocione.com.br"
  ),
} as const;
