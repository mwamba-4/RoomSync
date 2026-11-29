
const $ = id => document.getElementById(id);

$("year").textContent = new Date().getFullYear();

const modal = $("accountModal");
let accountMode = "signup";

function openAccount(mode){
 accountMode = mode;
 $("modalHeading").textContent =
 mode === "signup" ? "Create your RoomSync account" : "Welcome back";
 $("accountMessage").textContent = "";
 modal.hidden = false;
}

function closeAccount(){
 modal.hidden = true;
}

$("signupBtn").onclick = () => openAccount("signup");
$("startBtn").onclick = () => openAccount("signup");
$("finalSignup").onclick = () => openAccount("signup");
$("loginBtn").onclick = () => openAccount("login");
$("closeModal").onclick = closeAccount;

modal.addEventListener("click",e=>{
 if(e.target === modal) closeAccount();
});

$("menuBtn").onclick = () => {
 $("navigation").classList.toggle("show");
};

$("quizStart").onclick = () => {
 openAccount("signup");
};

const questions = [
 {
  q:"What is your monthly accommodation budget?",
  a:["Below KSh 5,000","KSh 5,000–10,000","KSh 10,000–15,000","Above KSh 15,000"]
 },
 {
  q:"How tidy do you prefer your living space?",
  a:["Very tidy","Generally tidy","Relaxed","Flexible"]
 },
 {
  q:"What is your usual sleeping schedule?",
  a:["Early sleeper","Night owl","Flexible","Depends on the day"]
 },
 {
  q:"How often do you expect visitors?",
  a:["Rarely","Sometimes","Frequently","I prefer no visitors"]
 },
 {
  q:"How do you prefer sharing household responsibilities?",
  a:["Equal responsibilities","Take turns","Individual responsibilities","Discuss as needed"]
 },
 {
  q:"How much personal space do you prefer?",
  a:["A lot","Moderate","I enjoy social interaction","Flexible"]
 },
 {
  q:"What is your preferred noise level?",
  a:["Very quiet","Moderate","I enjoy background noise","No strong preference"]
 },
 {
  q:"Where would you prefer to live?",
  a:["Near campus","Near public transport","Near work","Flexible location"]
 }
];

let answers = [];
let currentQuestion = 0;

function showQuestion(){
 const question = questions[currentQuestion];

 $("quizArea").innerHTML = `
 <div class="eyebrow">QUESTION ${currentQuestion+1} OF 8</div>
 <h3>${question.q}</h3>
 <div class="answer-options">
 ${question.a.map((answer,index)=>`
 <button class="answer-option" data-index="${index}">
 ${answer}
 </button>`).join("")}
 </div>
 <p>${Math.round((currentQuestion/8)*100)}% completed</p>
 `;

 document.querySelectorAll(".answer-option").forEach(button=>{
  button.onclick = ()=>{
   answers[currentQuestion] = Number(button.dataset.index);
   currentQuestion++;

   if(currentQuestion < questions.length){
    showQuestion();
   }else{
    showCompletion();
   }
  };
 });
}

function showCompletion(){
 $("quizArea").innerHTML = `
 <h3>Preferences captured!</h3>
 <p>Your eight answers have been collected in this browser session.</p>
 <p>Real roommate matching requires registered profiles and a server-side matching engine.</p>
 <button class="btn-primary" onclick="resetQuiz()">Start again</button>
 `;
}

window.resetQuiz = function(){
 currentQuestion=0;
 answers=[];
 showQuestion();
};

$("accountForm").onsubmit = event=>{
 event.preventDefault();

 $("accountMessage").textContent =
 "This visual account form is not connected to a real account server yet. Please deploy the backend before registering.";
};

$("ctaStart")?.addEventListener("click",()=>{
 $("quizArea").scrollIntoView({behavior:"smooth"});
 openAccount("signup");
});
