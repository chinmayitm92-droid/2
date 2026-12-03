const sampleDonors=[
 {name:"Asha Kumar",group:"O+",city:"Indiranagar, Bengaluru",phone:"+91 98765 43210",available:true},
 {name:"Rohan Mehta",group:"A−",city:"Koramangala, Bengaluru",phone:"+91 98765 43211",available:true},
 {name:"Maya Iyer",group:"B+",city:"Adyar, Chennai",phone:"+91 98765 43212",available:true},
 {name:"Kabir Shah",group:"O−",city:"Baner, Pune",phone:"+91 98765 43213",available:true},
 {name:"Nisha Rao",group:"AB+",city:"Jubilee Hills, Hyderabad",phone:"+91 98765 43214",available:true},
 {name:"Arjun Das",group:"A+",city:"Salt Lake, Kolkata",phone:"+91 98765 43215",available:true},
 {name:"Tara Singh",group:"B−",city:"Vaishali Nagar, Jaipur",phone:"+91 98765 43216",available:true},
 {name:"Neel Patel",group:"AB−",city:"Navrangpura, Ahmedabad",phone:"+91 98765 43217",available:true},
 {name:"Sara Joseph",group:"O+",city:"Panampilly Nagar, Kochi",phone:"+91 98765 43218",available:true}
];
const STORAGE_KEY="redline-donor-list-v1";
const SAVED_KEY="redline-saved-donors-v1";
const readDonors=()=>{try{return JSON.parse(localStorage.getItem(STORAGE_KEY)||"[]")}catch{return []}};
const readSaved=()=>{try{return JSON.parse(localStorage.getItem(SAVED_KEY)||"[]")}catch{return []}};
const donors=[...sampleDonors,...readDonors()];
let saved=readSaved(),showSaved=false;
const grid=document.querySelector("#donor-grid"),empty=document.querySelector("#empty-state"),count=document.querySelector("#results-count");
const initials=name=>name.trim().split(/\s+/).slice(0,2).map(part=>part[0]).join("").toUpperCase();
function donorId(d){return `${d.name}|${d.phone}`}
function render(){const query=document.querySelector("#location-search").value.trim().toLowerCase();const group=document.querySelector("#group-filter").value;const matches=donors.filter(d=>d.available&&(!group||d.group===group)&&(!query||d.city.toLowerCase().includes(query)||d.name.toLowerCase().includes(query))&&(!showSaved||saved.includes(donorId(d))));grid.innerHTML=matches.map(d=>{const isSaved=saved.includes(donorId(d));return `<article class="donor-card"><div class="donor-card-top"><span class="donor-avatar">${initials(d.name)}</span><span><span class="donor-name">${escapeHtml(d.name)}</span><span class="donor-place">⌖ &nbsp;${escapeHtml(d.city)}</span></span><span class="blood-badge">${escapeHtml(d.group)}</span></div><span class="donor-status"><i></i> Available to be contacted</span><div class="card-actions"><button class="contact-button" data-phone="${escapeHtml(d.phone)}" data-name="${escapeHtml(d.name)}">Contact donor &nbsp;↗</button><button class="save-button ${isSaved?"is-saved":""}" data-save="${escapeHtml(donorId(d))}" aria-label="${isSaved?"Remove from":"Save"} saved donors">${isSaved?"♥":"♡"}</button></div></article>`}).join("");empty.hidden=matches.length>0;count.textContent=`${matches.length} ${matches.length===1?"donor":"donors"} ${showSaved?"saved":query||group?"match your search":"in the demo directory"}`;document.querySelector("#donor-total").textContent=donors.length;document.querySelector("#saved-count").textContent=saved.length;document.querySelector("#saved-filter").classList.toggle("active",showSaved)}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[ch]))}
document.querySelector("#search-button").addEventListener("click",render);document.querySelector("#location-search").addEventListener("input",render);
grid.addEventListener("click",event=>{const saveButton=event.target.closest("[data-save]");if(saveButton){const id=saveButton.dataset.save;saved=saved.includes(id)?saved.filter(item=>item!==id):[...saved,id];localStorage.setItem(SAVED_KEY,JSON.stringify(saved));render();return}const button=event.target.closest("[data-phone]");if(!button)return;const phone=button.dataset.phone;window.location.href=`tel:${phone.replace(/[^+\d]/g,"")}`});
document.querySelectorAll(".group-chip").forEach(chip=>chip.addEventListener("click",()=>{document.querySelector("#group-filter").value=chip.dataset.group;document.querySelectorAll(".group-chip").forEach(item=>item.classList.toggle("active",item===chip));showSaved=false;render()}));
document.querySelector("#group-filter").addEventListener("change",()=>{document.querySelectorAll(".group-chip").forEach(item=>item.classList.toggle("active",item.dataset.group===document.querySelector("#group-filter").value));render()});
document.querySelector("#saved-filter").addEventListener("click",()=>{showSaved=!showSaved;render()});
document.querySelector("#clear-filters").addEventListener("click",()=>{document.querySelector("#location-search").value="";document.querySelector("#group-filter").value="";showSaved=false;document.querySelectorAll(".group-chip").forEach(item=>item.classList.toggle("active",item.dataset.group===""));render()});
document.querySelector("#register-form").addEventListener("submit",event=>{event.preventDefault();const form=event.currentTarget;const data=new FormData(form);const phone=String(data.get("phone")).trim();if(phone.replace(/\D/g,"").length<7){document.querySelector("#form-message").textContent="Please enter a valid phone number.";return}const entry={name:String(data.get("name")).trim(),group:String(data.get("group")),city:String(data.get("city")).trim(),phone,available:true};const saved=readDonors();saved.unshift(entry);localStorage.setItem(STORAGE_KEY,JSON.stringify(saved));donors.unshift(entry);render();form.reset();document.querySelector("#form-message").textContent="You’re in the directory. Thank you for showing up!";document.querySelector("#donors").scrollIntoView({behavior:"smooth"})});
render();
