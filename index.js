import {
  Client,
  GatewayIntentBits,
  Events,
  REST,
  Routes,
  SlashCommandBuilder,
} from 'discord.js';
import { config, validateConfig } from './src/config.js';
import { registerWelcome, sendWelcome } from './src/welcome.js';

validateConfig();

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers],
});

registerWelcome(client);

/* ------------------------------------------------------------------ */
/* Comando di test: /welcome-test                                       */
/* Invia lo stesso messaggio di benvenuto come se entrassi tu.          */
/* ------------------------------------------------------------------ */

const testCommand = new SlashCommandBuilder()
  .setName('welcome-test')
  .setDescription('Invia un messaggio di benvenuto di prova nel canale configurato.');

async function registerTestCommand() {
  if (!config.clientId) {
    console.warn(
      '[commands] DISCORD_CLIENT_ID non impostato: /welcome-test non registrato.'
    );
    return;
  }

  const route = config.guildId
    ? Routes.applicationGuildCommands(config.clientId, config.guildId)
    : Routes.applicationCommands(config.clientId);

  try {
    await new REST().setToken(config.token).put(route, { body: [testCommand.toJSON()] });
    console.log('[commands] /welcome-test registrato.');
  } catch (error) {
    console.error('[commands] Registrazione comando fallita:', error);
  }
}

client.once(Events.ClientReady, async (readyClient) => {
  console.log(`[bot] Online come ${readyClient.user.tag}`);
  await registerTestCommand();
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;
  if (interaction.commandName !== 'welcome-test') return;

  await interaction.deferReply({ ephemeral: true });

  try {
    const member = await interaction.guild.members.fetch(interaction.user.id);
    await sendWelcome(member);
    await interaction.editReply('Messaggio di benvenuto inviato nel canale configurato.');
  } catch (error) {
    console.error('[commands] /welcome-test fallito:', error);
    await interaction.editReply('Errore: controlla i log del bot.');
  }
});

client.login(config.token);
