// Minimal JS to simulate navigation for the prototype.
// Place in js/app.js

document.addEventListener('click', function(e){
  // handle "Sign in with Google" visual button -> go to home
  if(e.target && e.target.id === 'googleSign'){
    window.location.href = 'home.html';
  }
});

// Quick submit on home - simulate submission and show success
const quick = document.getElementById('quickSubmit');
if(quick){
  quick.addEventListener('click', function(ev){
    ev.preventDefault();
    // simple animation or storage could go here
    window.location.href = 'success.html';
  });
}

// Full form submit -> success
const sform = document.getElementById('submitForm');
if(sform){
  sform.addEventListener('submit', function(ev){
    ev.preventDefault();
    // in a real app you'd POST data. Here just navigate.
    window.location.href = 'success.html';
  });
}

// login form
const loginForm = document.getElementById('loginForm');
if(loginForm){
  loginForm.addEventListener('submit', function(ev){
    ev.preventDefault();
    window.location.href = 'home.html';
  });
}
