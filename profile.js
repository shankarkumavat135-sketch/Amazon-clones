// User Profile Data (Demo)
const userProfile = {
    name: "John Doe",
    email: "john.doe@gmail.com",
    orders: 12,
    returns: 5,
    isPrime: true
};

// Load Profile
window.onload = function() {
    document.getElementById('profileName').textContent = userProfile.name;
    document.getElementById('profileEmail').textContent = userProfile.email;
    document.querySelector('.stat-number:nth-child(1)').textContent = userProfile.orders;
    document.querySelector('.stat-number:nth-child(3)').textContent = userProfile.returns;
    
    if (userProfile.isPrime) {
        document.querySelector('.stat-number:nth-child(5)').textContent = 'Prime';
    }
};

// Action Functions
function showOrders() {
    alert('Your Orders Page - Coming Soon!');
}

function manageAddress() {
    alert('Manage Address - Coming Soon!');
}

function paymentMethods() {
    alert('Payment Methods - Coming Soon!');
}

function loginSecurity() {
    alert('Login & Security - Coming Soon!');
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        window.close();
        // Parent window को भी logout signal भेजें
        window.opener.postMessage('userLogout', '*');
    }
}

// Parent window से data receive करें (अगर logged in user हो)
window.addEventListener('message', function(event) {
    if (event.data.user) {
        document.getElementById('profileName').textContent = event.data.user.displayName || event.data.user.email;
        document.getElementById('profileEmail').textContent = event.data.user.email;
    }
});

// Firebase Config (index.html से same config use करें)
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",           // index.html से copy करें
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT",
    appId: "YOUR_APP_ID"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

// Page Load पर User Data Load करें
window.onload = function() {
    loadUserProfile();
    
    // Real-time Auth State
    auth.onAuthStateChanged((user) => {
        if (user) {
            loadUserProfile();
        } else {
            showLoginPrompt();
        }
    });
};

// User Profile Load
function loadUserProfile() {
    const user = auth.currentUser;
    
    if (user) {
        document.getElementById('loading').style.display = 'none';
        document.getElementById('profileCard').style.display = 'block';
        
        // User Data
        document.getElementById('profileName').textContent = user.displayName || user.email.split('@')[0];
        document.getElementById('profileEmail').textContent = user.email;
        document.getElementById('profileAvatar').src = user.photoURL || '';
        
        if (user.photoURL) {
            document.getElementById('defaultAvatar').style.display = 'none';
        } else {
            document.getElementById('defaultAvatar').style.display = 'block';
        }
        
        // Demo Stats (Real में Firestore से लें)
        document.getElementById('orderCount').textContent = Math.floor(Math.random() * 50) + 1;
        document.getElementById('returnCount').textContent = Math.floor(Math.random() * 10);
        
        // Membership Status
        checkMembership(user);
        
    } else {
        showLoginPrompt();
    }
}

// Membership Check
function checkMembership(user) {
    // Demo Logic - Real में Firestore subscription check करें
    const isPrime = Math.random() > 0.7; // 30% Prime users
    
    if (isPrime) {
        document.getElementById('membershipIcon').className = 'fas fa-crown prime-icon';
        document.getElementById('membershipStatus').textContent = 'Prime Member';
        document.getElementById('membershipSection').style.display = 'block';
        document.getElementById('upgradeBtn').style.display = 'none';
    } else {
        document.getElementById('membershipIcon').className = 'fas fa-star';
        document.getElementById('membershipStatus').textContent = 'Free Member';
        document.getElementById('membershipSection').style.display = 'block';
        document.getElementById('upgradeBtn').style.display = 'inline-block';
    }
}

// Actions
function viewOrders() { 
    alert(`Showing orders for ${document.getElementById('profileEmail').textContent}`); 
}

function manageAddress() { alert('Address management'); }
function paymentMethods() { alert('Payment methods'); }
function securitySettings() { alert('Security settings'); }

function upgradeMembership() {
    alert('Upgrade to Prime - ₹999/year');
}

// Logout
function handleLogout() {
    if (confirm('Sign out from all devices?')) {
        auth.signOut().then(() => {
            window.close();
            // Parent window को notify करें
            window.opener.postMessage('userLoggedOut', '*');
        }).catch((error) => {
            alert('Logout error: ' + error.message);
        });
    }
}

// Guest User
function showLoginPrompt() {
    document.getElementById('loading').innerHTML = `
        <i class="fas fa-user-slash"></i>
        <p>Please <strong>Sign In</strong> to view your account</p>
        <button onclick="window.close()" class="close-btn">Close</button>
    `;
    document.getElementById('profileCard').style.display = 'none';
}