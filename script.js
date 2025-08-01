const menuAuth = document.querySelectorAll('.menu_auth span'),
    inputElements = document.querySelectorAll('.input_box .input_ele'),
    nameInput = document.querySelector('.input_name'),
    inputPasswordBox = document.querySelector('.password_box'),
    showHide = document.querySelector('.show_hide i'),
    forgot = document.querySelector('.options .forgot'),
    button = document.querySelector('.button .left');



showHide.addEventListener('click',() => {
    const inputEle = inputPasswordBox.querySelector('.input_ele');

    if(showHide.classList.contains('ri-eye-line')){
        showHide.classList.remove('ri-eye-line');
        showHide.classList.add('ri-eye-off-line');
        inputEle.setAttribute('type', 'password');
    } else{
        showHide.classList.remove('ri-eye-off-line');
        showHide.classList.add('ri-eye-line');
        inputEle.setAttribute('type', 'text');
    }
})

nameInput.style.display = 'none';


menuAuth.forEach((item) => {
    item.addEventListener('click', () => {
        inputElements.forEach((input) => {
            input.value = '';
        })
        if(item.querySelector('p').textContent.trim() == 'Login'){
            forgot.style.display = 'flex';
            button.textContent = "Login";
            nameInput.style.display = "none";
        } else{
            forgot.style.display = 'none';
            button.textContent = "SignUp";
            nameInput.style.display = "flex";
        }
    })

})

