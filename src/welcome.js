import fs from 'node:fs';
import path from 'node:path';
import { AttachmentBuilder } from 'discord.js';
import { config } from './config.js';

/**
 * Sostituisce i segnaposto nel testo di benvenuto.
 *
 * {member}     -> menzione del nuovo membro (@utente)
 * {memberName} -> nome utente senza menzione
 * {channel}    -> menzione del canale di benvenuto (#canale)
 * {server}     -> nome del server
 * {count}      -> numero attuale di membri
 */
export function renderWelcomeText(member, channel) {
  // Menzione discord dell'utente che è appena entrato: <@ID> -> @nomeutente
  const mention = member.id ? `<@${member.id}>` : member.toString();

  return config.welcomeMessage
    .replaceAll('{member}', mention)
    .replaceAll('{memberName}', member.user?.username ?? member.displayName)
    .replaceAll('{channel}', channel?.toString() ?? '')
    .replaceAll('{server}', member.guild?.name ?? '')
    .replaceAll('{count}', String(member.guild?.memberCount ?? ''));
}

/**
 * Costruisce il payload del messaggio: testo + immagine WELCOME.
 * Se l'immagine non esiste, invia comunque il testo e avvisa nei log.
 */
export function buildWelcomePayload(member, channel) {
  const content = renderWelcomeText(member, channel);
  const files = [];

  if (fs.existsSync(config.welcomeImagePath)) {
    files.push(
      new AttachmentBuilder(config.welcomeImagePath, {
        name: path.basename(config.welcomeImagePath),
      })
    );
  } else {
    console.warn(
      `[welcome] Immagine non trovata: ${config.welcomeImagePath}. ` +
        'Il messaggio verrà inviato senza allegato. Metti la tua immagine in assets/welcome.png.'
    );
  }

  return { content, files };
}

/**
 * Invia il messaggio di benvenuto nel canale configurato e aggiunge
 * automaticamente la reazione configurata (🌸) al messaggio inviato.
 */
export async function sendWelcome(member) {
  const channel = await member.guild.channels.fetch(config.welcomeChannelId);

  if (!channel || !channel.isTextBased()) {
    throw new Error(
      `Canale di benvenuto non valido o non trovato: ${config.welcomeChannelId}`
    );
  }

  const message = await channel.send(buildWelcomePayload(member, channel));

  // Reagisce in automatico al messaggio appena inviato (default 🌸).
  // Se la reazione fallisce (permessi/emoji), il benvenuto resta comunque inviato.
  if (config.welcomeReaction) {
    try {
      await message.react(config.welcomeReaction);
    } catch (error) {
      console.warn(
        `[welcome] Impossibile aggiungere la reazione ${config.welcomeReaction}:`,
        error
      );
    }
  }

  return message;
}

/**
 * Collega l'evento guildMemberAdd al bot.
 */
export function registerWelcome(client) {
  client.on('guildMemberAdd', async (member) => {
    if (member.user.bot) return;

    try {
      await sendWelcome(member);
      console.log(`[welcome] Benvenuto inviato per ${member.user.tag}`);
    } catch (error) {
      console.error('[welcome] Errore durante l invio del benvenuto:', error);
    }
  });
}
