const users = [
  {
    name: "Ruturaj Gaikwad",
    pic: "https://documents.iplt20.com/ipl/IPLHeadshot2026/102.png",
    bio: "🟡 Captain of Chennai Super Kings 🏏🔥 | Stylish opener & classy leader 💪",
    bg: "#efab00"
  },
  {
    name: "Hardik Pandya",
    pic: "https://documents.iplt20.com/ipl/IPLHeadshot2026/54.png",
    bio: "🔵 Captain of Mumbai Indians 🌊 | Power-hitter & all-round match-winner 💥",
    bg:"blue"
  },
  {
    name: "Rajat Patidar",
    pic: "https://documents.iplt20.com/ipl/IPLHeadshot2026/597.png",
    bio: "🔴 Captain of Royal Challengers Bengaluru 🏆 | Calm & strategic top order batter 🧠",
    bg: "red"
  },
  {
    name: "Ajinkya Rahane",
    pic: "https://documents.iplt20.com/ipl/IPLHeadshot2026/44.png",
    bio: "🟣 Captain of Kolkata Knight Riders 🐯 | Veteran leader with experience 📊",
    bg:"#740088"
  },
  {
    name: "Sanju Samson",
    pic: "https://documents.iplt20.com/ipl/IPLHeadshot2026/190.png",
    bio: "👑 Smart tactician 🧠🏏 | Experience, elegance & execution 🎯",
    bg: "#efab00"
  },
  {
    name: "Shreyas Iyer",
    pic: "https://documents.iplt20.com/ipl/IPLHeadshot2025/12.png",
    bio: "🔴 Captain of Punjab Kings 👑 | Stylish batter & fearless skipper 🔥",
    bg: "#ef3400"
  },
  {
    name: "Riyan Parag",
    pic: "https://documents.iplt20.com/ipl/IPLHeadshot2026/189.png",
    bio: "🟥 Captain of Rajasthan Royals 👑 | Young all-round talent & new era leader 🌟",
    bg: "pink"
  },
  {
    name: "Ishan Kishan",
    pic: "https://documents.iplt20.com/ipl/IPLHeadshot2026/164.png",
    bio: "🟠 Leading Sunrisers Hyderabad in 2026 🌅 | Aggressive left-hand opener 🏏💣 | Passion, power & positivity 😎🔥",
    bg: "orange"
  },
  {
    name: "Rohit Sharma",
    pic: "https://documents.iplt20.com/ipl/IPLHeadshot2026/6.png",
    bio: "Hitman| 5️⃣-time IPL winning captain 🏆 | Effortless sixes & calm leadership 😎🔥",
    bg: "blue"
  },
  {
    name: "Virat Kohali",
    pic: "https://documents.iplt20.com/ipl/IPLHeadshot2026/2.png",
    bio: "🔴 RCB Legend ❤️ | Chase master 🎯🏏 | Plays with fire, leads with heart 🔥👑",
    bg: "red"
  },
];

function showUsers(arr)
{
  arr.forEach(function(user){

    //create element for card
    const card=document.createElement("div");
    card.classList.add("card");

    const img=document.createElement("img");
    img.src=user.pic;
    img.style.backgroundColor=user.bg;
    img.classList.add("bg-img")

    const blured=document.createElement("div");
    blured.style.backgroundImage=`url(${user.pic})`;
    blured.classList.add("blurred-layer");

    const content=document.createElement("div");
    content.classList.add("content");

    const heading=document.createElement("h3");
    heading.textContent=user.name;

    const para=document.createElement("p");
    para.textContent=user.bio;

    content.appendChild(heading);
    content.appendChild(para);

    card.appendChild(img);
    card.appendChild(blured);
    card.appendChild(content);

    document.querySelector(".cards").appendChild(card);
  });
}

showUsers(users);

let inp = document.querySelector(".inp");
inp.addEventListener("input", function()
{
  let searchValue = inp.value.toLowerCase();

  let newUser = users.filter(function(user){
    return user.name.toLowerCase().startsWith(searchValue);
  })
  document.querySelector(".cards").innerHTML="";
  showUsers(newUser);
});