const firsName = document.querySelector('#firsNameInput');
const lastName = document.querySelector('#lastNameInput');
const email = document.querySelector('#emailInput');
const password = document.querySelector('#passwordInput');

const firsNameError = document.querySelector('#FirstNameError');
const lastNameError = document.querySelector('#lastNameError');
const emailError = document.querySelector('#emailError');
const passwordError = document.querySelector('#passwordError');

const button = document.querySelector('#button');
//se valida funcionando el boton
button.addEventListener('click',(event)=>{
    event.preventDefault();/*para ver en consola lo que sucede*/
    validateEmpty(firsName.value, firsName, firsNameError, 'Firs Name cannot be empty');
    validateEmpty(lastName.value, lastName, lastNameError, 'Last name cannot be empty');/*se reutiliza el codigo para saber si se escribe algo en lastName*/
    validateEmail(email.value, email, emailError);
    validateEmpty(password.value, password, passwordError, 'password cannot be empty')//seReutilizaParaElPassword
});
    //se valida firsname funcion
    function validateEmpty(valueInput, divInput, divError, nameInput){
        if(valueInput.length == 0){//severificaQueSeescribe algo
             showError(divInput, divError,nameInput);//nameInputParaQueCambieElContenido
        }else{
             hideError(divInput, divError)
        }
    }
    //si no se escibe nada enfirsname se coloca en rojo el borde
    function showError(divInput, divError, error){
        divInput.style.border = '1px solid red';
        divError.innerHTML =  `<img class="icon-error" src="./images/icon-error.svg" alt="">
        <p class="error">${error}</p>`;
    }
    //si se escribe algo en firsname se cambia el color a gris
    function hideError(divInput, divError){
        divInput.style.border = '1px solid hsl(246, 25%, 77%)';
        divError.innerHTML = ``;
    }


 
/*email---------------------------------*/
function validateEmail(valueInput, divInput, divError){
    let regExpre = /[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/g;
    /*console.log(regExpre.test(valueInput));sevalida que funciona seactiva true false*/
    if(regExpre.test(valueInput, divInput)== true){
        hideError(divInput, divError, )
    }else{
        showError(divInput, divError,'looks like this is not an email')
    }
}/*paraValidarQueFunciona*/
    
   
   
   