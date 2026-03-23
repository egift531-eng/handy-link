// Views
const views = ['landing', 'explore', 'login', 'signup', 'artisan'];

// --- Mock Data (fallback for static GitHub Pages deployment) ---
const MOCK_ARTISANS = [
    { 
        id: 1, 
        name: "Abiola Johnson", 
        category: "Carpenter", 
        rating: 4.8, 
        verified: true, 
        online: true, 
        lat: 6.5244, 
        lng: 3.3792,
        guarantors: ["Verified", "Verified"],
        portfolio: ["Project A", "Project B"]
    },
    { 
        id: 2, 
        name: "Musa Kareem", 
        category: "Plumber", 
        rating: 4.5, 
        verified: true, 
        online: true, 
        lat: 6.5355, 
        lng: 3.3681,
        guarantors: ["Verified", "Verified"],
        portfolio: ["Piping Work"]
    }
];

// --- View Router ---
function showView(viewName) {
    views.forEach(v => {
        const el = document.getElementById(`${v}-view`);
        if (el) el.classList.add('hidden');
    });
    
    document.getElementById(`${viewName}-view`).classList.remove('hidden');
    
    // Logic specific to views
    if (viewName === 'explore') fetchArtisans();
}

// --- Auth Handling ---
function handleLogin() {
    const email = document.getElementById('login-email').value;
    if (email.includes('artisan')) {
        currentUser = { name: "Abiola Johnson", type: "Artisan" };
        document.getElementById('nav-signin').innerText = "Hi, Abiola";
        showView('artisan');
    } else {
        currentUser = { name: "John Doe", type: "Client" };
        document.getElementById('nav-signin').innerText = "Hi, John";
        showView('explore');
    }
    alert(`Welcome back, ${currentUser.name}!`);
}

function handleSignup() {
    const role = document.querySelector('input[name="role"]:checked').value;
    alert(`Account created for ${role}. Please check your email for KYC verification completion.`);
    showView('landing');
}

// Role toggle in signup
document.addEventListener('change', (e) => {
    if (e.target.name === 'role') {
        const artisanFields = document.getElementById('artisan-fields-signup');
        if (e.target.value === 'artisan') {
            artisanFields.classList.remove('hidden');
        } else {
            artisanFields.classList.add('hidden');
        }
    }
});

// --- API Calls ---
async function fetchArtisans() {
    try {
        const response = await fetch('/api/artisans');
        if (!response.ok) throw new Error('API unavailable');
        const artisans = await response.json();
        renderArtisans(artisans);
    } catch (error) {
        console.warn("API unavailable, using mock data:", error.message);
        renderArtisans(MOCK_ARTISANS.filter(a => a.online));
    }
}

function renderArtisans(artisans) {
    const artisanList = document.getElementById('artisan-list'); // Ensure artisanList is defined
    if (!artisanList) return;

    artisanList.innerHTML = artisans.map(artisan => `
        <div class="artisan-card">
            <div class="card-header">
                <div class="card-avatar">${artisan.name.split(' ').map(n=>n[0]).join('')}</div>
                <div>
                    <strong>${artisan.name}</strong>
                    <span class="verified-badge"><i class="fas fa-certificate"></i> Verified</span>
                </div>
            </div>
            <div class="card-body">
                <p><i class="fas fa-tools"></i> ${artisan.category}</p>
                <p><i class="fas fa-star" style="color:var(--accent)"></i> ${artisan.rating}</p>
            </div>
            <button class="booking-btn" onclick="bookArtisan(${artisan.id}, '${artisan.name}')">Book Now</button>
        </div>
    `).join('');
}

async function bookArtisan(artisanId, artisanName) {
    try {
        const response = await fetch('/api/book', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ artisanId, clientId: 'user123', task: 'General Repair' })
        });
        if (!response.ok) throw new Error('API unavailable');
        const job = await response.json();
        showBookingSuccess(job, artisanName);
    } catch (error) {
        console.warn("API unavailable, using mock booking:", error.message);
        const mockJob = { id: Date.now(), artisanId, pin: Math.floor(1000 + Math.random() * 9000).toString(), status: 'booked' };
        showBookingSuccess(mockJob, artisanName);
    }
}

function showBookingSuccess(job, artisanName) {
    const modalContent = document.getElementById('modal-content'); // Ensure modalContent is defined
    const modalContainer = document.getElementById('modal-container'); // Ensure modalContainer is defined
    if (!modalContent || !modalContainer) return;

    modalContent.innerHTML = `
        <div style="text-align:center">
            <i class="fas fa-calendar-check" style="font-size: 3rem; color: #10b981; margin-bottom: 1rem; display:block"></i>
            <h2>Booking Confirmed!</h2>
            <p>Your job with <strong>${artisanName}</strong> is scheduled.</p>
            <div class="pin-display">${job.pin}</div>
            <p>Give this <strong>Safe-Start Code</strong> to the artisan when they arrive to begin the job securely.</p>
            <button class="booking-btn" style="margin-top:2rem" onclick="closeAllModals()">Done</button>
        </div>
    `;
    modalContainer.classList.remove('hidden');
}

// --- Utilities ---
function closeAllModals() {
    const modalContainer = document.getElementById('modal-container');
    const authModal = document.getElementById('auth-modal');
    if (modalContainer) modalContainer.classList.add('hidden');
    if (authModal) authModal.classList.add('hidden');
}

const closeModal = document.getElementById('close-modal'); // Ensure closeModal is defined
if (closeModal) closeModal.onclick = closeAllModals;
const modalContainer = document.getElementById('modal-container');
if (modalContainer) {
    window.onclick = (e) => { if(e.target == modalContainer) closeAllModals(); };
}

const sosBtn = document.getElementById('sos-btn'); // Ensure sosBtn is defined
if (sosBtn) {
    sosBtn.onclick = () => {
        alert("🚨 SOS TRIGGERED! Your location (6.5244, 3.3792) has been sent to emergency contacts and nearby security. HandyLink support is on the way.");
    };
}

// --- Auth Logic ---
const btnSignIn = document.getElementById('nav-signin'); // Ensure btnSignIn is defined
const authModal = document.getElementById('auth-modal'); // Ensure authModal is defined
const closeAuth = document.getElementById('close-auth'); // Ensure closeAuth is defined
const tabLogin = document.getElementById('tab-login'); // Ensure tabLogin is defined
const tabSignup = document.getElementById('tab-signup'); // Ensure tabSignup is defined
const loginForm = document.getElementById('login-form'); // Ensure loginForm is defined
const signupForm = document.getElementById('signup-form'); // Ensure signupForm is defined
const doLogin = document.getElementById('do-login'); // Ensure doLogin is defined
const doSignup = document.getElementById('do-signup'); // Ensure doSignup is defined

if (btnSignIn) {
    btnSignIn.addEventListener('click', () => {
        if (authModal) authModal.classList.remove('hidden');
    });
}

if (closeAuth) {
    closeAuth.addEventListener('click', () => {
        if (authModal) authModal.classList.add('hidden');
    });
}

if (tabLogin) {
    tabLogin.addEventListener('click', () => {
        tabLogin.classList.add('active');
        if (tabSignup) tabSignup.classList.remove('active');
        if (loginForm) loginForm.classList.remove('hidden');
        if (signupForm) signupForm.classList.add('hidden');
    });
}

if (tabSignup) {
    tabSignup.addEventListener('click', () => {
        tabSignup.classList.add('active');
        if (tabLogin) tabLogin.classList.remove('active');
        if (signupForm) signupForm.classList.remove('hidden');
        if (loginForm) loginForm.classList.add('hidden');
    });
}

// Role Toggle in Signup (for the auth modal signup form)
// This block is now redundant as the global event listener handles it.
// document.querySelectorAll('input[name="role"]').forEach(radio => {
//     radio.addEventListener('change', (e) => {
//         const artisanFields = document.getElementById('artisan-fields');
//         if (e.target.value === 'artisan') {
//             artisanFields.classList.remove('hidden');
//         } else {
//             artisanFields.classList.add('hidden');
//         }
//     });
// });

if (doLogin) {
    doLogin.addEventListener('click', () => {
        const emailInput = document.querySelector('#login-form input[type="email"]');
        const email = emailInput ? emailInput.value : '';
        
        // Simple simulation: if email contains 'artisan', log in as artisan
        if (email.includes('artisan')) {
            currentUser = { name: "Abiola Johnson", type: "Artisan" };
            if (btnSignIn) btnSignIn.innerText = "Hi, Abiola";
            showView('artisan'); // Use showView directly
        } else {
            currentUser = { name: "John Doe", type: "Client" };
            if (btnSignIn) btnSignIn.innerText = "Hi, John";
            showView('explore'); // Use showView directly
        }
        
        if (authModal) authModal.classList.add('hidden');
        alert(`Successfully signed in as ${currentUser.type}.`);
    });
}

// These functions are no longer needed as showView handles the logic
// function switchToClientView() {
//     clientView.classList.remove('hidden');
//     artisanView.classList.add('hidden');
//     btnClient.classList.add('active');
//     btnArtisan.classList.remove('active');
//     fetchArtisans();
// }

// function switchToArtisanView() {
//     artisanView.classList.remove('hidden');
//     clientView.classList.add('hidden');
//     btnArtisan.classList.add('active');
//     btnClient.classList.remove('active');
// }

if (doSignup) {
    doSignup.addEventListener('click', () => {
        const roleRadio = document.querySelector('input[name="role"]:checked');
        const role = roleRadio ? roleRadio.value : 'client'; // Default to client if not selected
        alert(`Identity Verification Submitted for ${role}. Your account will be active once KYC is confirmed.`);
        if (authModal) authModal.classList.add('hidden');
        showView('landing'); // After signup, go to landing page
    });
}

// --- View Switching (for sub-views within artisan dashboard) ---
const btnClient = document.getElementById('btn-client'); // Ensure btnClient is defined
const btnArtisan = document.getElementById('btn-artisan'); // Ensure btnArtisan is defined
const clientView = document.getElementById('client-dashboard-view'); // Ensure clientView is defined
const artisanView = document.getElementById('artisan-dashboard-view'); // Ensure artisanView is defined

if (btnClient && clientView && artisanView && btnArtisan) {
    btnClient.addEventListener('click', () => {
        clientView.classList.remove('hidden');
        artisanView.classList.add('hidden');
        btnClient.classList.add('active');
        btnArtisan.classList.remove('active');
        fetchArtisans(); // Re-fetch artisans if client view is active
    });
}

if (btnArtisan && artisanView && clientView && btnClient) {
    btnArtisan.addEventListener('click', () => {
        artisanView.classList.remove('hidden');
        clientView.classList.add('hidden');
        btnArtisan.classList.add('active');
        btnClient.classList.remove('active');
    });
}


// Initial Load
showView('landing');
