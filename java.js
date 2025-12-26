let btnOpeninput = document.getElementById("btnOpen");
let conNameinput = document.getElementById("conName");
let conNumberinput = document.getElementById("conNumber");
let conMailinput = document.getElementById("conMail");
let conAdressinput = document.getElementById("conAdress");
let conGroupinput = document.getElementById("conGroup");
let conNotesinput = document.getElementById("conNotes");
let btnCancelinput = document.getElementById("btnCancel");
let btnConfirminput = document.getElementById("btnConfirm");
let consearchinput = document.getElementById("consearch");
let conList = [];

if (localStorage.getItem("conList")) {
  conList = JSON.parse(localStorage.getItem("conList"));
  displayCon();
}

function addCon() {
  let infoCon = {
    name: conNameinput.value,
    number: conNumberinput.value,
    mail: conMailinput.value,
    address: conAdressinput.value,
    group: conGroupinput.value,
    note: conNotesinput.value,
  };
  conList.push(infoCon);
  console.log(conList);

  localStorage.setItem("conList", JSON.stringify(conList));
  displayCon();
  

  document.getElementById("flutForm").classList.add("d-none");
 
  clear();
}
function flutBoxOn() {
  document.getElementById("flutForm").classList.remove("d-none");
}
function flutBoxOff() {
  document.getElementById("flutForm").classList.add("d-none");
}
function displayCon() {
  let cartona = "";
  for (let i = 0; i < conList.length; i++) {
    cartona += ` 
    <div class=" mt-5 col-md-6 ">
   
    <div class="card">
      <div class="card-header">
        <h5 class="mb-0">${conList[i].name}</h5>
      </div>
      <div class="card-body">
        <p><i class="fas fa-phone-alt phone"></i>${conList[i].number} </p>
        <p><i class="fas fa-envelope mail"></i> ${conList[i].mail}</p>
        <p><i class="fas fa-map-marker-alt addr"></i> ${conList[i].address}</p>
      </div>
      <div class="card-footer">
        <button class="btn btn-outline-primary btn-sm">
          <i class="fas fa-star"></i>
        </button>
        <button class="btn btn-outline-secondary btn-sm">
          <i class="fas fa-heart"></i>
        </button>
        <button onclick="delet(${i})" class="btn btn-outline-danger btn-sm">
          <i class="fas fa-trash"></i>
        </button>
      </div>
    </div>
  </div>
    `;
  }

  document.getElementById("cardData").innerHTML = cartona;
}

function searchBar() {
  let term = consearchinput.value;
  let cartona = "";
  for (let i = 0; i < conList.length; i++) {
    if (conList[i].name.toLowerCase().includes(term.toLowerCase())) {
      cartona += ` 
   <div class=" mt-5 col-md-6 >
   
    <div class="card">
      <div class="card-header">
        <h5 class="mb-0">${conList[i].name}</h5>
      </div>
      <div class="card-body">
        <p><i class="fas fa-phone-alt"></i>${conList[i].number} </p>
        <p><i class="fas fa-envelope"></i> ${conList[i].mail}</p>
        <p><i class="fas fa-map-marker-alt"></i> ${conList[i].address}</p>
      </div>
      <div class="card-footer">
        <button class="btn btn-outline-primary btn-sm">
          <i class="fas fa-star"></i>
        </button>
        <button class="btn btn-outline-secondary btn-sm">
          <i class="fas fa-heart"></i>
        </button>
        <button onclick="delet(${i})" class="btn btn-outline-danger btn-sm">
          <i class="fas fa-trash"></i>
        </button>
      </div>
    </div>
  </div>
    `;
    }
  }

  document.getElementById("cardData").innerHTML = cartona;
}
function delet(idex) {
  conList.splice(idex, 1);
  localStorage.setItem("conList", JSON.stringify(conList));
  displayCon();
}
function clear() {
  conNotesinput.value = null;
  conNameinput.value = null;
  conNumberinput.value = null;
  conMailinput.value = null;
  conAdressinput.value = null;
  conGroupinput.value = null;
}
