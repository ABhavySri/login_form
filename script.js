const authWrapper = document.querySelector('.auth-wrapper');
const loginTrigger = document.querySelector('.login-trigger');
const registerTrigger = document.querySelector('.register-trigger');

registerTrigger.addEventListener('click', (e) => {
    e.preventDefault();
    authWrapper.classList.add('toggled');
});

loginTrigger.addEventListener('click', (e) => {
    e.preventDefault();
    authWrapper.classList.remove('toggled');
});


const signupForm = document.querySelector('.credentials-panel.signup form');
signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
  
    const inputs = signupForm.querySelectorAll('input');
    const username = inputs[0].value.trim();
    const email = inputs[1].value.trim();
    const password = inputs[2].value;

  
    if (localStorage.getItem(username)) {
        alert("⚠️ You have already registered! Please sign in.");
        authWrapper.classList.remove('toggled'); 
        return;
    }

  
    const userData = { email, password };
    localStorage.setItem(username, JSON.stringify(userData));

    alert("✅ Registration Successful!");
    authWrapper.classList.remove('toggled'); 
    signupForm.reset();
});


const loginForm = document.querySelector('.credentials-panel.signin form');
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const inputs = loginForm.querySelectorAll('input');
    const username = inputs[0].value.trim();
    const password = inputs[1].value;

    const storedData = localStorage.getItem(username);

    if (storedData) {
        const user = JSON.parse(storedData);
        if (user.password === password) {
            alert("🚀 Login Successful! Welcome " + username);
        } else {
            alert("❌ Incorrect password.");
        }
    } else {
        
        alert("⚠️ No account found. Please sign up first!");
        authWrapper.classList.add('toggled'); 
    }
});