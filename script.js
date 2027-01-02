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
const regionalClubOptions = document.getElementById("regional-club-options");
const regionalClubPlaceholderText = document.getElementById("regional-club-placeholder-text");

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

function regionalMapMarkup(region) {
  // Biela minimalistická mapa: iba vybraný región je vyplnený.
  const shapes = {
    west: "M231,20 L223,20 L218,22 L194,21 L193,24 L179,37 L177,37 L176,41 L173,44 L166,47 L158,47 L151,53 L144,81 L139,85 L125,86 L123,95 L120,98 L113,98 L109,100 L104,106 L96,107 L94,110 L85,111 L82,107 L78,107 L72,110 L62,102 L55,100 L48,106 L45,106 L42,112 L36,117 L33,122 L33,126 L28,129 L28,133 L24,140 L25,148 L21,150 L17,156 L14,167 L12,168 L12,173 L17,177 L17,184 L21,190 L21,196 L23,198 L22,201 L25,205 L31,208 L31,217 L33,224 L38,227 L49,227 L50,230 L53,230 L58,235 L58,237 L64,241 L64,247 L68,251 L72,252 L75,259 L79,259 L91,270 L102,273 L125,272 L132,275 L140,275 L146,278 L155,277 L156,275 L173,275 L184,277 L190,274 L192,270 L198,269 L201,265 L194,259 L196,246 L201,243 L201,238 L204,235 L210,237 L219,236 L219,230 L224,225 L225,219 L220,218 L214,221 L206,221 L201,218 L201,209 L205,200 L204,193 L199,184 L195,185 L194,188 L189,192 L177,191 L180,182 L177,177 L177,170 L172,163 L172,160 L178,156 L185,154 L190,148 L197,147 L206,137 L208,137 L208,132 L205,129 L203,122 L197,117 L199,104 L196,102 L190,102 L183,106 L177,102 L177,99 L181,95 L187,94 L190,89 L188,79 L192,74 L192,62 L195,58 L195,55 L193,53 L193,44 L197,40 L200,40 L205,45 L210,55 L224,58 L224,52 L229,49 L238,52 L245,51 L246,47 L244,45 L244,38 L235,39 L232,37 L233,25 Z",
    central: "M282,12 L274,13 L269,20 L260,21 L257,24 L256,30 L254,31 L252,37 L247,38 L249,50 L244,55 L230,53 L227,54 L225,60 L220,61 L207,57 L203,51 L203,46 L201,44 L196,45 L198,58 L195,62 L196,72 L191,80 L193,84 L193,90 L182,100 L186,101 L193,99 L201,101 L202,107 L200,114 L210,129 L210,137 L199,149 L191,150 L186,157 L177,160 L177,163 L180,168 L179,176 L182,180 L181,190 L187,190 L197,181 L200,181 L209,197 L209,200 L205,205 L204,216 L210,219 L219,215 L226,216 L227,223 L226,227 L223,230 L222,236 L235,236 L243,239 L251,234 L256,234 L259,236 L268,234 L273,220 L281,214 L283,214 L287,219 L291,221 L296,220 L297,226 L306,226 L311,232 L316,228 L323,228 L334,216 L350,214 L357,206 L362,196 L362,193 L351,196 L343,190 L335,177 L330,174 L330,169 L324,161 L320,149 L320,143 L313,139 L313,137 L317,134 L332,133 L339,135 L344,131 L347,123 L331,122 L326,117 L327,112 L324,106 L324,102 L328,95 L328,92 L326,89 L323,89 L316,83 L314,74 L306,71 L311,62 L310,42 L305,41 L304,43 L300,43 L296,40 L295,34 L290,33 L288,28 L288,20 Z",
    east: "M573,103 L559,99 L556,94 L552,95 L545,93 L533,84 L525,82 L523,75 L524,72 L518,67 L518,64 L516,62 L511,61 L504,55 L499,57 L495,53 L489,51 L487,47 L478,47 L466,50 L460,45 L453,43 L448,45 L445,49 L442,49 L438,46 L429,47 L430,54 L420,64 L415,62 L412,57 L408,58 L407,55 L402,51 L401,47 L390,46 L385,50 L382,50 L375,46 L371,48 L360,47 L358,53 L350,53 L340,60 L340,64 L336,69 L335,75 L330,74 L327,70 L319,69 L315,74 L317,83 L328,90 L328,97 L325,102 L327,117 L331,121 L345,121 L348,123 L348,125 L343,133 L339,136 L327,133 L323,135 L316,135 L313,138 L320,142 L323,156 L330,168 L330,173 L335,176 L344,190 L350,195 L362,195 L362,192 L369,185 L373,177 L384,175 L386,173 L402,172 L405,175 L410,176 L413,180 L423,180 L430,185 L440,180 L449,182 L451,177 L463,175 L468,179 L468,182 L470,184 L477,186 L478,193 L486,208 L492,211 L499,212 L498,209 L504,206 L509,207 L519,205 L526,207 L529,205 L529,194 L532,187 L533,176 L544,165 L551,161 L551,150 L555,145 L555,137 L559,133 L559,129 L563,121 L571,115 L573,111 Z"
  };
  const selected = region === "Západ" ? "west" : region === "Stred" ? "central" : "east";
  return '<svg class="regional-map" viewBox="0 0 588 333" role="img" aria-label="Mapa Slovenska – zvýraznený región ' + region + '" xmlns="http://www.w3.org/2000/svg">' +
    ['west','central','east'].map(key => '<path d="' + shapes[key] + '" fill="' + (key === selected ? '#f4f7f8' : 'transparent') + '" stroke="#f4f7f8" stroke-width="2.8" stroke-linejoin="round"/>').join('') +
    '</svg>';
}

let activeGroupSelectionLeague = null;

function showRegionalLeague(leagueName) {
  activeGroupSelectionLeague = null;
  regionalClubPlaceholder.hidden = true;
  regionalClubOptions.replaceChildren();
  const activeLanguage = (() => { try { return localStorage.getItem("sfm-language") || "sk"; } catch (error) { return "sk"; } })();
  const translateRegional = value => {
    if (activeLanguage === "sh") return value;
    if (activeLanguage !== "en") return value;
    if (menuTranslations.en[value]) return menuTranslations.en[value];
    const match = value.match(/^([4-9])\\. Liga(?: (.*))?$/);
    if (!match) return value;
    const ordinal = { "4": "4th", "5": "5th", "6": "6th", "7": "7th", "8": "8th", "9": "9th" }[match[1]];
    const regions = {
      "Východ": "East", "Stred": "Central", "Západ": "West", "Juh": "South", "Sever": "North",
      "Bratislava": "Bratislava", "Juhovýchod": "Southeast", "Severozápad": "Northwest",
      "Košice-Okolie": "Košice-Area", "Tatry": "Tatras", "Bratislava-Mesto": "Bratislava-City",
      "Bratislava-Vidiek": "Bratislava-Countryside", "Severovýchod": "Northeast", "A": "Group A", "B": "Group B", "C": "Group C", "D": "Group D", "Stred-Juh": "South", "Stred-Sever": "North"
    };
    return ordinal + " League" + (match[2] ? " " + (regions[match[2]] || match[2]) : "s");
  };
  regionalLeagueTitle.textContent = translateRegional(leagueName).toUpperCase();
  regionalLeagueOptions.replaceChildren();
  regionalLeagueData[leagueName].forEach(section => {
    const group = document.createElement("section");
    group.className = "regional-group";
    const heading = document.createElement("h3");
    heading.className = "regional-group-title";
    heading.textContent = translateRegional(section.group);
    const headingRow = document.createElement("div");
    headingRow.className = "regional-group-heading";
    headingRow.innerHTML = regionalMapMarkup(section.group);
    headingRow.appendChild(heading);
    const options = document.createElement("div");
    options.className = "league-options";
    section.regions.forEach(region => {
      const displayRegion = region === "Stred-Juh" ? "Juh" : region === "Stred-Sever" ? "Sever" : region;
      const fullName = leagueName + " " + region;
      const displayedName = translateRegional(leagueName + " " + displayRegion);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "league-option";
      button.innerHTML = '<span class="league-number">' + section.group.charAt(0) + '</span><span></span><span class="league-arrow">›</span>';
      button.querySelector("span:nth-child(2)").textContent = displayedName;
      button.addEventListener("click", () => {
        if ((leagueName === "5. Liga" || leagueName === "6. Liga") && region === "Stred" && section.group === "Stred") {
          activeGroupSelectionLeague = leagueName;
          renderCentralGroupSelection(leagueName);
          return;
        }
        regionalLeaguePanel.hidden = true;
        regionalClubPlaceholder.hidden = false;
        regionalClubTitle.textContent = displayedName.toUpperCase();
        regionalClubOptions.replaceChildren();
        const clubs = leagueName === "4. Liga" && region === "Východ" ? fourthLeagueEastData : leagueName === "4. Liga" && region === "Stred" ? fourthLeagueCentralData : leagueName === "4. Liga" && region === "Bratislava" ? fourthLeagueBratislavaData : leagueName === "4. Liga" && region === "Západ" ? fourthLeagueWestData : leagueName === "5. Liga" && region === "Juh" ? fifthLeagueEastSouthData : leagueName === "5. Liga" && region === "Sever" ? fifthLeagueEastNorthData : leagueName === "5. Liga" && region === "Stred-Juh" ? fifthLeagueCentralData : leagueName === "5. Liga" && region === "Stred-Sever" ? fifthLeagueCentralNorthData : leagueName === "5. Liga" && region === "Bratislava" ? fifthLeagueBratislavaData : leagueName === "5. Liga" && region === "Juhovýchod" ? fifthLeagueSouthEastData : leagueName === "5. Liga" && region === "Severozápad" ? fifthLeagueNorthWestData : leagueName === "6. Liga" && region === "Košice-Gemer" ? sixthLeagueKosiceGemerData : leagueName === "6. Liga" && region === "Tatry" ? sixthLeagueTatryData : leagueName === "6. Liga" && region === "Vihorlat-Dukla" ? sixthLeagueVihorlatDuklaData : leagueName === "6. Liga" && region === "Zemplín" ? sixthLeagueZemplinData : leagueName === "6. Liga" && region === "Šariš" ? sixthLeagueSarisData : leagueName === "6. Liga" && region === "A" ? sixthLeagueCentralAData : leagueName === "6. Liga" && region === "B" ? sixthLeagueCentralBData : leagueName === "6. Liga" && region === "C" ? sixthLeagueCentralCData : leagueName === "6. Liga" && region === "D" ? sixthLeagueCentralDData : leagueName === "6. Liga" && region === "Bratislava-Vidiek" ? sixthLeagueBratislavaVidiekData : leagueName === "6. Liga" && region === "Bratislava-Mesto" ? sixthLeagueBratislavaMestoData : leagueName === "6. Liga" && region === "Juh" ? sixthLeagueWestSouthData : leagueName === "6. Liga" && region === "Sever" ? sixthLeagueWestNorthData : leagueName === "6. Liga" && region === "Severovýchod" ? sixthLeagueWestNorthEastData : leagueName === "6. Liga" && region === "Stred" ? sixthLeagueWestCentralData : leagueName === "6. Liga" && region === "Východ" ? sixthLeagueWestEastData : leagueName === "6. Liga" && region === "Západ" ? sixthLeagueWestWestData : leagueName === "7. Liga" && region === "Bardejov" ? seventhLeagueBardejovData : leagueName === "7. Liga" && region === "Humenné" ? seventhLeagueHumenneData : leagueName === "7. Liga" && region === "Košice-Okolie" ? seventhLeagueKosiceOkolieData : leagueName === "7. Liga" && region === "Michalovce A" ? seventhLeagueMichalovceAData : null;
        regionalClubPlaceholderText.hidden = !!clubs;
        if (clubs) renderClubList(clubs, regionalClubOptions, fullName, 100);
      });
      options.appendChild(button);
    });
    group.append(headingRow, options);
    regionalLeagueOptions.appendChild(group);
  });
  leagueMainPanel.hidden = true;
  regionalLeaguePanel.hidden = false;
}


function renderCentralGroupSelection(leagueName) {
  const language = (() => { try { return localStorage.getItem("sfm-language") || "sk"; } catch (error) { return "sk"; } })();
  const groups = leagueName === "5. Liga" ? ["Juh", "Sever"] : ["A", "B", "C", "D"];
  regionalLeagueTitle.textContent = language === "en" ? "SELECT GROUP" : "VÝBER SKUPINY";
  regionalLeagueOptions.replaceChildren();
  groups.forEach((groupName, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "league-option";
    const shownGroup = language === "en" ? (groupName === "Juh" ? "Group South" : groupName === "Sever" ? "Group North" : "Group " + groupName) : groupName === "Juh" ? "Skupina Juh" : groupName === "Sever" ? "Skupina Sever" : "Skupina " + groupName;
    button.innerHTML = '<span class="league-number">' + (index + 1).toString().padStart(2, "0") + '</span><span></span><span class="league-arrow">›</span>';
    button.querySelector("span:nth-child(2)").textContent = shownGroup;
    button.addEventListener("click", () => {
      const region = leagueName === "5. Liga" ? (groupName === "Juh" ? "Stred-Juh" : "Stred-Sever") : groupName;
      const clubs = leagueName === "5. Liga"
        ? (groupName === "Juh" ? fifthLeagueCentralData : fifthLeagueCentralNorthData)
        : ({ A: sixthLeagueCentralAData, B: sixthLeagueCentralBData, C: sixthLeagueCentralCData, D: sixthLeagueCentralDData })[groupName];
      regionalLeaguePanel.hidden = true;
      regionalClubPlaceholder.hidden = false;
      regionalClubTitle.textContent = (leagueName + " " + (groupName === "Juh" || groupName === "Sever" ? groupName : "Skupina " + groupName)).toUpperCase();
      regionalClubOptions.replaceChildren();
      regionalClubPlaceholderText.hidden = false;
      renderClubList(clubs, regionalClubOptions, leagueName + " " + region, 100);
      regionalClubPlaceholderText.hidden = true;
    });
    regionalLeagueOptions.appendChild(button);
  });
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
  { name: "Lehota pod Vtáčnikom", colors: ["#d92735", "#f2d52e"], colorNames: "Červená · Žltá", emblem: '<path d="M26 13 L30 23 L41 23 L32 30 L35 42 L26 35 L17 42 L20 30 L11 23 L22 23 Z" fill="currentColor"/>' },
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
  { name: "Nitra", colors: ["#2864c5", "#f4f4f2"], colorNames: "Modrá · Biela", emblem: '<path d="M26 13 L30 23 L41 23 L32 30 L35 42 L26 35 L17 42 L20 30 L11 23 L22 23 Z" fill="currentColor"/>' },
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

const fourthLeagueEastData = [
  { name: "Čaňa", colors: ["#173b72", "#f0d52b"], colorNames: "Tmavomodrá · Žltá" },
  { name: "Čirč", colors: ["#2464c5", "#2f9b57"], colorNames: "Modrá · Zelená" },
  { name: "Dvorníky", colors: ["#d92735", "#f0d52b"], colorNames: "Červená · Žltá" },
  { name: "Geča", colors: ["#f07824", "#f4f4f2"], colorNames: "Oranžová · Biela" },
  { name: "Gerlachov", colors: ["#d92735", "#20252b"], colorNames: "Červená · Čierna" },
  { name: "Kechnec", colors: ["#145b3b", "#f4f4f2"], colorNames: "Tmavozelená · Biela" },
  { name: "Kendice", colors: ["#2464c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Ľubotice", colors: ["#20252b", "#d92735"], colorNames: "Čierna · Červená" },
  { name: "Medzilaborce", colors: ["#d92735", "#f0d52b"], colorNames: "Červená · Žltá" },
  { name: "Rožňava", colors: ["#2464c5", "#f0d52b"], colorNames: "Modrá · Žltá" },
  { name: "Rudňany", colors: ["#145b3b", "#f0d52b"], colorNames: "Tmavozelená · Žltá" },
  { name: "Sobrance", colors: ["#f0d52b", "#2464c5"], colorNames: "Žltá · Modrá" },
  { name: "Spišské Podhradie", colors: ["#f4f4f2", "#2464c5"], colorNames: "Biela · Modrá" },
  { name: "Záhradné", colors: ["#d92735", "#d6ad42"], colorNames: "Červená · Zlatá" }
];


const fourthLeagueCentralData = [
  { name: "Badín", colors: ["#d92735", "#f0d52b"], colorNames: "Červená · Žltá" },
  { name: "Bánová", colors: ["#d92735", "#f0d52b"], colorNames: "Červená · Žltá" },
  { name: "Bešeňová", colors: ["#2864c5", "#d6ad42"], colorNames: "Modrá · Zlatá" },
  { name: "Brezno", colors: ["#2864c5", "#d92735"], colorNames: "Modrá · Červená" },
  { name: "Kováčová", colors: ["#17365d", "#f0d52b"], colorNames: "Tmavomodrá · Žltá" },
  { name: "Krásno nad Kysucou", colors: ["#70c9ed", "#d6ad42"], colorNames: "Svetlomodrá · Zlatá" },
  { name: "Makov", colors: ["#70c9ed", "#f4f4f2"], colorNames: "Svetlomodrá · Biela" },
  { name: "Nová Baňa", colors: ["#2864c5", "#d6ad42"], colorNames: "Modrá · Zlatá" },
  { name: "Osrblie", colors: ["#279b55", "#f0d52b"], colorNames: "Zelená · Žltá" },
  { name: "Rosina", colors: ["#f0d52b", "#d92735"], colorNames: "Žltá · Červená" },
  { name: "Staškov", colors: ["#d92735", "#f4f4f2"], colorNames: "Červená · Biela" },
  { name: "Stráňavy", colors: ["#279b55", "#20252b"], colorNames: "Zelená · Čierna" },
  { name: "Turzovka", colors: ["#f4f4f2", "#279b55"], colorNames: "Biela · Zelená" },
  { name: "Višňové", colors: ["#d92735", "#f0d52b"], colorNames: "Červená · Žltá" }
];


const fourthLeagueBratislavaData = [
  { name: "22' Bratislava", colors: ["#71334b", "#f4f4f2"], colorNames: "Bordová · Biela" },
  { name: "Bernolákovo", colors: ["#2464c5", "#f0d52b"], colorNames: "Modrá · Žltá" },
  { name: "Devínska Nová Ves", colors: ["#2464c5", "#20252b"], colorNames: "Modrá · Čierna" },
  { name: "Ivanka pri Dunaji", colors: ["#d92735", "#2464c5"], colorNames: "Červená · Modrá" },
  { name: "Jakubov", colors: ["#20252b", "#f4f4f2"], colorNames: "Čierna · Biela" },
  { name: "Kalinkovo", colors: ["#f0d52b", "#17365d"], colorNames: "Žltá · Tmavomodrá" },
  { name: "Karlova Ves", colors: ["#71334b", "#f4f4f2"], colorNames: "Bordová · Biela" },
  { name: "Malacky", colors: ["#f4f4f2", "#2464c5"], colorNames: "Biela · Modrá" },
  { name: "Malinovo", colors: ["#d92735", "#f0d52b"], colorNames: "Červená · Žltá" },
  { name: "Nová Dedinka", colors: ["#2464c5", "#f0d52b"], colorNames: "Modrá · Žltá" },
  { name: "Petržalka B", colors: ["#20252b", "#f4f4f2"], colorNames: "Čierna · Biela", medallion: true, emblem: '<path d="M26 13 L30 23 L41 23 L32 30 L35 42 L26 35 L17 42 L20 30 L11 23 L22 23 Z" fill="currentColor"/>' },
  { name: "Pezinok", colors: ["#279b55", "#20252b"], colorNames: "Zelená · Čierna" },
  { name: "Rohožník", colors: ["#f4f4f2", "#80b9d5"], colorNames: "Biela · Svetlomodrá" },
  { name: "Rovinka", colors: ["#70c9ed", "#f4f4f2"], colorNames: "Svetlomodrá · Biela" },
  { name: "Rusovce", colors: ["#f4f4f2", "#2464c5"], colorNames: "Biela · Modrá" },
  { name: "Tomášov", colors: ["#145b3b", "#f4f4f2"], colorNames: "Tmavozelená · Biela" }
];

const fourthLeagueWestData = [
  { name: "Boleráz", colors: ["#17365d", "#f4f4f2"], colorNames: "Tmavomodrá · Biela" },
  { name: "Dubnica", colors: ["#2464c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Gbely", colors: ["#279b55", "#20252b"], colorNames: "Zelená · Čierna" },
  { name: "Imeľ", colors: ["#d92735", "#f0d52b"], colorNames: "Červená · Žltá" },
  { name: "Jaslovské Bohunice", colors: ["#f0d52b", "#17365d"], colorNames: "Žltá · Tmavomodrá" },
  { name: "Kanianka", colors: ["#2464c5", "#d92735"], colorNames: "Modrá · Červená" },
  { name: "Levice", colors: ["#f0d52b", "#279b55"], colorNames: "Žltá · Zelená" },
  { name: "Malženice B", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela", emblem: '<path d="M26 12 C17 24 13 30 13 36 A13 13 0 0 0 39 36 C39 30 35 24 26 12 Z" fill="currentColor"/>' },
  { name: "Nitra B", colors: ["#2864c5", "#f4f4f2"], colorNames: "Modrá · Biela", emblem: '<path d="M26 13 L30 23 L41 23 L32 30 L35 42 L26 35 L17 42 L20 30 L11 23 L22 23 Z" fill="currentColor"/>' },
  { name: "Nové Mesto nad Váhom", colors: ["#145b3b", "#f4f4f2"], colorNames: "Tmavozelená · Biela" },
  { name: "Pata", colors: ["#d92735", "#f0d52b"], colorNames: "Červená · Žltá" },
  { name: "Piešťany", colors: ["#2464c5", "#f0d52b"], colorNames: "Modrá · Žltá" },
  { name: "Šoporňa", colors: ["#f0d52b", "#17365d"], colorNames: "Žltá · Tmavomodrá" },
  { name: "Topoľčany", colors: ["#71334b", "#d6ad42"], colorNames: "Bordová · Zlatá" },
  { name: "Trebatice", colors: ["#7cff00", "#f0d52b"], colorNames: "Krikľavá zelená · Žltá" },
  { name: "Trenčianske Stankovce", colors: ["#f0d52b", "#20252b"], colorNames: "Žltá · Čierna" }
];

const fifthLeagueEastSouthData = [
  { name: "Borša", colors: ["#2464c5", "#d92735"], colorNames: "Modrá · Červená" },
  { name: "Čičarovce", colors: ["#d92735", "#f4f4f2"], colorNames: "Červená · Biela" },
  { name: "Gelnica", colors: ["#279b55", "#d92735"], colorNames: "Zelená · Červená" },
  { name: "Hraň", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela" },
  { name: "Jamník", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela" },
  { name: "Košická Nová Ves", colors: ["#d92735", "#17365d"], colorNames: "Červená · Tmavomodrá" },
  { name: "Malá Ida", colors: ["#f0d52b", "#17365d"], colorNames: "Žltá · Tmavomodrá" },
  { name: "Nacina Ves", colors: ["#d92735", "#20252b"], colorNames: "Červená · Čierna" },
  { name: "Pavlovce nad Uhom", colors: ["#80b9d5", "#f0d52b"], colorNames: "Svetlomodrá · Žltá" },
  { name: "Seňa", colors: ["#2464c5", "#d92735"], colorNames: "Modrá · Červená" },
  { name: "Sokoľany", colors: ["#d92735", "#f4f4f2"], colorNames: "Červená · Biela" },
  { name: "Topoľany", colors: ["#d92735", "#2464c5"], colorNames: "Červená · Modrá" },
  { name: "Veľké Kapušany", colors: ["#71334b", "#d6ad42"], colorNames: "Bordová · Zlatá" },
  { name: "Ťahanovce", colors: ["#f0d52b", "#17365d"], colorNames: "Žltá · Tmavomodrá" }
];

const fifthLeagueEastNorthData = [
  { name: "Breznica", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela" },
  { name: "Brezovica", colors: ["#2464c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Bystré", colors: ["#145b3b", "#f0d52b"], colorNames: "Tmavozelená · Žltá" },
  { name: "Chminianska Nová Ves", colors: ["#f0d52b", "#279b55"], colorNames: "Žltá · Zelená" },
  { name: "Dulova Ves", colors: ["#20252b", "#f4f4f2"], colorNames: "Čierna · Biela" },
  { name: "Giraltovce", colors: ["#80b9d5", "#f4f4f2"], colorNames: "Svetlomodrá · Biela" },
  { name: "Vysoké Tatry", colors: ["#80b9d5", "#f4f4f2"], colorNames: "Svetlomodrá · Biela" },
  { name: "Jasenov", colors: ["#145b3b", "#f0d52b"], colorNames: "Tmavozelená · Žltá" },
  { name: "Kračúnovce", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela" },
  { name: "Levoča", colors: ["#2464c5", "#f0d52b"], colorNames: "Modrá · Žltá" },
  { name: "Nižný Hrušov", colors: ["#279b55", "#8b5a2b"], colorNames: "Zelená · Hnedá" },
  { name: "Spišská Belá", colors: ["#d92735", "#f4f4f2"], colorNames: "Červená · Biela" },
  { name: "Šarišské Dravce", colors: ["#20252b", "#f4f4f2"], colorNames: "Čierna · Biela" },
  { name: "Veľký Šariš", colors: ["#17365d", "#d92735"], colorNames: "Tmavomodrá · Červená" },

];

const fifthLeagueCentralData = [
  { name: "Čierny Balog", colors: ["#f0d52b", "#80b9d5"], colorNames: "Žltá · Svetlomodrá" },
  { name: "Detva", colors: ["#145b3b", "#f4f4f2"], colorNames: "Tmavozelená · Biela" },
  { name: "Dudince", colors: ["#80b9d5", "#17365d"], colorNames: "Svetlomodrá · Tmavomodrá" },
  { name: "Hliník nad Hronom", colors: ["#71334b", "#20252b"], colorNames: "Bordová · Čierna" },
  { name: "Hnúšťa", colors: ["#f0d52b", "#d92735"], colorNames: "Žltá · Červená" },
  { name: "Jesenské", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela" },
  { name: "Látky", colors: ["#f4f4f2", "#f0d52b"], colorNames: "Biela · Žltá" },
  { name: "Lovča", colors: ["#d92735", "#17365d"], colorNames: "Červená · Tmavomodrá" },
  { name: "Olováry", colors: ["#279b55", "#f0d52b"], colorNames: "Zelená · Žltá" },
  { name: "Príbelce", colors: ["#279b55", "#f0d52b"], colorNames: "Zelená · Žltá" },
  { name: "Radzovce", colors: ["#145b3b", "#20252b"], colorNames: "Tmavozelená · Čierna" },
  { name: "Tomášovce", colors: ["#17365d", "#f4f4f2"], colorNames: "Tmavomodrá · Biela" },
  { name: "Veľký Krtiš", colors: ["#f0d52b", "#20252b"], colorNames: "Žltá · Čierna" },
  { name: "Vinica", colors: ["#80b9d5", "#f4f4f2"], colorNames: "Svetlomodrá · Biela" }
];





const fifthLeagueCentralNorthData = [
  { name: "Belá", colors: ["#17365d", "#f2d52e"], colorNames: "Tmavomodrá · Žltá" },
  { name: "Belá - Dulice", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela" },
  { name: "Čierne", colors: ["#202328", "#279b55"], colorNames: "Čierna · Zelená" },
  { name: "Diviaky", colors: ["#f4f4f2", "#2464c5"], colorNames: "Biela · Modrá" },
  { name: "Liptovská Štiavnica", colors: ["#279b55", "#f2d52e"], colorNames: "Zelená · Žltá" },
  { name: "Liptovská Teplá", colors: ["#d92735", "#f2d52e"], colorNames: "Červená · Žltá" },
  { name: "Liptovský Mikuláš - Palúdzka", colors: ["#d92735", "#202328"], colorNames: "Červená · Čierna" },
  { name: "Oravská Jasenica", colors: ["#f4f4f2", "#8bd65a"], colorNames: "Biela · Svetlozelená" },
  { name: "Predmier", colors: ["#279b55", "#f2d52e"], colorNames: "Zelená · Žltá" },
  { name: "Podvysoká", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela" },
  { name: "Teplička nad Váhom", colors: ["#17365d", "#f2d52e"], colorNames: "Tmavomodrá · Žltá" },
  { name: "Tvrdošín", colors: ["#f2d52e", "#2464c5"], colorNames: "Žltá · Modrá" },
  { name: "Závažná Poruba", colors: ["#17365d", "#f4f4f2"], colorNames: "Tmavomodrá · Biela" },
  { name: "Zubrohlava", colors: ["#17365d", "#f4f4f2"], colorNames: "Tmavomodrá · Biela" }
];

const fifthLeagueBratislavaData = [
  { name: "Hrubý Šúr", colors: ["#28b8b0", "#d92735"], colorNames: "Tyrkysová · Červená" },
  { name: "Jarovce", colors: ["#145b3b", "#e87524"], colorNames: "Tmavozelená · Oranžová" },
  { name: "Kaplna", colors: ["#2464c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Kostolište", colors: ["#279b55", "#f0d52b"], colorNames: "Zelená · Žltá" },
  { name: "Kráľová pri Senci", colors: ["#17365d", "#f4f4f2"], colorNames: "Tmavomodrá · Biela" },
  { name: "Láb", colors: ["#279b55", "#f0d52b"], colorNames: "Zelená · Žltá" },
  { name: "Lamač", colors: ["#17365d", "#f4f4f2"], colorNames: "Tmavomodrá · Biela" },
  { name: "Limbach", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela" },
  { name: "Lozorno", colors: ["#145b3b", "#f4f4f2"], colorNames: "Tmavozelená · Biela" },
  { name: "Modra", colors: ["#17365d", "#f4f4f2"], colorNames: "Tmavomodrá · Biela" },
  { name: "Slovenský Grob", colors: ["#2464c5", "#f0d52b"], colorNames: "Modrá · Žltá" },
  { name: "Svätý Jur", colors: ["#d92735", "#f4f4f2"], colorNames: "Červená · Biela" },
  { name: "Šenkvice", colors: ["#e78ac3", "#20252b"], colorNames: "Ružová · Čierna" },
  { name: "Veľké Leváre", colors: ["#2464c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Vrakuňa", colors: ["#2464c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Závod", colors: ["#80b9d5", "#f4f4f2"], colorNames: "Svetlomodrá · Biela" }
];

const fifthLeagueSouthEastData = [
  { name: "Báb", colors: ["#d92735", "#f0d52b"], colorNames: "Červená · Žltá" },
  { name: "Bánov", colors: ["#d92735", "#17365d"], colorNames: "Červená · Tmavomodrá" },
  { name: "Bešeňov", colors: ["#20252b", "#d92735"], colorNames: "Čierna · Červená" },
  { name: "Dvory nad Žitavou", colors: ["#279b55", "#f0d52b"], colorNames: "Zelená · Žltá" },
  { name: "Horné Saliby", colors: ["#279b55", "#f0d52b"], colorNames: "Zelená · Žltá" },
  { name: "Jelka", colors: ["#d92735", "#279b55"], colorNames: "Červená · Zelená" },
  { name: "Kmeťovo", colors: ["#d92735", "#17365d"], colorNames: "Červená · Tmavomodrá" },
  { name: "Kolárovo", colors: ["#17365d", "#f4f4f2"], colorNames: "Tmavomodrá · Biela" },
  { name: "Kostolné Kračany", colors: ["#d92735", "#f4f4f2"], colorNames: "Červená · Biela" },
  { name: "Okoličná na Ostrove", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela" },
  { name: "Štúrovo", colors: ["#d92735", "#20252b"], colorNames: "Červená · Čierna" },
  { name: "Šurany", colors: ["#2464c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Topoľníky", colors: ["#145b3b", "#f0d52b"], colorNames: "Tmavozelená · Žltá" },
  { name: "Trstice", colors: ["#f4f4f2", "#20252b"], colorNames: "Biela · Čierna" },
  { name: "Tvrdošovce", colors: ["#279b55", "#d92735"], colorNames: "Zelená · Červená" },
  { name: "Zlaté Moravce B", colors: ["#d92735", "#17365d"], colorNames: "Červená · Tmavomodrá", emblemColor: "#f4f4f2", emblem: '<path d="M26 12 L40 21 V34 L26 45 L12 34 V21 Z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M26 19 V38 M17 28 H35" stroke="currentColor" stroke-width="3"/>' }
];

const fifthLeagueNorthWestData = [
  { name: "Brvnište", colors: ["#f4e58b", "#80b9d5"], colorNames: "Svetložltá · Svetlomodrá" },
  { name: "Cífer", colors: ["#2464c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Domaniža", colors: ["#2464c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Hlboké", colors: ["#17365d", "#f0d52b"], colorNames: "Tmavomodrá · Žltá" },
  { name: "Hlohovec", colors: ["#45245f", "#f4f4f2"], colorNames: "Tmavofialová · Biela" },
  { name: "Kvašov", colors: ["#20252b", "#d92735"], colorNames: "Čierna · Červená" },
  { name: "Lednické Rovne", colors: ["#f0d52b", "#2464c5"], colorNames: "Žltá · Modrá" },
  { name: "Lehota pod Vtáčnikom B", colors: ["#d92735", "#f2d52e"], colorNames: "Červená · Žltá" },
  { name: "Opatová", colors: ["#2464c5", "#d92735"], colorNames: "Modrá · Červená" },
  { name: "Partizánske", colors: ["#e87524", "#f4f4f2"], colorNames: "Oranžová · Biela" },
  { name: "Prečín", colors: ["#8bd65a", "#f4f4f2"], colorNames: "Svetlozelená · Biela" },
  { name: "Senica", colors: ["#2464c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Tovarníky", colors: ["#17365d", "#d92735"], colorNames: "Tmavomodrá · Červená" },
  { name: "39' Trenčín", colors: ["#2464c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Veľké Uherce", colors: ["#2464c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Vrbové", colors: ["#f0d52b", "#20252b"], colorNames: "Žltá · Čierna" }
];


const sixthLeagueKosiceGemerData = [
  { name: "Budimír", colors: ["#f4f4f2", "#2464c5"], colorNames: "Biela · Modrá" },
  { name: "Čečejovce", colors: ["#f4f4f2", "#80844a"], colorNames: "Biela · Olivová" },
  { name: "Jasov", colors: ["#2464c5", "#279b55"], colorNames: "Modrá · Zelená" },
  { name: "Kokšov - Bakša", colors: ["#a51f2b", "#2464c5"], colorNames: "Tmavočervená · Modrá" },
  { name: "Kysak", colors: ["#2464c5", "#20252b"], colorNames: "Modrá · Čierna" },
  { name: "Mokrance", colors: ["#d92735", "#279b55"], colorNames: "Červená · Zelená" },
  { name: "Nová Polhora", colors: ["#d92735", "#f4f4f2"], colorNames: "Červená · Biela" },
  { name: "Perín", colors: ["#17365d", "#d92735"], colorNames: "Tmavomodrá · Červená" },
  { name: "Poproč", colors: ["#80b9d5", "#f4f4f2"], colorNames: "Svetlomodrá · Biela" },
  { name: "Rožhanovce", colors: ["#f4f4f2", "#d92735"], colorNames: "Biela · Červená" },
  { name: "Sokoľ", colors: ["#2464c5", "#e87524"], colorNames: "Modrá · Oranžová" },
  { name: "Turňa nad Bodvou", colors: ["#d92735", "#f0d52b"], colorNames: "Červená · Žltá" },
  { name: "Valaliky", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela" },
  { name: "Žďaňa", colors: ["#279b55", "#f0d52b"], colorNames: "Zelená · Žltá" }
];


const sixthLeagueTatryData = [
  { name: "Hranovnica", colors: ["#17365d", "#d5a52b"], colorNames: "Tmavomodrá · Zlatá" },
  { name: "Hrabušice", colors: ["#2464c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Harichovce", colors: ["#202328", "#d92735"], colorNames: "Čierna · Červená" },
  { name: "Huncovce", colors: ["#70c9ed", "#d92735"], colorNames: "Svetlomodrá · Červená" },
  { name: "Ľubica", colors: ["#d92735", "#2464c5"], colorNames: "Červená · Modrá" },
  { name: "Odorín", colors: ["#f0a900", "#202328"], colorNames: "Zlatá · Čierna" },
  { name: "Olcnava", colors: ["#f2d52e", "#70b8dc"], colorNames: "Žltá · Svetlomodrá" },
  { name: "Poprad - Stráže", colors: ["#17365d", "#d5a52b"], colorNames: "Tmavomodrá · Zlatá" },
  { name: "Poráč", colors: ["#d92735", "#202328"], colorNames: "Červená · Čierna" },
  { name: "Prakovce", colors: ["#145b3b", "#f2d52e"], colorNames: "Tmavozelená · Žltá" },
  { name: "Spišský Štiavnik", colors: ["#17365d", "#f2d52e"], colorNames: "Tmavomodrá · Žltá" },
  { name: "Spišský Štvrtok", colors: ["#f2d52e", "#202328"], colorNames: "Žltá · Čierna" },
  { name: "Veľká Lomnica", colors: ["#d92735", "#f2d52e"], colorNames: "Červená · Žltá" },
  { name: "Vikartovce", colors: ["#279b55", "#d92735"], colorNames: "Zelená · Červená" }
];

const sixthLeagueVihorlatDuklaData = [
  { name: "Belá nad Cirochou", colors: ["#2464c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Dlhé Klčovo", colors: ["#2464c5", "#f2d52e"], colorNames: "Modrá · Žltá" },
  { name: "Hencovce", colors: ["#2464c5", "#f2d52e"], colorNames: "Modrá · Žltá" },
  { name: "Kamenica nad Cirochou", colors: ["#145b3b", "#f4f4f2"], colorNames: "Tmavozelená · Biela" },
  { name: "Lackovce", colors: ["#34358f", "#f2d52e"], colorNames: "Modrofialová · Žltá" },
  { name: "Pakostov", colors: ["#202328", "#e87524"], colorNames: "Čierna · Oranžová" },
  { name: "Ptičie", colors: ["#2464c5", "#f2d52e"], colorNames: "Modrá · Žltá" },
  { name: "Sečovská Polianka", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela" },
  { name: "Sitníky", colors: ["#2464c5", "#d92735"], colorNames: "Modrá · Červená" },
  { name: "Soľ", colors: ["#2464c5", "#145b3b"], colorNames: "Modrá · Tmavozelená" },
  { name: "Stakčín", colors: ["#145b3b", "#f2d52e"], colorNames: "Tmavozelená · Žltá" },
  { name: "Tovarné", colors: ["#17365d", "#f4f4f2"], colorNames: "Tmavomodrá · Biela" },
  { name: "Vechec", colors: ["#a83232", "#f2d52e"], colorNames: "Červená · Žltá" },
  { name: "Zámutov", colors: ["#279b55", "#202328"], colorNames: "Zelená · Čierna" }
];

const sixthLeagueZemplinData = [
  { name: "Lastomír", colors: ["#145b3b", "#f2d52e"], colorNames: "Tmavozelená · Žltá" },
  { name: "Michaľany", colors: ["#34358f", "#f4f4f2"], colorNames: "Modrofialová · Biela" },
  { name: "Petrovce nad Laborcom", colors: ["#a51f2b", "#145b3b"], colorNames: "Bordová · Tmavozelená" },
  { name: "Rakovec nad Ondavou", colors: ["#145b3b", "#f2d52e"], colorNames: "Tmavozelená · Žltá" },
  { name: "Strážske", colors: ["#a51f2b", "#202328"], colorNames: "Bordová · Čierna" },
  { name: "Trakany", colors: ["#f2d52e", "#279b55"], colorNames: "Žltá · Zelená" },
  { name: "Trhovište", colors: ["#2464c5", "#279b55"], colorNames: "Modrá · Zelená" },
  { name: "Úpor", colors: ["#145b3b", "#f2d52e"], colorNames: "Tmavozelená · Žltá" },
  { name: "Veľaty", colors: ["#343f7a", "#f2d52e"], colorNames: "Tmavomodrá · Žltá" },
  { name: "Vinné", colors: ["#a51f2b", "#f2d52e"], colorNames: "Bordová · Žltá" },
  { name: "Vojčice", colors: ["#d92735", "#f2d52e"], colorNames: "Červená · Žltá" },
  { name: "Vyšné Remety", colors: ["#d92735", "#f2d52e"], colorNames: "Červená · Žltá" },
  { name: "Záhor", colors: ["#168ed0", "#f4f4f2"], colorNames: "Svetlomodrá · Biela" },
  { name: "Zemplínske Hradište", colors: ["#d92735", "#f4f4f2"], colorNames: "Červená · Biela" }
];

const sixthLeagueSarisData = [
  { name: "Bardejovská Nová Ves", colors: ["#168ed0", "#279b55"], colorNames: "Svetlomodrá · Zelená" },
  { name: "Brezovička", colors: ["#279b55", "#f2d52e"], colorNames: "Zelená · Žltá" },
  { name: "Chmeľov", colors: ["#145b3b", "#f4f4f2"], colorNames: "Tmavozelená · Biela" },
  { name: "Demjata", colors: ["#279b55", "#f2d52e"], colorNames: "Zelená · Žltá" },
  { name: "Fintice", colors: ["#202328", "#f4f4f2"], colorNames: "Čierna · Biela" },
  { name: "Gaboltov", colors: ["#17365d", "#f4f4f2"], colorNames: "Tmavomodrá · Biela" },
  { name: "Kamenica", colors: ["#d92735", "#f2d52e"], colorNames: "Červená · Žltá" },
  { name: "Ostrovany", colors: ["#2464c5", "#279b55"], colorNames: "Modrá · Zelená" },
  { name: "Petrovany", colors: ["#202328", "#f4f4f2"], colorNames: "Čierna · Biela" },
  { name: "Plavnica", colors: ["#17365d", "#f2d52e"], colorNames: "Tmavomodrá · Žltá" },
  { name: "Rožkovany", colors: ["#168ed0", "#f4f4f2"], colorNames: "Svetlomodrá · Biela" },
  { name: "Šiba", colors: ["#d92735", "#f2d52e"], colorNames: "Červená · Žltá" },
  { name: "Široké", colors: ["#2464c5", "#d92735"], colorNames: "Modrá · Červená" },
  { name: "Torysa", colors: ["#168ed0", "#f4f4f2"], colorNames: "Svetlomodrá · Biela" }
];

const sixthLeagueCentralData = [
  { name: "Bacúch", colors: ["#f2d52e", "#279b55"], colorNames: "Žltá · Zelená" },
  { name: "Balog nad Ipľom", colors: ["#279b55", "#f2d52e"], colorNames: "Zelená · Žltá" },
  { name: "Banská Štiavnica", colors: ["#70c9ed", "#f4f4f2"], colorNames: "Svetlomodrá · Biela" },
  { name: "Bitarová", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela" },
  { name: "Bobrov", colors: ["#d92735", "#202328"], colorNames: "Červená · Čierna" },
  { name: "Braväcovo", colors: ["#2464c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Brusno - Ondrej", colors: ["#f4f4f2", "#d5a52b"], colorNames: "Biela · Zlatá" },
  { name: "Buzitka", colors: ["#d92735", "#f4f4f2"], colorNames: "Červená · Biela" },
  { name: "Bystrička", colors: ["#f4f4f2", "#2464c5"], colorNames: "Biela · Modrá" },
  { name: "Čebovce", colors: ["#28b8b0", "#d5a52b"], colorNames: "Tyrkysová · Zlatá" },
  { name: "Čierny Balog", colors: ["#b6ed18", "#f2d52e"], colorNames: "Krikľavá zelená · Žltá" },
  { name: "Divina", colors: ["#145b3b", "#202328"], colorNames: "Tmavozelená · Čierna" },
  { name: "Dlhá nad Oravou", colors: ["#f4f4f2", "#8bd65a"], colorNames: "Biela · Svetlozelená" },
  { name: "Dolná Strehová", colors: ["#f4f4f2", "#2464c5"], colorNames: "Biela · Modrá" },
  { name: "Gbeľany", colors: ["#f4f4f2", "#f2d52e"], colorNames: "Biela · Žltá" },
  { name: "Hajnáčka", colors: ["#f4f4f2", "#2464c5"], colorNames: "Biela · Modrá" },
  { name: "Halič", colors: ["#2464c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Horný Hričov", colors: ["#2464c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Hronec", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela" },
  { name: "Jakub", colors: ["#2464c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Jasenie", colors: ["#279b55", "#f2d52e"], colorNames: "Zelená · Žltá" },
  { name: "Jelšava", colors: ["#202328", "#f4f4f2"], colorNames: "Čierna · Biela" },
  { name: "Kamenná Poruba", colors: ["#2464c5", "#f2d52e"], colorNames: "Modrá · Žltá" },
  { name: "Kokava nad Rimavicou", colors: ["#d92735", "#f2d52e"], colorNames: "Červená · Žltá" },
  { name: "Korňa", colors: ["#d92735", "#2464c5"], colorNames: "Červená · Modrá" },
  { name: "Košťany", colors: ["#2464c5", "#f2d52e"], colorNames: "Modrá · Žltá" },
  { name: "Liesek", colors: ["#d92735", "#f4f4f2"], colorNames: "Červená · Biela" },
  { name: "Liptovská Lúžna", colors: ["#b6ed18", "#2464c5"], colorNames: "Krikľavá zelená · Modrá" },
  { name: "Liptovský Ján", colors: ["#d92735", "#f4f4f2"], colorNames: "Červená · Biela" },
  { name: "Málinec", colors: ["#f4f4f2", "#d92735"], colorNames: "Biela · Červená" },
  { name: "Nededza", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela" },
  { name: "Novoť", colors: ["#f2d52e", "#279b55"], colorNames: "Žltá · Zelená" },
  { name: "Podkonice B", colors: ["#2864c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Poltár", colors: ["#d92735", "#f4f4f2"], colorNames: "Červená · Biela" },
  { name: "Priechod", colors: ["#f2d52e", "#70c9ed"], colorNames: "Žltá · Svetlomodrá" },
  { name: "Radôstka", colors: ["#2464c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Radoľa", colors: ["#2464c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Revúca", colors: ["#d92735", "#202328"], colorNames: "Červená · Čierna" },
  { name: "Ružiná", colors: ["#202328", "#b6ed18"], colorNames: "Čierna · Krikľavá zelená" },
  { name: "Ružomberok-Černová", colors: ["#279b55", "#d92735"], colorNames: "Zelená · Červená" },
  { name: "Sásová", colors: ["#17365d", "#d5a52b"], colorNames: "Tmavomodrá · Zlatá" },
  { name: "Selce", colors: ["#174c5a", "#d92735"], colorNames: "Tmavomodrá · Červená" },
  { name: "Skalité", colors: ["#f2d52e", "#f4f4f2"], colorNames: "Žltá · Biela" },
  { name: "Sliač", colors: ["#d92735", "#f4f4f2"], colorNames: "Červená · Biela" },
  { name: "Stará Bystrica", colors: ["#b6ed18", "#f4f4f2"], colorNames: "Krikľavá zelená · Biela" },
  { name: "Trstená", colors: ["#17365d", "#f4f4f2"], colorNames: "Tmavomodrá · Biela" },
  { name: "Tornaľa", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela" },
  { name: "Varín", colors: ["#d92735", "#2464c5"], colorNames: "Červená · Modrá" },
  { name: "Vavrečka", colors: ["#2464c5", "#f2d52e"], colorNames: "Modrá · Žltá" },
  { name: "Vrútky", colors: ["#f4f4f2", "#2464c5"], colorNames: "Biela · Modrá" },
  { name: "Vysoké nad Kysucou", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela" },
  { name: "Zborov nad Bystricou", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela" },
  { name: "Zuberec", colors: ["#17365d", "#f4f4f2"], colorNames: "Tmavomodrá · Biela" },
  { name: "Žabokreky", colors: ["#2464c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Hnúšťa", colors: ["#f2d52e", "#d92735"], colorNames: "Žltá · Červená" },
  { name: "Šalková", colors: ["#40308c", "#f4f4f2"], colorNames: "Fialovomodrá · Biela" }
];


const centralSixthGroup = names => sixthLeagueCentralData.filter(club => names.includes(club.name));
const sixthLeagueCentralAData = centralSixthGroup([
  "Bitarová", "Divina", "Varín", "Kamenná Poruba", "Nededza", "Korňa", "Skalité",
  "Zborov nad Bystricou", "Stará Bystrica", "Vysoká nad Kysucou", "Gbeľany", "Radoľa",
  "Horný Hričov", "Radôstka"
]);
const sixthLeagueCentralBData = centralSixthGroup([
  "Dlhá nad Oravou", "Novoť", "Zuberec", "Bystrička", "Vavrečka", "Liesek", "Košťany",
  "Liptovský Ján", "Liptovská Lúžna", "Ružomberok-Černová", "Bobrov", "Trstená",
  "Žabokreky", "Vrútky"
]);
const sixthLeagueCentralCData = centralSixthGroup([
  "Selce", "Brusno - Ondrej", "Bacúch", "Jasenie", "Banská Štiavnica", "Sliač",
  "Braväcovo", "Šalková", "Podkonice", "Priechod", "Hronec", "Jakub",
  "Čierny Balog", "Sásová"
]);
const sixthLeagueCentralDData = centralSixthGroup([
  "Buzitka", "Hajnáčka", "Hnúšťa", "Tornaľa", "Jelšava", "Revúca",
  "Balog nad Ipľom", "Málinec", "Dolná Strehová", "Halič", "Kokava nad Rimavicou",
  "Poltár", "Čebovce", "Ružiná"
]);

const sixthLeagueWestSouthData = [
  { name: "Galanta B", colors: ["#f4f4f2", "#202328"], colorNames: "Biela · Čierna", medallion: true, emblem: '<path d="M26 13 L30 23 L41 23 L32 30 L35 42 L26 35 L17 42 L20 30 L11 23 L22 23 Z" fill="currentColor"/>' },
  { name: "Štvrtok na Ostrove", colors: ["#f4f4f2", "#279b55"], colorNames: "Biela · Zelená" },
  { name: "Veľká Paka", colors: ["#d92735", "#279b55"], colorNames: "Červená · Zelená" },
  { name: "Holice", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela" },
  { name: "Veľký Meder", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela" },
  { name: "Veľké Blahovo", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela" },
  { name: "Čenkovce", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela" },
  { name: "Vrakúň", colors: ["#d92735", "#279b55"], colorNames: "Červená · Zelená" },
  { name: "Janíky", colors: ["#279b55", "#f2d52e"], colorNames: "Zelená · Žltá" },
  { name: "Nový Život", colors: ["#d92735", "#279b55"], colorNames: "Červená · Zelená" }
];

const sixthLeagueWestNorthData = [
  { name: "Košeca", colors: ["#d6ad42", "#20252b"], colorNames: "Zlatá · Čierna" },
  { name: "Nemšová", colors: ["#713bb5", "#f4f4f2"], colorNames: "Fialová · Biela" },
  { name: "Melčice-Lieskové", colors: ["#20252b", "#f4f4f2"], colorNames: "Čierna · Biela" },
  { name: "Kľúčové", colors: ["#2464c5", "#d92735"], colorNames: "Modrá · Červená" },
  { name: "Nová Dubnica", colors: ["#d92735", "#f2d52e"], colorNames: "Červená · Žltá" },
  { name: "Podolie", colors: ["#17365d", "#f4f4f2"], colorNames: "Tmavomodrá · Biela" },
  { name: "Beckov", colors: ["#17365d", "#f4f4f2"], colorNames: "Tmavomodrá · Biela" },
  { name: "Plevník - Drienové", colors: ["#20252b", "#f4f4f2"], colorNames: "Čierna · Biela" },
  { name: "Pruské", colors: ["#80b9d5", "#f4f4f2"], colorNames: "Svetlomodrá · Biela" },
  { name: "Košecké Podhradie", colors: ["#17365d", "#f4f4f2"], colorNames: "Tmavomodrá · Biela" },
  { name: "Lysá pod Makytou", colors: ["#2464c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Ladce", colors: ["#279b55", "#20252b"], colorNames: "Zelená · Čierna" },
  { name: "Horná Poruba", colors: ["#e87524", "#145b3b"], colorNames: "Oranžová · Tmavozelená" },
  { name: "Tuchyňa", colors: ["#2464c5", "#f2d52e"], colorNames: "Modrá · Žltá" }
];

const sixthLeagueWestNorthEastData = [
  { name: "Nováky", colors: ["#2864c5", "#f2d52e"], colorNames: "Modrá · Žltá" },
  { name: "Skačany", colors: ["#145b3b", "#f2d52e"], colorNames: "Tmavozelená · Žltá" },
  { name: "Šimonovany - Partizánske", colors: ["#70c9ed", "#17365d"], colorNames: "Svetlomodrá · Tmavomodrá" },
  { name: "Kovarce", colors: ["#2464c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Ludanice", colors: ["#279b55", "#f2d52e"], colorNames: "Zelená · Žltá" },
  { name: "Radošina", colors: ["#80b9d5", "#17365d"], colorNames: "Svetlomodrá · Tmavomodrá" },
  { name: "Žabokreky nad Nitrou", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela" },
  { name: "Sebedražie", colors: ["#279b55", "#f2d52e"], colorNames: "Zelená · Žltá" },
  { name: "Jacovce", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela" },
  { name: "Nitrianske Rudno", colors: ["#2464c5", "#f2d52e"], colorNames: "Modrá · Žltá" },
  { name: "Bojná", colors: ["#70c9ed", "#d92735"], colorNames: "Svetlomodrá · Červená" },
  { name: "Krušovce", colors: ["#2464c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Preseľany", colors: ["#80b9d5", "#17365d"], colorNames: "Svetlomodrá · Tmavomodrá" },
  { name: "Uhrovec", colors: ["#d92735", "#279b55"], colorNames: "Červená · Zelená" },
  { name: "Dolné Vestenice", colors: ["#45406f", "#d6ad42"], colorNames: "Modrofialová · Zlatá" },
  { name: "Chynorany", colors: ["#2464c5", "#d6ad42"], colorNames: "Modrá · Zlatá" }
];

const sixthLeagueWestCentralData = [
  { name: "Výčapy - Opatovce", colors: ["#d92735", "#f2d52e"], colorNames: "Červená · Žltá" },
  { name: "Klasov", colors: ["#f2d52e", "#145b3b"], colorNames: "Žltá · Tmavozelená" },
  { name: "Zlaté Moravce C", colors: ["#d92735", "#17365d"], colorNames: "Červená · Tmavomodrá", emblemColor: "#f4f4f2", emblem: '<path d="M26 12 L40 21 V34 L26 45 L12 34 V21 Z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M26 19 V38 M17 28 H35" stroke="currentColor" stroke-width="3"/>' },
  { name: "Veľký Cetín", colors: ["#279b55", "#f2d52e"], colorNames: "Zelená · Žltá" },
  { name: "Kolíňany", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela" },
  { name: "Rišňovce", colors: ["#d92735", "#f2d52e"], colorNames: "Červená · Žltá" },
  { name: "Nitra-Chrenová", colors: ["#70c9ed", "#17365d"], colorNames: "Svetlomodrá · Tmavomodrá" },
  { name: "Zbehy", colors: ["#2464c5", "#f2d52e"], colorNames: "Modrá · Žltá" },
  { name: "Čeľadice", colors: ["#2864c5", "#92999f"], colorNames: "Modrá · Sivá" },
  { name: "Nitrianske Hrnčiarovce", colors: ["#40308c", "#f4f4f2"], colorNames: "Fialová · Biela" },
  { name: "Nevidzany", colors: ["#17365d", "#f2d52e"], colorNames: "Tmavomodrá · Žltá" },
  { name: "Nitra-Dolné Krškany", colors: ["#17365d", "#f4f4f2"], colorNames: "Tmavomodrá · Biela" },
  { name: "Veľké Zálužie", colors: ["#2464c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Žitavany", colors: ["#2864c5", "#f2d52e"], colorNames: "Modrá · Žltá" }
];

const sixthLeagueWestEastData = [
  { name: "Komjatice", colors: ["#d92735", "#f2d52e"], colorNames: "Červená · Žltá" },
  { name: "Komoča", colors: ["#8b2b18", "#f4f4f2"], colorNames: "Tmavočervená · Biela" },
  { name: "Šahy", colors: ["#2464c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Kalná nad Hronom", colors: ["#2464c5", "#d92735"], colorNames: "Modrá · Červená" },
  { name: "Hurbanovo", colors: ["#17365d", "#f2d52e"], colorNames: "Tmavomodrá · Žltá" },
  { name: "Želiezovce", colors: ["#f2d52e", "#202328"], colorNames: "Žltá · Čierna" },
  { name: "Dolný Ohaj", colors: ["#2464c5", "#f2d52e"], colorNames: "Modrá · Žltá" },
  { name: "Lipová", colors: ["#d92735", "#f2d52e"], colorNames: "Červená · Žltá" },
  { name: "Svätý Peter", colors: ["#17365d", "#f2d52e"], colorNames: "Tmavomodrá · Žltá" },
  { name: "Tekovské Lužany", colors: ["#d92735", "#f2d52e"], colorNames: "Červená · Žltá" },
  { name: "Nová Stráž", colors: ["#70b9e8", "#f4f4f2"], colorNames: "Svetlomodrá · Biela" },
  { name: "Salka", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela" },
  { name: "Veľké Lovce", colors: ["#2464c5", "#d92735"], colorNames: "Modrá · Červená" },
  { name: "Podlužany", colors: ["#f2d52e", "#202328"], colorNames: "Žltá · Čierna" },
  { name: "Starý Tekov", colors: ["#2464c5", "#d92735"], colorNames: "Modrá · Červená" },
  { name: "Nesvady", colors: ["#454b9a", "#f4f4f2"], colorNames: "Modrofialová · Biela" }
];

const sixthLeagueWestWestData = [
  { name: "Rybky", colors: ["#f2d52e", "#2464c5"], colorNames: "Žltá · Modrá" },
  { name: "Oreské", colors: ["#454b9a", "#d92735"], colorNames: "Modrofialová · Červená" },
  { name: "Brodské", colors: ["#145b3b", "#f2d52e"], colorNames: "Tmavozelená · Žltá" },
  { name: "Horné Orešany", colors: ["#202328", "#d92735"], colorNames: "Čierna · Červená" },
  { name: "Holíč", colors: ["#2464c5", "#d92735"], colorNames: "Modrá · Červená" },
  { name: "Brestovec", colors: ["#17365d", "#d6ad42"], colorNames: "Tmavomodrá · Zlatá" },
  { name: "Sp. Šaštín-Stráže", colors: ["#d92735", "#202328"], colorNames: "Červená · Čierna" },
  { name: "Moravský Svätý Ján", colors: ["#17365d", "#f4f4f2"], colorNames: "Tmavomodrá · Biela" },
  { name: "Dubovce", colors: ["#2464c5", "#f2d52e"], colorNames: "Modrá · Žltá" },
  { name: "Krajné", colors: ["#70b9e8", "#f4f4f2"], colorNames: "Svetlomodrá · Biela" },
  { name: "Sl. Šaštín-Stráže", colors: ["#2464c5", "#f2d52e"], colorNames: "Modrá · Žltá" },
  { name: "Borský Mikuláš", colors: ["#17365d", "#d92735"], colorNames: "Tmavomodrá · Červená" },
  { name: "Jablonica", colors: ["#279b55", "#f2d52e"], colorNames: "Zelená · Žltá" },
  { name: "Kopčany", colors: ["#145b3b", "#f2d52e"], colorNames: "Tmavozelená · Žltá" },
  { name: "Štefanov", colors: ["#279b55", "#f2d52e"], colorNames: "Zelená · Žltá" }
];


const seventhLeagueBardejovData = [
  { name: "18' Bardejov", colors: ["#17365d", "#d6ad42"], colorNames: "Tmavomodrá · Zlatá" },
  { name: "Abrahámovce", colors: ["#d92735", "#f2d52e"], colorNames: "Červená · Žltá" },
  { name: "Bardejov Dlhá-Lúka", colors: ["#f2d52e", "#202328"], colorNames: "Žltá · Čierna" },
  { name: "Fričkovce", colors: ["#279b55", "#202328"], colorNames: "Zelená · Čierna" },
  { name: "Kľušov", colors: ["#d92735", "#145b3b"], colorNames: "Červená · Tmavozelená" },
  { name: "Koprivnica - Marhaň", colors: ["#2464c5", "#f2d52e"], colorNames: "Modrá · Žltá" },
  { name: "Lopúchov", colors: ["#006b32", "#f4f4f2"], colorNames: "Tmavozelená · Biela" },
  { name: "Malcov", colors: ["#d92735", "#f2d52e"], colorNames: "Červená · Žltá" },
  { name: "Nižný Tvarožec", colors: ["#d92735", "#f4f4f2"], colorNames: "Červená · Biela" },
  { name: "Osikov", colors: ["#202328", "#279b55"], colorNames: "Čierna · Zelená" },
  { name: "Stuľany", colors: ["#202328", "#f4f4f2"], colorNames: "Čierna · Biela" },
  { name: "Zborov", colors: ["#d92735", "#202328"], colorNames: "Červená · Čierna" }
];

const seventhLeagueHumenneData = [
  { name: "Dlhé nad Cirochou", colors: ["#d92735", "#279b55"], colorNames: "Červená · Zelená" },
  { name: "Hažín nad Cirochou", colors: ["#279b55", "#2464c5"], colorNames: "Zelená · Modrá" },
  { name: "Kochanovce", colors: ["#2464c5", "#17365d"], colorNames: "Modrá · Tmavomodrá" },
  { name: "Krásny Brod", colors: ["#d92735", "#f2d52e"], colorNames: "Červená · Žltá" },
  { name: "Lieskovec", colors: ["#17365d", "#202328"], colorNames: "Tmavomodrá · Čierna" },
  { name: "Lobe Nižná Sitnica", colors: ["#d92735", "#2464c5"], colorNames: "Červená · Modrá" },
  { name: "Modrá", colors: ["#2464c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Nižné Ladičkovce", colors: ["#2464c5", "#279b55"], colorNames: "Modrá · Zelená" },
  { name: "Ohradzany", colors: ["#2464c5", "#f2d52e"], colorNames: "Modrá · Žltá" },
  { name: "Papín", colors: ["#f2d52e", "#2464c5"], colorNames: "Žltá · Modrá" },
  { name: "Radvaň nad Laborcom", colors: ["#279b55", "#f2d52e"], colorNames: "Zelená · Žltá" },
  { name: "Udavské", colors: ["#d92735", "#279b55"], colorNames: "Červená · Zelená" },
  { name: "Ulič", colors: ["#279b55", "#202328"], colorNames: "Zelená · Čierna" },
  { name: "Zubné", colors: ["#d92735", "#f4f4f2"], colorNames: "Červená · Biela" }
];

const seventhLeagueKosiceOkolieData = [
  { name: "Blažice", colors: ["#279b55", "#f2d52e"], colorNames: "Zelená · Žltá" },
  { name: "Haniska", colors: ["#17365d", "#f2d52e"], colorNames: "Tmavomodrá · Žltá" },
  { name: "J. Košice", colors: ["#2464c5", "#f2d52e"], colorNames: "Modrá · Žltá" },
  { name: "Jasov", colors: ["#145b3b", "#f4f4f2"], colorNames: "Tmavozelená · Biela" },
  { name: "Kalša", colors: ["#279b55", "#f2d52e"], colorNames: "Zelená · Žltá" },
  { name: "Košické Oľšany", colors: ["#2464c5", "#d92735"], colorNames: "Modrá · Červená" },
  { name: "Ploské", colors: ["#d92735", "#202328"], colorNames: "Červená · Čierna" },
  { name: "Sady nad Torysou-Byster", colors: ["#2464c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Svinica", colors: ["#2464c5", "#279b55"], colorNames: "Modrá · Zelená" },
  { name: "Zdoba", colors: ["#d92735", "#f4f4f2"], colorNames: "Červená · Biela" }
];

const seventhLeagueMichalovceAData = [
  { name: "Kusín", colors: ["#d92735", "#f2d52e"], colorNames: "Červená · Žltá" },
  { name: "Krásnovce", colors: ["#2464c5", "#f2d52e"], colorNames: "Modrá · Žltá" },
  { name: "Malčice", colors: ["#d92735", "#f4f4f2"], colorNames: "Červená · Biela" },
  { name: "Poruba pod Vihorlatom", colors: ["#2464c5", "#f2d52e"], colorNames: "Modrá · Žltá" },
  { name: "Stretava", colors: ["#2464c5", "#f2d52e"], colorNames: "Modrá · Žltá" },
  { name: "Tibava", colors: ["#d92735", "#202328"], colorNames: "Červená · Čierna" },
  { name: "Zbudza", colors: ["#2464c5", "#f2d52e"], colorNames: "Modrá · Žltá" },
  { name: "Žbince", colors: ["#d92735", "#f4f4f2"], colorNames: "Červená · Biela" }
];

const sixthLeagueBratislavaVidiekData = [
  { name: "Báhoň", colors: ["#d92735", "#202328"], colorNames: "Červená · Čierna" },
  { name: "Budmerice", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela" },
  { name: "Častá", colors: ["#f4f4f2", "#145b3b"], colorNames: "Biela · Tmavozelená" },
  { name: "Dubová", colors: ["#f2d52e", "#202328"], colorNames: "Žltá · Čierna" },
  { name: "Jablonové", colors: ["#279b55", "#202328"], colorNames: "Zelená · Čierna" },
  { name: "Malé Leváre", colors: ["#2464c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Pezinok - Cajla", colors: ["#202328", "#279b55"], colorNames: "Čierna · Zelená" },
  { name: "Pezinok B", colors: ["#279b55", "#202328"], colorNames: "Zelená · Čierna", emblem: '<path d="M13 42 V23 L26 14 L39 23 V42 Z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M20 42 V30 H32 V42" fill="currentColor"/>' },
  { name: "Plavecké Podhradie", colors: ["#f2d52e", "#813bb5"], colorNames: "Žltá · Fialová" },
  { name: "Plavecký Štvrtok", colors: ["#d92735", "#f4f4f2"], colorNames: "Červená · Biela" },
  { name: "Vištuk", colors: ["#f4f4f2", "#202328"], colorNames: "Biela · Čierna" },
  { name: "Viničné", colors: ["#2464c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Vysoká pri Morave", colors: ["#17365d", "#145b3b"], colorNames: "Tmavomodrá · Tmavozelená" },
  { name: "Zohor", colors: ["#2464c5", "#f2d52e"], colorNames: "Modrá · Žltá" }
];

const sixthLeagueBratislavaMestoData = [
  { name: "22' Bratislava B", colors: ["#71334b", "#f4f4f2"], colorNames: "Bordová · Biela" },
  { name: "Chorvátsky Grob", colors: ["#d92735", "#f4f4f2"], colorNames: "Červená · Biela" },
  { name: "Čunovo", colors: ["#f2d52e", "#17365d"], colorNames: "Žltá · Tmavomodrá" },
  { name: "Devínská Nová Ves B", colors: ["#2464c5", "#20252b"], colorNames: "Modrá · Čierna" },
  { name: "Dúbravka", colors: ["#d92735", "#40308c"], colorNames: "Červená · Fialová" },
  { name: "Hamuliakovo", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela" },
  { name: "Hrubá Borša-Jánovce", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela" },
  { name: "Igram", colors: ["#2464c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Miloslavov", colors: ["#2464c5", "#f4f4f2"], colorNames: "Modrá · Biela" },
  { name: "Most pri Bratislave", colors: ["#17365d", "#f4f4f2"], colorNames: "Tmavomodrá · Biela" },
  { name: "I. Petržalka", colors: ["#145b3b", "#f4f4f2"], colorNames: "Tmavozelená · Biela" },
  { name: "Reca", colors: ["#d92735", "#202328"], colorNames: "Červená · Čierna" },
  { name: "Vajnory", colors: ["#70c9ed", "#d92735"], colorNames: "Svetlomodrá · Červená" },
  { name: "Záhorská Bystrica", colors: ["#d92735", "#f4f4f2"], colorNames: "Červená · Biela" }
];

function renderClubList(clubs, container, leagueName, offset) {
  // Každé vykreslenie musí začať čistým zoznamom, aj pri prepínaní medzi rôznymi ligami.
  container.replaceChildren();
  clubs.slice().sort((a, b) => {
    const language = localStorage.getItem("sfm-language") || "sk";
    const aName = language === "sh" ? shTranslate(a.name) : a.name;
    const bName = language === "sh" ? shTranslate(b.name) : b.name;
    return aName.localeCompare(bName, "sk");
  }).forEach((club, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "club-option";
    const currentLanguage = localStorage.getItem("sfm-language") || "sk";
    const english = currentLanguage === "en";
    const displayedClubName = english && club.name === "Vysoké Tatry" ? "High Tatras" : club.name;
    const colorTranslations = { "Červená":"Red", "Biela":"White", "Žltá":"Yellow", "Modrá":"Blue", "Fialová":"Purple", "Svetlomodrá":"Light blue", "Čierna":"Black", "Zelená":"Green", "Modrofialová":"Blue-purple", "Červeno-oranžová":"Red-orange", "Svetlozelená":"Light green", "Tmavomodrá":"Dark blue", "Tmavšia červená":"Darker red", "Zlatá":"Gold", "Tmavomodrá-fialová":"Dark blue-purple", "Tmavomodrá až čierna":"Dark blue-black", "Bordová":"Maroon", "Svetlejšia zelená":"Lighter green", "Krikľavá zelená":"Bright green", "Sivá":"Grey", "Oranžová":"Orange", "Tmavozelená":"Dark green", "Hnedá":"Brown" };
    const displayedColors = english ? club.colorNames.split(" · ").map(color => colorTranslations[color] || color).join(" · ") : club.colorNames;
    button.innerHTML = crestMarkup(club, index + offset) + '<span class="club-name">' + displayedClubName + '</span><span class="club-colors">' + displayedColors + '</span><span class="league-arrow">›</span>';
    button.addEventListener("click", () => {
      const selectedClub = { name: club.name, colors: club.colors, colorNames: club.colorNames, emblem: club.emblem || null, league: leagueName };
      try { localStorage.setItem("sfm-selected-club", JSON.stringify(selectedClub)); } catch (error) {}
      showCareerIntro({ club: selectedClub, managerName: "" });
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
  // Always leave the previous career email before opening a fresh career flow.
  document.getElementById("career-email-screen").hidden = true;
  careerIntroScreen.hidden = true;
  document.body.classList.remove("career-mode");
  stopPressConferenceAudio();
  leagueMainPanel.hidden = false;
  leagueRegionsPanel.hidden = true;
  leagueScreen.hidden = false;
});

function navigateBack() {
  const careerEmailScreen = document.getElementById("career-email-screen");
  if (careerEmailScreen && !careerEmailScreen.hidden) {
    stopPressConferenceAudio();
    careerEmailScreen.hidden = true;
    document.body.classList.remove("career-mode");
    return;
  }
  if (typeof careerIntroScreen !== "undefined" && !careerIntroScreen.hidden) {
    stopPressConferenceAudio();
    careerIntroScreen.hidden = true;
    document.body.classList.remove("career-mode");
    return;
  }
  if (!settingsScreen.hidden) {
    settingsScreen.hidden = true;
    return;
  }
  if (!leagueScreen.hidden) {
    if (!regionalClubPlaceholder.hidden) {
      regionalClubPlaceholder.hidden = true;
      regionalLeaguePanel.hidden = false;
    } else if (!regionalLeaguePanel.hidden) {
      if (activeGroupSelectionLeague) {
        const leagueToReturn = activeGroupSelectionLeague;
        activeGroupSelectionLeague = null;
        showRegionalLeague(leagueToReturn);
      } else {
        regionalLeaguePanel.hidden = true;
        leagueMainPanel.hidden = false;
      }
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
  let career = null;
  try { career = JSON.parse(localStorage.getItem("sfm-career-save") || "null"); } catch (error) {}
  if (career && career.club && career.managerName) {
    if (!career.assistantName) {
      const firstNames = ["Milan", "Jozef", "Pavol", "Richard", "Juraj", "Ján", "František", "Stanislav", "Vladimír", "Ľubomír", "Andrej"];
      const surnames = ["Gajdoš", "Horváth", "Dugas", "Miller", "Varga", "Tóth", "Baláž", "Nagy", "Balog"];
      career.assistantName = firstNames[Math.floor(Math.random() * firstNames.length)] + " " + surnames[Math.floor(Math.random() * surnames.length)];
    }
    if (!career.assistantNameSh) {
      const shFirstNames = ["Ďoďo", "Pali", "Pišta", "Feri", "Vinco", "Šaňo", "Ďuri", "Piťo"];
      const shSurnames = ["Vojtuv", "Chrankuv", "Grejtakuv", "Valenčinuv", "Novakuv", "Dugasuv", "Gajdošuv"];
      career.assistantNameSh = shFirstNames[Math.floor(Math.random() * shFirstNames.length)] + " " + shSurnames[Math.floor(Math.random() * shSurnames.length)];
    }
    try { localStorage.setItem("sfm-career-save", JSON.stringify(career)); } catch (error) {}
    showCareerEmail(career);
    return;
  }
  const language = localStorage.getItem("sfm-language") || "sk";
  const noticeMessage = language === "en" ? "You don’t have a saved career yet."
    : language === "sh" ? "Ešči nemáš uloženú žadnu kariéru"
    : "Zatiaľ nemáš uloženú žiadnu kariéru.";
  showNotice(noticeMessage);
});


const careerIntroScreen = document.getElementById("career-intro-screen");
const managerNameInput = document.getElementById("manager-name");
managerNameInput.addEventListener("input", () => {
  if (typeof activePressQuoteUpdate === "function") activePressQuoteUpdate();
});
let careerReturnPanel = null;
let activeCareerClub = null;
let activePressQuoteUpdate = null;

function showCareerEmail(career) {
  const emailScreen = document.getElementById("career-email-screen");
  const message = emailScreen.querySelector(".career-email-message");
  const currentLanguage = localStorage.getItem("sfm-language") || "sk";
  const english = currentLanguage === "en";
  const shari = currentLanguage === "sh";
  const clubName = english && career.club.name === "Vysoké Tatry" ? "High Tatras" : shari ? shTranslate(career.club.name) : career.club.name;
  const shFirstNames = ["Ďoďo", "Pali", "Pišta", "Feri", "Vinco", "Šaňo", "Ďuri", "Piťo"];
  const shSurnames = ["Vojtuv", "Chrankuv", "Grejtakuv", "Valenčinuv", "Novakuv", "Dugasuv", "Gajdošuv"];
  const validShAssistant = typeof career.assistantNameSh === "string" &&
    shFirstNames.includes(career.assistantNameSh.split(" ")[0]) &&
    shSurnames.includes(career.assistantNameSh.split(" ").slice(1).join(" "));
  if (shari && !validShAssistant) {
    career.assistantNameSh = shFirstNames[Math.floor(Math.random() * shFirstNames.length)] + " " + shSurnames[Math.floor(Math.random() * shSurnames.length)];
    try { localStorage.setItem("sfm-career-save", JSON.stringify(career)); } catch (error) {}
  }
  const assistantName = english ? (career.assistantNameEn || "John Smith") : shari ? career.assistantNameSh : (career.assistantName || "Asistent");
  const safe = value => String(value ?? "").replace(/[&<>"]/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[character]));
  const senderField = document.getElementById("career-email-assistant");
  if (senderField) senderField.textContent = assistantName;
  const emailHeading = emailScreen.querySelector(".career-email-heading h2");
  const emailEyebrow = emailScreen.querySelector(".career-email-heading .eyebrow");
  const emailMeta = emailScreen.querySelectorAll(".career-email-meta > div");
  if (shari) {
    if (emailHeading) emailHeading.textContent = "Vitajce v klube";
    if (emailEyebrow) emailEyebrow.textContent = "Doručená Pošta";
    if (emailMeta[0]?.querySelector("span")) emailMeta[0].querySelector("span").textContent = "OD";
    if (emailMeta[1]?.querySelector("span")) emailMeta[1].querySelector("span").textContent = "PREDMET";
    if (emailMeta[1]?.querySelector("strong")) emailMeta[1].querySelector("strong").textContent = "Vitajce v našim klube";
  }

  // Rebuild the message first; then populate its fresh dynamic fields.
  if (english) {
    message.innerHTML = "<p>Greetings, <strong>" + safe(career.managerName || "") + "</strong>!</p>" +
      "<p>I'd like to welcome you to the club <strong>" + safe(clubName) + "</strong>.</p>" +
      "<p>Myself, the players and the entire club management of <strong>" + safe(clubName) + "</strong> are extremely happy to have the opportunity to work with you. The start of a new season means only one thing for the club — a fresh start and new ambitions for years to come. Our ambitions? To reach the top of Slovak football and win The Jewel of the Danube. We believe that under your leadership, it's more than possible.</p>" +
      "<p class=\"career-email-cheer\">LET'S GO <span>" + safe(clubName.toUpperCase()) + "</span>!</p>" +
      "<p>With regards,<br>Assistant Head Coach<br><strong>" + safe(assistantName) + "</strong></p>";
  } else if (shari) {
    message.innerHTML = "<p>Serus, <strong>" + safe(career.managerName || "") + "</strong>!</p>" +
      "<p>Rád vás vítam v klube <strong>" + safe(clubName) + "</strong>.</p>" +
      "<p>Ja, hráči i calé vedzenie klubu <strong>" + safe(clubName) + "</strong> sme nezmierne radzi, že s vami máme možnosc pracovac. Začatek novej sezóny pre calý klub znamená jedno - reštart a nové ambície do nadchádzajúcich rokoch. Toté našo? Dostac še na verchol slovenského futbalu a vyhrac Drahokam Dunaja. Veríme, že pod vašim vedzením je to vecej než možné.</p>" +
      "<p class=\"career-email-cheer\">DO TEHO <span>" + safe(clubName.toUpperCase()) + "</span>!</p>" +
      "<p>S pozdravom,<br>Asistent trenéra<br><strong>" + safe(assistantName) + "</strong></p>";
  } else {
    message.innerHTML = "<p>Zdravím, <strong>" + safe(career.managerName || "") + "</strong>!</p>" +
      "<p>Rád vás vítam v klube <strong>" + safe(clubName) + "</strong>.</p>" +
      "<p>Ja, hráči a celé vedenie klubu <strong>" + safe(clubName) + "</strong> sme nesmierne radi, že s vami máme možnosť pracovať. Začiatok novej sezóny pre celý klub znamená jedno – reštart a nové ambície do nadchádzajúcich rokov. Tie naše? Dostať sa na vrchol slovenského futbalu a vyhrať Drahokam Dunaja. Veríme, že pod vaším vedením je to viac než možné.</p>" +
      "<p class=\"career-email-cheer\">DO TOHO <span>" + safe(clubName.toUpperCase()) + "</span>!</p>" +
      "<p>S pozdravom,<br>Asistent trénera<br><strong>" + safe(assistantName) + "</strong></p>";
  }

  emailScreen.dataset.careerStartedAt = career.startedAt || String(Date.now());
  try { setCareerAccent(career); } catch (error) { console.error("Career accent failed:", error); }
  try { stopPressConferenceAudio(); } catch (error) {}
  careerIntroScreen.hidden = true;
  emailScreen.hidden = false;
  document.body.classList.add("career-mode");
}
function setCareerAccent(career) {
  const clubColors = Array.isArray(career.club.colors) ? career.club.colors : [];
  const isNearWhite = (hex) => {
    const value = String(hex || "").replace("#", "");
    if (!/^[0-9a-f]{6}$/i.test(value)) return false;
    const rgb = [0, 2, 4].map(index => parseInt(value.slice(index, index + 2), 16));
    return Math.min(...rgb) >= 218;
  };
  const isNearBlack = (hex) => {
    const value = String(hex || "").replace("#", "");
    if (!/^[0-9a-f]{6}$/i.test(value)) return false;
    const rgb = [0, 2, 4].map(index => parseInt(value.slice(index, index + 2), 16));
    return Math.max(...rgb) <= 48;
  };
  const luminance = (hex) => {
    const value = String(hex || "").replace("#", "");
    if (!/^[0-9a-f]{6}$/i.test(value)) return 0.5;
    const [r, g, b] = [0, 2, 4].map(index => parseInt(value.slice(index, index + 2), 16) / 255);
    const linear = channel => channel <= 0.04045 ? channel / 12.92 : Math.pow((channel + 0.055) / 1.055, 2.4);
    return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
  };
  let interfaceColor = clubColors[0] || "#c8f169";
  if (clubColors.length > 1) {
    const [first, second] = clubColors;
    if (isNearBlack(first) && isNearWhite(second)) interfaceColor = second;
    else if (isNearBlack(second) && isNearWhite(first)) interfaceColor = first;
    else if (isNearWhite(first)) interfaceColor = second;
    else if (isNearWhite(second)) interfaceColor = first;
    else if (isNearBlack(first)) interfaceColor = second;
    else if (isNearBlack(second)) interfaceColor = first;
    else interfaceColor = luminance(first) <= luminance(second) ? first : second;
  }
  const interfaceText = luminance(interfaceColor) > 0.55 ? "#17232d" : "#ffffff";
  document.body.style.setProperty("--club-accent", interfaceColor);
  document.body.style.setProperty("--club-accent-text", interfaceText);
}

function showCareerIntro(career) {
  activeCareerClub = career && career.club ? { ...career.club } : null;
  stopPressConferenceAudio();
  // A previous welcome email must never remain above the new press conference.
  document.getElementById("career-email-screen").hidden = true;
  document.body.classList.remove("career-mode");
  const clubName = career.club.name;
  setCareerAccent(career);
  const pluralClubs = new Set([
    "Košice", "Michalovce", "Malženice", "Zlaté Moravce",
    "L. Košice", "Lipany", "Raslavice", "S. Košice",
    "Podkonice", "Častkovce", "Nové Zámky", "Veľké Ludince",
    "Dvorníky", "Kendice", "Ľubotice", "Medzilaborce",
    "Rudňany", "Sobrance", "Stráňavy", "Malacky", "Rusovce",
    "Gbely", "Jaslovské Bohunice", "Levice", "Malženice B",
    "Piešťany", "Topoľčany", "Trebatice", "Trenčianske Stankovce",
    "Čičarovce", "Pavlovce nad Uhom", "Sokoľany", "Veľké Kapušany", "Ťahanovce",
    "Brezovice", "Giraltovce", "Kračúnovce", "Šarišské Dravce", "Vysoké Tatry",
    "Príbelce", "Olováry", "Tomášovce", "Dudince", "Radzovce", "Látky", "Belá-Dulice", "Diviaky",
    "Jarovce", "Šenkvice", "Veľké Leváre", "Dvory nad Žitavou", "Horné Saliby", "Kostolné Kračany", "Šurany", "Topoľníky", "Trstice", "Tvrdošovce", "Zlaté Moravce B", "Tovarníky", "Veľké Uherce",
    "Rožhanovce", "Valaliky", "Čečejovce", "Mokrance", "Harichovce", "Žabokreky", "Vrútky", "Košťany", "Selce", "Podkonice", "Čebovce", "Hrabušice", "Huncovce", "Vikartovce", "Lackovce", "Hencovce", "Sitníky", "Petrovce nad Laborcom", "Michaľany", "Trakany", "Vojčice", "Vyšné Remety", "Veľaty", "Ostrovany", "Petrovany", "Fintice", "Rožkovany", "Široké", "Selce", "Žabokreky", "Vrútky", "Košťany", "Čebovce", "Gbeľany", "Malé Leváre", "Vajnory", "Hrubá Borša-Jánovce", "Čenkovce", "Janíky", "Holice", "Ladce", "Melčice-Lieskové", "Zlaté Moravce C", "Komjatice", "Šahy", "Želiezovce", "Tekovské Lužany", "Veľké Lovce", "Podlužany", "Nesvady", "Rybky", "Brodské", "Horné Orešany", "Dubovce", "Krajné", "Šaštín-Stráže", "Kopčany", "Nováky", "Skačany", "Šimonovany - Partizánske", "Kovarce", "Ludanice", "Žabokreky nad Nitrou", "Jacovce", "Krušovce", "Preseľany", "Dolné Vestenice", "Chynorany", "Výčapy - Opatovce", "Kolíňany", "Rišňovce", "Zbehy", "Čeľadice", "Nitrianske Hrnčiarovce", "Nitra-Dolné Krškany", "Žitavany", "Abrahámovce", "Fričkovce", "Stuľany", "Nižné Ladičkovce", "Košické Oľšany", "Sady nad Torysou-Byster", "Krásnovce", "Žbince"
  ]);
  const isPlural = pluralClubs.has(clubName);
  const enters = isPlural ? "VSTUPUJÚ" : "VSTUPUJE";
  const deserve = isPlural ? "si nezaslúžia" : "si nezaslúži";
  const currentLanguage = localStorage.getItem("sfm-language") || "sk";
  const english = currentLanguage === "en";
  const displayedClubName = english && clubName === "Vysoké Tatry" ? "High Tatras" : currentLanguage === "sh" ? shTranslate(clubName) : clubName;
  document.getElementById("press-newspaper-club").textContent = displayedClubName.toUpperCase();
  document.getElementById("press-club-heading").textContent = english ? (displayedClubName + (isPlural ? " ENTER A NEW ERA" : " ENTERS A NEW ERA")).toUpperCase() : currentLanguage === "sh" ? (displayedClubName + (isPlural ? " VSTUPUJÚ DO NOVEJ ÉRY" : " VSTUPUJE DO NOVEJ ÉRY")).toUpperCase() : clubName.toUpperCase() + " " + enters + " DO NOVEJ ÉRY";
  const renderPressQuote = (name) => {
    const cleanName = String(name || "").trim();
    const managerEnding = english
      ? " says the new manager" + (cleanName ? " " + cleanName : "") + "."
      : currentLanguage === "sh"
        ? " Hutorí nový manažér" + (cleanName ? " " + cleanName : "") + "."
        : " Hovorí nový manažér" + (cleanName ? " " + cleanName : "") + ".";
    const quote = english
      ? displayedClubName + (isPlural ? " enter a new era under new leadership. \"" : " enters a new era under new leadership. \"") + displayedClubName + (isPlural ? " don’t deserve anything less than the top of Slovak football.\"" : " doesn’t deserve anything less than the top of Slovak football.\"")
      : currentLanguage === "sh"
        ? displayedClubName + (isPlural ? " vstupujú do novej éry pod novým vedzením. „" : " vstupuje do novej éry pod novým vedzením. „") + displayedClubName + (isPlural ? " sebe nezasluža nič menej než verchol slovenského futbalu.“" : " sebe nezaslúži nič menej než verchol slovenského futbalu.“")
        : clubName + (isPlural ? " vstupujú" : " vstupuje") + " do novej éry pod novým vedením. „" + clubName + " " + deserve + " nič menej ako vrchol slovenského futbalu.“";
    return (currentLanguage === "sh" ? shTranslate(quote + managerEnding) : quote + managerEnding);
  };
  activePressQuoteUpdate = () => {
    document.getElementById("press-quote-text").textContent = renderPressQuote(managerNameInput.value);
  };
  managerNameInput.value = career.managerName || "";
  activePressQuoteUpdate();

  // Fade the current club-selection screen fully to black before swapping scenes.
  const transition = document.createElement("div");
  transition.className = "cinematic-transition";
  transition.setAttribute("aria-hidden", "true");
  document.body.appendChild(transition);
  requestAnimationFrame(() => transition.classList.add("is-dark"));
  window.setTimeout(() => {
    document.body.classList.add("career-mode");
    careerIntroScreen.hidden = false;
    careerIntroScreen.classList.remove("career-entering");
    void careerIntroScreen.offsetWidth;
    transition.classList.add("is-revealing");
    startPressConferenceAudioWhenVisible();
    window.setTimeout(() => transition.remove(), 1050);
  }, 720);
}

document.getElementById("career-email-back").addEventListener("click", () => {
  stopPressConferenceAudio();
  document.getElementById("career-email-screen").hidden = true;
  document.body.classList.remove("career-mode");
});

document.getElementById("career-intro-back").addEventListener("click", () => {
  stopPressConferenceAudio();
  careerIntroScreen.hidden = true;
  document.body.classList.remove("career-mode");
});

document.getElementById("career-start-button").addEventListener("click", () => {
  let club = activeCareerClub ? { ...activeCareerClub } : null;
  if (!club || !club.name) {
    try { club = JSON.parse(localStorage.getItem("sfm-selected-club") || "null"); } catch (error) {}
  }
  const managerName = managerNameInput.value.trim();
  if (!club || !club.name) {
    showNotice("Najprv si vyber klub.");
    careerIntroScreen.hidden = true;
    return;
  }
  if (!managerName) {
    showNotice("Zadaj meno manažéra.");
    managerNameInput.focus();
    return;
  }
  const firstNames = ["Milan", "Jozef", "Pavol", "Richard", "Juraj", "Ján", "František", "Stanislav", "Vladimír", "Ľubomír", "Andrej"];
  const surnames = ["Gajdoš", "Horváth", "Dugas", "Miller", "Varga", "Tóth", "Baláž", "Nagy", "Balog"];
  const assistantName = firstNames[Math.floor(Math.random() * firstNames.length)] + " " +
    surnames[Math.floor(Math.random() * surnames.length)];
  const englishFirstNames = ["John", "Joe", "Donald", "Chris", "Richard", "Bob", "James", "Harry", "Patrick"];
  const englishSurnames = ["Smith", "Kane", "Lewis", "Brady", "Nelson", "Potter"];
  const assistantNameEn = englishFirstNames[Math.floor(Math.random() * englishFirstNames.length)] + " " + englishSurnames[Math.floor(Math.random() * englishSurnames.length)];
  const shFirstNames = ["Ďoďo", "Pali", "Pišta", "Feri", "Vinco", "Šaňo", "Ďuri", "Piťo"];
  const shSurnames = ["Vojtuv", "Chrankuv", "Grejtakuv", "Valenčinuv", "Novakuv", "Dugasuv", "Gajdošuv"];
  const assistantNameSh = shFirstNames[Math.floor(Math.random() * shFirstNames.length)] + " " + shSurnames[Math.floor(Math.random() * shSurnames.length)];
  const career = {
    version: 1,
    club,
    managerName,
    assistantName,
    assistantNameEn,
    assistantNameSh,
    startedAt: new Date().toISOString()
  };
  try {
    localStorage.setItem("sfm-career-save", JSON.stringify(career));
  } catch (error) {
    showNotice("Kariéru sa nepodarilo uložiť.");
    return;
  }
  window.clearTimeout(noticeTimer);
  notice.classList.remove("visible");
  showCareerEmail(career);
});

document.getElementById("settings").addEventListener("click", () => {
  settingsScreen.hidden = false;
});

const pressConferenceAudio = new Audio("Press Conference and Cameraman Sound Effect - No Copyright.mp3");
pressConferenceAudio.loop = true;
pressConferenceAudio.preload = "auto";
let pressAudioStartTimer = null;
let pressAudioFadeTimer = null;
let pressAudioFade = 1;
let pressAudioActive = false;

function syncPressAudioVolume() {
  const base = Number(volumeSlider.value || 0) / 100;
  pressConferenceAudio.volume = Math.max(0, Math.min(1, base * pressAudioFade));
}

function stopPressConferenceAudio() {
  window.clearTimeout(pressAudioStartTimer);
  window.clearInterval(pressAudioFadeTimer);
  pressAudioStartTimer = null;
  pressAudioFadeTimer = null;
  pressAudioActive = false;
  pressAudioFade = 1;
  pressConferenceAudio.pause();
  pressConferenceAudio.currentTime = 0;
  pressConferenceAudio.volume = 0;
}

function startPressConferenceAudioWhenVisible() {
  stopPressConferenceAudio();
  // Wait until the reveal animation has finished before making any sound.
  pressAudioStartTimer = window.setTimeout(() => {
    pressAudioActive = true;
    pressAudioFade = 0;
    syncPressAudioVolume();
    pressConferenceAudio.play().catch(() => {});
    const startedAt = Date.now();
    pressAudioFadeTimer = window.setInterval(() => {
      pressAudioFade = Math.min(1, (Date.now() - startedAt) / 900);
      syncPressAudioVolume();
      if (pressAudioFade >= 1) {
        window.clearInterval(pressAudioFadeTimer);
        pressAudioFadeTimer = null;
      }
    }, 40);
  }, 1050);
}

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
  syncPressAudioVolume();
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
    "‹ Späť": "‹ Back",
    "Späť do hlavného menu": "Back to main menu",
    "1. Liga": "1st League",
    "2. Liga": "2nd League",
    "3. Ligy": "3rd Leagues",
    "4. Ligy": "4th Leagues",
    "5. Ligy": "5th Leagues",
    "6. Ligy": "6th Leagues",
    "7. Ligy": "7th Leagues",
    "8. Ligy": "8th Leagues",
    "9. Ligy": "9th Leagues",
    "3. Liga Východ": "3rd League East",
    "3. Liga Stred": "3rd League Central",
    "3. Liga Západ": "3rd League West",
    "Východ": "East",
    "Stred": "Central",
    "Západ": "West",
    "4. Liga Východ": "4th League East",
    "4. Liga Stred": "4th League Central",
    "4. Liga Bratislava": "4th League Bratislava",
    "4. Liga Západ": "4th League West",
    "5. Liga Juh": "5th League South",
    "5. Liga Sever": "5th League North",
    "5. Liga Stred": "5th League Central",
    "5. Liga Bratislava": "5th League Bratislava",
    "5. Liga Juhovýchod": "5th League Southeast",
    "5. Liga Severozápad": "5th League Northwest",
    "6. Liga Košice-Gemer": "6th League Košice-Gemer",
    "6. Liga Šariš": "6th League Šariš",
    "6. Liga Tatry": "6th League Tatras",
    "6. Liga Vihorlat-Dukla": "6th League Vihorlat-Dukla",
    "6. Liga Zemplín": "6th League Zemplín",
    "6. Liga Stred": "6th League Central",
    "6. Liga Bratislava-Mesto": "6th League Bratislava-City",
    "6. Liga Bratislava-Vidiek": "6th League Bratislava-Countryside",
    "6. Liga Juh": "6th League South",
    "6. Liga Sever": "6th League North",
    "6. Liga Severovýchod": "6th League Northeast",
    "6. Liga Východ": "6th League East",
    "6. Liga Západ": "6th League West",
    "7. Liga Košice-Okolie": "7th League Košice-Area",
    "7. Liga Tatry": "7th League Tatras",
    "8. Liga Košice-Okolie": "8th League Košice-Area",
    "8. Liga Tatry": "8th League Tatras",
    "8. Liga Trenčín Juh": "8th League Trenčín South",
    "8. Liga Trenčín Sever": "8th League Trenčín North",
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
    "1. Liga": "1st League",
    "2. Liga": "2nd League",
    "3. Ligy": "3rd Leagues",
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
    "NOVÁ KAPITOLA SA ZAČÍNA": "A NEW CHAPTER BEGINS",
    "TLAČOVÁ KONFERENCIA · ZAČIATOK KARIÉRY": "PRESS CONFERENCE · CAREER BEGINS",
    "MENO NOVÉHO MANAŽÉRA": "NEW MANAGER NAME",
    "Zadaj svoje meno": "Enter your name",
    "Začať kariéru": "Begin Career",
    "Zadaj meno manažéra.": "Enter manager name",
    "NOVÁ SPRÁVA · KARIÉRA": "NEW MESSAGE · CAREER",
    "DORUČENÁ POŠTA": "DELIVERED MAIL",
    "Vitajte v klube": "Welcome to the club",
    "OD": "FROM",
    "PREDMET": "SUBJECT",
    "Vitajte v našom klube": "Welcome to our club",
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
    "3. Ligy": "3. Liga",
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



const shWordTranslations = {
  "Nová kariéra":"Nova kariéra","Pokračovať":"Pokračovac","Nastavenia":"Nastaveňa",
  "NASTAVENIA":"NASTAVEŇA",
  "TVOJ KLUB. TVOJE ROZHODNUTIA.":"TVUJ KLUB. TVOJO ROZHODNUCA.",
  "Vybuduj klub. Píš vlastnú históriu.":"Vybuduj klub. Piš svoju historiu.",
  "NEOFICIÁLNY FANÚŠIKOVSKÝ PROJEKT":"NEOFICIÁLNY FANUŠIKOVSKÝ PROJEKT",
  "ZAČNI SVOJU CESTU":"ZAČNI SVOJU CESTU",
  "PRISPÔSOB SI HRU":"PRISPÔSOB SEBE BAVKU",
  "PREFERENCIE HRY":"PREFERENCIE BAVKY",
  "Hlasitosť hry":"Hlasitosc hry",
  "Jazyk":"Reč",
  "Nadpis":"Nadpis",
  "NOVÁ KARIÉRA":"NOVÁ KARIÉRA",
  "ŠPORTOVÉ SPRÁVY":"ŠPORTOVÉ SPRÁVY",
  "MIMORIADNE VYDANIE":"MIMORIADNE VYDANIE",
  "NOVÁ ÉRA":"NOVÁ ÉRA",
  "MENO NOVÉHO MANAŽÉRA":"MENO NOVÉHO MANAŽÉRA",
  "TLAČOVÁ KONFERENCIA":"TLAČOVÁ KONFERENCIA",
  "ZAČIATOK KARIÉRY":"ZAČATEK KARIÉRY",
  "Zadaj svoje meno":"Zadajce svojo meno",
  "Začať kariéru":"Začac kariéru.",
  "DORUČENÁ POŠTA":"DORUČENÁ POŠTA",
  "Vitajte v klube":"Vitajce v klube",
  "Vitajte v našom klube":"Vitajce v našim klube",
  "Asistent trénera":"Asistent trenéra",
  "S pozdravom":"S pozdravom",
  "Predmet":"Predmet",
  "OD":"OD","PREDMET":"PREDMET",
  "Zdravím":"Serus","Rád vás vítam":"Rád vás vítam",
  "Ja, hráči a celé vedenie klubu":"Ja, hráči i calé vedzenie klubu",
  "sme nesmierne radi":"sme nezmierne radzi",
  "že s vami máme možnosť pracovať":"že s vami máme možnosc pracovac",
  "Začiatok novej sezóny":"Začatek novej sezóny",
  "pre celý klub znamená jedno":"pre calý klub znamená jedno",
  "reštart a nové ambície do nadchádzajúcich rokov":"reštart a nové ambície do nadchádzajúcich rokoch",
  "Tie naše?":"Toté našo?",
  "Dostať sa na vrchol slovenského futbalu":"Dostac še na verchol slovenského futbalu",
  "a vyhrať Drahokam Dunaja":"a vyhrac Drahokam Dunaja",
  "Veríme, že pod vaším vedením je to viac než možné":"Veríme, že pod vašim vedzením je to vecej než možné",
  "DO TOHO":"DO TEHO",

  "Vyber svoj klub":"Vyber svuj klub",
  "Ružomberok":"Ružomberek","Bardejov":"Bardzejov","Kežmarok":"Kežmarek","Lipany":"Lipiany",
  "Mesto":"Mesco","Oravské Veselé":"Oravské Vešelé","Spišské Podhradie":"Spišské Podhradzie",
  "Piešťany":"Piščany","Ťahanovce":"Cahanovce","Chminianska Nová Ves":"Chmiňanská Nová Ves",
  "Čierny Balog":"Čarny Balog","Bratislava-Vidiek":"Bratislava-Valaly",
  "Červená":"Červena","Biela":"Bíla","Žltá":"Žulta","Modrá":"Modrá","Fialová":"Fialová",
  "Svetlomodrá":"Švetlomodrá","Čierna":"Čarna","Zelená":"Želena","Modrofialová":"Modrofialová",
  "Červeno-oranžová":"Oranžovočervená","Svetlozelená":"Švetloželená","Tmavomodrá":"Cmavomodrá",
  "Tmavšia červená":"Cmavejša červená","Zlatá":"Zlatá","Tmavomodrá-fialová":"Cmavomodrá až fialová",
  "Tmavomodrá až čierna":"Cmavomodrá až čarna","Bordová":"Bordová","Svetlejšia zelená":"Švetlejša želená",
  "Krikľavá zelená":"Krikľavá želená","Sivá":"Šivá","Oranžová":"Oranžová","Tmavozelená":"Cmavoželená","Hnedá":"Hnedá",
  "Východ":"Východ","Stred":"Stred","Západ":"Západ","Juh":"Juh","Sever":"Sever",
  "NOVÁ KAPITOLA SA ZAČÍNA":"NOVÁ KAPITOLA ŠE ZAČÍNA",
  "TLAČOVÁ KONFERENCIA · ZAČIATOK KARIÉRY":"TLAČOVÁ KONFERENCIA · ZAČATEK KARIÉRY",
  "VYBER SI LIGU":"VYBER SEBE LIGU",
  "VYBER REGIÓNU":"VYBER REGIÓNU",
  "VYBER SVOJ KLUB":"VYBER SVUJ KLUB",
  "MENO NOVÉHO MANAŽÉRA":"MENO NOVÉHO MANAŽÉRA",
  "Zadaj svoje meno":"Zadajce svojo meno","Začať kariéru":"Začac kariéru",
  "NOVÁ SPRÁVA · KARIÉRA":"NOVÁ SPRÁVA · KARIÉRA","DORUČENÁ POŠTA":"DORUČENÁ POŠTA",
  "Vitajte v klube":"Vitajce v klube","OD":"OD","PREDMET":"PREDMET","Vitajte v našom klube":"Vitajce v našim klube",
  "‹ Späť":"‹ Nazad","Späť":"Nazad","Späť do hlavného menu":"Nazad do hlavného menu"
};
function shTranslate(value) {
  let result = String(value ?? "");
  if (result === "Šariština") result = "Šariščina";
  for (const [from,to] of Object.entries(shWordTranslations)) {
    const escaped = from.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    result = result.replace(new RegExp(escaped, "gi"), match => {
      if (match === match.toUpperCase()) return to.toUpperCase();
      if (match[0] === match[0].toUpperCase()) return to[0].toUpperCase() + to.slice(1);
      return to;
    });
  }
  return result;
}

const originalMenuText = new WeakMap();
let activeMenuLanguage = "sk";
function translateTextNode(node, language = activeMenuLanguage) {
  if (!originalMenuText.has(node)) originalMenuText.set(node, node.nodeValue);
  const original = originalMenuText.get(node);
  const trimmed = original.trim();
  if (!trimmed) return;
  const dictionary = menuTranslations[language] || {};
  const translated = language === "sh" ? shTranslate(trimmed) : (dictionary[trimmed] || (language === "en"
    ? trimmed.split(" · ").map(part => dictionary[part] || part).join(" · ")
    : trimmed));
  node.nodeValue = original.replace(trimmed, translated);
}
const dynamicTranslationObserver = new MutationObserver(records => {
  for (const record of records) {
    for (const added of record.addedNodes) {
      if (added.nodeType === Node.TEXT_NODE) translateTextNode(added);
      else if (added.nodeType === Node.ELEMENT_NODE) {
        const walker = document.createTreeWalker(added, NodeFilter.SHOW_TEXT);
        let textNode;
        while ((textNode = walker.nextNode())) translateTextNode(textNode);
      }
    }
  }
});
dynamicTranslationObserver.observe(document.body, { childList: true, subtree: true });

function translateMenu(language) {
  activeMenuLanguage = language;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) translateTextNode(node, language);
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
