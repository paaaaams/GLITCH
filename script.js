const games = [
    {
        title: "MINECRAFT",
        genre: "SANDBOX",
        desc: "Бесконечный мир из блоков. Строй, выживай и воплощай свои самые смелые инженерные идеи.",
        link: "https://www.minecraft.net/ru-ru"
    },
    {
        title: "DETROIT: BECOME HUMAN",
        genre: "INTERACTIVE DRAMA",
        desc: "История о будущем, где андроиды обретают сознание. Каждое решение меняет судьбу мира.",
        link: "https://store.steampowered.com/app/1222140/Detroit_Become_Human/"
    },
    {
        title: "GENSHIN IMPACT",
        genre: "ACTION RPG",
        desc: "Путешествие по Тейвату. Исследуй огромный открытый мир и овладей силой стихий.",
        link: "https://genshin.hoyoverse.com/ru/"
    },
    {
        title: "ROBLOX",
        genre: "GAME PLATFORM",
        desc: "Вселенная виртуальных миров. Играй в миллионы игр или создавай свои собственные.",
        link: "https://www.roblox.com/"
    },
    {
        title: "REPO",
        genre: "CO-OP HORROR",
        desc: "Кооперативный хоррор про сбор долгов. Работайте сообща, чтобы выжить и выполнить план.",
        link: "https://store.steampowered.com/app/3241660/REPO/"
    },
    {
        title: "GTA 5",
        genre: "ACTION ADVENTURE",
        desc: "Криминальная сага в Лос-Сантосе. Свобода действий, ограбления и огромный живой город.",
        link: "https://store.steampowered.com/app/271590/Grand_Theft_Auto_V/"
    },
    {
        title: "DOTA 2",
        genre: "MOBA",
        desc: "Битва древних. Сложная командная стратегия, где важен каждый клик и тактическое решение.",
        link: "https://store.steampowered.com/app/570/Dota_2/"
    },
    {
        title: "PUBG: BATTLEGROUNDS",
        genre: "BATTLE ROYALE",
        desc: "Реалистичное выживание на 100 человек. Найди снаряжение и стань последним выжившим.",
        link: "https://store.steampowered.com/app/578080/PUBG_BATTLEGROUNDS/"
    },
    {
        title: "FORTNITE",
        genre: "BATTLE ROYALE",
        desc: "Яркие сражения со строительством и постоянными ивентами мирового масштаба.",
        link: "https://www.fortnite.com/"
    },
    {
        title: "CS 2",
        genre: "TACTICAL SHOOTER",
        desc: "Легендарный тактический шутер на движке Source 2. Точность и командная тактика.",
        link: "https://store.steampowered.com/app/730/CounterStrike_2/"
    },
    {
        title: "VALORANT",
        genre: "HERO SHOOTER",
        desc: "Смесь точной стрельбы и уникальных способностей персонажей в формате 5 на 5.",
        link: "https://playvalorant.com/"
    },
    {
        title: "AMONG US",
        genre: "SOCIAL DEDUCTION",
        desc: "Найди предателя на космическом корабле или устрани команду, оставаясь незамеченным.",
        link: "https://store.steampowered.com/app/945360/Among_Us/"
    },
    {
        title: "THE SIMS 4",
        genre: "LIFE SIMULATOR",
        desc: "Симулятор жизни. Создавай уникальных персонажей, строй дома и управляй их реальностью.",
        link: "https://store.steampowered.com/app/1222670/The_Sims_4/"
    },
    {
        title: "THE LAST OF US PART I",
        genre: "ACTION SURVIVAL",
        desc: "Эмоциональное путешествие Джоэла и Элли в мире, охваченном пандемией грибка.",
        link: "https://store.steampowered.com/app/1888930/Odni_iz_nas_CHast_I/"
    },
    {
        title: "CALL OF DUTY",
        genre: "FPS",
        desc: "Динамичные перестрелки и кинематографичные миссии в самом известном военном шутере.",
        link: "https://store.steampowered.com/app/1938090/Call_of_Duty/"
    },
    {
        title: "POPPY PLAYTIME",
        genre: "HORROR PUZZLE",
        desc: "Разгадай тайны заброшенной фабрики игрушек Playtime Co. и спасайся от Хагги Вагги.",
        link: "https://store.steampowered.com/app/1721470/Poppy_Playtime/"
    }
];

// ЛОГИКА ОТОБРАЖЕНИЯ (Остается прежней)
const grid = document.getElementById('gameGrid');
const searchInput = document.getElementById('searchInput');

function render(list) {
    grid.innerHTML = '';
    list.forEach((game, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.style.animationDelay = `${index * 0.05}s`;
        card.innerHTML = `
            <small style="color:var(--accent-primary); font-weight: 800; letter-spacing: 1px;">${game.genre}</small>
            <h3 style="margin: 10px 0; font-size: 1.5rem;">${game.title}</h3>
            <p style="color:#a0a0a0; font-size: 0.95rem; line-height: 1.6;">${game.desc}</p>
            <a href="${game.link}" target="_blank" class="btn">PLAY NOW</a>
        `;
        grid.appendChild(card);
    });
}

searchInput.addEventListener('input', (e) => {
    const val = e.target.value.toLowerCase().trim();
    const filtered = games.filter(g =>
        g.title.toLowerCase().includes(val) ||
        g.genre.toLowerCase().includes(val)
    );
    render(filtered);
});

render(games);