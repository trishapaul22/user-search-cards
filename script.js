const users = [
  {
    name: "Kiara Mehta",
    pic: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cGVvcGxlfGVufDB8fDB8fHww",
    bio: "main character energy | coffee > everything"
  },
  {
    name: "Aarav Sharma",
    pic: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHBlb3BsZXxlbnwwfHwwfHx8MA%3D%3D",
    bio: "frontend dev in progress | loves clean UI & bad puns"
  },
  {
    name: "Riya Khan",
    pic: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cGVvcGxlfGVufDB8fDB8fHww",
    bio: "night owl coder | chai-fueled debugging sessions"
  },
  {
    name: "Ritvik Rao",
    pic: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGVvcGxlfGVufDB8fDB8fHww",
    bio: "api calls, console.log, repeat | music on, world off"
  },
  {
  name: "Ishaan Verma",
  pic: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39",
  bio: "building side projects | keyboard warrior (mechanical only)"
},
{
  name: "Meera Iyer",
  pic: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
  bio: "booked & busy | types fast, thinks faster"
},
{
  name: "Dev Malhotra",
  pic: "https://images.unsplash.com/photo-1522556189639-b150ed9c4330?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjN8fHBlb3BsZXxlbnwwfHwwfHx8MA%3D%3D",
  bio: "dark mode enthusiast | git commit, repeat"
},
{
  name: "Sara Sheikh",
  pic: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
  bio: "bug whisperer | console.log philosopher"
},
{
  name: "Arjun Patel",
  pic: "https://plus.unsplash.com/premium_photo-1669703777437-27602d656c27?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHBlb3BsZXxlbnwwfHwwfHx8MA%3D%3D",
  bio: "weekend hacker | Figma tabs always open"
}
];
function showUsers(arr){
    arr.forEach(function (user){
        const card = document.createElement("div");
    card.classList.add("card");

    const img = document.createElement("img");
    img.src= user.pic;
    img.classList.add("bg-img");

    const bl = document.createElement("div");
    bl.style.backgroundImage = `url(${user.pic})`;
    bl.classList.add("blurred-layer");

    const content = document.createElement("div");
    content.classList.add("content");
    
    const h3 = document.createElement("h3");
    h3.textContent = user.name;


    const p = document.createElement("p");
    p.textContent = user.bio;

    content.appendChild(h3);
    content.appendChild(p);

    card.appendChild(img);

    card.appendChild(bl);

    card.appendChild(content);
    
    document.querySelector(".cards").appendChild(card);
    })
    
}


showUsers(users);


let inp = document.querySelector(".inp");

inp.addEventListener("input" , function(){
    const val = inp.value.toLowerCase(); 

   let newUsers = users.filter((user) =>{
        return user.name.toLowerCase().startsWith(val);
    });

    document.querySelector(".cards").innerHTML= "";
    showUsers(newUsers);
});
 //filter ek blank array banata hai aur jo bhi input match hota hai usse true krta hai aur array mein deta hai