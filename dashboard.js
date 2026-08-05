const analyticsTab = document.getElementById("analytics-tab");
const compareTab = document.getElementById("compare-tab");

const analyticsPanel = document.getElementById("analytics-panel");
const comparePanel = document.getElementById("compare-panel");

analyticsTab.addEventListener("click", () => {

    analyticsTab.classList.add("active");
    compareTab.classList.remove("active");

    analyticsPanel.classList.remove("hidden");
    comparePanel.classList.add("hidden");

});

compareTab.addEventListener("click", () => {

    compareTab.classList.add("active");
    analyticsTab.classList.remove("active");

    comparePanel.classList.remove("hidden");
    analyticsPanel.classList.add("hidden");

});

const teamSelect = document.getElementById("teamSelect");
const team1 = document.getElementById("team1");
const team2 = document.getElementById("team2");

teams.forEach(team => {

    const option = document.createElement("option");
    option.value = team.name;
    option.textContent = `${team.flag} ${team.name}`;
    teamSelect.appendChild(option);

    const option1 = document.createElement("option");
    option1.value = team.name;
    option1.textContent = `${team.flag} ${team.name}`;
    team1.appendChild(option1);

    const option2 = document.createElement("option");
    option2.value = team.name;
    option2.textContent = `${team.flag} ${team.name}`;
    team2.appendChild(option2);

});

const goalsValue = document.getElementById("goalsValue");
const possessionValue = document.getElementById("possessionValue");
const passingValue = document.getElementById("passingValue");
const shotsValue = document.getElementById("shotsValue");
const cleanValue = document.getElementById("cleanValue");

const goalsBar = document.querySelector(".goals");
const possessionBar = document.querySelector(".possession");
const passingBar = document.querySelector(".passing");
const shotsBar = document.querySelector(".shots");
const cleanBar = document.querySelector(".clean");

teamSelect.addEventListener("change", () => {

    const selectedTeam = teams.find(team => team.name === teamSelect.value);

    if (!selectedTeam) return;

    goalsValue.textContent = selectedTeam.goals;
    possessionValue.textContent = selectedTeam.possession + "%";
    passingValue.textContent = selectedTeam.passAccuracy + "%";
    shotsValue.textContent = selectedTeam.shotsOnTarget;
    cleanValue.textContent = selectedTeam.cleanSheets;

    goalsBar.style.width = (selectedTeam.goals * 5) + "%";
    possessionBar.style.width = selectedTeam.possession + "%";
    passingBar.style.width = selectedTeam.passAccuracy + "%";
    shotsBar.style.width = (selectedTeam.shotsOnTarget * 2) + "%";
    cleanBar.style.width = (selectedTeam.cleanSheets * 20) + "%";

});

teamSelect.selectedIndex = 0;
teamSelect.dispatchEvent(new Event("change"));

const compareBtn = document.querySelector(".compare-btn");

compareBtn.addEventListener("click", () => {

    const leftTeam = teams.find(team => team.name === team1.value);
    const rightTeam = teams.find(team => team.name === team2.value);

    if (!leftTeam || !rightTeam) return;

document.getElementById("leftTeamName").textContent =
    `${leftTeam.flag} ${leftTeam.name}`;

document.getElementById("rightTeamName").textContent =
    `${rightTeam.flag} ${rightTeam.name}`;

document.getElementById("leftGoals").textContent = leftTeam.goals;
document.getElementById("rightGoals").textContent = rightTeam.goals;

document.getElementById("leftPossession").textContent =
    leftTeam.possession + "%";
document.getElementById("rightPossession").textContent =
    rightTeam.possession + "%";

document.getElementById("leftPassing").textContent =
    leftTeam.passAccuracy + "%";
document.getElementById("rightPassing").textContent =
    rightTeam.passAccuracy + "%";

document.getElementById("leftShots").textContent =
    leftTeam.shotsOnTarget;
document.getElementById("rightShots").textContent =
    rightTeam.shotsOnTarget;

document.getElementById("leftClean").textContent =
    leftTeam.cleanSheets;
document.getElementById("rightClean").textContent =
    rightTeam.cleanSheets;

});

const groups = {

A: [
{ name:"🇦🇷 Argentina", P:3, W:3, D:0, L:0, GD:"+6", Pts:9 },
{ name:"🇲🇽 Mexico", P:3, W:2, D:0, L:1, GD:"+2", Pts:6 },
{ name:"🇵🇱 Poland", P:3, W:1, D:0, L:2, GD:"-1", Pts:3 },
{ name:"🇸🇦 Saudi Arabia", P:3, W:0, D:0, L:3, GD:"-7", Pts:0 }
],

B: [
{ name:"🇫🇷 France", P:3, W:3, D:0, L:0, GD:"+7", Pts:9 },
{ name:"🏴 England", P:3, W:2, D:0, L:1, GD:"+3", Pts:6 },
{ name:"🇺🇸 United States", P:3, W:1, D:0, L:2, GD:"-2", Pts:3 },
{ name:"🇬🇭 Ghana", P:3, W:0, D:0, L:3, GD:"-8", Pts:0 }
],

C: [
{ name:"🇧🇷 Brazil", P:3, W:3, D:0, L:0, GD:"+8", Pts:9 },
{ name:"🇨🇴 Colombia", P:3, W:2, D:0, L:1, GD:"+2", Pts:6 },
{ name:"🇯🇵 Japan", P:3, W:1, D:0, L:2, GD:"-2", Pts:3 },
{ name:"🇮🇷 Iran", P:3, W:0, D:0, L:3, GD:"-8", Pts:0 }
],

D: [
{ name:"🇪🇸 Spain", P:3, W:3, D:0, L:0, GD:"+6", Pts:9 },
{ name:"🇲🇦 Morocco", P:3, W:2, D:0, L:1, GD:"+3", Pts:6 },
{ name:"🇰🇷 South Korea", P:3, W:1, D:0, L:2, GD:"-2", Pts:3 },
{ name:"🇹🇳 Tunisia", P:3, W:0, D:0, L:3, GD:"-7", Pts:0 }
],

E: [
{ name:"🇩🇪 Germany", P:3, W:3, D:0, L:0, GD:"+5", Pts:9 },
{ name:"🇨🇭 Switzerland", P:3, W:2, D:0, L:1, GD:"+2", Pts:6 },
{ name:"🇸🇳 Senegal", P:3, W:1, D:0, L:2, GD:"-2", Pts:3 },
{ name:"🇶🇦 Qatar", P:3, W:0, D:0, L:3, GD:"-5", Pts:0 }
],

F: [
{ name:"🇵🇹 Portugal", P:3, W:3, D:0, L:0, GD:"+6", Pts:9 },
{ name:"🇭🇷 Croatia", P:3, W:2, D:0, L:1, GD:"+2", Pts:6 },
{ name:"🇳🇴 Norway", P:3, W:1, D:0, L:2, GD:"-3", Pts:3 },
{ name:"🇵🇦 Panama", P:3, W:0, D:0, L:3, GD:"-5", Pts:0 }
],

G: [
{ name:"🇮🇹 Italy", P:3, W:3, D:0, L:0, GD:"+5", Pts:9 },
{ name:"🇳🇱 Netherlands", P:3, W:2, D:0, L:1, GD:"+2", Pts:6 },
{ name:"🇨🇿 Czechia", P:3, W:1, D:0, L:2, GD:"-2", Pts:3 },
{ name:"🇮🇶 Iraq", P:3, W:0, D:0, L:3, GD:"-5", Pts:0 }
],

H: [
{ name:"🇧🇪 Belgium", P:3, W:3, D:0, L:0, GD:"+6", Pts:9 },
{ name:"🇺🇾 Uruguay", P:3, W:2, D:0, L:1, GD:"+3", Pts:6 },
{ name:"🇪🇨 Ecuador", P:3, W:1, D:0, L:2, GD:"-2", Pts:3 },
{ name:"🇭🇹 Haiti", P:3, W:0, D:0, L:3, GD:"-7", Pts:0 }
],

I: [
{ name:"🇩🇰 Denmark", P:3, W:3, D:0, L:0, GD:"+5", Pts:9 },
{ name:"🇵🇾 Paraguay", P:3, W:2, D:0, L:1, GD:"+2", Pts:6 },
{ name:"🇪🇬 Egypt", P:3, W:1, D:0, L:2, GD:"-2", Pts:3 },
{ name:"🇨🇼 Curacao", P:3, W:0, D:0, L:3, GD:"-5", Pts:0 }
],

J: [
{ name:"🇦🇹 Austria", P:3, W:3, D:0, L:0, GD:"+5", Pts:9 },
{ name:"🇹🇷 Türkiye", P:3, W:2, D:0, L:1, GD:"+2", Pts:6 },
{ name:"🇳🇿 New Zealand", P:3, W:1, D:0, L:2, GD:"-2", Pts:3 },
{ name:"🇯🇴 Jordan", P:3, W:0, D:0, L:3, GD:"-5", Pts:0 }
],

K: [
{ name:"🇿🇦 South Africa", P:3, W:3, D:0, L:0, GD:"+6", Pts:9 },
{ name:"🇩🇿 Algeria", P:3, W:2, D:0, L:1, GD:"+3", Pts:6 },
{ name:"🇨🇩 DR Congo", P:3, W:1, D:0, L:2, GD:"-3", Pts:3 },
{ name:"🇨🇻 Cape Verde", P:3, W:0, D:0, L:3, GD:"-6", Pts:0 }
],

L: [
{ name:"🇧🇦 Bosnia & Herzegovina", P:3, W:3, D:0, L:0, GD:"+6", Pts:9 },
{ name:"🇸🇪 Sweden", P:3, W:2, D:0, L:1, GD:"+2", Pts:6 },
{ name:"🇺🇿 Uzbekistan", P:3, W:1, D:0, L:2, GD:"-2", Pts:3 },
{ name:"🇦🇺 Australia", P:3, W:0, D:0, L:3, GD:"-6", Pts:0 }
]

};

const groupButtons = document.querySelectorAll(".group");
const groupTable = document.getElementById("groupTable");

function loadGroup(group) {

    groupTable.innerHTML = "";

    groups[group].forEach(team => {

        groupTable.innerHTML += `
        <tr>
            <td>${team.name}</td>
            <td>${team.P}</td>
            <td>${team.W}</td>
            <td>${team.D}</td>
            <td>${team.L}</td>
            <td>${team.GD}</td>
            <td>${team.Pts}</td>
        </tr>`;
    });
}

groupButtons.forEach(button => {

    button.addEventListener("click", () => {

        document.querySelector(".group.active").classList.remove("active");
        button.classList.add("active");

        loadGroup(button.textContent);

    });

});

loadGroup("A");

const scorerTable = document.getElementById("scorerTable");

topScorers.forEach(player => {

    scorerTable.innerHTML += `
        <tr>

            <td>${player.rank}</td>

            <td>

                <div class="player-info">

                    <img
                        class="player-avatar"
                        src="${player.photo}"
                    >

                    <div>

                        <div class="player-name">
                            ${player.player}
                        </div>


                    </div>

                </div>

            </td>

            <td>${player.goals}</td>

            <td>${player.assists}</td>

            <td>${player.minutes}</td>

        </tr>
    `;

});

const stages = document.querySelectorAll(".stage");

const timelineTitle = document.getElementById("timelineTitle");
const timelineText = document.getElementById("timelineText");
const timelineDate = document.getElementById("timelineDate");

const stageInfo = {

    "Group Stage": {
        title: "The group stage has completed!",
        text: "Check out the standings and key statistics from all 12 groups.",
        date: "June 11 – June 27, 2026"
    },

    "Round of 32": {
        title: "Round of 32 Begins",
        text: "The top 32 teams advance to the first knockout round.",
        date: "June 28 – July 3, 2026"
    },

    "Round of 16": {
        title: "Round of 16",
        text: "Only sixteen teams remain in the race for the trophy.",
        date: "July 4 – July 7, 2026"
    },

    "Quarter Finals": {
        title: "Quarter Finals",
        text: "Eight teams compete for a place in the semi-finals.",
        date: "July 9 – July 11, 2026"
    },

    "Semi Finals": {
        title: "Semi Finals",
        text: "The final four teams battle for a place in the FIFA World Cup Final.",
        date: "July 14 – July 15, 2026"
    },

    "Final": {
        title: "FIFA World Cup Final",
        text: "The championship match crowns the 2026 FIFA World Cup winner.",
        date: "July 19, 2026"
    }

};

stages.forEach(stage => {

    stage.addEventListener("click", () => {

        document.querySelector(".stage.active")
            ?.classList.remove("active");

        stage.classList.add("active");

        const info = stageInfo[stage.dataset.stage];

        timelineTitle.textContent = info.title;
        timelineText.textContent = info.text;
        timelineDate.textContent = info.date;

    });

});