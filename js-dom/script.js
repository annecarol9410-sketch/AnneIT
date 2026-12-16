// displays the submitted information to the output section of the html page
function displayOutput() {

    // get the document objects that contain the student's input using the ids to identify the elements
    let firstName = document.getElementById("firstName");
    let lastName = document.getElementById("lastName");
    let programmingLanguage = document.getElementById("programmingLanguage");

    // get the document objects that will contain the output
    let firstNameOutput = document.getElementById("firstNameOutput");
    let lastNameOutput = document.getElementById("lastNameOutput");
    let programmingLangOutput = document.getElementById("programmingLangOutput");
    
    // set the text content property of the output document objects to the values of the inputs
    // we use the .value property to access the information entered into the HTML textbox
    firstNameOutput.textContent = firstName.value;
    lastNameOutput.textContent = lastName.value;
    programmingLangOutput.textContent = programmingLanguage.value;
}