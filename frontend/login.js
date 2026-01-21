function setLoginRole(role) {
    document.querySelector('.dropdown-btn').innerText = role + ' \u25BE';
    document.getElementById('login-role').innerText = 'Login - ' + role;
    
    // Update signup link based on selected role
    const signupLink = document.getElementById('signup-link');
    if (role === 'NGO') {
        signupLink.href = './ngosignup.html';
    } else {
        signupLink.href = './signup.html';
    }
}

function redirectToHomePage() {
    const role = document.querySelector('.dropdown-btn').innerText.split(' ')[0];
    if (role === 'NGO') {
        window.location.href = './ngo-home.html';
    } else if (role === 'Helper') {
        window.location.href = './helper-home.html';
    } else if (role === 'Patient') {
        window.location.href = './patient-home.html';
    } else if (role === 'Host') {
        window.location.href = './host-home.html';
    }
}
