let selectedType = "";

let selectedOccasion = "";

 

/* PAGE 1 */

 

function nextSection() {

 

document.body.innerHTML = `

 

<div class="section">

 

<h2>1. Who's Who?</h2>

 

<div class="grid">

 

<div class="card" onclick="selectType(this,'She / Her')">

👩<br>She / Her

</div>

 

<div class="card" onclick="selectType(this,'He / Him')">

👨<br>He / Him

</div>

 

<div class="card" onclick="selectType(this,'They / Them')">

🧑<br>They / Them

</div>

 

<div class="card" onclick="selectType(this,'Just Vibes')">

✨<br>Just Vibes

</div>

 

</div>

 

<br>

 

<input

id="bestieName"

type="text"

placeholder="Bestie's Name"

onkeyup="checkForm()">

 

<br><br>

 

<input

id="yourName"

type="text"

placeholder="Your Name"

onkeyup="checkForm()">

 

<br><br>

 

<button

id="nextBtn"

onclick="saveNames()"

style="display:none;">

Next →

</button>

 

</div>

 

`;

 

}

 

/* TYPE SELECT */

 

 

function selectType(card,type){

 

selectedType = type;

 

document

.querySelectorAll(".card")

.forEach(c => c.classList.remove("active"));

 

card.classList.add("active");

 

checkForm();

 

}

 

 

/* SAVE NAMES */

 

function saveNames(){

 

if(selectedType===""){

 

alert("Please select an option");

 

return;

 

}

 

localStorage.setItem(

"bestieName",

document.getElementById("bestieName").value

);

 

localStorage.setItem(

"yourName",

document.getElementById("yourName").value

);

 

showOccasion();

 

}

 

/* OCCASION PAGE */

 

function showOccasion(){

 

document.body.innerHTML = `

 

<div class="section">

 

<h2>2. What's The Occasion?</h2>

 

<div class="grid">

 

<div class="card"

onclick="selectOccasion(this,'Best Friends Day')">

🫂<br>Best Friends Day

</div>

 

<div class="card"

onclick="selectOccasion(this,'Birthday')">

🎂<br>Birthday

</div>

 

<div class="card"

onclick="selectOccasion(this,'Just Because')">

💌<br>Just Because

</div>

 

<div class="card"

onclick="selectOccasion(this,'Miss You')">

✈️<br>Miss You

</div>

 

<div class="card"

onclick="selectOccasion(this,'Congrats')">

🏆<br>Congrats

</div>

 

<div class="card"

onclick="selectOccasion(this,'Special Message')">

❤️<br>Special Message

</div>

 

</div>

 

<br>

 

<button onclick="saveOccasion()">

Next →

</button>

 

</div>

 

`;

 

}

 

function selectOccasion(card,occasion){

 

selectedOccasion = occasion;

 

document

.querySelectorAll(".card")

.forEach(c => c.classList.remove("active"));

 

card.classList.add("active");

 

}

 

/* SAVE OCCASION */

 

function saveOccasion(){

 

if(selectedOccasion===""){

 

alert("Please select an occasion");

 

return;

 

}

 

localStorage.setItem(

"occasion",

selectedOccasion

);

 

showMessagePage();

 

}

 

/* MESSAGE PAGE */

 

function showMessagePage(){  

 

document.body.innerHTML = `

 

<div class="section">

 

<h2>3. Your Message</h2>

 

<textarea

id="message"

rows="8"

placeholder="Write something from your heart...">

</textarea>

 

<br><br>

 

<button onclick="generateAIMessage()">

✨ AI Write

</button>
<br><br>

 

<button onclick="saveMessage()">

Next →

</button>

 

</div>

 

`;

 

}

 

function generateAIMessage(){

 

const bestieName =

localStorage.getItem("bestieName") || "My Bestie";

 

const yourName =

localStorage.getItem("yourName") || "Your Friend";

 

const occasion =

localStorage.getItem("occasion") || "Special Day";

 

const openings = [

`Dear ${bestieName} ❤️,`,

`Hey ${bestieName} 🌸,`,

`My Dear ${bestieName} ✨,`,

`To My Amazing ${bestieName} 💖,`,

`Hello ${bestieName} 😊,`

];

 

const lines1 = [

"Thank you for always being there for me.",

"You make every day brighter.",

"You are one of the most important people in my life.",

"Our friendship means the world to me.",

"I am grateful for every memory we share."

];

 

const lines2 = [

"Your support gives me strength.",

"You always know how to make me smile.",

"You make ordinary moments feel special.",

"I cherish every laugh and conversation we have.",

"You bring happiness wherever you go."

];

 

const lines3 = [

"I am lucky to have you in my life.",

"You truly deserve all the happiness in the world.",

"I hope our friendship lasts forever.",

"You are a rare and wonderful person.",

"I appreciate everything you do."

];

 

const endings = [

`Happy ${occasion}! 🎉`,

`Wishing you a beautiful ${occasion}! ❤️`,

`Enjoy your ${occasion}! ✨`,

`Hope this ${occasion} brings you joy! 🌸`,

`Sending lots of love on this ${occasion}! 💖`

];

 

const closing = [

`With love,\n${yourName} ❤️`,

`Forever your friend,\n${yourName} 🌸`,

`Lots of hugs,\n${yourName} 🤗`,

`Yours always,\n${yourName} 💖`,

`Best wishes,\n${yourName} ✨`

];

 

function random(arr){

return arr[Math.floor(Math.random()*arr.length)];

}

 

const message =

 

`${random(openings)}

 

${random(lines1)}

 

${random(lines2)}

 

${random(lines3)}

 

${random(endings)}

 

${random(closing)}`;

 

document.getElementById("message").value =

message;

 

}

 

 

 

function saveMessage(){

 

const message =

document.getElementById("message").value;

 

localStorage.setItem(

"message",

message

);

 

showPreview();

 

}

 

/* PREVIEW PAGE */

 

function showPreview(){

 

const occasion =

localStorage.getItem("occasion");

 

const message =

localStorage.getItem("message");

 

document.body.innerHTML = `

 

<div class="section">

 

<h2>🎁 Preview Surprise</h2>

 

<div class="preview-box">

 

<h3>${occasion}</h3>

 

<p>${message}</p>

 

</div>

 

<br>

 

<button onclick="generateSurprise()">

Create Surprise ❤️

</button>

 

</div>

 

`;

 

}

 

/* FINAL PAGE */

 

function generateSurprise(){

 

window.location.href =

"surprise.html";

 

}

 

function checkForm(){

 

const bestieName =

document.getElementById("bestieName").value.trim();

 

const yourName =

document.getElementById("yourName").value.trim();

 

const btn =

document.getElementById("nextBtn");

 

if(

selectedType !== "" &&

bestieName !== "" &&

yourName !== ""

){

btn.style.display = "inline-block";

}else{

btn.style.display = "none";

}

 

}s