# DeadEnd

Bot Discord con **messaggio di benvenuto personalizzato**: quando un membro entra nel server, il bot invia nel canale configurato il messaggio

> Benvenuto @utente in /mettiti in testa le regole e divertiti

e allega l'immagine `assets/welcome.png` (la tua, in stile banner WELCOME).
Al messaggio inviato il bot aggiunge **in automatico una reazione 🌸**.

## Cosa fa

- Ascolta `guildMemberAdd` e invia il benvenuto nel canale scelto.
- Reagisce automaticamente al benvenuto con 🌸 (configurabile con `WELCOME_REACTION`).
- Testo completamente configurabile con segnaposto: `{member}`, `{memberName}`, `{channel}`, `{server}`, `{count}`.
- Allega l'immagine di benvenuto; se manca, invia solo il testo e avvisa nei log (nessun crash).
- Comando di test `/welcome-test` per vedere subito il risultato.
- Intent `GuildMembers` abilitato (necessario per intercettare i nuovi membri).

## Setup locale

```bash
git clone https://github.com/simossz/DeadEnd.git
cd DeadEnd
npm install
cp .env.example .env
# compila .env con il token e l'ID del canale
npm start
```

### Variabili d'ambiente

| Variabile | Obbligatoria | Descrizione |
| --- | --- | --- |
| `DISCORD_TOKEN` | sì | Token del bot |
| `WELCOME_CHANNEL_ID` | sì | ID del canale testuale del benvenuto |
| `WELCOME_IMAGE_PATH` | no | Percorso immagine (default `assets/welcome.png`) |
| `WELCOME_MESSAGE` | no | Testo del messaggio (default sotto) |
| `WELCOME_REACTION` | no | Reazione automatica al benvenuto (default `🌸`, vuoto = disabilitata) |
| `DISCORD_CLIENT_ID` | no | Per registrare `/welcome-test` |
| `DISCORD_GUILD_ID` | no | Registra il comando solo in un server (più veloce) |

Default: `Benvenuto {member} in /mettiti in testa le regole e divertiti` (`{member}` diventa la menzione di chi è entrato).

## Permessi Discord

Nel Developer Portal abilita **SERVER MEMBERS INTENT** sotto Bot → Privileged Gateway Intents.
Invita il bot con permessi di inviare messaggi, vedere i membri e **aggiungere reazioni** (serve per il 🌸 automatico):

```
https://discord.com/oauth2/authorize?client_id=CLIENT_ID&permissions=21655647296&scope=bot%20applications.commands
```

## Deploy su FadeHost

1. Pusha il repo su GitHub (quello che hai già qui).
2. FadeHost → **Bots → Host a bot** → **Discord bot** → **Your own repository**.
3. Repository URL: `https://github.com/simossz/DeadEnd`
4. Environment variables: `DISCORD_TOKEN`, `WELCOME_CHANNEL_ID` (+ le altre se serve).
5. Deploy. Ogni `git push` sul branch principale fa redeploy automatico.

[![Deploy to FadeHost](https://fadehost.com/deploy-button.svg)](https://laplace.fadehost.com/register?intent=bot&repo=https://github.com/simossz/DeadEnd)
