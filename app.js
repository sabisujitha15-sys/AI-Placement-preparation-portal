// Navigation
function showSection(id){
  document.querySelectorAll(".section").forEach(s => s.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
}

// Logout
function logout(){
  localStorage.removeItem("user");
  window.location.href = "login.html";
}

// ================= AI MOCK INTERVIEW =================
// ================= MOCK INTERVIEW =================

const questions = [

"Tell me about yourself.",

"What are your greatest strengths?",

"What is your biggest weakness?",

"Why should we hire you?",

"Why do you want to work for our company?",

"Where do you see yourself in 5 years?",

"What motivates you to do your best?",

"Describe a challenging situation and how you handled it.",

"What are your hobbies?",

"What are your career goals?",

"Explain your final year project.",

"What is Artificial Intelligence?",

"What is Machine Learning?",

"What is the difference between HTML and HTML5?",

"What is the difference between CSS and JavaScript?",

"What is Local Storage in JavaScript?",

"What is an API?",

"What are the advantages of Responsive Web Design?",

"What are your favorite programming languages and why?",

"Do you have any questions for us?"

];

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 30;

// Start Interview
function startInterview() {

    currentQuestion = 0;
    score = 0;

    showQuestion();

}

// Show Question
function showQuestion() {

    document.getElementById("question").innerHTML =
    "Question " + (currentQuestion + 1) + " of " + questions.length + "<br><br>" +
    questions[currentQuestion];

    document.getElementById("answer").value = "";

    timeLeft = 30;

    document.getElementById("timer").innerHTML = timeLeft;

    clearInterval(timer);

    timer = setInterval(function () {

        timeLeft--;

        document.getElementById("timer").innerHTML = timeLeft;

        if (timeLeft <= 0) {

            clearInterval(timer);

            nextQuestion();

        }

    }, 1000);

}

// Next Question
function nextQuestion() {

    clearInterval(timer);

    let answer =
        document.getElementById("answer").value.trim();

    if (answer.length >= 120) {

        score += 5;

    }
    else if (answer.length >= 60) {

        score += 3;

    }
    else if (answer.length >= 20) {

        score += 2;

    }

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        finishInterview();

    }

}

// Finish Interview
function finishInterview() {

    clearInterval(timer);

    let feedback = "";

    if (score >= 90) {

        feedback = "🌟 Excellent! You are placement ready.";

    }
    else if (score >= 70) {

        feedback = "✅ Very Good! Keep practicing.";

    }
    else if (score >= 50) {

        feedback = "👍 Good. Improve your communication.";

    }
    else {

        feedback = "📚 Practice more before attending interviews.";

    }

    document.getElementById("question").innerHTML =
    "🎉 Interview Completed";

    document.getElementById("answer").style.display = "none";

    document.getElementById("feedback").innerHTML =
    "<h2>" + feedback + "</h2>" +
    "<h3>Your Score : " + score + " / 100</h3>";

    localStorage.setItem("InterviewScore", score);

}

// ================= APTITUDE TEST =================
// let aQuestion = "What is 12 x 8 ?";
// let correct = "96";

// document.getElementById("aptQ")?.append(aQuestion);

// function checkApt(){
//   let ans = document.getElementById("aptA").value;
//   if(ans === correct){
//     alert("Correct!");
//     saveScore(10);
//   } else {
//     alert("Wrong Answer");
//   }
// }

// function saveScore(val){
//   let score = localStorage.getItem("score") || 0;
//   score = Number(score) + val;
//   localStorage.setItem("score", score);
// }

// ================= RESUME ANALYZER =================
function analyzeResume(){
  let text = document.getElementById("resumeText").value.toLowerCase();

  let skills = ["java", "python", "html", "css", "javascript", "communication"];

  let count = 0;

  skills.forEach(skill => {
    if(text.includes(skill)){
      count++;
    }
  });

  let result = "";

  if(count >= 4){
    result = "🔥 Strong Resume (AI Score: 80-100)";
  } else if(count >= 2){
    result = "👍 Medium Resume (AI Score: 50-80)";
  } else {
    result = "⚠ Weak Resume (AI Score: below 50)";
  }

  document.getElementById("result").innerText = result;
}



// ================= APTITUDE TEST =================

const aptitudeQuestions = [

/* ---------- Quantitative Aptitude ---------- */

{
question:"1. What is 15 × 8 ?",
options:["100","120","140","160"],
answer:"120"
},

{
question:"2. What is 25% of 800?",
options:["100","150","200","250"],
answer:"200"
},

{
question:"3. Square root of 169?",
options:["11","12","13","14"],
answer:"13"
},

{
question:"4. What is 18 × 12?",
options:["196","216","226","236"],
answer:"216"
},

{
question:"5. A train travels at 60 km/h for 3 hours. Distance covered?",
options:["120 km","180 km","200 km","240 km"],
answer:"180 km"
},

{
question:"6. What is 45 + 55 ÷ 5 ?",
options:["20","56","100","11"],
answer:"56"
},

{
question:"7. 20% of 450 = ?",
options:["70","80","90","100"],
answer:"90"
},

{
question:"8. Find the average of 20, 30 and 40.",
options:["20","30","40","50"],
answer:"30"
},

{
question:"9. 18² = ?",
options:["324","364","384","394"],
answer:"324"
},

{
question:"10. Which is the largest?",
options:["0.9","0.99","0.999","0.909"],
answer:"0.999"
},

{
question:"11. 45 × 6 = ?",
options:["250","260","270","280"],
answer:"270"
},

{
question:"12. 500 ÷ 25 = ?",
options:["15","20","25","30"],
answer:"20"
},

{
question:"13. What is 30% of 900?",
options:["260","270","280","290"],
answer:"270"
},

{
question:"14. Cube of 5 is?",
options:["25","75","100","125"],
answer:"125"
},

{
question:"15. 144 ÷ 12 = ?",
options:["10","11","12","13"],
answer:"12"
},

{
question:"16. If the cost of one pen is ₹25, what is the cost of 8 pens?",
options:["₹150","₹180","₹200","₹220"],
answer:"₹200"
},

{
question:"17. Find the next number: 5, 10, 15, 20, ?",
options:["22","24","25","30"],
answer:"25"
},

{
question:"18. A rectangle has length 12 cm and width 5 cm. Its area is?",
options:["50","55","60","65"],
answer:"60"
},

{
question:"19. What is 72 ÷ 8 ?",
options:["7","8","9","10"],
answer:"9"
},

{
question:"20. Simplify: 12 + 18 × 2",
options:["48","60","72","36"],
answer:"48"
},





/* ---------- Logical Reasoning ---------- */

{
question:"21. Find the next number: 2, 6, 12, 20, 30, ?",
options:["36","40","42","44"],
answer:"42"
},

{
question:"22. Find the next letter: A, C, F, J, O, ?",
options:["S","T","U","V"],
answer:"U"
},

{
question:"23. Which number is the odd one out?",
options:["16","25","36","48"],
answer:"48"
},

{
question:"24. If CAT = DBU, then DOG = ?",
options:["EPH","EPG","EOH","FPH"],
answer:"EPH"
},

{
question:"25. If SOUTH is coded as TPVUI, then NORTH is coded as?",
options:["OPSUI","OPSUII","OPSUIH","OPSUI"],
answer:"OPSUI"
},

{
question:"26. Ravi is taller than Kiran. Kiran is taller than Arun. Who is the shortest?",
options:["Ravi","Kiran","Arun","Cannot say"],
answer:"Arun"
},

{
question:"27. Pointing to a woman, Rahul said, 'She is the daughter of my mother's only daughter.' Who is the woman?",
options:["Mother","Sister","Daughter","Niece"],
answer:"Daughter"
},

{
question:"28. A clock shows 3:00. What is the angle between the hour and minute hands?",
options:["75°","90°","120°","180°"],
answer:"90°"
},

{
question:"29. If today is Monday, what day will it be after 45 days?",
options:["Monday","Tuesday","Wednesday","Thursday"],
answer:"Tuesday"
},

{
question:"30. Which comes next? 3, 9, 27, 81, ?",
options:["162","243","324","729"],
answer:"243"
},

{
question:"31. Find the missing number: 4, 9, 16, 25, ?, 49",
options:["30","34","36","40"],
answer:"36"
},

{
question:"32. Which figure is different?",
options:["Square","Rectangle","Triangle","Circle"],
answer:"Circle"
},

{
question:"33. If all roses are flowers and some flowers fade quickly, then:",
options:[
"All roses fade quickly",
"Some roses may fade quickly",
"No rose fades",
"None of these"
],
answer:"Some roses may fade quickly"
},

{
question:"34. Complete the series: Z, X, U, Q, ?",
options:["M","L","N","O"],
answer:"L"
},

{
question:"35. If BOOK is coded as CPPL, then PEN is coded as?",
options:["QFO","QEN","RFO","PFO"],
answer:"QFO"
},

{
question:"36. Which number replaces the question mark? 8, 16, 32, 64, ?",
options:["96","100","128","132"],
answer:"128"
},

{
question:"37. A man walks 5 km East, then 5 km North. In which direction is he from the starting point?",
options:["North","East","North-East","South-East"],
answer:"North-East"
},

{
question:"38. Find the odd one out.",
options:["Lion","Tiger","Leopard","Potato"],
answer:"Potato"
},

{
question:"39. Which comes next? B, D, G, K, P, ?",
options:["U","V","W","X"],
answer:"V"
},

{
question:"40. If 12 + 24 = 18 and 16 + 20 = 18, then 30 + 6 = ?",
options:["18","20","24","36"],
answer:"18"
},




/* ---------- Verbal Ability ---------- */

{
question:"41. Choose the correct spelling.",
options:["Recieve","Receive","Receeve","Receve"],
answer:"Receive"
},

{
question:"42. Synonym of 'Rapid'?",
options:["Slow","Fast","Weak","Late"],
answer:"Fast"
},

{
question:"43. Antonym of 'Expand'?",
options:["Increase","Stretch","Reduce","Grow"],
answer:"Reduce"
},

{
question:"44. Fill in the blank: She ___ to college every day.",
options:["Go","Goes","Going","Gone"],
answer:"Goes"
},

{
question:"45. Choose the correct article: _ umbrella",
options:["A","An","The","No article"],
answer:"An"
},

{
question:"46. Choose the correctly punctuated sentence.",
options:[
"I am fine.",
"I am fine",
"I am Fine.",
"I Am fine."
],
answer:"I am fine."
},

{
question:"47. Synonym of 'Brave'?",
options:["Coward","Fearless","Lazy","Weak"],
answer:"Fearless"
},

{
question:"48. Antonym of 'Victory'?",
options:["Success","Failure","Winner","Champion"],
answer:"Failure"
},

{
question:"49. Fill in the blank: They ___ football yesterday.",
options:["Play","Played","Playing","Plays"],
answer:"Played"
},

{
question:"50. Choose the correct word.",
options:["Principle","Principal","Prinicpal","Princible"],
answer:"Principal"
},

{
question:"51. Which word is a noun?",
options:["Quickly","Beautiful","Computer","Run"],
answer:"Computer"
},

{
question:"52. Which sentence is grammatically correct?",
options:[
"He don't like tea.",
"He doesn't likes tea.",
"He doesn't like tea.",
"He not like tea."
],
answer:"He doesn't like tea."
},

{
question:"53. Synonym of 'Intelligent'?",
options:["Smart","Weak","Slow","Lazy"],
answer:"Smart"
},

{
question:"54. Antonym of 'Ancient'?",
options:["Historic","Old","Modern","Traditional"],
answer:"Modern"
},

{
question:"55. Fill in the blank: The sun ___ in the east.",
options:["Rise","Rises","Rising","Rose"],
answer:"Rises"
},

{
question:"56. Choose the correct plural form.",
options:["Childs","Children","Childes","Childrens"],
answer:"Children"
},

{
question:"57. Which word is an adjective?",
options:["Quickly","Beautiful","Running","Walk"],
answer:"Beautiful"
},

{
question:"58. Synonym of 'Purchase'?",
options:["Sell","Buy","Borrow","Give"],
answer:"Buy"
},

{
question:"59. Antonym of 'Generous'?",
options:["Kind","Selfish","Helpful","Friendly"],
answer:"Selfish"
},

{
question:"60. Choose the correct sentence.",
options:[
"She have a car.",
"She has a car.",
"She having a car.",
"She has car."
],
answer:"She has a car."
}

];

let currentApt = 0;
let aptitudeScore = 0;

function startAptitude(){

currentApt = 0;
aptitudeScore = 0;

showAptitudeQuestion();

}

function showAptitudeQuestion(){

document.getElementById("aptQ").innerHTML =
"Question " + (currentApt+1) + "<br><br>" +
aptitudeQuestions[currentApt].question;

let html="";

aptitudeQuestions[currentApt].options.forEach(option=>{

html+=`
<label>
<input type="radio" name="apt" value="${option}">
${option}
</label><br><br>
`;

});

document.getElementById("options").innerHTML=html;

}

function checkAnswer(){

let ans=document.querySelector('input[name="apt"]:checked');

if(!ans){

alert("Please select an option.");

return;

}

if(ans.value===aptitudeQuestions[currentApt].answer){

aptitudeScore+=20;

}

currentApt++;

if(currentApt<aptitudeQuestions.length){

showAptitudeQuestion();

}
else{

document.getElementById("aptQ").innerHTML=
"🎉 Test Completed";

document.getElementById("options").innerHTML="";

document.getElementById("aptResult").innerHTML=
"<h2>Your Score : "+aptitudeScore+"/100</h2>";

localStorage.setItem("AptitudeScore",aptitudeScore);

}


}






// Upload Resume

function loadResume(){

const file=document.getElementById("resumeFile").files[0];

if(!file){

alert("Please select a resume.");

return;

}

const reader=new FileReader();

reader.onload=function(e){

document.getElementById("resumeText").value=e.target.result;

};

reader.readAsText(file);

}

// AI Resume Analysis

function analyzeResume(){

let resume=document
.getElementById("resumeText")
.value
.toLowerCase();

const skills=[

"java",

"python",

"html",

"css",

"javascript",

"react",

"node",

"sql",

"mongodb",

"communication",

"teamwork",

"leadership",

"problem solving"

];

let found=[];

skills.forEach(skill=>{

if(resume.includes(skill)){

found.push(skill);

}

});

let score=found.length*7;

if(score>100){

score=100;

}

let feedback="";

if(score>=80){

feedback="🌟 Excellent Resume";

}

else if(score>=60){

feedback="✅ Good Resume";

}

else{

feedback="⚠ Resume Needs Improvement";

}

document.getElementById("result").innerHTML=`

<h2>${feedback}</h2>

<h3>ATS Score : ${score}/100</h3>

<p><b>Skills Found:</b> ${found.join(", ") || "None"}</p>

`;

localStorage.setItem("ResumeScore",score);

}