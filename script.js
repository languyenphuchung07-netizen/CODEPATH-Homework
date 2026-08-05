const themeButton = document.querySelector('.theme-button');

const toggleDarkMode = () => {
    document.body.classList.toggle("dark-mode");
}

themeButton.addEventListener('click', toggleDarkMode);


const championSelect = document.getElementById("champion");

teams.forEach(team=>{

    championSelect.innerHTML +=
    `<option>${team.flag} ${team.name}</option>`;

});

const predictionList = document.getElementById("predictionList");

const predictionStats = document.getElementById("predictionStats");

function validatePrediction() {

    let valid = true;   

    const name = document.getElementById("name");
    const state = document.getElementById("state");
    const email = document.getElementById("email");

    [name, state, email].forEach(input => {

        input.classList.remove("error");

        if (input.value.trim().length < 2) {
            input.classList.add("error");
            valid = false;
        }

    });

    if (!email.value.includes("@")) {
        email.classList.add("error");
        valid = false;
    }

    return valid;

}

const submitPrediction = document.getElementById("submitPrediction");

const predictionCount = {};

const modal = document.getElementById("success-modal");

const modalText = document.getElementById("modal-text");

const modalImage = document.getElementById("modal-image");

const closeModal = document.getElementById("closeModal");

let rotateFactor = 0;

function animateImage() {

    rotateFactor = rotateFactor === 0 ? -10 : 0;

    modalImage.style.transform = `rotate(${rotateFactor}deg)`;

}

function toggleModal(person) {

    modal.style.display = "flex";

    modalText.textContent =
        `Thanks ${person.name}! Your prediction for ${person.champion} has been submitted successfully!`;

    const intervalId = setInterval(animateImage, 500);

    setTimeout(() => {

        modal.style.display = "none";

        clearInterval(intervalId);

    }, 5000);

}

submitPrediction.addEventListener("click",()=>{

    if (!validatePrediction()) return;

    const name=document.getElementById("name").value;

    const state = document.getElementById("state").value;

    const champion=championSelect.value;

    const person = {

    name,

    state,

    champion

};

    if(name===""||champion==="") return;

predictionList.innerHTML =
    `
<div class="latest-item">

    <div class="latest-left">

        <div class="avatar">
            ${name.charAt(0).toUpperCase()}
        </div>

        <div>

            <div class="latest-name">
                ${name}
            </div>

            <div class="latest-location">
                📍 ${state}
            </div>

            <div class="latest-team">
                🏆 ${champion}
            </div>

        </div>

    </div>

</div>

` + predictionList.innerHTML;

predictionCount[champion]=(predictionCount[champion]||0)+1;

predictionStats.innerHTML="";

const total=Object.values(predictionCount).reduce((a,b)=>a+b,0);

for(let team in predictionCount){

const percent=(predictionCount[team]/total*100).toFixed(0);

predictionStats.innerHTML+=`

<div class="stat">

<div style="display:flex;justify-content:space-between;margin-bottom:8px">

<span>${team}</span>

<span>${percent}%</span>

</div>

<div class="progress">

<div class="fill" style="width:${percent}%"></div>

</div>

</div>

`;

}

toggleModal(person);

});

const revealableContainers = document.querySelectorAll(".revealable");

function reveal() {

    const windowHeight = window.innerHeight;

    revealableContainers.forEach(container => {

        const top = container.getBoundingClientRect().top;

        const revealDistance = 150;

        if (top < windowHeight - revealDistance) {

            container.classList.add("active");

        } else {

            container.classList.remove("active");

        }

    });

}

window.addEventListener("scroll", reveal);

reveal();

closeModal.addEventListener("click", () => {

    modal.style.display = "none";

});