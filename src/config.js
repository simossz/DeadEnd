import 'dotenv/config';
import path from 'node:path';

/**
 * Configurazione caricata dalle variabili d'ambiente.
 * Su FadeHost inserisci questi valori nella tab "Environment variables".
 */
const welcomeMessage =
  process.env.WELCOME_MESSAGE ||
  'Benvenuto {member} in {channel} — mettiti in testa le regole e divertiti!';

export const config = {
  // Obbligatorio: token del bot (DISCORD_TOKEN su FadeHost)
  token: process.env.DISCORD_TOKEN || null,

  // Obbligatorio: ID del canale in cui inviare il benvenuto
  welcomeChannelId: process.env.WELCOME_CHANNEL_ID || null,

  // Percorso dell'immagine WELCOME (metti la tua in assets/welcome.png)
  welcomeImagePath: path.resolve(
    process.env.WELCOME_IMAGE_PATH || 'assets/welcome.png'
  ),

  // Testo del messaggio. Segnaposto disponibili:
  // {member} {memberName} {channel} {server} {count}
  welcomeMessage,

  // Opzionali: servono solo per il comando di test /welcome-test
  clientId: process.env.DISCORD_CLIENT_ID || null,
  guildId: process.env.DISCORD_GUILD_ID || null,
};

export function validateConfig() {
  const missing = [];

  if (!config.token) missing.push('DISCORD_TOKEN');
  if (!config.welcomeChannelId) missing.push('WELCOME_CHANNEL_ID');

  if (missing.length > 0) {
    throw new Error(
      `Variabili d'ambiente mancanti: ${missing.join(', ')}. ` +
        'Copia .env.example in .env e compilale (su FadeHost usa la tab Environment variables).'
    );
  }
}
