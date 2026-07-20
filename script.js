/*** Dark Mode ***
  
  Purpose:
  - Use this starter code to add a dark mode feature to your website.

  When To Modify:
  - [ ] Project 5 (REQUIRED FEATURE) 
  - [ ] Any time after
***/

// Step 1: Select the theme button
const themeButton = document.querySelector('.theme-button');
// Step 2: Write the callback function
const toggleDarkMode = () => {
    // Write your code here
    // This section will run whenever the button is clicked
    document.body.classList.toggle("dark-mode");
}

// Step 3: Register a 'click' event listener for the theme button,
//             and tell it to use toggleDarkMode as its callback function
themeButton.addEventListener('click', toggleDarkMode);

/*** Form Handling [PLACEHOLDER] [ADDED IN UNIT 6] ***/
const rsvpButton = document.querySelector('#rsvp-button');
let count = 3;
 
const addParticipant = (event) => {
    // Step 2: Write your code to manipulate the DOM here
    const nameInput = document.querySelector('#rsvp-name');
    const locationInput = document.querySelector('#rsvp-location');
    const emailInput = document.querySelector('#rsvp-email');
 
    const name = nameInput.value;
    const location = locationInput.value;
 
    const newParticipant = document.createElement('p');
    newParticipant.textContent = "🎟️ " + name + " from " + location + " has RSVP'd.";
 
    const participantsDiv = document.querySelector('.rsvp-participants');
    participantsDiv.appendChild(newParticipant);
 
    // Stretch Feature: update the RSVP count
    const oldCount = document.querySelector('#rsvp-count');
    oldCount.remove();
 
    count = count + 1;
 
    const newCount = document.createElement('p');
    newCount.id = 'rsvp-count';
    newCount.textContent = "⭐ " + count + " fans have RSVP'd to this event!";
    participantsDiv.appendChild(newCount);
 
    nameInput.value = "";
    locationInput.value = "";
    emailInput.value = "";
 
    event.preventDefault();
}




/*** Form Validation [PLACEHOLDER] [ADDED IN UNIT 7] ***/
const validateForm = (event) => {

    let containsErrors = false;

    var rsvpInputs = document.getElementById("rsvp-form").elements;

    // Loop through all inputs and validate each one
    for (let i = 0; i < rsvpInputs.length; i++) {
        if (rsvpInputs[i].value.length < 2) {
            containsErrors = true;
            rsvpInputs[i].classList.add('error');
        } else {
            rsvpInputs[i].classList.remove('error');
        }
    }

    // Stretch Feature: check that the email contains an @ symbol
    const email = document.querySelector('#rsvp-email');
    if (!email.value.includes('@')) {
        containsErrors = true;
        email.classList.add('error');
    } else {
        email.classList.remove('error');
    }

    // If no errors, add the participant and clear the form
    if (containsErrors == false) {
        addParticipant(event);

        for (let i = 0; i < rsvpInputs.length; i++) {
            rsvpInputs[i].value = "";
        }
    } else {
        event.preventDefault();
    }
}

// Step 3: Replace the form button's event listener with one that calls validateForm()
rsvpButton.addEventListener('click', validateForm);


/*** Animations [PLACEHOLDER] [ADDED IN UNIT 8] ***/
/*** Success Modal [PLACEHOLDER] [ADDED IN UNIT 9] ***/