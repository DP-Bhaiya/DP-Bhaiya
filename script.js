/*
  SITE SETUP:
  1) Replace youtubeChannelUrl with your real channel URL.
  2) Add real YouTube video IDs in the videoId fields below.
  3) Add PDF URLs in notesUrl and questionsUrl when you upload your PDFs.
  Empty links are shown as "Coming soon" instead of fake downloads.
*/
const youtubeChannelUrl = "https://www.youtube.com/@YOUR_CHANNEL_HANDLE";

/* Edit/add chapters and resource links here.
   YouTube video ID = characters after "v=" in a normal YouTube video URL.
   Example: https://www.youtube.com/watch?v=ABC123xyz -> videoId: "ABC123xyz"
*/
const curriculum = {
  "Class 11": {
    "Physics": [
      {chapter:"Physical World",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Units and Measurements",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Motion in a Straight Line",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Motion in a Plane",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Laws of Motion",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Work, Energy and Power",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"System of Particles and Rotational Motion",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Gravitation",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Mechanical Properties of Solids",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Mechanical Properties of Fluids",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Thermal Properties of Matter",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Thermodynamics",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Kinetic Theory",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Oscillations",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Waves",videoId:"",notesUrl:"",questionsUrl:""}
    ],
    "Chemistry": [
      {chapter:"Some Basic Concepts of Chemistry",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Structure of Atom",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Classification of Elements and Periodicity",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Chemical Bonding and Molecular Structure",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Chemical Thermodynamics",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Equilibrium",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Redox Reactions",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Organic Chemistry: Basic Principles",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Hydrocarbons",videoId:"",notesUrl:"",questionsUrl:""}
    ],
    "Biology": [
      {chapter:"The Living World",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Biological Classification",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Plant Kingdom",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Animal Kingdom",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Morphology of Flowering Plants",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Anatomy of Flowering Plants",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Structural Organisation in Animals",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Cell: The Unit of Life",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Biomolecules",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Cell Cycle and Cell Division",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Photosynthesis in Higher Plants",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Respiration in Plants",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Plant Growth and Development",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Breathing and Exchange of Gases",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Body Fluids and Circulation",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Excretory Products and their Elimination",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Locomotion and Movement",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Neural Control and Coordination",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Chemical Coordination and Integration",videoId:"",notesUrl:"",questionsUrl:""}
    ]
  },
  "Class 12": {
    "Physics": [
      {chapter:"Electric Charges and Fields",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Electrostatic Potential and Capacitance",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Current Electricity",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Moving Charges and Magnetism",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Magnetism and Matter",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Electromagnetic Induction",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Alternating Current",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Electromagnetic Waves",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Ray Optics and Optical Instruments",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Wave Optics",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Dual Nature of Radiation and Matter",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Atoms",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Nuclei",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Semiconductor Electronics",videoId:"",notesUrl:"",questionsUrl:""}
    ],
    "Chemistry": [
      {chapter:"Solutions",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Electrochemistry",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Chemical Kinetics",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"The d- and f-Block Elements",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Coordination Compounds",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Haloalkanes and Haloarenes",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Alcohols, Phenols and Ethers",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Aldehydes, Ketones and Carboxylic Acids",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Amines",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Biomolecules",videoId:"",notesUrl:"",questionsUrl:""}
    ],
    "Biology": [
      {chapter:"Sexual Reproduction in Flowering Plants",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Human Reproduction",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Reproductive Health",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Principles of Inheritance and Variation",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Molecular Basis of Inheritance",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Evolution",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Human Health and Disease",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Microbes in Human Welfare",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Biotechnology: Principles and Processes",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Biotechnology and its Applications",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Organisms and Populations",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Ecosystem",videoId:"",notesUrl:"",questionsUrl:""},
      {chapter:"Biodiversity and Conservation",videoId:"",notesUrl:"",questionsUrl:""}
    ]
  }
};

let selectedClass = "Class 11";
let selectedSubject = "Biology";
const $ = id => document.getElementById(id);
const subjectSection = $("subjects"), chapterSection = $("chapters");

function showSection(section){
  [subjectSection,chapterSection].forEach(s=>s.hidden=true);
  section.hidden=false;
  section.scrollIntoView({behavior:"smooth",block:"start"});
}
function makeResource(title,description,url,icon){
  const wrapper=document.createElement("div");
  wrapper.className="resource-link"+(url?"":" disabled");
  const safeUrl=url || "";
  wrapper.innerHTML=`<span class="res-icon">${icon}</span><div><b>${title}</b><small>${description}</small>${safeUrl?`<a href="${safeUrl}" target="_blank" rel="noopener">Open resource ↗</a>`:`<small>Coming soon</small>`}</div>`;
  return wrapper;
}
function renderChapters(){
  $("selectedClassTitle").textContent=selectedClass;
  $("selectedSubjectTitle").textContent=selectedSubject;
  $("chapterSubtitle").textContent=`${selectedClass} · ${selectedSubject} — select a chapter to find its resources.`;
  const list=$("chapterList");list.innerHTML="";
  const chapters=curriculum[selectedClass][selectedSubject] || [];
  chapters.forEach((item,index)=>{
    const button=document.createElement("button");
    button.className="chapter-button";button.innerHTML=`<span>${String(index+1).padStart(2,"0")}</span>${item.chapter}`;
    button.addEventListener("click",()=>{
      document.querySelectorAll(".chapter-button.active").forEach(b=>b.classList.remove("active"));
      button.classList.add("active");renderResources(item);
    });
    list.appendChild(button);
  });
  $("resourcePanel").innerHTML='<div class="resource-empty"><span>📚</span><h3>Select a chapter</h3><p>Its video lectures, notes and important questions will appear here.</p></div>';
}
function renderResources(item){
  const panel=$("resourcePanel");panel.innerHTML="";
  const heading=document.createElement("div");heading.className="resource-heading";
  heading.innerHTML=`<small>${selectedClass.toUpperCase()} · ${selectedSubject.toUpperCase()}</small><h3>${item.chapter}</h3>`;
  const links=document.createElement("div");links.className="resource-links";
  const videoUrl=item.videoId?`https://www.youtube.com/watch?v=${encodeURIComponent(item.videoId)}`:"";
  links.append(makeResource("Video Lectures","Watch on DP Bhaiya YouTube channel",videoUrl||"", "▶"));
  links.append(makeResource("Chapter Notes","Free downloadable PDF",item.notesUrl,"▤"));
  links.append(makeResource("Important Questions","Practice key questions",item.questionsUrl,"?"));
  panel.append(heading,links);
  if(!item.videoId){
    const note=document.createElement("p");note.className="resource-hint";
    note.textContent="Video link will appear here after the YouTube video ID is added to this chapter in script.js.";
    panel.append(note);
  }
}
document.querySelectorAll(".class-card").forEach(button=>button.addEventListener("click",()=>{
  selectedClass=button.dataset.class;
  showSection(subjectSection);
}));
document.querySelectorAll(".subject-card").forEach(button=>button.addEventListener("click",()=>{
  selectedSubject=button.dataset.subject;
  renderChapters();showSection(chapterSection);
}));
$("backClasses").addEventListener("click",()=>{$("classes").scrollIntoView({behavior:"smooth"});subjectSection.hidden=true;chapterSection.hidden=true;});
$("backSubjects").addEventListener("click",()=>showSection(subjectSection));
const channel=youtubeChannelUrl.includes("YOUR_CHANNEL_HANDLE")?"https://youtube.com/":youtubeChannelUrl;
$("navYoutube").href=channel;$("footerYoutube").href=channel;$("year").textContent=new Date().getFullYear();
$("menuToggle").addEventListener("click",()=>$("navLinks").classList.toggle("open"));
$("navLinks").querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>$("navLinks").classList.remove("open")));
