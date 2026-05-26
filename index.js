require('dotenv').config();

const {
    Client,
    GatewayIntentBits,
    EmbedBuilder,
    PermissionsBitField
} = require('discord.js');

const prefix = 'd!';
let welcomeChannelId = '';

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.once('ready', () => {
    console.log(`${client.user.tag} sudah online!`);
});

client.on('guildMemberAdd', async (member) => {

    const channel = member.guild.channels.cache.get(welcomeChannelId);

    if (!channel) return;

    const welcomeEmbed = new EmbedBuilder()
        .setColor('#5865F2')
        .setTitle('🎉 Welcome Member Baru')
        .setDescription(
            `Halo ${member} selamat datang di **${member.guild.name}**!`
        )
        .setImage(
            'https://media.tenor.com/GN73MKBawZYAAAAC/anime.gif'
        )
        .setTimestamp();

    channel.send({
        content: `👋 Sambut member baru ${member}!`,
        embeds: [welcomeEmbed]
    });
});

client.on('messageCreate', async (message) => {

    if (message.author.bot) return;

    if (!message.guild) return;

    if (message.content === prefix + 'setwelcome') {

        if (
            !message.member.permissions.has(
                PermissionsBitField.Flags.Administrator
            )
        ) {
            return message.reply('❌ Admin only!');
        }

        welcomeChannelId = message.channel.id;

        return message.reply(
            `✅ Welcome channel diatur ke ${message.channel}`
        );
    }

    if (message.content === prefix + 'rules') {

        const rulesEmbed = new EmbedBuilder()
            .setColor('#ff0000')
            .setTitle('📜 SERVER RULES')
            .setDescription(
`
1. Jangan spam
2. Jangan toxic
3. Hormati member lain
4. Gunakan channel sesuai topik

✨ Selamat menikmati server ✨
`
            )
            .setImage(
                'https://media.tenor.com/8z7S8n7K0tAAAAAC/neon-anime.gif'
            )
            .setTimestamp();

        message.channel.send({
            embeds: [rulesEmbed]
        });
    }

    if (message.content === prefix + 'ping') {
        message.reply('🏓 Pong!');
    }

    if (message.content === prefix + 'help') {

        const helpEmbed = new EmbedBuilder()
            .setColor('#5865F2')
            .setTitle('📖 COMMAND BOT')
            .setDescription(
`
d!setwelcome
d!rules
d!ping
d!help
`
            );

        message.channel.send({
            embeds: [helpEmbed]
        });
    }
});

client.login(process.env.TOKEN);