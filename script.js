const notice = document.getElementById("notice");
let noticeTimer;

function showNotice(message) {
  notice.textContent = message;
  notice.classList.add("visible");
  window.clearTimeout(noticeTimer);
  noticeTimer = window.setTimeout(() => {
    notice.classList.remove("visible");
  }, 2600);
}

const settingsScreen = document.getElementById("settings-screen");

const leagueScreen = document.getElementById("league-screen");
const leagueMainPanel = document.getElementById("league-main-panel");
const leagueRegionsPanel = document.getElementById("league-regions-panel");
const leagueClubsPanel = document.getElementById("league-clubs-panel");
const firstLeagueClubs = document.getElementById("first-league-clubs");
const secondLeagueClubs = document.getElementById("second-league-clubs");
const secondLeagueClubsPanel = document.getElementById("second-league-clubs-panel");
const thirdLeagueEastPanel = document.getElementById("third-league-east-panel");
const thirdLeagueCentralPanel = document.getElementById("third-league-central-panel");
const thirdLeagueWestPanel = document.getElementById("third-league-west-panel");

const regionalLeaguePanel = document.getElementById("regional-league-panel");
const regionalLeagueTitle = document.getElementById("regional-league-title");
const regionalLeagueOptions = document.getElementById("regional-league-options");
const regionalClubPlaceholder = document.getElementById("regional-club-placeholder");
const regionalClubTitle = document.getElementById("regional-club-title");

const regionalLeagueData = {
  "4. Liga": [
    { group: "Východ", regions: ["Východ"] },
    { group: "Stred", regions: ["Stred"] },
    { group: "Západ", regions: ["Bratislava", "Západ"] }
  ],
  "5. Liga": [
    { group: "Východ", regions: ["Juh", "Sever"] },
    { group: "Stred", regions: ["Stred"] },
    { group: "Západ", regions: ["Bratislava", "Juhovýchod", "Severozápad"] }
  ],
  "6. Liga": [
    { group: "Východ", regions: ["Košice-Gemer", "Šariš", "Tatry", "Vihorlat-Dukla", "Zemplín"] },
    { group: "Stred", regions: ["Stred"] },
    { group: "Západ", regions: ["Bratislava-Mesto", "Bratislava-Vidiek", "Juh", "Sever", "Severovýchod", "Stred", "Východ", "Západ"] }
  ],
  "7. Liga": [
    { group: "Východ", regions: ["Bardejov", "Humenné", "Košice-Okolie", "Michalovce A", "Michalovce B", "Prešov", "Rožňava", "Spiš", "Stará Ľubovňa", "Svidník", "Tatry", "Trebišov", "Vranov nad Topľou"] },
    { group: "Stred", regions: ["Banská Bystrica", "Kysuce", "Liptov", "Lučenec", "Orava", "Rimavská Sobota", "Veľký Krtiš", "Žiar nad Hronom", "Žilina", "Zvolen"] },
    { group: "Západ", regions: ["Bratislava-Mesto", "Bratislava-Vidiek", "Dunajská Streda", "Galanta", "Komárno", "Levice", "Nitra", "Nové Zámky", "Považská Bystrica", "Prievidza", "Senica", "Topoľčany", "Trenčín", "Trnava"] }
  ],
  "8. Liga": [
    { group: "Východ", regions: ["Bardejov", "Humenné", "Košice-Okolie", "Prešov", "Tatry"] },
    { group: "Stred", regions: ["Banská Bystrica", "Liptov", "Martin", "Orava", "Žiar nad Hronom", "Žilina", "Zvolen"] },
    { group: "Západ", regions: ["Dunajská Streda", "Levice", "Nitra A", "Nitra B", "Nové Zámky", "Piešťany-Hlohovec", "Považská Bystrica", "Prievidza A", "Prievidza B", "Senica", "Topoľčany", "Trenčín Juh", "Trenčín Sever", "Trnava"] }
  ],
  "9. Liga": [
    { group: "Východ", regions: ["Prešov"] },
    { group: "Stred", regions: ["Liptov", "Žilina"] },
    { group: "Západ", regions: ["Prievidza A", "Prievidza B", "Senica", "Trenčín", "Trnava"] }
  ]
};

let regionalMapCounter = 0;
function regionalMapMarkup(region) {
  const clipId = "slovakia-map-clip-" + regionalMapCounter++;
  // Upravená vektorová silueta podľa skutočnej mapy krajov Slovenska.
  const outline = "M5 38 L12 33 L18 34 L23 27 L31 28 L37 22 L46 24 L52 19 L61 22 L68 18 L77 20 L84 16 L94 19 L103 17 L111 21 L120 19 L128 24 L137 22 L146 26 L154 25 L162 30 L171 29 L180 34 L190 33 L198 39 L207 42 L213 48 L208 54 L199 55 L194 61 L184 60 L177 67 L166 65 L158 72 L147 69 L139 75 L127 72 L118 78 L106 73 L96 77 L85 72 L75 76 L65 70 L55 73 L46 66 L36 68 L29 61 L20 62 L14 55 L8 53 Z";
  const westBoundary = "M69 18 C65 27 75 32 68 41 C63 50 75 57 68 66 C64 72 69 76 67 73";
  const eastBoundary = "M137 22 C132 30 143 36 135 45 C129 54 142 61 135 70 C132 74 136 77 137 75";
  const fills = {
    "Západ": { west: "#c8f169", central: "#344750", east: "#344750" },
    "Stred": { west: "#344750", central: "#c8f169", east: "#344750" },
    "Východ": { west: "#344750", central: "#344750", east: "#c8f169" }
  }[region] || { west: "#344750", central: "#344750", east: "#344750" };
  const west = "M0 0 H70 C65 27 75 32 68 41 C63 50 75 57 68 66 C64 72 69 76 67 100 H0 Z";
  const central = "M70 0 H140 C132 30 143 36 135 45 C129 54 142 61 135 70 C132 74 136 77 137 100 H67 C69 76 64 72 68 66 C75 57 63 50 68 41 C75 32 65 27 70 0 Z";
  const east = "M140 0 H220 V100 H137 C136 77 132 74 135 70 C142 61 129 54 135 45 C143 36 132 30 140 0 Z";
  return '<svg class="regional-map" viewBox="0 0 220 100" role="img" aria-label="Mapa Slovenska rozdelená na západ, stred a východ; zvýraznený región: ' + region + '" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="' + clipId + '"><path d="' + outline + '"/></clipPath></defs><path class="map-base" d="' + outline + '"/><g clip-path="url(#' + clipId + ')"><path d="' + west + '" fill="' + fills.west + '"/><path d="' + central + '" fill="' + fills.central + '"/><path d="' + east + '" fill="' + fills.east + '"/><path d="' + westBoundary + '" class="map-region-boundary"/><path d="' + eastBoundary + '" class="map-region-boundary"/></g><path class="map-outline" d="' + outline + '"/></svg>';
}

function showRegionalLeague(leagueName) {
  regionalLeagueTitle.textContent = leagueName.toUpperCase();
  regionalLeagueOptions.replaceChildren();
  regionalLeagueData[leagueName].forEach(section => {
    const group = document.createElement("section");
    group.className = "regional-group";
    const heading = document.createElement("h3");
    heading.className = "regional-group-title";
    heading.textContent = section.group;
    const headingRow = document.createElement("div");
    headingRow.className = "regional-group-heading";
    headingRow.innerHTML = regionalMapMarkup(section.group);
    headingRow.appendChild(heading);
    const options = document.createElement("div");
    options.className = "league-options";
    section.regions.forEach(region => {
      const fullName = leagueName + " " + region;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "league-option";
      button.innerHTML = '<span class="league-number">' + section.group.charAt(0) + '</span><span></span><span class="league-arrow">›</span>';
      button.querySelector("span:nth-child(2)").textContent = fullName;
      button.addEventListener("click", () => {
        regionalLeaguePanel.hidden = true;
        regionalClubPlaceholder.hidden = false;
        regionalClubTitle.textContent = fullName.toUpperCase();
      });
      options.appendChild(button);
    });
    group.append(headingRow, options);
    regionalLeagueOptions.appendChild(group);
  });
  leagueMainPanel.hidden = true;
  regionalLeaguePanel.hidden = false;
}


const firstLeagueClubData = [
  { name: "Banská Bystrica", colors: ["#d92735", "#f4f4f2"], colorNames: "Červená · Biela", emblem: '<path d="M10 39 L21 19 L29 29 L36 15 L47 39 Z" fill="currentColor"/><path d="M13 43 H44" stroke="currentColor" stroke-width="3"/>' },
  { name: "Dunajská Streda", colors: ["#f4d21f", "#2464c5"], colorNames: "Žltá · Modrá", emblem: '<path d="M10 35 Q18 27 26 35 T42 35 M10 43 Q18 35 26 43 T42 43" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="36" cy="17" r="7" fill="currentColor"/>' },
  { name: "Komárno", colors: ["#813bb5", "#f4f4f2"], colorNames: "Fialová · Biela", emblem: '<path d="M13 42 V24 H20 V18 H26 V24 H32 V15 H39 V24 H45 V42 Z" fill="currentColor"/><path d="M10 45 H48" stroke="currentColor" stroke-width="3"/>' },
  { name: "Košice", colors: ["#70c9ed", "#f2d52e"], colorNames: "Svetlomodrá · Žltá", emblem: '<path d="M26 12 L30 23 L42 23 L33 31 L36 43 L26 36 L16 43 L19 31 L10 23 L22 23 Z" fill="currentColor"/>' },
  { name: "Michalovce", colors: ["#2464c5", "#f2d52e"], colorNames: "Modrá · Žltá", emblem: '<circle cx="26" cy="29" r="15" fill="none" stroke="currentColor" stroke-width="3"/><path d="M26 14 V44 M11 29 H41 M16 19 L36 39 M36 19 L16 39" stroke="currentColor" stroke-width="2.5"/>' },
  { name: "Podbrezová", colors: ["#d92735", "#f4f4f2"], colorNames: "Červená · Biela", emblem: '<path d="M26 12 L39 19 V33 Q35 42 26 47 Q17 42 13 33 V19 Z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M26 18 V40 M18 29 H34" stroke="currentColor" stroke-width="3"/>' },
  { name: "Ružomberok", colors: ["#f4f4f2", "#2864a5"], colorNames: "Biela · Modrá", emblem: '<path d="M10 40 L22 19 L29 30 L36 15 L47 40 Z" fill="currentColor"/><path d="M17 40 L25 29 L31 36 L38 26 L45 40" fill="none" stroke="#2864a5" stroke-width="2"/>' },
  { name: "S. Bratislava", colors: ["#70c9ed", "#f4f4f2"], colorNames: "Svetlomodrá · Biela", emblem: '<path d="M12 42 V28 H19 V19 H25 V42 M27 42 V13 H34 V42 M36 42 V24 H43 V42" fill="none" stroke="currentColor" stroke-width="4"/><path d="M9 45 H47" stroke="currentColor" stroke-width="3"/>' },
  { name: "Skalica", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela", emblem: '<path d="M26 12 C18 23 14 29 14 36 A12 12 0 0 0 38 36 C38 29 34 23 26 12 Z" fill="currentColor"/><path d="M20 36 Q26 29 32 36" fill="none" stroke="#279b55" stroke-width="2.5"/>' },
  { name: "Trenčín", colors: ["#d92735", "#f4f4f2"], colorNames: "Červená · Biela", emblem: '<path d="M11 40 L18 22 L25 31 L33 16 L42 40 Z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M16 43 H44 M21 36 H37" stroke="currentColor" stroke-width="3"/>' },
  { name: "Trnava", colors: ["#d92735", "#202328"], colorNames: "Červená · Čierna", emblemColor: "#f4f4f2", emblem: '<circle cx="26" cy="29" r="14" fill="none" stroke="currentColor" stroke-width="3"/><path d="M26 15 L29 25 L40 25 L31 32 L34 43 L26 36 L18 43 L21 32 L12 25 L23 25 Z" fill="currentColor"/>' },
  { name: "Žilina", colors: ["#279b55", "#f2d52e"], colorNames: "Zelená · Žltá", emblem: '<path d="M26 12 L12 43 H40 Z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M26 19 V42 M18 34 H34 M21 27 H31" stroke="currentColor" stroke-width="3"/>' }
];


const secondLeagueClubData = [
  { name: "Bytča", colors: ["#7861c9", "#f4f4f2"], colorNames: "Modrofialová · Biela", emblem: '<path d="M26 12 L31 23 L43 23 L34 31 L37 44 L26 36 L15 44 L18 31 L9 23 L21 23 Z" fill="currentColor"/>' },
  { name: "Galanta", colors: ["#f4f4f2", "#202328"], colorNames: "Biela · Čierna", medallion: true, emblem: '<path d="M26 13 L30 23 L41 23 L32 30 L35 42 L26 35 L17 42 L20 30 L11 23 L22 23 Z" fill="currentColor"/>' },
  { name: "Humenné", colors: ["#f2d52e", "#2464c5"], colorNames: "Žltá · Modrá", emblem: '<path d="M10 38 L26 13 L42 38 Z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M26 21 V39 M18 32 H34" stroke="currentColor" stroke-width="3"/>' },
  { name: "I. Bratislava", colors: ["#d92735", "#f2d52e"], colorNames: "Červená · Žltá", emblem: '<path d="M12 41 L26 15 L40 41 Z" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="26" cy="31" r="5" fill="currentColor"/>' },
  { name: "Lehota pod Vtáčnikom", colors: ["#d92735", "#f2d52e"], colorNames: "Červená · Žltá", emblem: '<path d="M12 39 H40 L26 15 Z" fill="currentColor"/><path d="M18 35 H34" stroke="#f4f4f2" stroke-width="2"/>' },
  { name: "Liptovský Mikuláš", colors: ["#f2d52e", "#f4f4f2"], colorNames: "Žltá · Biela", emblem: '<path d="M10 40 L20 21 L27 30 L34 16 L43 40 Z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M16 43 H38" stroke="currentColor" stroke-width="3"/>' },
  { name: "Malženice", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela", emblem: '<path d="M26 12 C17 24 13 30 13 36 A13 13 0 0 0 39 36 C39 30 35 24 26 12 Z" fill="currentColor"/>' },
  { name: "Petržalka", colors: ["#202328", "#f4f4f2"], colorNames: "Čierna · Biela", medallion: true, emblem: '<path d="M26 13 L30 23 L41 23 L32 30 L35 42 L26 35 L17 42 L20 30 L11 23 L22 23 Z" fill="currentColor"/>' },
  { name: "Pohronie", colors: ["#f4f4f2", "#2864a5"], colorNames: "Biela · Modrá", emblem: '<path d="M10 39 Q18 28 26 39 T42 39 M10 45 Q18 34 26 45 T42 45" fill="none" stroke="currentColor" stroke-width="3"/>' },
  { name: "Považská Bystrica", colors: ["#e34a32", "#2864a5"], colorNames: "Červeno-oranžová · Modrá", emblem: '<path d="M26 12 L41 21 L36 40 L26 47 L16 40 L11 21 Z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M17 29 H35 M26 19 V39" stroke="currentColor" stroke-width="3"/>' },
  { name: "Prešov", colors: ["#83c66f", "#f4f4f2"], colorNames: "Svetlozelená · Biela", emblem: '<path d="M26 12 L40 25 L34 43 H18 L12 25 Z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M19 30 L26 22 L33 30 L26 38 Z" fill="currentColor"/>' },
  { name: "S. Bratislava B", colors: ["#70c9ed", "#f4f4f2"], colorNames: "Svetlomodrá · Biela", emblem: '<path d="M12 42 V28 H19 V19 H25 V42 M27 42 V13 H34 V42 M36 42 V24 H43 V42" fill="none" stroke="currentColor" stroke-width="4"/><path d="M9 45 H47" stroke="currentColor" stroke-width="3"/>' },
  { name: "Šamorín", colors: ["#4c87d0", "#f4f4f2"], colorNames: "Svetlomodrá · Biela", emblem: '<path d="M12 39 L26 14 L40 39 Z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M18 39 L26 25 L34 39" fill="none" stroke="currentColor" stroke-width="2.5"/>' },
  { name: "Žilina B", colors: ["#279b55", "#f2d52e"], colorNames: "Zelená · Žltá", emblem: '<path d="M26 12 L12 43 H40 Z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M26 19 V42 M18 34 H34 M21 27 H31" stroke="currentColor" stroke-width="3"/>' },
  { name: "Zlaté Moravce", colors: ["#d92735", "#17365d"], colorNames: "Červená · Tmavomodrá", emblemColor: "#f4f4f2", emblem: '<path d="M26 12 L40 21 V34 L26 45 L12 34 V21 Z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M26 19 V38 M17 28 H35" stroke="currentColor" stroke-width="3"/>' },
  { name: "Zvolen", colors: ["#2864a5", "#d92735"], colorNames: "Modrá · Červená", emblemColor: "#f4f4f2", emblem: '<path d="M12 40 L26 14 L40 40 Z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M26 21 V40 M18 32 H34" stroke="currentColor" stroke-width="3"/>' }
];


const thirdLeagueEastData = [
  { name: "Bardejov", colors: ["#d92735", "#f4f4f2"], colorNames: "Červená · Biela" },
  { name: "Kežmarok", colors: ["#f2d52e", "#17365d"], colorNames: "Žltá · Tmavomodrá" },
  { name: "L. Košice", colors: ["#a91f2b", "#d5a52b"], colorNames: "Tmavšia červená · Zlatá" },
  { name: "Lipany", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela" },
  { name: "Medzev", colors: ["#45406f", "#f4f4f2"], colorNames: "Tmavomodrá-fialová · Biela" },
  { name: "Poprad", colors: ["#171d2b", "#d5a52b"], colorNames: "Tmavomodrá až čierna · Zlatá" },
  { name: "Raslavice", colors: ["#d92735", "#f4f4f2"], colorNames: "Červená · Biela" },
  { name: "S. Košice", colors: ["#d92735", "#2864c5"], colorNames: "Červená · Modrá" },
  { name: "Sabinov", colors: ["#f4f4f2", "#d92735"], colorNames: "Biela · Červená" },
  { name: "Snina", colors: ["#202328", "#f4f4f2"], colorNames: "Čierna · Biela" },
  { name: "Stará Ľubovňa", colors: ["#72283d", "#f4f4f2"], colorNames: "Bordová · Biela" },
  { name: "Stropkov", colors: ["#d92735", "#f4f4f2"], colorNames: "Červená · Biela" },
  { name: "Vranov", colors: ["#8bcf78", "#f4f4f2"], colorNames: "Svetlejšia zelená · Biela" }
];

const thirdLeagueCentralData = [
  { ...firstLeagueClubData[0], name: "Banská Bystrica B" },
  { name: "Čadca", colors: ["#2864c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Dolný Kubín", colors: ["#70c9ed", "#202328"], colorNames: "Svetlomodrá · Čierna" },
  { name: "Fiľakovo", colors: ["#f4f4f2", "#279b55"], colorNames: "Biela · Zelená" },
  { name: "Kalinovo", colors: ["#202328", "#279b55"], colorNames: "Čierna · Zelená" },
  { name: "Kysucké Nové Mesto", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela" },
  { name: "Lučenec", colors: ["#ed8a24", "#92999f"], colorNames: "Oranžová · Sivá" },
  { name: "Martin", colors: ["#2864c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Medzibrod", colors: ["#2864c5", "#f2d52e"], colorNames: "Modrá · Žltá" },
  { name: "Námestovo", colors: ["#f4f4f2", "#f2d52e"], colorNames: "Biela · Žltá" },
  { name: "Oravské Veselé", colors: ["#279b55", "#f2d52e"], colorNames: "Zelená · Žltá" },
  { name: "Podkonice", colors: ["#2864c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Rimavská Sobota", colors: ["#d92735", "#f4f4f2"], colorNames: "Červená · Biela" },
  { ...firstLeagueClubData[6], name: "Ružomberok B" }
];

const thirdLeagueWestData = [
  { name: "Beluša", colors: ["#17365d", "#f4f4f2"], colorNames: "Tmavomodrá · Biela" },
  { name: "Častkovce", colors: ["#d92735", "#17365d"], colorNames: "Červená · Tmavomodrá" },
  { name: "Dunajská Lužná", colors: ["#2864c5", "#f2d52e"], colorNames: "Modrá · Žltá" },
  { ...firstLeagueClubData[1], name: "Dunajská Streda B" },
  { name: "Gabčíkovo", colors: ["#2864c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { ...firstLeagueClubData[2], name: "Komárno B" },
  { name: "Myjava", colors: ["#202328", "#f4f4f2"], colorNames: "Čierna · Biela" },
  { name: "Nitra", colors: ["#2864c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Nové Zámky", colors: ["#176b3a", "#f4f4f2"], colorNames: "Tmavozelená · Biela" },
  { name: "Prievidza", colors: ["#f4f4f2", "#f2d52e"], colorNames: "Biela · Žltá" },
  { name: "Púchov", colors: ["#d92735", "#202328"], colorNames: "Červená · Čierna" },
  { name: "Rača", colors: ["#d92735", "#f2d52e"], colorNames: "Červená · Žltá" },
  { name: "Šaľa", colors: ["#2864c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Senec", colors: ["#2864c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { ...firstLeagueClubData[9], name: "Trenčín B" },
  { name: "Veľké Ludince", colors: ["#b6ed18", "#f2d52e"], colorNames: "Krikľavá zelená · Žltá" }
];

function colorLuminance(hex) {
  const values = hex.replace("#", "").match(/.{2}/g).map(value => parseInt(value, 16) / 255);
  const linear = values.map(value => value <= 0.04045 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4));
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function crestMarkup(club, index) {
  const fallbackEmblems = [
    '<path d="M26 12 L30 23 L42 23 L33 31 L36 44 L26 36 L16 44 L19 31 L10 23 L22 23 Z" fill="currentColor"/>',
    '<circle cx="26" cy="29" r="14" fill="none" stroke="currentColor" stroke-width="3"/><path d="M26 15 V43 M12 29 H40" stroke="currentColor" stroke-width="3"/>',
    '<path d="M10 40 L26 14 L42 40 Z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M26 22 V40" stroke="currentColor" stroke-width="3"/>',
    '<path d="M13 42 V23 L26 14 L39 23 V42 Z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M20 42 V30 H32 V42" fill="currentColor"/>',
    '<path d="M12 38 Q26 12 40 38 Q26 48 12 38 Z" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="26" cy="31" r="5" fill="currentColor"/>',
    '<path d="M26 12 L40 21 V36 L26 46 L12 36 V21 Z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M18 29 H34 M26 21 V38" stroke="currentColor" stroke-width="3"/>',
    '<path d="M12 42 L20 18 L26 29 L33 14 L41 42 Z" fill="currentColor"/>',
    '<path d="M13 18 H39 V40 H13 Z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M18 34 L26 22 L34 34" fill="none" stroke="currentColor" stroke-width="3"/>',
    '<path d="M26 12 C18 23 14 29 14 36 A12 12 0 0 0 38 36 C38 29 34 23 26 12 Z" fill="currentColor"/>',
    '<path d="M10 39 H42 M14 32 H38 M18 25 H34 M22 18 H30" stroke="currentColor" stroke-width="3"/>',
    '<path d="M26 13 L40 29 L26 45 L12 29 Z" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="26" cy="29" r="5" fill="currentColor"/>',
    '<path d="M12 42 V18 H40 V42 Z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M18 36 L26 24 L34 36" fill="none" stroke="currentColor" stroke-width="3"/>'
  ];
  const emblem = club.emblem || fallbackEmblems[index % fallbackEmblems.length];
  const shieldShapes = [
    "M4 4 H48 V33 Q44 48 26 57 Q8 48 4 33 Z",
    "M5 4 H47 V36 L26 57 L5 36 Z",
    "M4 7 Q26 1 48 7 V34 Q43 49 26 56 Q9 49 4 34 Z",
    "M5 4 H47 V31 Q47 46 26 57 Q5 46 5 31 Z",
    "M4 4 H48 V37 L26 56 L4 37 Z",
    "M6 4 H46 V34 Q43 49 26 57 Q9 49 6 34 Z"
  ];
  const shield = shieldShapes[index % shieldShapes.length];
  const firstIsLight = colorLuminance(club.colors[0]) > 0.48;
  const secondIsLight = colorLuminance(club.colors[1]) > 0.48;
  const medallion = club.medallion || firstIsLight !== secondIsLight;
  const ink = club.emblemColor || (firstIsLight && secondIsLight ? "#17232d" : "#f4f4f2");
  const symbol = medallion
    ? '<circle cx="26" cy="29" r="15.5" fill="#f4f4f2" stroke="#17232d" stroke-width="1.5"/><g color="#17232d">' + emblem + '</g>'
    : '<g color="' + ink + '">' + emblem + '</g>';
  return '<svg class="club-crest" viewBox="0 0 52 60" aria-hidden="true">' +
    '<defs><clipPath id="crest-' + index + '"><path d="' + shield + '"/></clipPath></defs>' +
    '<g clip-path="url(#crest-' + index + ')"><rect width="52" height="60" fill="' + club.colors[0] + '"/>' +
    '<path d="M26 0 H52 V60 H26 Z" fill="' + club.colors[1] + '"/>' +
    '<path d="M0 47 L52 17 V60 H0 Z" fill="rgba(0,0,0,.10)"/>' + symbol + '</g>' +
    '<path d="' + shield + '" fill="none" stroke="#e9eef0" stroke-width="2.2"/>' +
    '<path d="M5 5 H47" stroke="rgba(255,255,255,.55)" stroke-width="1"/></svg>';
}

function renderClubList(clubs, container, leagueName, offset) {
  clubs.forEach((club, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "club-option";
    button.innerHTML = `${crestMarkup(club, index + offset)}<span class="club-name">${club.name}</span><span class="club-colors">${club.colorNames}</span><span class="league-arrow">›</span>`;
    button.addEventListener("click", () => {
      const selectedClub = { name: club.name, colors: club.colors, colorNames: club.colorNames, emblem: club.emblem || null, league: leagueName };
      try { localStorage.setItem("sfm-selected-club", JSON.stringify(selectedClub)); } catch (error) {}
      const language = localStorage.getItem("sfm-language") || "sk";
      const notice = language === "en" ? `${club.name} is your selected club. Selection saved.`
        : language === "sh" ? `${club.name} je tvuj vybraný klub. Vyber uloženy.`
        : `${club.name} vybraný klub. Výber uložený.`;
      showNotice(notice);
    });
    container.appendChild(button);
  });
}

renderClubList(firstLeagueClubData, firstLeagueClubs, "1. Liga", 0);
renderClubList(secondLeagueClubData, secondLeagueClubs, "2. Liga", 12);
renderClubList(thirdLeagueEastData, document.getElementById("third-league-east-clubs"), "3. Liga Východ", 28);
renderClubList(thirdLeagueCentralData, document.getElementById("third-league-central-clubs"), "3. Liga Stred", 41);
renderClubList(thirdLeagueWestData, document.getElementById("third-league-west-clubs"), "3. Liga Západ", 55);

document.getElementById("new-career").addEventListener("click", () => {
  leagueMainPanel.hidden = false;
  leagueRegionsPanel.hidden = true;
  leagueScreen.hidden = false;
});

function navigateBack() {
  if (!settingsScreen.hidden) {
    settingsScreen.hidden = true;
    return;
  }
  if (!leagueScreen.hidden) {
    if (!regionalClubPlaceholder.hidden) {
      regionalClubPlaceholder.hidden = true;
      regionalLeaguePanel.hidden = false;
    } else if (!regionalLeaguePanel.hidden) {
      regionalLeaguePanel.hidden = true;
      leagueMainPanel.hidden = false;
    } else if (!thirdLeagueEastPanel.hidden || !thirdLeagueCentralPanel.hidden || !thirdLeagueWestPanel.hidden) {
      thirdLeagueEastPanel.hidden = true;
      thirdLeagueCentralPanel.hidden = true;
      thirdLeagueWestPanel.hidden = true;
      leagueRegionsPanel.hidden = false;
    } else if (!secondLeagueClubsPanel.hidden) {
      secondLeagueClubsPanel.hidden = true;
      leagueMainPanel.hidden = false;
    } else if (!leagueClubsPanel.hidden) {
      leagueClubsPanel.hidden = true;
      leagueMainPanel.hidden = false;
    } else if (!leagueRegionsPanel.hidden) {
      leagueRegionsPanel.hidden = true;
      leagueMainPanel.hidden = false;
    } else {
      leagueScreen.hidden = true;
    }
  }
}

document.getElementById("league-back").addEventListener("click", navigateBack);
document.getElementById("settings-back").addEventListener("click", navigateBack);
window.addEventListener("nativeback", navigateBack);

document.getElementById("third-league").addEventListener("click", () => {
  leagueMainPanel.hidden = true;
  leagueRegionsPanel.hidden = false;
});

document.querySelectorAll("[data-league]").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.league === "1. Liga") {
      leagueMainPanel.hidden = true;
      leagueClubsPanel.hidden = false;
    } else if (button.dataset.league === "2. Liga") {
      leagueMainPanel.hidden = true;
      secondLeagueClubsPanel.hidden = false;
    } else if (regionalLeagueData[button.dataset.league]) {
      showRegionalLeague(button.dataset.league);
    }
  });
});

const thirdLeaguePanels = {
  "3. Liga Východ": thirdLeagueEastPanel,
  "3. Liga Stred": thirdLeagueCentralPanel,
  "3. Liga Západ": thirdLeagueWestPanel
};

document.querySelectorAll("[data-region]").forEach((button) => {
  button.addEventListener("click", () => {
    leagueRegionsPanel.hidden = true;
    thirdLeaguePanels[button.dataset.region].hidden = false;
  });
});

document.getElementById("continue-career").addEventListener("click", () => {
  const language = localStorage.getItem("sfm-language") || "sk";
  const notice = language === "en" ? "You don’t have a saved career yet."
    : language === "sh" ? "Ešči nemáš uloženú žadnu kariéru"
    : "Zatiaľ nemáš uloženú žiadnu kariéru.";
  showNotice(notice);
});

document.getElementById("settings").addEventListener("click", () => {
  settingsScreen.hidden = false;
});

const volumeSlider = document.getElementById("volume-slider");
const volumeValue = document.getElementById("volume-value");

let savedVolume = 70;
try {
  const storedVolume = localStorage.getItem("sfm-volume");
  if (storedVolume !== null && Number.isFinite(Number(storedVolume))) {
    savedVolume = Math.min(100, Math.max(0, Number(storedVolume)));
  }
} catch (error) {
  // The slider still works for this session if storage is unavailable.
}

volumeSlider.value = String(savedVolume);
volumeValue.value = `${savedVolume} %`;
volumeValue.textContent = `${savedVolume} %`;

volumeSlider.addEventListener("input", () => {
  const value = Number(volumeSlider.value);
  volumeValue.value = `${value} %`;
  volumeValue.textContent = `${value} %`;
  try {
    localStorage.setItem("sfm-volume", String(value));
  } catch (error) {
    // Keep the current value in the interface if storage is unavailable.
  }
});


// Experimental menu translations (beta): only the main menu, settings and league selection.
const menuTranslations = {
  en: {
    "FUTBALOVÝ MANAŽMENT": "FOOTBALL MANAGEMENT",
    "SLOVENSKÝ FUTBALOVÝ MANAŽÉR · PRE-ALPHA 0.1": "SLOVAK FOOTBALL MANAGER · PRE-ALPHA 0.1",
    "TVOJ KLUB. TVOJE ROZHODNUTIA.": "YOUR CLUB. YOUR DECISIONS.",
    "Klub je tvoj vybraný klub. Výber uložený.": "Club is your selected club. Selection saved.",
    "Zatiaľ nemáš uloženú žiadnu kariéru.": "You don’t have a saved career yet.",
    "SLOVENSKÝ": "SLOVAK",
    "FUTBALOVÝ": "FOOTBALL",
    "MANAŽÉR": "MANAGER",
    "Vybuduj klub. Píš vlastnú históriu.": "Build a club. Write your own history.",
    "Nová kariéra": "New career",
    "Pokračovať": "Continue",
    "Nastavenia": "Settings",
    "NEOFICIÁLNY FANÚŠIKOVSKÝ PROJEKT": "UNOFFICIAL FAN PROJECT",
    "Späť": "Back",
    "PREFERENCIE HRY": "GAME PREFERENCES",
    "PRISPÔSOB SI HRU": "CUSTOMIZE YOUR GAME",
    "NASTAVENIA": "SETTINGS",
    "Zvuk": "Game audio",
    "Hlasitosť hry": "Volume",
    "Ovládanie hlasitosti je pripravené. Zvuky pridáme neskôr.": "Volume control is ready. Sounds will be added later.",
    "Jazyk": "Language",
    "Šariščina": "Šariščina",
    "Jazyk rozhrania": "Interface language",
    "Aktívny": "Active",
    "Beta": "Beta",
    "Jazyky sú v beta verzii. Preložené sú zatiaľ iba hlavné menu, nastavenia a výber ligy/regiónu.": "Languages are in beta. Only the main menu, settings and league/region selection are translated for now.",
    "NOVÁ KARIÉRA": "NEW CAREER",
    "ZAČNI SVOJU CESTU": "BEGIN YOUR JOURNEY",
    "VYBER SI LIGU": "SELECT A LEAGUE",
    "1. Liga": "1st league",
    "2. Liga": "2nd league",
    "3. Liga": "3rd league",
    "VYBER REGIÓNU": "SELECT A REGION",
    "3. LIGA": "3rd LEAGUE",
    "3. Liga Východ": "3rd league East",
    "3. Liga Stred": "3rd league Central",
    "3. Liga Západ": "3rd league West",
    "VYBER SVOJ KLUB": "SELECT YOUR CLUB",
    "1. LIGA": "1st LEAGUE",
    "2. LIGA": "2nd LEAGUE",
    "3. LIGA VÝCHOD": "3rd LEAGUE EAST",
    "3. LIGA STRED": "3rd LEAGUE CENTRAL",
    "3. LIGA ZÁPAD": "3rd LEAGUE WEST",
    "Červená": "Red", "Biela": "White", "Žltá": "Yellow", "Modrá": "Blue",
    "Fialová": "Purple", "Svetlomodrá": "Light blue", "Čierna": "Black",
    "Zelená": "Green", "Modrofialová": "Blue-purple", "Červeno-oranžová": "Red-orange",
    "Svetlozelená": "Light green", "Tmavomodrá": "Dark blue",
    "Tmavšia červená": "Darker red", "Zlatá": "Gold",
    "Tmavomodrá-fialová": "Dark blue-purple", "Tmavomodrá až čierna": "Dark blue-black",
    "Bordová": "Maroon", "Svetlejšia zelená": "Lighter green",
    "Krikľavá zelená": "Bright green", "Sivá": "Grey", "Oranžová": "Orange",
    "Tmavozelená": "Dark green", "Červená · Čierna": "Red · Black",
    "Žltá · Tmavomodrá": "Yellow · Dark blue", "Biela · Čierna": "White · Black"
  },
  sh: {
    "FUTBALOVÝ MANAŽMENT": "FUTBALOVÝ MANAŽMENT",
    "SLOVENSKÝ FUTBALOVÝ MANAŽÉR · PRE-ALPHA 0.1": "SLOVENSKÝ FUTBALOVÝ MANAŽÉR · PRE-ALPHA 0.1",
    "TVOJ KLUB. TVOJE ROZHODNUTIA.": "TVUJ KLUB. TVOJO ROZHODNUCA.",
    "Šariščina": "Šariščina",
    "Zvuk": "Nastaveňa zvuku",
    "Ovládanie hlasitosti je pripravené. Zvuky pridáme neskôr.": "Ovládanie hlasitosci je pripraveno, zvuky pridáme neskorši.",
    "Jazyk rozhrania": "Reč rozhraňa",
    "Jazyky sú v beta verzii. Preložené sú zatiaľ iba hlavné menu, nastavenia a výber ligy/regiónu.": "Reči sú v beta verzii, preložene sú lem hlavné menu, nastaveňa a výber ligy/regiónu.",
    "Zatiaľ nemáš uloženú žiadnu kariéru.": "Ešči nemáš uloženú žadnu kariéru.",
    "SLOVENSKÝ": "SLOVENSKÝ",
    "FUTBALOVÝ": "FUTBALOVÝ",
    "MANAŽÉR": "MANAŽÉR",
    "Vybuduj klub. Píš vlastnú históriu.": "Vybuduj manšaft. Píš vlastnú históriu.",
    "Nová kariéra": "Nová kariéra",
    "Pokračovať": "Pokračovac",
    "Nastavenia": "Nastaveňa",
    "NEOFICIÁLNY FANÚŠIKOVSKÝ PROJEKT": "NEOFICIÁLNT FANÚŠIKOVSKÝ PROJEKT",
    "Späť": "Nazad",
    "PREFERENCIE HRY": "PREFERENCIE BAVKY",
    "PRISPÔSOB SI HRU": "PRISPÔSOB SI BAVKU",
    "NASTAVENIA": "NASTAVEŇA",
    "Zvuk": "Zvuk",
    "Hlasitosť hry": "Hlasitosc hry",
    "Ovládanie hlasitosti je pripravené. Zvuky pridáme neskôr.": "Ovládanie hlasitosti je pripravene. Zvuky pridame neskôr.",
    "Jazyk": "Reč",
    "Jazyk rozhrania": "Reč rozhrania",
    "Aktívny": "Aktívny",
    "Beta": "Beta",
    "Jazyky sú v beta verzii. Preložené sú zatiaľ iba hlavné menu, nastavenia a výber ligy/regiónu.": "Reči su v beta verzii. Preložene su zatiaľ iba hlavne menu, nastaveňa a vyber ligy/regiónu.",
    "NOVÁ KARIÉRA": "NOVÁ KARIÉRA",
    "ZAČNI SVOJU CESTU": "DAJ ŠE NA DRAHU",
    "VYBER SI LIGU": "VYBER SEBE LIGU",
    "1. Liga": "1. Liga",
    "2. Liga": "2. Liga",
    "3. Liga": "3. Liga",
    "VYBER REGIÓNU": "VÝBER REGIÓNU",
    "3. LIGA": "3. LIGA",
    "3. Liga Východ": "3. Liga Východ",
    "3. Liga Stred": "3. Liga Stred",
    "3. Liga Západ": "3. Liga Západ",
    "VYBER SVOJ KLUB": "VYBER SVOJ KLUB",
    "1. LIGA": "1. LIGA",
    "2. LIGA": "2. LIGA",
    "3. LIGA VÝCHOD": "3. LIGA VÝCHOD",
    "3. LIGA STRED": "3. LIGA STRED",
    "3. LIGA ZÁPAD": "3. LIGA ZÁPAD",
    "Červená": "Červena", "Biela": "Bíla", "Žltá": "Žulta", "Modrá": "Modrá",
    "Fialová": "Fialová", "Svetlomodrá": "Švetlomodrá", "Čierna": "Čarna",
    "Zelená": "Želena", "Modrofialová": "Modrofialová", "Červeno-oranžová": "Oranžovočervená",
    "Svetlozelená": "Švetloželená", "Tmavomodrá": "Cmavomodrá",
    "Tmavšia červená": "Cmavejša červená", "Zlatá": "Zlatá",
    "Tmavomodrá-fialová": "Cmavomodrá až fialová", "Tmavomodrá až čierna": "Cmavomodrá až čarna",
    "Bordová": "Bordová", "Svetlejšia zelená": "Švetlejša želená",
    "Krikľavá zelená": "Krikľavá želená", "Sivá": "Šivá", "Oranžová": "Oranžová",
    "Tmavozelená": "Cmavoželená", "Červená · Čierna": "Červena · Čarna",
    "Žltá · Tmavomodrá": "Žulta · Cmavomodrá", "Biela · Čierna": "Bíla · Čarna"
  }
};

const originalMenuText = new WeakMap();
function translateMenu(language) {
  const dictionary = menuTranslations[language] || {};
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (!originalMenuText.has(node)) originalMenuText.set(node, node.nodeValue);
    const original = originalMenuText.get(node);
    const trimmed = original.trim();
    if (!trimmed) continue;
    const translated = dictionary[trimmed] || (language === "en" || language === "sh"
      ? trimmed.split(" · ").map(part => dictionary[part] || part).join(" · ")
      : trimmed);
    node.nodeValue = original.replace(trimmed, translated);
  }
  const settingsCopy = {
    sk: { sound: "Ovládanie hlasitosti je pripravené. Zvuky pridáme neskôr.", interface: "Jazyk rozhrania", beta: "Jazyky sú v beta verzii. Preložené sú zatiaľ iba hlavné menu, nastavenia a výber ligy/regiónu.", shName: "Šariščina" },
    en: { sound: "Volume control is ready. Sounds will be added later.", interface: "Interface language", beta: "Languages are in beta. Only the main menu, settings and league/region selection are translated for now.", shName: "Šariščina" },
    sh: { sound: "Ovládanie hlasitosci je pripraveno, zvuky pridáme neskorši.", interface: "Reč rozhraňa", beta: "Reči sú v beta verzii, preložene sú lem hlavné menu, nastaveňa a výber ligy/regiónu.", shName: "Šariščina" }
  }[language];
  const soundNote = document.querySelector('.settings-card[aria-labelledby="sound-title"] .settings-note');
  const interfaceLabel = document.querySelector('.settings-card[aria-labelledby="language-title"] .settings-card-heading p');
  const betaNote = document.querySelector('.language-beta-note');
  const shLanguageName = document.querySelector('.language-option[data-language="sh"] span:first-child');
  if (soundNote) soundNote.textContent = settingsCopy.sound;
  if (interfaceLabel) interfaceLabel.textContent = settingsCopy.interface;
  if (betaNote) betaNote.textContent = settingsCopy.beta;
  if (shLanguageName) shLanguageName.textContent = settingsCopy.shName;
  document.documentElement.lang = language === "en" ? "en" : "sk";
  document.querySelectorAll(".language-option").forEach(option => {
    const active = option.dataset.language === language;
    option.classList.toggle("selected", active);
    option.setAttribute("aria-pressed", String(active));
    const status = option.querySelector(".language-status");
    status.textContent = active ? (language === "sk" ? "Aktívny" : dictionary["Aktívny"] || "Active") : "Beta";
  });
  try { localStorage.setItem("sfm-language", language); } catch (error) {}
}

document.querySelectorAll(".language-option").forEach(option => {
  option.addEventListener("click", () => {
    const language = option.dataset.language;
    const names = { sk: "Slovenčina", en: "English", sh: "Šariščina" };
    const accepted = language === "sk" || window.confirm(
      names[language] + " je zatiaľ v beta verzii. Preložené budú iba hlavné menu, nastavenia a výber ligy/regiónu. Chceš jazyk zapnúť?"
    );
    if (accepted) translateMenu(language);
  });
});

let initialMenuLanguage = "sk";
try {
  const storedLanguage = localStorage.getItem("sfm-language");
  if (["sk", "en", "sh"].includes(storedLanguage)) initialMenuLanguage = storedLanguage;
} catch (error) {}
translateMenu(initialMenuLanguage);
