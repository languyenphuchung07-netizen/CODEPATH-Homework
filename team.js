const teams = [
    {
        name: "Argentina",
        flag: "🇦🇷",
        goals: 17,
        possession: 56,
        passAccuracy: 89,
        shotsOnTarget: 44,
        cleanSheets: 3
    },
    {
        name: "Brazil",
        flag: "🇧🇷",
        goals: 16,
        possession: 60,
        passAccuracy: 88,
        shotsOnTarget: 41,
        cleanSheets: 2
    },
    {
        name: "France",
        flag: "🇫🇷",
        goals: 18,
        possession: 54,
        passAccuracy: 87,
        shotsOnTarget: 46,
        cleanSheets: 4
    },
    {
        name: "England",
        flag: "🏴",
        goals: 17,
        possession: 52,
        passAccuracy: 86,
        shotsOnTarget: 48,
        cleanSheets: 5
    },
    {
        name: "Spain",
        flag: "🇪🇸",
        goals: 15,
        possession: 64,
        passAccuracy: 92,
        shotsOnTarget: 39,
        cleanSheets: 2
    },
    {
        name: "Germany",
        flag: "🇩🇪",
        goals: 16,
        possession: 58,
        passAccuracy: 89,
        shotsOnTarget: 42,
        cleanSheets: 3
    },
    {
        name: "Portugal",
        flag: "🇵🇹",
        goals: 15,
        possession: 57,
        passAccuracy: 90,
        shotsOnTarget: 40,
        cleanSheets: 4
    },
    {
        name: "Netherlands",
        flag: "🇳🇱",
        goals: 14,
        possession: 55,
        passAccuracy: 88,
        shotsOnTarget: 38,
        cleanSheets: 3
    },
    {
        name: "Belgium",
        flag: "🇧🇪",
        goals: 15,
        possession: 53,
        passAccuracy: 87,
        shotsOnTarget: 41,
        cleanSheets: 2
    },
    {
        name: "Uruguay",
        flag: "🇺🇾",
        goals: 13,
        possession: 50,
        passAccuracy: 84,
        shotsOnTarget: 36,
        cleanSheets: 4
    },
    {
        name: "Japan",
        flag: "🇯🇵",
        goals: 14,
        possession: 54,
        passAccuracy: 88,
        shotsOnTarget: 37,
        cleanSheets: 2
    },
    {
        name: "United States",
        flag: "🇺🇸",
        goals: 13,
        possession: 51,
        passAccuracy: 85,
        shotsOnTarget: 35,
        cleanSheets: 3
    },
    {
        name: "Italy",
        flag: "🇮🇹",
        goals: 14,
        possession: 56,
        passAccuracy: 89,
        shotsOnTarget: 39,
        cleanSheets: 4
    },
    {
        name: "Croatia",
        flag: "🇭🇷",
        goals: 13,
        possession: 57,
        passAccuracy: 90,
        shotsOnTarget: 36,
        cleanSheets: 3
    },
    {
        name: "Morocco",
        flag: "🇲🇦",
        goals: 14,
        possession: 49,
        passAccuracy: 84,
        shotsOnTarget: 37,
        cleanSheets: 4
    },
    {
        name: "Mexico",
        flag: "🇲🇽",
        goals: 12,
        possession: 52,
        passAccuracy: 85,
        shotsOnTarget: 34,
        cleanSheets: 2
    },
    {
        name: "South Korea",
        flag: "🇰🇷",
        goals: 12,
        possession: 51,
        passAccuracy: 86,
        shotsOnTarget: 33,
        cleanSheets: 2
    },
    {
        name: "Denmark",
        flag: "🇩🇰",
        goals: 12,
        possession: 54,
        passAccuracy: 88,
        shotsOnTarget: 34,
        cleanSheets: 3
    },
    {
        name: "Switzerland",
        flag: "🇨🇭",
        goals: 13,
        possession: 53,
        passAccuracy: 87,
        shotsOnTarget: 35,
        cleanSheets: 3
    },
    {
        name: "Colombia",
        flag: "🇨🇴",
        goals: 15,
        possession: 55,
        passAccuracy: 87,
        shotsOnTarget: 40,
        cleanSheets: 3
    },
    {
        name: "Senegal",
        flag: "🇸🇳",
        goals: 13,
        possession: 49,
        passAccuracy: 83,
        shotsOnTarget: 34,
        cleanSheets: 3
    },
    {
        name: "Poland",
        flag: "🇵🇱",
        goals: 11,
        possession: 47,
        passAccuracy: 82,
        shotsOnTarget: 30,
        cleanSheets: 2
    },
    {
        name: "Canada",
        flag: "🇨🇦",
        goals: 11,
        possession: 50,
        passAccuracy: 84,
        shotsOnTarget: 31,
        cleanSheets: 2
    },
    {
        name: "Serbia",
        flag: "🇷🇸",
        goals: 12,
        possession: 52,
        passAccuracy: 85,
        shotsOnTarget: 33,
        cleanSheets: 2
    },


{
    name: "Australia",
    flag: "🇦🇺",
    goals: 11,
    possession: 49,
    passAccuracy: 83,
    shotsOnTarget: 30,
    cleanSheets: 2
},
{
    name: "Austria",
    flag: "🇦🇹",
    goals: 13,
    possession: 55,
    passAccuracy: 87,
    shotsOnTarget: 36,
    cleanSheets: 3
},

{
    name: "Bosnia and Herzegovina",
    flag: "🇧🇦",
    goals: 10,
    possession: 48,
    passAccuracy: 82,
    shotsOnTarget: 28,
    cleanSheets: 1
},
{
    name: "Cape Verde",
    flag: "🇨🇻",
    goals: 10,
    possession: 50,
    passAccuracy: 84,
    shotsOnTarget: 29,
    cleanSheets: 2
},
{
    name: "Czechia",
    flag: "🇨🇿",
    goals: 12,
    possession: 52,
    passAccuracy: 85,
    shotsOnTarget: 33,
    cleanSheets: 3
},
{
    name: "Curacao",
    flag: "🇨🇼",
    goals: 9,
    possession: 47,
    passAccuracy: 81,
    shotsOnTarget: 26,
    cleanSheets: 1
},
{
    name: "DR Congo",
    flag: "🇨🇩",
    goals: 11,
    possession: 49,
    passAccuracy: 83,
    shotsOnTarget: 31,
    cleanSheets: 2
},
{
    name: "Ecuador",
    flag: "🇪🇨",
    goals: 13,
    possession: 54,
    passAccuracy: 86,
    shotsOnTarget: 36,
    cleanSheets: 3
},
{
    name: "Egypt",
    flag: "🇪🇬",
    goals: 11,
    possession: 48,
    passAccuracy: 84,
    shotsOnTarget: 30,
    cleanSheets: 2
},
{
    name: "Ghana",
    flag: "🇬🇭",
    goals: 10,
    possession: 47,
    passAccuracy: 82,
    shotsOnTarget: 29,
    cleanSheets: 2
},
{
    name: "Haiti",
    flag: "🇭🇹",
    goals: 9,
    possession: 46,
    passAccuracy: 80,
    shotsOnTarget: 25,
    cleanSheets: 1
},
{
    name: "Iran",
    flag: "🇮🇷",
    goals: 11,
    possession: 49,
    passAccuracy: 84,
    shotsOnTarget: 30,
    cleanSheets: 2
},
{
    name: "Iraq",
    flag: "🇮🇶",
    goals: 10,
    possession: 48,
    passAccuracy: 83,
    shotsOnTarget: 29,
    cleanSheets: 2
},
{
    name: "Ivory Coast",
    flag: "🇨🇮",
    goals: 13,
    possession: 53,
    passAccuracy: 86,
    shotsOnTarget: 35,
    cleanSheets: 3
},
{
    name: "Jordan",
    flag: "🇯🇴",
    goals: 10,
    possession: 47,
    passAccuracy: 82,
    shotsOnTarget: 28,
    cleanSheets: 2
},
{
    name: "New Zealand",
    flag: "🇳🇿",
    goals: 9,
    possession: 45,
    passAccuracy: 80,
    shotsOnTarget: 24,
    cleanSheets: 1
},
{
    name: "Norway",
    flag: "🇳🇴",
    goals: 13,
    possession: 54,
    passAccuracy: 87,
    shotsOnTarget: 37,
    cleanSheets: 3
},
{
    name: "Panama",
    flag: "🇵🇦",
    goals: 10,
    possession: 48,
    passAccuracy: 83,
    shotsOnTarget: 29,
    cleanSheets: 2
},
{
    name: "Paraguay",
    flag: "🇵🇾",
    goals: 12,
    possession: 51,
    passAccuracy: 85,
    shotsOnTarget: 33,
    cleanSheets: 3
},
{
    name: "Qatar",
    flag: "🇶🇦",
    goals: 9,
    possession: 47,
    passAccuracy: 82,
    shotsOnTarget: 27,
    cleanSheets: 1
},
{
    name: "Saudi Arabia",
    flag: "🇸🇦",
    goals: 11,
    possession: 49,
    passAccuracy: 84,
    shotsOnTarget: 30,
    cleanSheets: 2
},
{
    name: "Scotland",
    flag: "🏴",
    goals: 12,
    possession: 52,
    passAccuracy: 86,
    shotsOnTarget: 34,
    cleanSheets: 3
},
{
    name: "Sweden",
    flag: "🇸🇪",
    goals: 12,
    possession: 53,
    passAccuracy: 86,
    shotsOnTarget: 34,
    cleanSheets: 3
},
{
    name: "Tunisia",
    flag: "🇹🇳",
    goals: 10,
    possession: 48,
    passAccuracy: 83,
    shotsOnTarget: 28,
    cleanSheets: 2
}
];