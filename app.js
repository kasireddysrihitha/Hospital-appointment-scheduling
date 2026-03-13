/* =============================================
   MediCare+ Hospital Website - JavaScript
   =============================================
   Each section is clearly commented.
   Beginner-friendly code with explanations.
   ============================================= */


/* ============================================
   SECTION 1: DATA - Doctors, Packages, Blog
   ============================================ */

// Array of doctor objects - each doctor has name, specialization, experience, availability
const doctors = [
  { name: "Dr. Ananya Sharma", spec: "Cardiologist", exp: 15, avail: "Available", rating: 4.9, patients: 1200 },
  { name: "Dr. Ravi Kiran", spec: "Neurologist", exp: 12, avail: "Available", rating: 4.8, patients: 980 },
  { name: "Dr. Priya Nair", spec: "Dermatologist", exp: 8, avail: "Busy", rating: 4.7, patients: 760 },
  { name: "Dr. Suresh Rao", spec: "Orthopedic", exp: 18, avail: "Available", rating: 4.9, patients: 1450 },
  { name: "Dr. Lakshmi Devi", spec: "Pediatrician", exp: 10, avail: "Available", rating: 4.8, patients: 1100 },
  { name: "Dr. Mohammed Ali", spec: "General", exp: 7, avail: "Busy", rating: 4.6, patients: 640 },
  { name: "Dr. Kavitha Reddy", spec: "Cardiologist", exp: 14, avail: "Available", rating: 4.9, patients: 1320 },
  { name: "Dr. Arjun Mehta", spec: "Neurologist", exp: 6, avail: "Available", rating: 4.5, patients: 420 },
  { name: "Dr. Sunita Patel", spec: "Dermatologist", exp: 11, avail: "Available", rating: 4.7, patients: 890 },
];

// Health packages data
const packages = [
  {
    name: "Basic Health Checkup",
    price: "₹999",
    icon: "fa-notes-medical",
    featured: false,
    tag: null,
    features: ["CBC Blood Test", "Blood Sugar", "BMI Check", "Urine Test", "Doctor Consultation"]
  },
  {
    name: "Comprehensive Wellness",
    price: "₹2,499",
    icon: "fa-shield-heart",
    featured: true,
    tag: "Most Popular",
    features: ["All Basic Tests", "Lipid Profile", "Thyroid Panel", "Chest X-Ray", "ECG", "Dietitian Consultation"]
  },
  {
    name: "Senior Citizen Care",
    price: "₹3,499",
    icon: "fa-person-cane",
    featured: false,
    tag: "Special Offer",
    features: ["Complete Blood Panel", "Bone Density Scan", "Kidney & Liver Function", "Eye Check", "Cardiac Screening", "Free Home Collection"]
  },
  {
    name: "Women's Health Package",
    price: "₹3,999",
    icon: "fa-venus",
    featured: false,
    tag: null,
    features: ["Gynecology Consultation", "Mammography", "Pap Smear", "Hormonal Panel", "Bone Health Scan", "Nutritional Assessment"]
  },
  {
    name: "Diabetes Care Plan",
    price: "₹1,799",
    icon: "fa-syringe",
    featured: false,
    tag: null,
    features: ["HbA1c Test", "Fasting Glucose", "Kidney Function", "Eye Examination", "Foot Check", "Dietary Guidance"]
  },
  {
    name: "Full Body Master Checkup",
    price: "₹6,999",
    icon: "fa-star-of-life",
    featured: false,
    tag: "Best Value",
    features: ["60+ Tests", "Full Body Scan", "Cancer Markers", "Cardiac Advanced", "Neuro Assessment", "1 Year Follow-up"]
  },
];

// Blog/health tips data
const blogPosts = [
  {
    emoji: "🫀",
    tag: "Heart Health",
    title: "10 Simple Habits That Protect Your Heart Every Day",
    excerpt: "From morning walks to mindful eating — small changes that make a big difference to your cardiovascular health.",
    author: "Dr. Ananya Sharma",
    readTime: "5 min read"
  },
  {
    emoji: "🧠",
    tag: "Mental Health",
    title: "Managing Stress Before It Manages You",
    excerpt: "Practical, science-backed strategies to reduce cortisol, improve sleep, and reclaim your mental clarity.",
    author: "Dr. Ravi Kiran",
    readTime: "4 min read"
  },
  {
    emoji: "🥗",
    tag: "Nutrition",
    title: "The Anti-Inflammatory Diet: What to Eat & Avoid",
    excerpt: "How food choices can reduce chronic inflammation and lower the risk of diabetes, arthritis, and more.",
    author: "Dt. Priya Menon",
    readTime: "6 min read"
  },
  {
    emoji: "🦴",
    tag: "Bone & Joint",
    title: "Protecting Your Joints in Your 30s and Beyond",
    excerpt: "Exercise tips, supplements, and posture corrections that keep your joints healthy for decades.",
    author: "Dr. Suresh Rao",
    readTime: "5 min read"
  },
  {
    emoji: "🌙",
    tag: "Sleep Health",
    title: "Why 7 Hours of Sleep Is Non-Negotiable",
    excerpt: "The science behind sleep cycles and how sleep deprivation affects every organ in your body.",
    author: "Dr. Lakshmi Devi",
    readTime: "4 min read"
  },
  {
    emoji: "💧",
    tag: "Hydration",
    title: "Are You Actually Drinking Enough Water?",
    excerpt: "Myths debunked and real hydration guidelines based on your weight, climate, and activity level.",
    author: "Dr. Mohammed Ali",
    readTime: "3 min read"
  },
];

// Appointment slots for multiple days
const slotData = [
  {
    day: "Monday, Dec 23",
    slots: [
      { time: "09:00 AM", status: "available" },
      { time: "09:30 AM", status: "booked" },
      { time: "10:00 AM", status: "available" },
      { time: "10:30 AM", status: "available" },
      { time: "11:00 AM", status: "booked" },
      { time: "11:30 AM", status: "available" },
      { time: "02:00 PM", status: "available" },
      { time: "02:30 PM", status: "booked" },
      { time: "03:00 PM", status: "available" },
      { time: "03:30 PM", status: "available" },
    ]
  },
  {
    day: "Tuesday, Dec 24",
    slots: [
      { time: "09:00 AM", status: "booked" },
      { time: "09:30 AM", status: "available" },
      { time: "10:00 AM", status: "available" },
      { time: "10:30 AM", status: "booked" },
      { time: "11:00 AM", status: "available" },
      { time: "02:00 PM", status: "available" },
      { time: "02:30 PM", status: "available" },
      { time: "03:00 PM", status: "booked" },
      { time: "03:30 PM", status: "available" },
      { time: "04:00 PM", status: "available" },
    ]
  },
  {
    day: "Wednesday, Dec 25",
    slots: [
      { time: "10:00 AM", status: "available" },
      { time: "10:30 AM", status: "available" },
      { time: "11:00 AM", status: "available" },
      { time: "11:30 AM", status: "booked" },
      { time: "02:00 PM", status: "available" },
      { time: "02:30 PM", status: "available" },
      { time: "03:00 PM", status: "available" },
    ]
  }
];


/* ============================================
   SECTION 2: DARK MODE TOGGLE
   ============================================ */

// Get reference to the dark toggle button and icon
const darkToggle = document.getElementById("darkToggle");
const darkIcon = document.getElementById("darkIcon");

// Load saved theme preference from localStorage (persists across sessions)
const savedTheme = localStorage.getItem("theme") || "light";
document.documentElement.setAttribute("data-theme", savedTheme);
updateDarkIcon(savedTheme);

// When the dark mode button is clicked, toggle between light and dark
darkToggle.addEventListener("click", () => {
  // Read current theme
  const current = document.documentElement.getAttribute("data-theme");
  // Switch to the opposite
  const next = current === "dark" ? "light" : "dark";
  // Apply the new theme
  document.documentElement.setAttribute("data-theme", next);
  // Save preference so it remembers on next visit
  localStorage.setItem("theme", next);
  updateDarkIcon(next);
});

// Updates the icon to show sun (light mode) or moon (dark mode)
function updateDarkIcon(theme) {
  darkIcon.className = theme === "dark" ? "fa fa-sun" : "fa fa-moon";
}


/* ============================================
   SECTION 3: MULTI-LANGUAGE TOGGLE (English / Telugu)
   ============================================ */

// All UI text labels in both English and Telugu
const translations = {
  en: {
    nav_doctors: "Doctors",
    nav_slots: "Book Slot",
    nav_emergency: "Emergency",
    nav_packages: "Packages",
    nav_ambulance: "Ambulance",
    nav_blog: "Health Tips",
    nav_login: "Login",
    hero_tag: "Your Health, Our Priority",
    hero_title: "Exceptional Care,<br/><em>Effortless Booking.</em>",
    hero_sub: "Book appointments, manage records, and access emergency services — all in one place.",
    hero_cta1: "Book Appointment",
    hero_cta2: "Emergency Help",
    stat_doctors: "Doctors",
    stat_patients: "Patients",
    stat_support: "Support",
    sec_doctors: "Find Your Doctor",
    sec_doctors_sub: "Filter by specialization, experience, and availability",
    sec_slots: "Real-Time Slot Availability",
    sec_slots_sub: "Click an available slot to book it instantly",
    slot_available: "Available",
    slot_booked: "Booked",
    slot_selected: "Your Selection",
    sec_emergency: "Need Immediate Help?",
    sec_emergency_sub: "Skip the queue. Get an emergency token instantly for priority care.",
    btn_emergency: "Generate Emergency Token",
    sec_auth: "Patient Portal",
    sec_auth_sub: "Login or create your account",
    tab_login: "Login",
    tab_register: "Register",
    btn_login: "Login",
    btn_register: "Register",
    sec_packages: "Health Packages",
    sec_packages_sub: "Comprehensive wellness packages for you and your family",
    sec_ambulance: "Ambulance Booking",
    sec_ambulance_sub: "Request an ambulance — we dispatch within minutes",
    btn_ambulance: "Book Ambulance Now",
    sec_blog: "Health Tips & Articles",
    sec_blog_sub: "Expert advice to help you live better",
  },
  te: {
    nav_doctors: "డాక్టర్లు",
    nav_slots: "స్లాట్ బుక్",
    nav_emergency: "అత్యవసరం",
    nav_packages: "ప్యాకేజీలు",
    nav_ambulance: "యాంబులెన్స్",
    nav_blog: "ఆరోగ్య చిట్కాలు",
    nav_login: "లాగిన్",
    hero_tag: "మీ ఆరోగ్యం, మా ప్రాధాన్యత",
    hero_title: "అత్యుత్తమ సేవ,<br/><em>సులభమైన బుకింగ్.</em>",
    hero_sub: "అపాయింట్‌మెంట్‌లు బుక్ చేయండి, రికార్డులు నిర్వహించండి — ఒకే చోట.",
    hero_cta1: "అపాయింట్‌మెంట్ బుక్ చేయండి",
    hero_cta2: "అత్యవసర సహాయం",
    stat_doctors: "డాక్టర్లు",
    stat_patients: "రోగులు",
    stat_support: "సహాయం",
    sec_doctors: "మీ డాక్టర్‌ని వెతకండి",
    sec_doctors_sub: "స్పెషలైజేషన్, అనుభవం మరియు లభ్యత ద్వారా వడకట్టండి",
    sec_slots: "రియల్-టైమ్ స్లాట్ లభ్యత",
    sec_slots_sub: "అందుబాటులో ఉన్న స్లాట్‌ పై క్లిక్ చేసి బుక్ చేయండి",
    slot_available: "అందుబాటులో ఉంది",
    slot_booked: "బుక్ చేయబడింది",
    slot_selected: "మీ ఎంపిక",
    sec_emergency: "తక్షణ సహాయం కావాలా?",
    sec_emergency_sub: "క్యూ దాటవేయండి. అత్యవసర టోకెన్ పొందండి.",
    btn_emergency: "అత్యవసర టోకెన్ రూపొందించండి",
    sec_auth: "రోగి పోర్టల్",
    sec_auth_sub: "లాగిన్ చేయండి లేదా అకౌంట్ సృష్టించండి",
    tab_login: "లాగిన్",
    tab_register: "నమోదు చేయండి",
    btn_login: "లాగిన్",
    btn_register: "నమోదు చేయండి",
    sec_packages: "ఆరోగ్య ప్యాకేజీలు",
    sec_packages_sub: "మీకు మరియు మీ కుటుంబానికి సమగ్ర ఆరోగ్య ప్యాకేజీలు",
    sec_ambulance: "యాంబులెన్స్ బుకింగ్",
    sec_ambulance_sub: "యాంబులెన్స్ అభ్యర్థించండి — నిమిషాల్లో పంపుతాం",
    btn_ambulance: "యాంబులెన్స్ బుక్ చేయండి",
    sec_blog: "ఆరోగ్య చిట్కాలు & వ్యాసాలు",
    sec_blog_sub: "బాగా జీవించడానికి నిపుణుల సలహా",
  }
};

let currentLang = "en"; // Track current language

const langToggle = document.getElementById("langToggle");
const langLabel = document.getElementById("langLabel");

// When language button is clicked, switch between English and Telugu
langToggle.addEventListener("click", () => {
  // Toggle the language
  currentLang = currentLang === "en" ? "te" : "en";
  // Update the button label to show what clicking will switch TO
  langLabel.textContent = currentLang === "en" ? "తెలుగు" : "English";
  // Apply translations to all elements that have data-lang attribute
  applyTranslations(currentLang);
});

// This function finds all elements with data-lang attribute and updates their text
function applyTranslations(lang) {
  const t = translations[lang]; // Get the right language object
  // Select all elements that have a data-lang attribute
  document.querySelectorAll("[data-lang]").forEach(el => {
    const key = el.getAttribute("data-lang");
    if (t[key]) {
      // Use innerHTML to allow <br/> and <em> tags in translations
      el.innerHTML = t[key];
    }
  });
}


/* ============================================
   SECTION 4: HAMBURGER MENU (Mobile Nav)
   ============================================ */

document.getElementById("hamburger").addEventListener("click", () => {
  // Toggle the 'open' class to show/hide mobile nav
  document.getElementById("navLinks").classList.toggle("open");
});

// Close mobile nav when a link is clicked
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("navLinks").classList.remove("open");
  });
});


/* ============================================
   SECTION 5: DOCTOR FILTERING
   ============================================ */

// Build the doctor cards and inject them into the page
function renderDoctors(list) {
  const grid = document.getElementById("doctorGrid");
  const noResults = document.getElementById("noResults");

  // If no doctors match the filter, show a message
  if (list.length === 0) {
    grid.innerHTML = "";
    noResults.classList.remove("hidden");
    return;
  }

  noResults.classList.add("hidden");

  // Create HTML for each doctor card
  grid.innerHTML = list.map(doc => {
    // Get initials from doctor name (e.g. "Dr. Ananya Sharma" → "AS")
    const initials = doc.name.split(" ").slice(1).map(n => n[0]).join("").slice(0, 2);
    const availClass = doc.avail === "Available" ? "available" : "busy";

    return `
      <div class="doctor-card">
        <div class="doctor-avatar">${initials}</div>
        <div class="doctor-name">${doc.name}</div>
        <div class="doctor-spec">${doc.spec}</div>
        <div class="doctor-meta">
          <span class="meta-badge"><i class="fa fa-star" style="color:#f59e0b"></i> ${doc.rating}</span>
          <span class="meta-badge"><i class="fa fa-briefcase-medical"></i> ${doc.exp} yrs</span>
          <span class="meta-badge"><i class="fa fa-users"></i> ${doc.patients}+</span>
        </div>
        <div style="margin-top:0.75rem">
          <span class="avail-badge ${availClass}">${doc.avail}</span>
        </div>
        <button class="doctor-btn" onclick="alert('Appointment request sent to ${doc.name}!')">
          <i class="fa fa-calendar-plus"></i> Book Appointment
        </button>
      </div>
    `;
  }).join("");
}

// Filter doctors based on dropdown selections
function filterDoctors() {
  const spec = document.getElementById("filterSpec").value;
  const exp = parseInt(document.getElementById("filterExp").value) || 0;
  const avail = document.getElementById("filterAvail").value;

  // Filter the doctors array based on the selected values
  const filtered = doctors.filter(doc => {
    // If a filter is set, check if doctor matches; if no filter selected, pass all
    const matchSpec = spec === "" || doc.spec === spec;
    const matchExp = exp === 0 || doc.exp >= exp;
    const matchAvail = avail === "" || doc.avail === avail;
    return matchSpec && matchExp && matchAvail;
  });

  renderDoctors(filtered);
}

// Attach filter event listeners to all three dropdowns
["filterSpec", "filterExp", "filterAvail"].forEach(id => {
  document.getElementById(id).addEventListener("change", filterDoctors);
});

// Render all doctors initially (no filter)
renderDoctors(doctors);


/* ============================================
   SECTION 6: REAL-TIME SLOT AVAILABILITY
   ============================================ */

// Render slot blocks for each day
function renderSlots() {
  const container = document.getElementById("slotDays");

  container.innerHTML = slotData.map((dayObj, dayIndex) => {
    // Build slot buttons for each time slot
    const slotButtons = dayObj.slots.map((slot, slotIndex) => `
      <button
        class="slot ${slot.status}"
        id="slot-${dayIndex}-${slotIndex}"
        onclick="bookSlot(${dayIndex}, ${slotIndex}, '${slot.time}', '${dayObj.day}')"
        ${slot.status === "booked" ? "disabled" : ""}
      >
        ${slot.time}
      </button>
    `).join("");

    return `
      <div class="slot-day-block">
        <div class="slot-day-title">
          <i class="fa fa-calendar"></i> ${dayObj.day}
        </div>
        <div class="slots-row">${slotButtons}</div>
      </div>
    `;
  }).join("");
}

// Track currently selected slot so we can deselect it if user clicks another
let selectedSlot = null;

// Called when a user clicks on an available slot
function bookSlot(dayIndex, slotIndex, time, day) {
  const slotId = `slot-${dayIndex}-${slotIndex}`;
  const slotEl = document.getElementById(slotId);
  const confirmEl = document.getElementById("slotConfirm");
  const confirmMsg = document.getElementById("slotConfirmMsg");

  // If already selected, unselect it
  if (selectedSlot && selectedSlot !== slotId) {
    const prevEl = document.getElementById(selectedSlot);
    if (prevEl) prevEl.classList.replace("selected", "available");
  }

  // If slot is already selected (double click), mark it as booked
  if (slotEl.classList.contains("selected")) {
    slotEl.classList.replace("selected", "booked");
    slotEl.disabled = true;
    slotData[dayIndex].slots[slotIndex].status = "booked";
    confirmMsg.textContent = `✅ Slot ${time} on ${day} confirmed!`;
    confirmEl.classList.remove("hidden");
    selectedSlot = null;
  } else {
    // First click: mark as selected (pending confirmation)
    slotEl.classList.replace("available", "selected");
    selectedSlot = slotId;
    confirmMsg.textContent = `⏳ Click again to confirm: ${time} on ${day}`;
    confirmEl.classList.remove("hidden");
  }
}

renderSlots();


/* ============================================
   SECTION 7: EMERGENCY TOKEN GENERATION
   ============================================ */

function generateEmergencyToken() {
  const name = document.getElementById("emergencyName").value.trim();
  const contact = document.getElementById("emergencyContact").value.trim();
  const type = document.getElementById("emergencyType").value;
  const resultEl = document.getElementById("emergencyResult");

  // Basic validation — all fields must be filled
  if (!name || !contact || !type) {
    resultEl.innerHTML = "⚠️ Please fill all fields.";
    resultEl.className = "emergency-result";
    resultEl.classList.remove("hidden");
    resultEl.style.borderColor = "#ffc107";
    return;
  }

  // Generate a random token number (e.g. E-4823)
  const token = "E-" + Math.floor(1000 + Math.random() * 9000);
  // Get current time for the timestamp
  const time = new Date().toLocaleTimeString();

  // Show the token result
  resultEl.innerHTML = `
    🚨 <strong>EMERGENCY TOKEN GENERATED</strong><br/>
    <br/>
    🪪 Token Number: <strong>${token}</strong><br/>
    👤 Patient: <strong>${name}</strong><br/>
    📞 Contact: ${contact}<br/>
    ⚕️ Type: ${type}<br/>
    🕐 Time: ${time}<br/>
    <br/>
    ⚡ Please proceed to the Emergency Ward immediately.
    Medical staff have been notified.
  `;
  resultEl.className = "emergency-result";
  resultEl.classList.remove("hidden");
  resultEl.style.borderColor = "#ffc107";

  // Clear the form after submission
  document.getElementById("emergencyName").value = "";
  document.getElementById("emergencyContact").value = "";
  document.getElementById("emergencyType").value = "";
}


/* ============================================
   SECTION 8: PATIENT LOGIN / REGISTRATION
   ============================================ */

// Switch between Login and Register tabs
function switchTab(tab) {
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const tabLogin = document.getElementById("tabLogin");
  const tabRegister = document.getElementById("tabRegister");

  if (tab === "login") {
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");
    tabLogin.classList.add("active");
    tabRegister.classList.remove("active");
  } else {
    loginForm.classList.add("hidden");
    registerForm.classList.remove("hidden");
    tabLogin.classList.remove("active");
    tabRegister.classList.add("active");
  }

  // Clear messages when switching tabs
  document.getElementById("loginMsg").textContent = "";
  document.getElementById("registerMsg").textContent = "";
}

// Register a new user and save to localStorage
function registerUser() {
  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const phone = document.getElementById("regPhone").value.trim();
  const password = document.getElementById("regPassword").value;
  const confirm = document.getElementById("regConfirm").value;
  const msg = document.getElementById("registerMsg");

  // Validation checks
  if (!name || !email || !phone || !password || !confirm) {
    showMsg(msg, "❌ All fields are required.", "error");
    return;
  }

  // Basic email format check using regex
  if (!/\S+@\S+\.\S+/.test(email)) {
    showMsg(msg, "❌ Please enter a valid email address.", "error");
    return;
  }

  if (password.length < 6) {
    showMsg(msg, "❌ Password must be at least 6 characters.", "error");
    return;
  }

  if (password !== confirm) {
    showMsg(msg, "❌ Passwords do not match.", "error");
    return;
  }

  // Check if email is already registered (stored in localStorage)
  const existingUsers = JSON.parse(localStorage.getItem("medicareUsers") || "[]");
  const alreadyExists = existingUsers.find(u => u.email === email);
  if (alreadyExists) {
    showMsg(msg, "❌ Email already registered. Please login.", "error");
    return;
  }

  // Create new user object (never store plain passwords in real apps — this is frontend demo only)
  const newUser = { name, email, phone, password };
  existingUsers.push(newUser);
  localStorage.setItem("medicareUsers", JSON.stringify(existingUsers));

  showMsg(msg, "✅ Account created! You can now login.", "success");

  // Clear form fields
  ["regName", "regEmail", "regPhone", "regPassword", "regConfirm"].forEach(id => {
    document.getElementById(id).value = "";
  });
}

// Login an existing user
function loginUser() {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;
  const msg = document.getElementById("loginMsg");

  if (!email || !password) {
    showMsg(msg, "❌ Please enter email and password.", "error");
    return;
  }

  // Look up user in localStorage
  const users = JSON.parse(localStorage.getItem("medicareUsers") || "[]");
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    showMsg(msg, "❌ Invalid credentials. Please try again.", "error");
    return;
  }

  // Save logged-in user to localStorage session
  localStorage.setItem("loggedInUser", JSON.stringify(user));
  showDashboard(user);
}

// Show user dashboard after successful login
function showDashboard(user) {
  document.getElementById("loginForm").classList.add("hidden");
  document.getElementById("registerForm").classList.add("hidden");
  document.getElementById("userDashboard").classList.remove("hidden");
  document.querySelector(".auth-tabs").classList.add("hidden");

  document.getElementById("dashboardName").textContent = "Welcome, " + user.name + "!";
  document.getElementById("dashboardEmail").textContent = user.email;
}

// Logout the user
function logoutUser() {
  localStorage.removeItem("loggedInUser");
  document.getElementById("userDashboard").classList.add("hidden");
  document.querySelector(".auth-tabs").classList.remove("hidden");
  document.getElementById("loginForm").classList.remove("hidden");
  document.getElementById("loginEmail").value = "";
  document.getElementById("loginPassword").value = "";
}

// Helper to show styled form messages
function showMsg(el, text, type) {
  el.textContent = text;
  el.className = "form-msg " + type;
}

// Auto-login if user was previously logged in
function checkAutoLogin() {
  const saved = localStorage.getItem("loggedInUser");
  if (saved) {
    try {
      showDashboard(JSON.parse(saved));
    } catch (e) {
      localStorage.removeItem("loggedInUser");
    }
  }
}

checkAutoLogin();


/* ============================================
   SECTION 9: HEALTH PACKAGES
   ============================================ */

function renderPackages() {
  const grid = document.getElementById("packagesGrid");

  grid.innerHTML = packages.map(pkg => {
    const featuredClass = pkg.featured ? "featured" : "";
    const ribbon = pkg.tag ? `<div class="package-ribbon">${pkg.tag}</div>` : "";
    const features = pkg.features.map(f => `<li><i class="fa fa-check"></i> ${f}</li>`).join("");

    return `
      <div class="package-card ${featuredClass}">
        ${ribbon}
        <div class="package-icon"><i class="fa ${pkg.icon}"></i></div>
        <div class="package-name">${pkg.name}</div>
        <div class="package-price">${pkg.price} <span>/ person</span></div>
        <ul class="package-features">${features}</ul>
        <button class="btn btn-primary" style="width:100%" onclick="bookPackage('${pkg.name}', '${pkg.price}')">
          <i class="fa fa-cart-plus"></i> Book Now
        </button>
      </div>
    `;
  }).join("");
}

// Show confirmation modal when a package is booked
function bookPackage(name, price) {
  document.getElementById("modalTitle").textContent = "Package Booked! 🎉";
  document.getElementById("modalMsg").textContent =
    `You've successfully booked the "${name}" package for ${price}. Our team will contact you within 24 hours to schedule your tests.`;
  document.getElementById("packageModal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("packageModal").classList.add("hidden");
}

// Close modal when clicking outside the box
document.getElementById("packageModal").addEventListener("click", (e) => {
  if (e.target.id === "packageModal") closeModal();
});

renderPackages();


/* ============================================
   SECTION 10: AMBULANCE BOOKING
   ============================================ */

function bookAmbulance() {
  const name = document.getElementById("ambName").value.trim();
  const phone = document.getElementById("ambPhone").value.trim();
  const address = document.getElementById("ambAddress").value.trim();
  const type = document.getElementById("ambType").value;
  const condition = document.getElementById("ambCondition").value.trim();
  const resultEl = document.getElementById("ambulanceResult");

  // Validate all fields
  if (!name || !phone || !address || !type) {
    resultEl.innerHTML = "⚠️ Please fill all required fields.";
    resultEl.className = "success-msg";
    resultEl.style.background = "#fff3cd";
    resultEl.style.color = "#856404";
    resultEl.classList.remove("hidden");
    return;
  }

  // Generate estimated arrival time (random 5-12 minutes for demo)
  const eta = Math.floor(5 + Math.random() * 8);
  // Generate a booking ID
  const bookingId = "AMB-" + Date.now().toString().slice(-6);

  resultEl.innerHTML = `
    <i class="fa fa-truck-medical" style="font-size:1.4rem"></i>
    <div>
      <strong>Ambulance Dispatched! 🚑</strong><br/>
      Booking ID: <strong>${bookingId}</strong> | ETA: <strong>${eta} minutes</strong><br/>
      Patient: ${name} | Address confirmed.<br/>
      ${condition ? "Condition noted: " + condition : ""}
    </div>
  `;
  resultEl.className = "success-msg";
  resultEl.style.background = "";
  resultEl.style.color = "";
  resultEl.classList.remove("hidden");

  // Clear form
  ["ambName", "ambPhone", "ambAddress", "ambCondition"].forEach(id => {
    document.getElementById(id).value = "";
  });
  document.getElementById("ambType").value = "";
}


/* ============================================
   SECTION 11: HEALTH TIPS BLOG
   ============================================ */

function renderBlog() {
  const grid = document.getElementById("blogGrid");

  grid.innerHTML = blogPosts.map(post => `
    <article class="blog-card">
      <div class="blog-img">
        <span style="font-size:3.5rem">${post.emoji}</span>
        <span class="blog-tag">${post.tag}</span>
      </div>
      <div class="blog-body">
        <h3 class="blog-title">${post.title}</h3>
        <p class="blog-excerpt">${post.excerpt}</p>
        <div class="blog-meta">
          <span><i class="fa fa-user-md"></i> ${post.author}</span>
          <span><i class="fa fa-clock"></i> ${post.readTime}</span>
        </div>
      </div>
    </article>
  `).join("");
}

renderBlog();


/* ============================================
   SECTION 12: CHATBOT ASSISTANT
   ============================================ */

// Predefined bot responses based on keywords
// The chatbot checks if the user's message contains any of these keywords
const botReplies = [
  {
    keywords: ["hello", "hi", "hey", "hii", "namaste"],
    reply: "Hello! 👋 Welcome to MediCare+. I can help you with appointments, doctors, emergency, packages, and more. What do you need?"
  },
  {
    keywords: ["appointment", "book", "schedule", "slot"],
    reply: "To book an appointment, scroll up to the 'Book Slot' section and pick an available time. You can also use Doctor Filters to find your specialist first! 📅"
  },
  {
    keywords: ["doctor", "specialist", "physician", "surgeon"],
    reply: "We have 1200+ doctors across all specializations! Use the Doctor Filter section to find one by specialization (Cardiology, Neurology, etc.), experience, and availability. 🩺"
  },
  {
    keywords: ["emergency", "urgent", "critical", "immediate"],
    reply: "For emergencies, go to the 🚨 Emergency Priority Section and generate a token immediately. For life-threatening situations, call 108 right away!"
  },
  {
    keywords: ["ambulance", "transport", "pickup"],
    reply: "Our ambulance service is available 24/7! Scroll to the Ambulance Booking section, fill in your details, and we'll dispatch in minutes. 🚑"
  },
  {
    keywords: ["package", "checkup", "health plan", "wellness"],
    reply: "We offer 6 health packages from Basic (₹999) to Full Body Master Checkup (₹6,999). Check out our Health Packages section for details! 💊"
  },
  {
    keywords: ["timing", "hours", "time", "open", "available"],
    reply: "MediCare+ is open 24/7 for emergency services. OPD hours are 9 AM – 6 PM on weekdays and 9 AM – 2 PM on Saturdays. 🕘"
  },
  {
    keywords: ["login", "register", "account", "password", "signup"],
    reply: "Use the Patient Portal section to register or login. Your details are saved securely. You can manage your health profile from there. 🔐"
  },
  {
    keywords: ["tip", "health", "advice", "diet", "nutrition", "exercise"],
    reply: "Check our Health Tips section for expert articles on heart health, mental wellness, nutrition, sleep, and more! 🥗"
  },
  {
    keywords: ["price", "cost", "fee", "charges"],
    reply: "Consultation fees start from ₹200. Health packages start from ₹999. Call 1800-MED-CARE for specific doctor fee details. 💰"
  },
  {
    keywords: ["thank", "thanks", "great", "good", "nice", "awesome"],
    reply: "You're welcome! 😊 Your health is our priority. Is there anything else I can help you with?"
  },
  {
    keywords: ["bye", "goodbye", "exit", "quit"],
    reply: "Goodbye! Take care and stay healthy! 🌿 Feel free to return anytime."
  }
];

// Default reply when no keyword matches
const defaultReply = "I'm not sure about that. 🤔 You can ask me about appointments, doctors, emergency, ambulance, packages, or health tips!";

let chatOpen = false; // Track if chat window is open

// Toggle chatbot window open/closed
function toggleChat() {
  chatOpen = !chatOpen;
  const box = document.getElementById("chatbotBox");
  if (chatOpen) {
    box.classList.remove("hidden");
  } else {
    box.classList.add("hidden");
  }
}

// Hide chat initially
document.getElementById("chatbotBox").classList.add("hidden");

// Send a chat message
function sendChat() {
  const input = document.getElementById("chatInput");
  const messages = document.getElementById("chatMessages");
  const userText = input.value.trim();

  if (!userText) return; // Don't send empty messages

  // Add user message bubble
  messages.innerHTML += `<div class="chat-msg user">${userText}</div>`;

  // Find bot reply based on keywords in the user's message
  const reply = getBotReply(userText.toLowerCase());

  // Add a small delay to simulate the bot "thinking" (more natural feel)
  setTimeout(() => {
    messages.innerHTML += `<div class="chat-msg bot">${reply}</div>`;
    // Auto-scroll to the latest message
    messages.scrollTop = messages.scrollHeight;
  }, 500);

  // Clear the input field
  input.value = "";
  // Auto-scroll after user message
  messages.scrollTop = messages.scrollHeight;
}

// Find the matching reply for user's message
function getBotReply(text) {
  // Loop through all predefined replies
  for (const item of botReplies) {
    // Check if any keyword appears in the user's text
    for (const keyword of item.keywords) {
      if (text.includes(keyword)) {
        return item.reply;
      }
    }
  }
  // If no keyword matched, return the default reply
  return defaultReply;
}

