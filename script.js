const iplTeams = [
    {
        teamName: "Chennai Super Kings",
        shortName: "CSK",
        primaryColor: "#F5CD19",
        logoOfTeam: "https://upload.wikimedia.org/wikipedia/en/2/2b/Chennai_Super_Kings_Logo.svg",
        cel: "https://media.gettyimages.com/id/1258275154/photo/final-chennai-super-kings-v-gujarat-titans.jpg?s=1024x1024&w=gi&k=20&c=mgLG-VYiz7njUKqT8BMaQcD7XRG2k7xrIRmh03-G7Rs="
    },
    {
        teamName: "Delhi Capitals",
        shortName: "DC",
        primaryColor: "#0055A4",
        logoOfTeam: "https://upload.wikimedia.org/wikipedia/en/2/2f/Delhi_Capitals.svg",
        cel: "https://static.toiimg.com/thumb/msid-120249382,width-400,resizemode-4/Bengaluru-Delhi-Capitals-Vipraj-Nigam-celebrates-with-teammates-after-taking-t-.jpg"
    },
    {
        teamName: "Kolkata Knight Riders",
        shortName: "KKR",
        primaryColor: "#4B2161",
        logoOfTeam: "https://upload.wikimedia.org/wikipedia/en/4/4c/Kolkata_Knight_Riders_Logo.svg",
        cel: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbUCS30UEU3DPKEZJZ6RcbZBvIAWqM8cF9uA&s"
    },
    {
        teamName: "Mumbai Indians",
        shortName: "MI",
        primaryColor: "#0058A3",
        logoOfTeam: "https://upload.wikimedia.org/wikipedia/en/c/cd/Mumbai_Indians_Logo.svg",
        cel: "https://resize.indiatvnews.com/en/resize/newbucket/1200_-/2020/09/mi-ipl-2020-1599925542.jpg"
    },
    {
        teamName: "Punjab Kings",
        shortName: "PBKS",
        primaryColor: "#E41E26",
        logoOfTeam: "https://upload.wikimedia.org/wikipedia/en/d/d4/Punjab_Kings_Logo.svg",
        cel: "https://www.hindustantimes.com/ht-img/img/2025/04/14/550x309/CRICKET-IPL-PBKS-CSK--28_1744639915320_1744639934149.JPG"
    },
    {
        teamName: "Royal Challengers Bangalore",
        shortName: "RCB",
        primaryColor: "#D50000",
        logoOfTeam: "https://upload.wikimedia.org/wikipedia/en/d/d4/Royal_Challengers_Bengaluru_Logo.svg",
        cel: "https://bsmedia.business-standard.com/_media/bs/img/article/2025-06/04/full/1749013043-1085.jpg?im=FeatureCrop,size=(826,465)"
    },
    {
        teamName: "Sunrisers Hyderabad",
        shortName: "SRH",
        primaryColor: "#FF7E00",
        logoOfTeam: "https://upload.wikimedia.org/wikipedia/en/5/51/Sunrisers_Hyderabad_Logo.svg",
        cel: "https://drop.ndtv.com/albums/SPORTS/iplfinal9872346/_md_0831.jpg"
    }
];

let main = document.getElementById("main");
let overLay = document.getElementById("overlay");
let overlayImg = document.getElementById("overlayImg");
let h1 = document.getElementById("teamName");
let teamColor = document.querySelector(".teamColor");
h1.style.display = "none";
    overLay.style.display = "none";
    h1.style.display = "none";
 
    
let btn = document.getElementById("btn");

btn.addEventListener("click", () => {
    overLay.style.display = "flex";
    h1.style.display = "flex";
    btn.style.display = "none";
    main.style.backgroundColor = "transparent"
    let setIntervel = setInterval(() => {
        let i = Math.floor(Math.random() * iplTeams.length);
        overlayImg.style.backgroundImage = `url("${iplTeams[i].logoOfTeam}")`
        h1.innerText = iplTeams[i].shortName;
        teamColor.style.backgroundColor = iplTeams[i].primaryColor;

        teamName.style.backgroundImage = `url("${iplTeams[i].cel}")`

    }, 100);
    setTimeout(() => {
        clearInterval(setIntervel);
    }, 3000);
})



