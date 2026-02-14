/**
 * AFTERLIFE CLOUD - Final Unified Logic
 * Features: Auth Gatekeeper, 13-Module SPA Engine, Financial Linkage, 
 * Insurance Tracking, Property Management, Chat Simulation, and Floating AI Assistant.
 */

document.addEventListener('DOMContentLoaded', () => {
    const authContainer = document.getElementById('auth-container');
    const appWrapper = document.getElementById('app-wrapper');
    const authForm = document.getElementById('auth-form');
    const toggleAuth = document.getElementById('toggle-auth');

    let isRegisterMode = true;

    // --- 1. AUTHENTICATION LOGIC ---
   // =====================================================
// MULTI STEP AUTH + KYC FLOW
// =====================================================
// =====================================================
// 🔐 AFTERLIFE CLOUD AUTH SYSTEM (REGISTER + LOGIN)
// =====================================================

// ---------- STEP NAVIGATION ----------
let currentStep = 1;

function goToStep(step){
    document.querySelectorAll(".auth-step").forEach(el=>el.classList.add("hidden"));
    document.getElementById("step-"+step)?.classList.remove("hidden");

    document.querySelectorAll(".step").forEach(el=>el.classList.remove("active"));
    document.getElementById("step-"+step+"-ind")?.classList.add("active");

    currentStep = step;
}

// ---------- STEP 1 → STEP 2 ----------
document.getElementById("go-step-2")?.addEventListener("click",()=>{
    const email = document.getElementById("auth-email").value;
    const pass  = document.getElementById("auth-password").value;

    if(!email || !pass){
        alert("Please enter email & password");
        return;
    }

    alert("Account created ✔ Verification email sent");
    goToStep(2);
});

// ---------- EMAIL VERIFIED ----------
document.getElementById("verify-email-btn")?.addEventListener("click",()=>{
    alert("Email verified ✅");
    goToStep(3);
});

// ---------- SEND OTP ----------
document.getElementById("send-otp")?.addEventListener("click",()=>{
    alert("OTP sent to phone (demo)");
});

// ---------- VERIFY OTP ----------
document.getElementById("verify-otp")?.addEventListener("click",()=>{
    alert("Phone verified ✅");
    goToStep(4);
});

// ---------- REGISTER COMPLETE ----------
document.getElementById("auth-form")?.addEventListener("submit",(e)=>{
    e.preventDefault();

    if(!document.getElementById("consent-check").checked){
        alert("Please accept consent to continue");
        return;
    }

    const user = {
        email: document.getElementById("auth-email").value,
        password: document.getElementById("auth-password").value,
        phone: document.getElementById("phone-input").value,
        idType: document.getElementById("id-type").value
    };

    localStorage.setItem("af_user", JSON.stringify(user));

    alert("KYC Completed 🎉 Welcome to Afterlife Cloud");
    enterApp();
});

// =====================================================
// 🔁 LOGIN / REGISTER TOGGLE
// =====================================================

function showLogin(){
    document.querySelectorAll(".auth-step").forEach(el=>el.classList.add("hidden"));
    document.getElementById("login-step").classList.remove("hidden");

    document.getElementById("auth-title").innerText="Welcome Back";
    document.getElementById("auth-subtitle").innerText="Login to continue";
    document.getElementById("step-bar").style.display="none";
}

function showRegister(){
    document.getElementById("step-bar").style.display="flex";
    document.getElementById("auth-title").innerText="Create your account";
    document.getElementById("auth-subtitle").innerText="Securely manage your estate and legacy.";
    goToStep(1);
}

document.getElementById("toggle-login")?.addEventListener("click",(e)=>{
    e.preventDefault();
    showLogin();
});

document.getElementById("back-register")?.addEventListener("click",(e)=>{
    e.preventDefault();
    showRegister();
});

// =====================================================
// 🔓 LOGIN BUTTON
// =====================================================

document.getElementById("login-btn")?.addEventListener("click",()=>{
    const email = document.getElementById("login-email").value;
    const pass  = document.getElementById("login-password").value;

    const saved = JSON.parse(localStorage.getItem("af_user"));

    if(saved && saved.email===email && saved.password===pass){
        alert("Login successful ✅");
        enterApp();
    } else {
        alert("Invalid credentials ❌");
    }
});

// =====================================================
// 🚀 ENTER APP FUNCTION
// =====================================================

function enterApp(){
    document.getElementById("auth-container").classList.add("hidden");
    document.getElementById("app-wrapper").classList.remove("hidden");

    // Load dashboard after login/register
    if(typeof ViewManager !== "undefined"){
        ViewManager.render("Dashboard");
    }
}



    // --- 2. SIDEBAR NAVIGATION ENGINE ---
    document.querySelectorAll('.nav-item').forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelectorAll('.nav-item').forEach(l => l.classList.remove('active'));
            this.classList.add('active');

            const pageId = this.dataset.page;
            ViewManager.render(pageId);
        });
    });

    // --- 3. LOGOUT LOGIC ---
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            if (confirm("Are you sure you want to securely log out?")) {
                appWrapper.classList.add('hidden');
                authContainer.classList.remove('hidden');
                authForm.reset();
                const submitBtn = document.getElementById('auth-submit-btn');
                submitBtn.disabled = false;
                submitBtn.innerText = isRegisterMode ? "Register" : "Login";

                document.querySelectorAll('.nav-item').forEach(l => l.classList.remove('active'));
                const overviewNav = document.querySelector('[data-page="Dashboard"]');
                if (overviewNav) overviewNav.classList.add('active');

                console.log("Session terminated safely.");
            }
        });
    }
});

// --- 5. CORE VIEW MANAGER ---

const ViewManager = {
    templates: {
        Dashboard: `
<div class="fade-in">

    <h1>Estate Overview</h1>

    <div class="stats-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:20px;margin:30px 0;">
        <div class="card stat">
            <h4>Verified Assets</h4>
            <p class="gold" id="dash-assets">$0</p>
        </div>

        <div class="card stat">
            <h4>Open Claims</h4>
            <p class="gold" id="dash-claims">0</p>
        </div>

        <div class="card stat">
            <h4>Gov Notices</h4>
            <p class="gold" id="dash-gov">Pending</p>
        </div>

        <div class="card stat">
            <h4>Death Certificate</h4>
            <p class="gold" id="dash-dc">Not Verified</p>
        </div>
    </div>

    <div class="dashboard-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:25px;">

        <div class="card">
            <h3>Urgent Tasks</h3>
            <p id="urgent-task">Complete Probate Filing</p>
            <button class="btn-solid go-legal">Resolve Now</button>
        </div>

        <div class="card">
            <h3>Recent Documents</h3>
            <p>Death Certificate & Legal Files Stored</p>
            <button class="btn-outline go-vault">View Vault</button>
        </div>

        <div class="card">
            <h3>Quick Actions</h3>
            <button class="btn-small go-financial">Financial Accounts</button>
            <button class="btn-small go-property">Property</button>
            <button class="btn-small go-gov">Gov Notifications</button>
        </div>

    </div>

</div>
`,

Financial: `
<div class="fade-in">

    <!-- HEADER -->
    <div class="section-header" style="display:flex;justify-content:space-between;align-items:center;">
        <div>
            <h2>🏦 Financial Accounts</h2>
            <p>Auto-discovered bank accounts linked via PAN.</p>
        </div>

        <button class="btn-gold-sm add-account">+ Add Account</button>
    </div>

    <!-- TOTAL ASSETS -->
    <div class="card" style="margin-top:25px;">
        <h3>Total Liquid Assets</h3>
        <h1 id="financial-total">$0</h1>
        <p style="opacity:.6">Includes savings, current & brokerage accounts</p>
    </div>

    <!-- AUTO FETCH NOTICE -->
    <div class="card" style="margin-top:25px;border-left:5px solid #22c55e;">
        <h3>🔐 Secure PAN Sync Active</h3>
        <p>Bank accounts linked to the verified PAN were securely discovered.</p>
    </div>

    <!-- BANK ACCOUNTS GRID -->
    <div id="financial-container"
         style="display:grid;
                grid-template-columns:repeat(auto-fit,minmax(320px,1fr));
                gap:20px;
                margin-top:25px;">
    </div>

    <!-- ACTIONS -->
    <div class="card" style="margin-top:25px;">
        <h3>📄 Generate Financial Summary</h3>
        <p>Download complete estate liquid asset report.</p>

        <button class="btn-gold-full download-financial-report">
            Download Financial Report
        </button>
    </div>

</div>
`,

           

        Insurance: `
<div class="fade-in">

    <div class="section-header" style="display:flex;justify-content:space-between;align-items:center;">
        <h2>🛡 Insurance Claims</h2>
        <button class="btn-gold-sm add-policy">+ Add Policy</button>
    </div>

    <p>Track and submit insurance claims for the estate.</p>

    <div id="policy-container" class="dashboard-grid"
         style="display:grid;grid-template-columns:repeat(auto-fit,minmax(350px,1fr));gap:20px;margin-top:25px;">
    </div>

    <div class="card" style="margin-top:25px;">
        <button class="btn-gold-full download-insurance-report">
            📄 Download Insurance Report
        </button>
    </div>

</div>
`,

Property: `
<div class="fade-in">

    <div class="section-header" style="display:flex;justify-content:space-between;align-items:center;">
        <h2>🏠 Property & Assets</h2>
        <button class="btn-gold-sm add-property">+ Add Property</button>
    </div>

    <p>Manage real estate and physical assets.</p>

    <div class="card" style="margin-top:20px;">
        <h3>Total Portfolio Value</h3>
        <h1 id="property-total">$0</h1>
    </div>

    <div id="property-container"
         style="display:grid;grid-template-columns:repeat(auto-fit,minmax(350px,1fr));gap:20px;margin-top:25px;">
    </div>

    <div class="card" style="margin-top:25px;">
        <button class="btn-gold-full download-property-report">
            📄 Download Property Portfolio Report
        </button>
    </div>

</div>
`,


     Tracker: `
    <div class="fade-in">
        <div class="section-header" style="display:flex; justify-content:space-between; align-items:center;">
            <h2>📊 Estate Progress Tracker</h2>
            <div style="text-align:right;">
                <span style="font-size:0.8rem; color:#64748b;">Current Status:</span>
                <span class="tag pending" id="overall-status-tag">Active Administration</span>
            </div>
        </div>

        <div class="card" style="margin-top:20px;">
            <h3>Total Administrative Completion</h3>
            <div class="progress-track" style="height:24px; margin:15px 0; background:#e2e8f0; border-radius:12px; overflow:hidden;">
                <div id="main-progress-bar" class="progress-fill" style="width:42%; height:100%; background:linear-gradient(90deg, #c5a059, #b49354); transition: width 1s ease-in-out;"></div>
            </div>
            <p id="progress-text" style="font-size:0.9rem; color:#64748b;">42% of required estate tasks completed.</p>
        </div>

        <div class="dashboard-grid" style="display:grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap:20px; margin-top:25px;">
            <div class="card" style="padding:20px;">
                <h4>Immediate Tasks</h4>
                <div class="task-checklist" id="tracker-legal-list">
                    <div class="task-item-large" style="display:flex; align-items:center; gap:10px; padding:10px 0; border-bottom:1px solid #f1f5f9;">
                        <input type="checkbox" checked disabled> <span>Death Certificate Verified</span>
                    </div>
                    <div class="task-item-large" style="display:flex; align-items:center; gap:10px; padding:10px 0; border-bottom:1px solid #f1f5f9;">
                        <input type="checkbox" id="task-will"> <span>Locate Original Will</span>
                    </div>
                </div>
            </div>

            <div class="card" style="padding:20px;">
                <h4>Financial Settlement</h4>
                <div class="task-checklist">
                    <div class="task-item-large" style="display:flex; align-items:center; gap:10px; padding:10px 0; border-bottom:1px solid #f1f5f9;">
                        <input type="checkbox" id="task-bank"> <span>Notify Financial Institutions</span>
                    </div>
                    <div class="task-item-large" style="display:flex; align-items:center; gap:10px; padding:10px 0; border-bottom:1px solid #f1f5f9;">
                        <input type="checkbox" id="task-ein"> <span>Apply for Estate EIN</span>
                    </div>
                </div>
            </div>
        </div>

        <div class="vault-section" style="margin-top:30px; padding:25px;">
            <h4>Recent Accomplishments</h4>
            <ul id="milestone-history" style="list-style:none; padding:0; font-size:0.85rem; color:#64748b;">
                <li style="margin-bottom:10px;">✅ Case #8821 opened successfully.</li>
                <li style="margin-bottom:10px;">✅ Lead Executor Jane Doe verified.</li>
            </ul>
        </div>
    </div>`,

    Digital: `
<div class="fade-in">

    <div class="section-header" style="display:flex;justify-content:space-between;align-items:center;">
        <h2>💻 Digital Accounts</h2>
        <button class="btn-gold-sm add-digital">+ Add Account</button>
    </div>

    <p>Manage and close online accounts of the estate.</p>

    <div class="card" style="margin-top:20px;">
        <table style="width:100%; border-collapse:collapse;">
            <thead>
                <tr>
                    <th>Platform</th>
                    <th>Email</th>
                    <th>Status</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody id="digital-list"></tbody>
        </table>
    </div>

    <div class="card" style="margin-top:20px;">
        <button class="btn-gold-full download-digital-report">
            📄 Download Digital Closure Report
        </button>
    </div>

</div>
`,


GovNotify: `
<div class="fade-in">

    <div class="section-header" style="display:flex;justify-content:space-between;align-items:center;">
        <h2>🏛 Government Notifications</h2>
        <button class="btn-gold-sm gov-refresh">🔄 Sync Status</button>
    </div>
    <p>Automated identity protection and benefit reporting.</p>

    <div class="legal-grid">

        <!-- SSA -->
        <div class="card">
            <h3>Social Security Administration</h3>
            <p id="ssa-status">Death benefits must be stopped immediately.</p>

            <div style="margin-top:10px">
                <a href="https://www.ssa.gov/benefits/survivors/" target="_blank">
                    <button class="btn-small">Open SSA Website</button>
                </a>
            </div>

            <button class="btn-small ssa-report" style="margin-top:10px;">
                Report Death to SSA
            </button>
        </div>

        <!-- IRS -->
        <div class="card">
            <h3>Internal Revenue Service</h3>
            <p id="irs-status">Estate EIN + Form 56 required.</p>

            <div style="margin-top:10px">
                <a href="https://www.irs.gov/businesses/small-businesses-self-employed/apply-for-an-employer-identification-number-ein-online" target="_blank">
                    <button class="btn-small">Apply EIN (IRS)</button>
                </a>

                <a href="https://www.irs.gov/forms-pubs/about-form-56" target="_blank">
                    <button class="btn-small">Open Form 56 Info</button>
                </a>
            </div>

            <button class="btn-gold-full irs-generate" style="margin-top:10px;">
                Generate IRS Form 56 PDF
            </button>
        </div>

    </div>

    <div class="card" style="margin-top:25px;">
        <h3>📧 Executor Notification Log</h3>
        <ul id="gov-log">
            <li>System ready to notify agencies.</li>
        </ul>
    </div>

</div>
`,



       // --- STEP A: Update the Template Key ---
// Change "FamilyAccess:" to "Family:" inside your ViewManager.templates
Family: `
    <div class="fade-in">
        <div class="section-header" style="display:flex; justify-content:space-between; align-items:center;">
            <h2>👨‍👩‍👧 Family Access Management</h2>
            <button id="open-invite-modal" class="btn-gold-full">+ Invite Member</button>
        </div>
        <p>Collaborate with co-executors.</p>

        <div class="card" style="margin-top:20px; padding:0; overflow:hidden;">
            <table style="width:100%; border-collapse:collapse; text-align:left;">
                <thead style="background:#f8fafc;">
                    <tr>
                        <th style="padding:15px;">Member</th>
                        <th style="padding:15px;">Access Level</th>
                        <th style="padding:15px;">Activity</th>
                        <th style="padding:15px;">Action</th>
                    </tr>
                </thead>
                <tbody id="family-list">
                    <tr style="border-bottom:1px solid #f1f5f9;">
                        <td style="padding:15px;"><strong>Jane Doe</strong></td>
                        <td><span class="tag verified">Lead Executor</span></td>
                        <td>Online Now</td>
                        <td><span style="color:#94a3b8; font-size:0.8rem;">Owner</span></td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div id="invite-modal" class="modal-overlay hidden">
            <div class="modal-card">
                <form id="invite-form">
                    <input type="hidden" name="access_key" value="8656e5f9-9806-43e0-ac5e-b6f0c15b0d68">
                    <h3>Invite New Member</h3>
                    <div class="input-group">
                        <label>Email Address</label>
                        <input type="email" name="email" id="invite-email" required placeholder="email@example.com">
                    </div>
                    <div class="input-group">
                        <label>Permission Role</label>
                        <select name="role" id="invite-role">
                            <option value="Co-Executor (Full Access)">Co-Executor (Full Access)</option>
                            <option value="Legal Advisor (Docs Only)">Legal Advisor (Docs Only)</option>
                            <option value="Beneficiary (View Only)">Beneficiary (View Only)</option>
                        </select>
                    </div>
                    <button type="submit" id="send-invite" class="btn-gold-full">Send Invitation</button>
                    <button type="button" id="close-modal">Cancel</button>
                </form>
            </div>
        </div>
    </div>`,

    Support: `
<div class="ai-chat-wrapper">

    <div class="ai-header">
        <div class="ai-title">
            🤖 Afterlife AI Assistant
            <div class="ai-status">Voice Enabled • Marcus is Online</div>
        </div>

        <select id="ai-language-select" class="lang-dropdown">
            <option value="en-US">English</option>
            <option value="es-ES">Español</option>
            <option value="hi-IN">हिंदी</option>
            <option value="te-IN">తెలుగు</option>
            <option value="kn-IN">ಕನ್ನಡ</option>
        </select>
    </div>

    <div id="chat-messages" class="chat-body"></div>

    <div class="chat-input-bar">
        <div class="mic-btn">🎤</div>
        <input id="chat-input" placeholder="Ask about the Smith Estate..." />
        <button id="send-msg">➤</button>
    </div>

</div>
`,    LegalTasks: `
<div class="fade-in">

    <div class="section-header" style="display:flex;justify-content:space-between;align-items:center;">
        <h2>⚖️ Legal & Probate Orchestration</h2>
        <button class="btn-gold-full download-report">📄 Download Probate Report</button>
    </div>
    <p>Guided court filings and legal status tracking.</p>

    <div class="card" style="border-left:5px solid #c5a059;margin-top:25px;">
        <h3>Probate Status: Initial Phase</h3>
        <div style="height:8px;background:#e5e7eb;border-radius:10px;margin:15px 0;">
            <div style="width:35%;height:8px;background:#c5a059;border-radius:10px;"></div>
        </div>
        <p>Current Step: Preparing Petition for Probate (Form DE-111)</p>
    </div>

    <div class="card" style="margin-top:25px;">
        <h3>📅 Upcoming Court Deadlines</h3>
        <ul>
            <li>Mar 22 — File Petition</li>
            <li>Apr 03 — Notify Beneficiaries</li>
            <li>May 14 — Court Hearing</li>
        </ul>
    </div>

    <div class="legal-grid">
        <div class="card">
            <h3>📄 Required Court Forms</h3>
            <button class="btn-small autofill">Auto-Fill Petition</button>
            <button class="btn-small preview">Preview Form</button>
            <button class="btn-small generate">Generate Notice</button>
        </div>

        <div class="card">
            <h3>💰 Probate Cost Estimate</h3>
            <p>Total Estimated: $3,255</p>
        </div>
    </div>

    <div class="legal-grid">
        <div class="card">
            <h3>📂 Upload Documents</h3>
            <input type="file" id="legal-upload" multiple>
        </div>

        <div class="card">
            <h3>👪 Beneficiary Notifications</h3>
            <button class="btn-gold-full notify-btn">Send Notifications</button>
        </div>
    </div>

    <div class="legal-grid">
        <div class="card">
            <h3>👨‍⚖️ Assigned Attorney</h3>
            <button class="btn-small message-lawyer">Message Lawyer</button>
            <button class="btn-small schedule-call">Schedule Call</button>
        </div>

        <div class="card" style="border-left:5px solid #ef4444;">
            <h3>⚠ AI Risk Alert</h3>
            <p>You haven't notified all beneficiaries yet.</p>
        </div>
    </div>

</div>
`,
DeathCert: `
<div class="fade-in">

    <div class="section-header">
        <h2>📄 Death Certificate Management</h2>
        <p>Upload and verify official death certificate.</p>
    </div>

    <!-- ================= APPLY / TRACK ================= -->
    <div class="card" style="border-left:5px solid #22c55e;margin-top:25px;">
        <h3>🏛 Apply / Track Official Certificate</h3>
        <p>Use government portals to apply or track certificate.</p>

        <div style="margin-top:15px;display:flex;gap:15px;flex-wrap:wrap;">
            <button class="btn-small civil-portal">
                Civil Registration Portal
            </button>

            <button class="btn-small national-portal">
                National Services Portal
            </button>

            <button class="btn-small state-portal">
                State Portal
            </button>
        </div>
    </div>

    <!-- ================= UPLOAD CERTIFICATE ================= -->
    <div class="card" style="margin-top:25px;">
        <h3>📤 Upload Death Certificate</h3>
        <p>Upload the scanned copy after receiving from government.</p>

        <input type="file" class="death-upload" style="margin-top:10px;">

        <div style="margin-top:20px;">
            <button class="btn-gold-full verify-death">
                Verify & Sync Government Records
            </button>

            <p class="verify-status" style="margin-top:15px;color:#6b7280;"></p>
        </div>
    </div>

    <!-- ================= DOWNLOAD REPORT ================= -->
    <div class="card" style="margin-top:25px;">
        <button class="btn-gold-full download-death-report">
            📄 Download Verification Report
        </button>
    </div>

</div>
`,


            Vault: `
    <div class="fade-in">
        <div class="section-header" style="display:flex; justify-content:space-between; align-items:center;">
            <h2>📁 Secure Document Vault</h2>
            <p>End-to-end encrypted storage for estate records.</p>
        </div>

        <div class="card" id="drop-zone" style="border: 2px dashed #c5a059; background: #fffcf5; text-align:center; padding:40px; margin-bottom:30px; cursor:pointer;">
            <div style="font-size:3rem; margin-bottom:10px;">📤</div>
            <h3>Drag & Drop Files Here</h3>
            <p style="color:#64748b; font-size:0.9rem;">or click to browse from your device (PDF, JPG, PNG)</p>
            <input type="file" id="file-input" hidden multiple>
        </div>

        <div class="dashboard-grid" style="display:grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap:20px;">
            <div class="card" style="padding:20px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px;">
                    <h4 style="margin:0;">Legal Documents</h4>
                    <span class="tag verified">3 Files</span>
                </div>
                <div id="vault-list-legal" class="file-list">
                    <div class="file-item" style="display:flex; justify-content:space-between; padding:10px; background:#f8fafc; border-radius:8px; margin-bottom:8px; font-size:0.85rem;">
                        <span>📜 Last_Will_Testament.pdf</span>
                        <button class="btn-delete-file" style="color:#ef4444; border:none; background:none; cursor:pointer;">×</button>
                    </div>
                </div>
            </div>

            <div class="card" style="padding:20px;">
                <h4 style="margin-bottom:15px;">Identity & Certificates</h4>
                <div id="vault-list-identity" class="file-list">
                    <div class="file-item" style="display:flex; justify-content:space-between; padding:10px; background:#f8fafc; border-radius:8px; margin-bottom:8px; font-size:0.85rem;">
                        <span>🆔 Death_Certificate_Final.pdf</span>
                        <button class="btn-delete-file" style="color:#ef4444; border:none; background:none; cursor:pointer;">×</button>
                    </div>
                </div>
            </div>
        </div>
    </div>`,



        Loans: `
<div class="fade-in">

    <div class="section-header" style="display:flex;justify-content:space-between;align-items:center;">
        <h2>🧾 Loans & Liabilities</h2>
        <button class="btn-gold-sm add-creditor">+ Add Creditor</button>
    </div>

    <p>Manage and settle estate debts.</p>

    <div class="card" style="margin-top:20px;">
        <h3>Total Debt</h3>
        <div style="height:10px;background:#e5e7eb;border-radius:10px;margin:10px 0;">
            <div id="debt-progress" style="height:10px;width:0%;background:#ef4444;border-radius:10px;"></div>
        </div>
        <p id="debt-text"></p>
    </div>

    <div id="creditor-container"
         style="display:grid;grid-template-columns:repeat(auto-fit,minmax(350px,1fr));gap:20px;margin-top:25px;">
    </div>

    <div class="card" style="margin-top:25px;">
        <button class="btn-gold-full download-debt-report">
            📄 Download Debt Report
        </button>
    </div>

</div>
`,
    },

    render(pageId) {
        const viewPort = document.getElementById('view-port');
        if (!viewPort) return;
        viewPort.style.opacity = '0';
        setTimeout(() => {
            viewPort.innerHTML = this.templates[pageId] || `<h2>${pageId}</h2><p>Module encryption in progress.</p>`;
            viewPort.style.opacity = '1';
            this.initDynamicListeners(pageId);
        }, 300);
    },

    initDynamicListeners(pageId) {

    /* =====================================================
   ⚰️ DEATH CERTIFICATE SECTION LOGIC
===================================================== */
if (pageId === "DeathCert") {

    // 🏛 Civil Registration System (Official India Portal)
    const civilBtn = document.querySelector(".civil-portal");
    if (civilBtn) {
        civilBtn.addEventListener("click", () => {
            window.open(
                "https://crsorgi.gov.in/web/index.php/auth/login",
                "_blank"
            );
        });
    }

    // 🌐 National Services Portal (Apply Death Certificate)
    const nationalBtn = document.querySelector(".national-portal");
    if (nationalBtn) {
        nationalBtn.addEventListener("click", () => {
            window.open(
                "https://services.india.gov.in/service/detail/apply-for-death-certificate",
                "_blank"
            );
        });
    }

    // 🏛 State Portal (Generic search page)
    const stateBtn = document.querySelector(".state-portal");
    if (stateBtn) {
        stateBtn.addEventListener("click", () => {
            window.open(
                "https://www.india.gov.in/topics/law-justice/death-certificate",
                "_blank"
            );
        });
    }

}


        // =====================================================
// DASHBOARD — SMART OVERVIEW
// =====================================================
if (pageId === "Dashboard") {

    // Fetch values saved by other modules
    const dcVerified = localStorage.getItem("dc_verified") === "true";

    // Demo values (later you can store dynamically)
    const totalAssets = 420000;
    const openClaims = 3;

    // Update stats
    document.getElementById("dash-assets").innerText = "$" + totalAssets.toLocaleString();
    document.getElementById("dash-claims").innerText = openClaims;
    document.getElementById("dash-gov").innerText = dcVerified ? "Synced" : "Pending";
    document.getElementById("dash-dc").innerText = dcVerified ? "Verified ✓" : "Not Verified";

    // Smart urgent task
    if(dcVerified){
        document.getElementById("urgent-task").innerText = "Notify Beneficiaries";
    }

    // Quick navigation buttons
    document.querySelector(".go-legal")?.addEventListener("click",()=> ViewManager.render("LegalTasks"));
    document.querySelector(".go-vault")?.addEventListener("click",()=> ViewManager.render("Vault"));
    document.querySelector(".go-financial")?.addEventListener("click",()=> ViewManager.render("Financial"));
    document.querySelector(".go-property")?.addEventListener("click",()=> ViewManager.render("Property"));
    document.querySelector(".go-gov")?.addEventListener("click",()=> ViewManager.render("GovNotify"));

}


        if (pageId === 'Tracker') {
    const tasks = ['task-will', 'task-bank', 'task-ein'];
    const progressBar = document.getElementById('main-progress-bar');
    const progressText = document.getElementById('progress-text');
    const history = document.getElementById('milestone-history');

    tasks.forEach(taskId => {
        const checkbox = document.getElementById(taskId);
        if (checkbox) {
            checkbox.addEventListener('change', () => {
                // Calculate new progress
                const checked = document.querySelectorAll('input[type="checkbox"]:checked').length;
                const total = document.querySelectorAll('input[type="checkbox"]').length;
                const percentage = Math.round((checked / total) * 100);

                // Update UI
                progressBar.style.width = percentage + "%";
                progressText.innerText = `${percentage}% of required estate tasks completed.`;

                if (checkbox.checked) {
                    showToast("Task Completed", checkbox.nextElementSibling.innerText);
                    const log = document.createElement('li');
                    log.style = "margin-bottom:10px; animation: fadeInRight 0.5s ease;";
                    log.innerText = `✅ ${checkbox.nextElementSibling.innerText} completed on ${new Date().toLocaleDateString()}.`;
                    history.prepend(log);
                }
            });
        }
    });
}

// =====================================================
// FINANCIAL ACCOUNTS — FULL MODULE
// =====================================================
// ======================================================
// 💰 FINANCIAL ACCOUNTS — PAN LINKED FETCH (AA DEMO)
// ======================================================

// Simulated Account Aggregator Response
const PAN_BANK_DATA = [
    { bank:"HDFC Bank", type:"Savings", acc:"**** 4821", balance:82450 },
    { bank:"ICICI Bank", type:"Current", acc:"**** 9912", balance:21400 },
    { bank:"SBI Bank",   type:"Savings", acc:"**** 1022", balance:38650 }
];

// Load accounts when page opens
document.addEventListener("DOMContentLoaded", loadPANLinkedAccounts);

function loadPANLinkedAccounts(){

    const container = document.getElementById("financial-accounts-list");
    const totalBox  = document.getElementById("total-assets");
    const statusBox = document.getElementById("fetch-status");

    if(!container || !totalBox) return;

    // Already fetched previously
    if(localStorage.getItem("pan_accounts_loaded")){
        const saved = JSON.parse(localStorage.getItem("bank_accounts"));
        renderAccounts(saved);
        statusBox.innerHTML = "Accounts synced ✔";
        return;
    }

    // Fake loading animation
    statusBox.innerHTML = "Fetching accounts linked to PAN...";
    totalBox.innerHTML = "...";

    setTimeout(()=>{
        localStorage.setItem("bank_accounts", JSON.stringify(PAN_BANK_DATA));
        localStorage.setItem("pan_accounts_loaded", "yes");

        renderAccounts(PAN_BANK_DATA);
        statusBox.innerHTML = "Accounts synced ✔";
    },2000);
}

// Render accounts UI
function renderAccounts(accounts){

    const container = document.getElementById("financial-accounts-list");
    const totalBox  = document.getElementById("total-assets");

    container.innerHTML = "";
    let total = 0;

    accounts.forEach(acc=>{
        total += acc.balance;

        const row = document.createElement("div");
        row.className = "account-row";
        row.style.display = "flex";
        row.style.justifyContent = "space-between";
        row.style.padding = "12px";
        row.style.borderBottom = "1px solid #eee";

        row.innerHTML = `
            <div>
                <strong>${acc.bank}</strong><br>
                ${acc.type} • ${acc.acc}
            </div>
            <div><strong>$${acc.balance.toLocaleString()}</strong></div>
        `;

        container.appendChild(row);
    });

    totalBox.innerHTML = "$" + total.toLocaleString();
}

// ======================================================
// ➕ ADD NEW ACCOUNT
// ======================================================
document.addEventListener("click", function(e){

    if(e.target.classList.contains("add-account-btn")){
        const bank = prompt("Enter Bank Name");
        const balance = prompt("Enter Balance Amount");

        if(!bank || !balance) return;

        const accounts = JSON.parse(localStorage.getItem("bank_accounts")) || [];

        accounts.push({
            bank: bank,
            type: "Savings",
            acc: "**** " + Math.floor(Math.random()*9999),
            balance: Number(balance)
        });

        localStorage.setItem("bank_accounts", JSON.stringify(accounts));
        renderAccounts(accounts);
    }

});

// ======================================================
// 📄 DOWNLOAD FINANCIAL REPORT
// ======================================================
document.addEventListener("click", function(e){

    if(e.target.classList.contains("download-financial-report")){

        const accounts = JSON.parse(localStorage.getItem("bank_accounts")) || [];

        let report = "AFTERLIFE CLOUD — FINANCIAL REPORT\n\n";
        let total = 0;

        accounts.forEach(acc=>{
            report += `${acc.bank} (${acc.type}) ${acc.acc} : $${acc.balance}\n`;
            total += acc.balance;
        });

        report += "\nTotal Assets: $" + total;

        const blob = new Blob([report], {type:"text/plain"});
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "Financial_Report.txt";
        link.click();
    }

});


// =====================================================
// DEATH CERTIFICATE — FULL MODULE
// =====================================================
if (pageId === "DeathCert") {

    const verifyBtn = document.getElementById("verify-dc");
    const statusText = document.getElementById("dc-status");
    const uploadInput = document.getElementById("dc-upload");

    const ACCESS_KEY = "YOUR_WEB3FORMS_KEY";
    const GOV_EMAIL = "YOUR_EMAIL@gmail.com";

    // VERIFY CERTIFICATE
    verifyBtn?.addEventListener("click", async ()=>{

        if(uploadInput.files.length === 0){
            alert("Please upload certificate first");
            return;
        }

        verifyBtn.innerText="Verifying...";
        verifyBtn.disabled=true;

        // simulate gov verification
        setTimeout(async ()=>{

            localStorage.setItem("dc_verified","true");

            statusText.innerText="Government records synced successfully.";
            verifyBtn.innerText="Verified ✓";

            // SEND REAL EMAIL TO GOV (DEMO)
            await fetch("https://api.web3forms.com/submit",{
                method:"POST",
                headers:{ "Content-Type":"application/json" },
                body:JSON.stringify({
                    access_key: ACCESS_KEY,
                    subject:"Death Certificate Verification",
                    from_name:"Afterlife Cloud",
                    to: GOV_EMAIL,
                    message:"Death certificate verified and uploaded to estate system."
                })
            });

            alert("Certificate verified & government notified!");

        },2000);
    });

    // DOWNLOAD VERIFICATION REPORT
    document.querySelector(".download-dc-report")?.addEventListener("click", ()=>{
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        doc.setFontSize(22);
        doc.text("Death Certificate Verification",20,20);

        doc.setFontSize(14);
        doc.text("Status: VERIFIED",20,50);
        doc.text("Case ID: #8821",20,70);
        doc.text("Verified By: Afterlife Cloud",20,90);
        doc.text("Date: "+new Date().toLocaleDateString(),20,110);

        doc.save("Death_Certificate_Verification.pdf");
    });

}


// =====================================================
// PROPERTY & ASSETS — FULL MODULE
// =====================================================
if (pageId === "Property") {

    const container = document.getElementById("property-container");
    const totalValueUI = document.getElementById("property-total");

    let properties = JSON.parse(localStorage.getItem("estate_properties") || "[]");

    function save(){
        localStorage.setItem("estate_properties", JSON.stringify(properties));
    }

    function updateTotal(){
        const total = properties.reduce((a,b)=>a+Number(b.value),0);
        totalValueUI.innerText = "$"+total.toLocaleString();
    }

    function render(){
        container.innerHTML="";

        properties.forEach((p,index)=>{
            const card=document.createElement("div");
            card.className="card";
            card.style.borderLeft="5px solid #c5a059";

            card.innerHTML=`
                <h3>${p.name}</h3>
                <h2>$${Number(p.value).toLocaleString()}</h2>
                <p>Status: <strong>${p.status}</strong></p>
                <p>Rental Income: $${p.rent}/mo</p>
                <p>Assigned Beneficiary: ${p.beneficiary}</p>

                <button class="btn-small ai-value" data-id="${index}">
                    AI Revalue
                </button>

                <button class="btn-small upload-doc" data-id="${index}">
                    Upload Documents
                </button>

                <button class="btn-small delete-property" data-id="${index}">
                    Delete
                </button>
            `;
            container.appendChild(card);
        });

        updateTotal();
    }

    render();

    // ADD PROPERTY
    document.querySelector(".add-property")?.addEventListener("click",()=>{
        const name = prompt("Property name?");
        const value = prompt("Estimated value?");
        const rent = prompt("Monthly rental income?");
        const beneficiary = prompt("Assigned beneficiary?");

        if(!name || !value) return;

        properties.push({
            name,
            value,
            rent: rent || 0,
            beneficiary: beneficiary || "Not assigned",
            status:"In Probate"
        });

        save(); render();
    });

    // DELETE PROPERTY
    container.addEventListener("click", e=>{
        if(e.target.classList.contains("delete-property")){
            properties.splice(e.target.dataset.id,1);
            save(); render();
        }
    });

    // AI PROPERTY REVALUATION
    container.addEventListener("click", e=>{
        if(!e.target.classList.contains("ai-value")) return;

        const id=e.target.dataset.id;
        const property=properties[id];

        const newValue=Math.round(property.value * (1.05 + Math.random()*0.1));
        property.value=newValue;

        alert("AI Market Valuation Updated!");
        save(); render();
    });

    // DOCUMENT UPLOAD SIMULATION
    container.addEventListener("click", e=>{
        if(e.target.classList.contains("upload-doc")){
            alert("Property documents uploaded securely.");
        }
    });

    // DOWNLOAD PROPERTY REPORT PDF
    document.querySelector(".download-property-report")?.addEventListener("click", ()=>{
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        doc.setFontSize(20);
        doc.text("Estate Property Portfolio",20,20);

        let y=50;
        properties.forEach(p=>{
            doc.text(`${p.name} — $${p.value} — ${p.beneficiary}`,20,y);
            y+=15;
        });

        doc.save("Property_Portfolio.pdf");
    });
}


// =====================================================
// LOANS & LIABILITIES — FULL MODULE
// =====================================================
if (pageId === "Loans") {
    const ACCESS_KEY = "YOUR_WEB3FORMS_ACCESS_KEY";
    const EMAIL = "keshavkokre30@email.com";

    const container = document.getElementById("creditor-container");
    const progressBar = document.getElementById("debt-progress");
    const progressText = document.getElementById("debt-text");

    let creditors = JSON.parse(localStorage.getItem("estate_creditors") || "[]");

    function save(){
        localStorage.setItem("estate_creditors", JSON.stringify(creditors));
    }

    function updateProgress(){
        const total = creditors.reduce((a,b)=>a+Number(b.amount),0);
        const settled = creditors
            .filter(c=>c.status==="Settled")
            .reduce((a,b)=>a+Number(b.amount),0);

        const percent = total ? Math.round((settled/total)*100) : 0;

        progressBar.style.width = percent+"%";
        progressText.innerText = `$${settled} settled of $${total}`;
    }

    function render(){
        container.innerHTML="";

        creditors.forEach((c,index)=>{
            const card=document.createElement("div");
            card.className="card";
            card.style.borderLeft="5px solid #ef4444";

            card.innerHTML=`
                <h3>${c.name}</h3>
                <h2>$${c.amount}</h2>
                <p>Status: <strong>${c.status}</strong></p>

                <button class="btn-small offer-settlement" data-id="${index}">
                    Offer Settlement
                </button>

                <button class="btn-small mark-paid" data-id="${index}">
                    Mark Paid
                </button>

                <button class="btn-small delete-creditor" data-id="${index}">
                    Delete
                </button>
            `;
            container.appendChild(card);
        });

        updateProgress();
    }

    render();

    // ADD CREDITOR
    document.querySelector(".add-creditor")?.addEventListener("click",()=>{
        const name = prompt("Creditor name?");
        const amount = prompt("Amount owed?");
        if(!name || !amount) return;

        creditors.push({
            name,
            amount,
            status:"Unsettled"
        });

        save(); render();
    });

    // DELETE
    container.addEventListener("click", e=>{
        if(e.target.classList.contains("delete-creditor")){
            creditors.splice(e.target.dataset.id,1);
            save(); render();
        }
    });

    // MARK PAID
    container.addEventListener("click", e=>{
        if(e.target.classList.contains("mark-paid")){
            creditors[e.target.dataset.id].status="Settled";
            save(); render();
        }
    });

    // OFFER SETTLEMENT (REAL EMAIL)
    container.addEventListener("click", async e=>{
        if(!e.target.classList.contains("offer-settlement")) return;

        const id=e.target.dataset.id;
        const creditor=creditors[id];

        const offer=Math.round(creditor.amount*0.6); // AI 60% settlement

        await fetch("https://api.web3forms.com/submit", {
            method:"POST",
            headers:{ "Content-Type":"application/json" },
            body: JSON.stringify({
                access_key: ACCESS_KEY,
                subject:"Debt Settlement Offer",
                to: EMAIL,
                message: `
Estate Debt Settlement Proposal

Creditor: ${creditor.name}
Amount Owed: $${creditor.amount}
Settlement Offer: $${offer}

Please confirm acceptance.
                `
            })
        });

        alert("Settlement offer emailed successfully.");
    });

    // DOWNLOAD DEBT REPORT PDF
    document.querySelector(".download-debt-report")?.addEventListener("click", ()=>{
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        doc.setFontSize(20);
        doc.text("Estate Debt Report",20,20);

        let y=50;
        creditors.forEach(c=>{
            doc.text(`${c.name} — $${c.amount} — ${c.status}`,20,y);
            y+=15;
        });

        doc.save("Debt_Report.pdf");
    });
}



        // Add this inside ViewManager.initDynamicListeners(pageId)
       // Inside ViewManager.initDynamicListeners(pageId)
if (pageId === 'Family') {
    const inviteBtn = document.getElementById('open-invite-modal');
    const modal = document.getElementById('invite-modal');
    const closeBtn = document.getElementById('close-modal');
    const inviteForm = document.getElementById('invite-form');
    const familyList = document.getElementById('family-list');

    if (inviteBtn) inviteBtn.onclick = () => modal.classList.remove('hidden');
    if (closeBtn) closeBtn.onclick = () => modal.classList.add('hidden');

    if (inviteForm) {
        inviteForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const submitBtn = document.getElementById('send-invite');
            submitBtn.innerText = "Sending...";
            submitBtn.disabled = true;

            const formData = new FormData(inviteForm);
            const object = Object.fromEntries(formData);

            try {
                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                    body: JSON.stringify(object)
                });

                const result = await response.json();
                if (result.success) {
                    showToast("Invitation Sent", `Real email delivered to ${object.email}`);
                    
                    const newRow = document.createElement('tr');
                    newRow.style = "border-bottom:1px solid #f1f5f9; background:#fffcf5;";
                    newRow.innerHTML = `
                        <td style='padding:15px;'><strong>${object.email}</strong></td>
                        <td><span class='tag pending'>${object.role}</span></td>
                        <td>Invite Sent</td>
                        <td><button class="btn-delete-member" style="color:#ef4444; border:none; background:none; cursor:pointer;">Delete</button></td>
                    `;
                    familyList.appendChild(newRow);
                    
                    modal.classList.add('hidden');
                    inviteForm.reset();
                }
            } catch (error) {
                showToast("Error", "Network error. Could not send email.");
            } finally {
                submitBtn.innerText = "Send Invitation";
                submitBtn.disabled = false;
            }
        });
    }

    if (familyList) {
        familyList.addEventListener('click', (e) => {
            if (e.target.classList.contains('btn-delete-member')) {
                const row = e.target.closest('tr');
                const email = row.querySelector('strong').innerText;
                if (confirm(`Remove ${email} access?`)) {
    row.style.opacity = '0'; // Starts the CSS transition
    setTimeout(() => {
        row.remove();
        showToast("Removed", `${email} access revoked.`);
    }, 300); // Wait for the fade-out before deleting from DOM
}
            }
        });
    }
}

// =====================================================
// INSURANCE CLAIMS — FULL MODULE
// =====================================================
if (pageId === "Insurance") {

    const ACCESS_KEY = "8656e5f9-9806-43e0-ac5e-b6f0c15b0d68";
    const EMAIL = "keshavkokre30@email.com";

    const container = document.getElementById("policy-container");

    let policies = JSON.parse(localStorage.getItem("insurance_policies") || "[]");

    function save(){
        localStorage.setItem("insurance_policies", JSON.stringify(policies));
    }

    function renderPolicies(){
        container.innerHTML = "";

        policies.forEach((p, index)=>{
            const card = document.createElement("div");
            card.className="card";
            card.style.borderLeft="5px solid #c5a059";

            card.innerHTML = `
                <h3>${p.company}</h3>
                <h2>$${p.amount}</h2>
                <p>Status: <strong>${p.status}</strong></p>

                <input type="file" class="claim-upload" data-id="${index}">
                <br><br>

                <button class="btn-small send-claim" data-id="${index}">
                    Submit Claim
                </button>

                <button class="btn-small delete-policy" data-id="${index}">
                    Delete Policy
                </button>
            `;
            container.appendChild(card);
        });
    }

    renderPolicies();

    // ADD POLICY
    document.querySelector(".add-policy")?.addEventListener("click", ()=>{
        const company = prompt("Insurance Company?");
        const amount = prompt("Policy Amount?");
        if(!company || !amount) return;

        policies.push({
            company,
            amount,
            status:"Not Submitted"
        });

        save();
        renderPolicies();
    });

    // DELETE POLICY
    container.addEventListener("click", e=>{
        if(e.target.classList.contains("delete-policy")){
            policies.splice(e.target.dataset.id,1);
            save();
            renderPolicies();
        }
    });

    // SUBMIT CLAIM (REAL EMAIL)
    container.addEventListener("click", async e=>{
        if(!e.target.classList.contains("send-claim")) return;

        const id = e.target.dataset.id;
        const policy = policies[id];

        policy.status = "Submitted";
        renderPolicies();

        await fetch("https://api.web3forms.com/submit", {
            method:"POST",
            headers:{ "Content-Type":"application/json" },
            body: JSON.stringify({
                access_key: ACCESS_KEY,
                subject: "Insurance Claim Submission",
                to: EMAIL,
                message: `
Insurance Claim Filed

Company: ${policy.company}
Amount: $${policy.amount}

Executor requests claim processing.
                `
            })
        });

        // Simulate payout progress
        setTimeout(()=>{
            policy.status="In Review";
            save(); renderPolicies();
        },2000);

        setTimeout(()=>{
            policy.status="Payout Approved ✔";
            save(); renderPolicies();
        },5000);
    });

    // DOWNLOAD REPORT PDF
    document.querySelector(".download-insurance-report")?.addEventListener("click", ()=>{
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        doc.setFontSize(20);
        doc.text("Insurance Claims Report",20,20);

        let y=50;
        policies.forEach(p=>{
            doc.text(`${p.company} — $${p.amount} — ${p.status}`,20,y);
            y+=15;
        });

        doc.save("Insurance_Report.pdf");
    });
}



if (pageId === 'Vault') {
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');
    const legalList = document.getElementById('vault-list-legal');

    // 1. Trigger hidden file input
    if (dropZone) {
        dropZone.onclick = () => fileInput.click();
        
        // Drag-and-drop visual effects
        dropZone.ondragover = (e) => { e.preventDefault(); dropZone.style.background = "#f1e6d0"; };
        dropZone.ondragleave = () => { dropZone.style.background = "#fffcf5"; };
        
        dropZone.ondrop = (e) => {
            e.preventDefault();
            handleFiles(e.dataTransfer.files);
        };
    }

    if (fileInput) {
        fileInput.onchange = (e) => handleFiles(e.target.files);
    }

    function handleFiles(files) {
        Array.from(files).forEach(file => {
            showToast("Encrypting...", `Securing ${file.name}`);
            
            // Simulate upload delay for premium feel
            setTimeout(() => {
                const item = document.createElement('div');
                item.className = "file-item fade-in";
                item.style = "display:flex; justify-content:space-between; padding:10px; background:#fffcf5; border:1px solid #c5a059; border-radius:8px; margin-bottom:8px; font-size:0.85rem;";
                item.innerHTML = `
                    <span>📄 ${file.name}</span>
                    <button class="btn-delete-file" style="color:#ef4444; border:none; background:none; cursor:pointer;">×</button>
                `;
                legalList.prepend(item);
                showToast("Vault Secured", "File encrypted and stored.");
            }, 1500);
        });
    }

    // 2. File Delete Logic (Event Delegation)
    document.querySelector('.main-content').addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-delete-file')) {
            const item = e.target.closest('.file-item');
            if (confirm("Permanently delete this document from the secure vault?")) {
                item.style.opacity = '0';
                setTimeout(() => item.remove(), 300);
            }
        }
    });
}

// =====================================================
// SUPPORT CHAT + VOICE ASSISTANT (FINAL WORKING)
// =====================================================
if (pageId === "Support") {
// Fix speech voices loading delay (Chrome bug)
speechSynthesis.onvoiceschanged = () => {};

    let currentLang = "en-US";

    const langSelect = document.getElementById("ai-language-select");
    const sendBtn = document.getElementById("send-msg");
    const input = document.getElementById("chat-input");
    const msgBox = document.getElementById("chat-messages");
    const micBtn = document.querySelector(".mic-btn");

    // 🌍 Multilingual replies
    const TEXT = {
        "en-US":{
            welcome:["Hello Jane! I'm your AI assistant.","You have 3 pending bank closures."],
            default:"I'll notify the legal team.",
            yes:"Great! This speeds up the process."
        },
        "hi-IN":{
            welcome:["नमस्ते जेन! मैं आपका AI सहायक हूँ।","3 बैंक क्लोजर बाकी हैं।"],
            default:"मैं कानूनी टीम को सूचित कर रहा हूँ।",
            yes:"बहुत बढ़िया! प्रक्रिया तेज होगी।"
        },
        "es-ES":{
            welcome:["Hola Jane, soy tu asistente AI.","Tienes 3 cierres bancarios pendientes."],
            default:"Avisaré al equipo legal.",
            yes:"Excelente! El proceso será más rápido."
        },
        "te-IN":{
            welcome:["హలో జేన్! నేను మీ AI సహాయకుడు.","3 బ్యాంక్ క్లోజర్లు పెండింగ్‌లో ఉన్నాయి."],
            default:"నేను లీగల్ టీంకు తెలియజేస్తున్నాను.",
            yes:"చాలా బాగుంది! ప్రక్రియ వేగంగా జరుగుతుంది."
        },
        "kn-IN":{
            welcome:["ಹಲೋ ಜೇನ್! ನಾನು ನಿಮ್ಮ AI ಸಹಾಯಕನು.","3 ಬ್ಯಾಂಕ್ ಕ್ಲೋಸರ್ ಬಾಕಿ ಇದೆ."],
            default:"ನಾನು ಕಾನೂನು ತಂಡಕ್ಕೆ ತಿಳಿಸುತ್ತಿದ್ದೇನೆ.",
            yes:"ಅದ್ಭುತ! ಪ್ರಕ್ರಿಯೆ ವೇಗವಾಗುತ್ತದೆ."
        }
    };

    // 💬 Add chat bubble
    function addMessage(text,type){
        const div=document.createElement("div");
        div.style= type==="user"
            ? "background:#0f172a;color:white;padding:12px;border-radius:12px;margin-bottom:15px;margin-left:auto;max-width:75%;"
            : "background:white;padding:12px;border-radius:12px;margin-bottom:15px;max-width:75%;";
        div.innerHTML=`<p>${text}</p>`;
        msgBox.appendChild(div);
        msgBox.scrollTop=msgBox.scrollHeight;
    }

    // 🔊 AI voice reply
    function speakResponse(text) {
    if (!window.speechSynthesis) return;

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);
    speech.rate = 1;
    speech.pitch = 1.1;

    // get available voices
    const voices = speechSynthesis.getVoices();

    // try to find matching voice
    const voice = voices.find(v => v.lang === currentLang);

    // fallback if voice not available
    speech.voice = voice || voices.find(v => v.lang.includes("en"));

    speechSynthesis.speak(speech);
}


    // 👋 Load welcome messages
    function loadWelcome(){
        msgBox.innerHTML="";
        TEXT[currentLang].welcome.forEach(msg=>addMessage(msg,"bot"));
        speakResponse(TEXT[currentLang].welcome[0]);
    }
    loadWelcome();

    // 🌍 Language change
   langSelect.addEventListener("change", (e) => {
    currentLang = e.target.value;

    // Clear chat and reload welcome in new language
    msgBox.innerHTML = "";
    loadWelcome();

    // Speak confirmation in selected language
    const confirmMsg = {
        "en-US":"Language changed",
        "es-ES":"Idioma cambiado",
        "hi-IN":"भाषा बदल गई",
        "te-IN":"భాష మార్చబడింది",
        "kn-IN":"ಭಾಷೆ ಬದಲಾಯಿತು"
    };

    speakResponse(confirmMsg[currentLang] || "Language changed");
});


    // 🤖 Typing indicator
    function showTyping(){
        const t=document.createElement("div");
        t.id="typing";
        t.innerHTML="AI is typing...";
        msgBox.appendChild(t);
    }
    function removeTyping(){ document.getElementById("typing")?.remove(); }

    // 💬 Send message
    function handleSend(){
    const text = input.value.trim();
    if(!text) return;

    addMessage(text,"user");
    input.value="";
    showTyping();

    setTimeout(()=>{
        removeTyping();

        // Always reply in selected language
        let reply = TEXT[currentLang].default;

        // Simple smart replies based on keywords
        const lower = text.toLowerCase();

        if(
            lower.includes("hello") ||
            lower.includes("hi") ||
            lower.includes("ನಮಸ್ಕಾರ") ||
            lower.includes("హలో") ||
            lower.includes("नमस्ते")
        ){
            reply = TEXT[currentLang].welcome[0];
        }

        addMessage(reply,"bot");
        speakResponse(reply);

    },1000);
}

    // 🎤 MIC VOICE INPUT
    const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(SpeechRecognition && micBtn){
        const recognition=new SpeechRecognition();
        recognition.continuous=false;

        micBtn.addEventListener("click",()=>{
            micBtn.innerHTML="🎙️";
            recognition.lang=currentLang;
            recognition.start();
        });

        recognition.onresult=(e)=>{
            input.value=e.results[0][0].transcript;
            handleSend();
            micBtn.innerHTML="🎤";
        };

        recognition.onerror=()=> micBtn.innerHTML="🎤";
    }
}


// =====================================================
// DIGITAL ACCOUNTS — FULL MODULE
// =====================================================
if (pageId === "Digital") {

    const ACCESS_KEY = "8656e5f9-9806-43e0-ac5e-b6f0c15b0d68";   // your web3forms access key
    const EMAIL = "keshavkokre30@email.com";

    const table = document.getElementById("digital-list");

    // load saved accounts
    let accounts = JSON.parse(localStorage.getItem("digital_accounts") || "[]");

    function save(){
        localStorage.setItem("digital_accounts", JSON.stringify(accounts));
    }

    function renderAccounts(){
        table.innerHTML = "";

        accounts.forEach((acc, index) => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${acc.platform}</td>
                <td>${acc.email}</td>
                <td>${acc.status}</td>
                <td>
                    <button class="btn-small close-acc" data-id="${index}">
                        Close Account
                    </button>
                    <button class="btn-small delete-acc" data-id="${index}">
                        Delete
                    </button>
                </td>
            `;
            table.appendChild(tr);
        });
    }

    renderAccounts();

    // ADD ACCOUNT
    document.querySelector(".add-digital")?.addEventListener("click", () => {
        const platform = prompt("Platform name?");
        const email = prompt("Account email?");
        if(!platform || !email) return;

        accounts.push({
            platform,
            email,
            status:"Active"
        });

        save();
        renderAccounts();
    });

    // DELETE ACCOUNT
    table.addEventListener("click", (e) => {
        if(e.target.classList.contains("delete-acc")){
            const id = e.target.dataset.id;
            accounts.splice(id,1);
            save();
            renderAccounts();
        }
    });

    // CLOSE ACCOUNT (REAL EMAIL)
    table.addEventListener("click", async (e) => {
        if(!e.target.classList.contains("close-acc")) return;

        const id = e.target.dataset.id;
        const acc = accounts[id];

        acc.status = "Closure Requested";
        renderAccounts();

        await fetch("https://api.web3forms.com/submit", {
            method:"POST",
            headers:{ "Content-Type":"application/json" },
            body: JSON.stringify({
                access_key: ACCESS_KEY,
                subject: "Digital Account Closure Request",
                to: EMAIL,
                message: `
Account Closure Request Sent

Platform: ${acc.platform}
Email: ${acc.email}

The executor requests closure of this account.
                `
            })
        });

        setTimeout(()=>{
            acc.status = "Closed ✔";
            save();
            renderAccounts();
        },2000);
    });

    // DOWNLOAD REPORT PDF
    document.querySelector(".download-digital-report")?.addEventListener("click", () => {

        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        doc.setFontSize(20);
        doc.text("Digital Accounts Closure Report",20,20);

        let y = 50;
        accounts.forEach(acc=>{
            doc.text(`${acc.platform} — ${acc.email} — ${acc.status}`,20,y);
            y+=15;
        });

        doc.save("Digital_Accounts_Report.pdf");
    });
}



// =====================================================
// GOVERNMENT NOTIFICATIONS — FULL REAL MODULE
// =====================================================
if (pageId === "GovNotify") {

    const ACCESS_KEY = "8656e5f9-9806-43e0-ac5e-b6f0c15b0d68";   // your web3forms key
    const EMAIL = "keshavkokre30@email.com";                   // executor email

    const logBox = document.getElementById("gov-log");
    const ssaStatus = document.getElementById("ssa-status");
    const irsStatus = document.getElementById("irs-status");

    // restore saved progress
    if(localStorage.getItem("ssa_reported"))
        ssaStatus.innerText = "Death Reported to SSA ✔";

    if(localStorage.getItem("irs_generated"))
        irsStatus.innerText = "IRS Form Generated ✔";

    function addLog(text){
        const li = document.createElement("li");
        li.innerText = "• " + text;
        logBox.prepend(li);
    }

    // ================= SSA REPORT =================
    document.querySelector(".ssa-report")?.addEventListener("click", async () => {

        ssaStatus.innerText = "Connecting to SSA systems...";
        addLog("Secure connection established with SSA.");

        setTimeout(async () => {

            localStorage.setItem("ssa_reported","true");
            ssaStatus.innerText = "Death Reported to SSA ✔";
            addLog("SSA successfully notified.");

            // send real email
            await fetch("https://api.web3forms.com/submit", {
                method:"POST",
                headers:{ "Content-Type":"application/json" },
                body: JSON.stringify({
                    access_key: ACCESS_KEY,
                    subject: "SSA Notification Completed",
                    to: EMAIL,
                    message: "SSA has been notified. Survivor benefits process started."
                })
            });

        },1500);
    });

    // ================= IRS PDF GENERATOR =================
    document.querySelector(".irs-generate")?.addEventListener("click", async () => {

        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        doc.setFontSize(20);
        doc.text("IRS FORM 56", 20, 20);
        doc.setFontSize(12);

        doc.text("Notice Concerning Fiduciary Relationship",20,40);
        doc.text("Estate Executor: Jane Doe",20,70);
        doc.text("Case ID: #8821",20,85);
        doc.text("Generated: "+new Date().toLocaleDateString(),20,100);

        doc.text("This form notifies the IRS of estate administration.",20,130);
        doc.save("IRS_Form_56.pdf");

        localStorage.setItem("irs_generated","true");
        irsStatus.innerText = "IRS Form Generated ✔";
        addLog("IRS Form 56 generated and downloaded.");

        // send email confirmation
        await fetch("https://api.web3forms.com/submit", {
            method:"POST",
            headers:{ "Content-Type":"application/json" },
            body: JSON.stringify({
                access_key: ACCESS_KEY,
                subject: "IRS Form Generated",
                to: EMAIL,
                message: "IRS Form 56 has been generated and downloaded."
            })
        });
    });

    // ================= REFRESH =================
    document.querySelector(".gov-refresh")?.addEventListener("click",()=>{
        location.reload();
    });
}



// =====================================================
// ⚖️ LEGAL PAGE LOGIC — FINAL FIXED VERSION
// =====================================================
if (pageId === "LegalTasks") {

    // Wait until template fully injected (SPA fix)
    setTimeout(()=>{

        console.log("Legal module loaded");

        // 📄 Download Probate Report
        // ================= DOWNLOAD REAL PDF REPORT =================
document.querySelector(".download-report")?.addEventListener("click", () => {

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // ===== HEADER =====
    doc.setFontSize(22);
    doc.setTextColor(40,40,40);
    doc.text("Afterlife Cloud", 20, 20);

    doc.setFontSize(16);
    doc.text("Estate Probate Report", 20, 35);

    // Line
    doc.setDrawColor(200,160,80);
    doc.setLineWidth(2);
    doc.line(20, 40, 190, 40);

    // ===== CASE INFO =====
    doc.setFontSize(12);
    doc.text("Case ID: #8821", 20, 55);
    doc.text("Executor: Jane Doe", 20, 65);
    doc.text("Generated: " + new Date().toLocaleDateString(), 20, 75);

    // ===== STATUS =====
    doc.setFontSize(16);
    doc.text("Probate Status", 20, 95);

    doc.setFontSize(12);
    doc.text("• Current Phase: Initial Probate Filing", 20, 110);
    doc.text("• Petition Form DE-111: In Progress", 20, 120);
    doc.text("• Beneficiary Notification: Pending", 20, 130);

    // ===== DEADLINES =====
    doc.setFontSize(16);
    doc.text("Upcoming Deadlines", 20, 155);

    doc.setFontSize(12);
    doc.text("• Mar 22 – File Petition", 20, 170);
    doc.text("• Apr 03 – Notify Beneficiaries", 20, 180);
    doc.text("• May 14 – Court Hearing", 20, 190);

    // ===== COST ESTIMATE =====
    doc.setFontSize(16);
    doc.text("Cost Estimate", 20, 215);

    doc.setFontSize(12);
    doc.text("Court Fees: $435", 20, 230);
    doc.text("Attorney Fees: $2,500", 20, 240);
    doc.text("Admin Costs: $320", 20, 250);

    doc.setFontSize(14);
    doc.text("Total Estimated Cost: $3,255", 20, 265);

    // ===== FOOTER =====
    doc.setFontSize(10);
    doc.setTextColor(120);
    doc.text("Generated by Afterlife Cloud Legal AI", 20, 285);

    // SAVE FILE
    doc.save("Afterlife_Probate_Report.pdf");
});


        // ✨ Auto fill petition
        const autofillBtn = document.querySelector(".autofill");
        if(autofillBtn){
            autofillBtn.addEventListener("click", ()=>{
                alert("AI is auto-filling Petition DE-111 using estate data.");
            });
        }

        // 👁 Preview form
        const previewBtn = document.querySelector(".preview");
        if(previewBtn){
            previewBtn.addEventListener("click", ()=>{
                alert("Opening secure PDF preview.");
            });
        }

        // ⚙ Generate notice
        const generateBtn = document.querySelector(".generate");
        if(generateBtn){
            generateBtn.addEventListener("click", ()=>{
                alert("Form DE-121 Notice generated successfully.");
            });
        }


        // =====================================================
// 📧 SEND REAL BENEFICIARY EMAIL NOTIFICATIONS (WEB3FORMS)
// =====================================================

const notifyBtn = document.querySelector(".notify-btn");

if (notifyBtn) {
    notifyBtn.addEventListener("click", async () => {

        notifyBtn.innerText = "Sending...";
        notifyBtn.disabled = true;

        // 👉 YOUR WEB3FORMS ACCESS KEY
        const ACCESS_KEY = "8656e5f9-9806-43e0-ac5e-b6f0c15b0d68";

        // 👨‍👩‍👧 Beneficiaries emails
        const beneficiaries = [
            "beneficiary1@gmail.com",
            "beneficiary2@gmail.com",
            "beneficiary3@gmail.com"
        ];

        // 📩 Email content (auto generated)
        const messageBody = `
Estate Case Notification

Case ID: #8821
Executor: Jane Doe

You are listed as a beneficiary in an estate currently in probate.

Next Step:
• Probate petition is being filed
• Court hearing scheduled soon

You will receive updates as the process continues.

– Afterlife Cloud Legal Team
        `;

        try {

            for (let email of beneficiaries) {

                await fetch("https://api.web3forms.com/submit", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
    access_key: ACCESS_KEY,
    subject: "Estate Probate Notification",
    from_name: "Afterlife Cloud",
    to: email,   // ⭐ THIS IS THE REAL RECEIVER EMAIL
    message: messageBody
})

                });

            }

            notifyBtn.innerText = "Notifications Sent ✅";
            alert("Real emails sent to all beneficiaries!");

        } catch (err) {
            notifyBtn.innerText = "Send Notifications";
            notifyBtn.disabled = false;
            alert("Failed to send emails. Check internet.");
        }
    });
}

        
// =====================================================
// 👨‍⚖️ AUTO MESSAGE LAWYER (WHATSAPP + SMS)
// =====================================================

// 👉 PUT YOUR LAWYER NUMBER HERE (country code, no +)
const LAWYER_PHONE = "918618571512";

const lawyerBtn = document.querySelector(".message-lawyer");

if (lawyerBtn) {
    lawyerBtn.addEventListener("click", () => {

        // 📄 Auto generated case message
        const autoMessage =
`Hello 👋

This is Jane Doe from Afterlife Cloud.

Case ID: #8821
Request: Need legal assistance for probate filing.

Please contact me when available.`;

        // Ask user preferred method
        const choice = confirm(
            "Send message via WhatsApp?\n\nPress OK for WhatsApp\nPress Cancel for SMS"
        );

        if (choice) {
            // 💬 Open WhatsApp with prefilled message
            window.open(
                `https://wa.me/${LAWYER_PHONE}?text=${encodeURIComponent(autoMessage)}`,
                "_blank"
            );
        } else {
            // 📱 Open SMS app with prefilled message
            window.location.href =
                `sms:+${LAWYER_PHONE}?body=${encodeURIComponent(autoMessage)}`;
        }
    });
}

        // 📂 File upload
        const uploadInput = document.querySelector("#legal-upload");
        if(uploadInput){
            uploadInput.addEventListener("change", ()=>{
                alert("Documents uploaded and encrypted.");
            });
        }

    },200); // SPA delay fix
}



        // Debt Negotiation Logic
        if (pageId === 'Loans') {
            document.querySelectorAll('[data-action="settle"]').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const creditor = e.target.closest('tr').querySelector('strong').innerText;
                    const offer = prompt(`Enter settlement offer for ${creditor}:`, "$10,000");
                    if (offer) alert(`Settlement offer of ${offer} drafted for ${creditor}.`);
                });
            });
        }
    },

    showAccountDetails(accountName) {
        const sidebar = document.getElementById('action-content');
        if (!sidebar) return;
        const requirements = ["Verified Death Certificate", "Letters Testamentary", "IRS Form SS-4"];
        sidebar.innerHTML = `
            <div class="fade-in">
                <h3 style="font-size:1.1rem;">${accountName}</h3>
                <span class="tag active" style="background:#eff6ff; color:#1e40af;">Action Required</span>
                <hr style="margin:15px 0; border:0; border-top:1px solid #cbd5e1;">
                <ul style="padding-left:15px; font-size:0.8rem; line-height:2;">
                    ${requirements.map(req => `<li><input type="checkbox"> ${req}</li>`).join('')}
                </ul>
                <button class="btn-gold-full" style="margin-top:15px; font-size:0.8rem; width:100%;" onclick="alert('Notification sent.')">Notify Bank</button>
            </div>`;
    }
};



