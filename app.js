// Data
const questionnaireData = [
  {
    id: 1,
    title: "What kind of activities do you like most?",
    options: [
      "Working with children",
      "Helping animals",
      "Protecting nature and the environment",
      "Building or fixing things (houses, schools, etc.)",
      "Helping sick or elderly people",
      "Teaching or creative projects (art, culture, languages)"
    ]
  },
  {
    id: 2,
    title: "Where would you like to volunteer?",
    options: [
      "Outdoors, in nature",
      "In a school or community center",
      "In a hospital or care home",
      "In an office or organization",
      "At events or group activities"
    ]
  },
  {
    id: 3,
    title: "How much time can you give?",
    options: [
      "A few hours a week",
      "One full day a week",
      "Short projects (1–2 weeks)",
      "LNGO projects or volunteering abroad"
    ]
  },
  {
    id: 4,
    title: "What describes you best?",
    options: [
      "Friendly and patient",
      "Organized and careful",
      "Creative and talkative",
      "Practical and like using my hands",
      "Energetic and sporty"
    ]
  },
  {
    id: 5,
    title: "Do you prefer to work…",
    options: [
      "Alone",
      "In a group"
    ]
  },
  {
    id: 6,
    title: "Who would you like to help most?",
    options: [
      "Children",
      "Teenagers",
      "Elderly people",
      "Adults",
      "Animals"
    ]
  },
  {
    id: 7,
    title: "What kind of impact do you want to make?",
    options: [
      "Make people's lives better",
      "Protect the planet and animals",
      "Support equality and human rights",
      "Share knowledge and education"
    ]
  }
];

const resultCategories = {
  1: {
    title: "Social or healthcare volunteering",
    description: "Help people directly through social services and healthcare initiatives. Your compassionate nature and desire to help others makes you perfect for working with communities in need."
  },
  2: {
    title: "Environmental or animal care",
    description: "Protect nature and care for animals through conservation projects. Your love for the planet and its creatures will make a real difference in environmental protection."
  },
  3: {
    title: "Education or culture projects",
    description: "Share knowledge and promote cultural understanding. Your creative spirit and communication skills will help educate and inspire others through teaching and cultural programs."
  },
  4: {
    title: "Construction or community building",
    description: "Build and fix infrastructure that strengthens communities. Your practical skills and hands-on approach will help create lasting physical improvements in communities."
  },
  5: {
    title: "Events or sports volunteering",
    description: "Organize and support community events and sports activities. Your energy and teamwork skills will help bring communities together through engaging events and activities."
  }
};

const sampleOpportunities = [
  {
    id: 1,
    organization: "Community Hearts",
    type: "Social or healthcare volunteering",
    location: "New York, NY",
    distance: 2.5,
    description: "Help seniors with daily activities and companionship programs. We're looking for patient volunteers to spend time with elderly residents in our community center."
  },
  {
    id: 2,
    organization: "Helping Hands Medical",
    type: "Social or healthcare volunteering",
    location: "Brooklyn, NY",
    distance: 8.3,
    description: "Assist healthcare professionals in community health clinics. Perfect for those interested in healthcare and helping underserved populations."
  },
  {
    id: 3,
    organization: "Green Earth Initiative",
    type: "Environmental or animal care",
    location: "Central Park, NY",
    distance: 3.1,
    description: "Join our tree-planting and habitat restoration projects. Help us create a greener, more sustainable urban environment."
  },
  {
    id: 4,
    organization: "Wildlife Rescue Center",
    type: "Environmental or animal care",
    location: "Staten Island, NY",
    distance: 15.7,
    description: "Care for injured wildlife and help with rehabilitation programs. Experience with animals is a plus but not required."
  },
  {
    id: 5,
    organization: "Education First",
    type: "Education or culture projects",
    location: "Queens, NY",
    distance: 6.9,
    description: "Teach English and arts to underprivileged children. Share your knowledge and help children discover their creative potential."
  },
  {
    id: 6,
    organization: "Cultural Bridge",
    type: "Education or culture projects",
    location: "Manhattan, NY",
    distance: 4.2,
    description: "Organize cultural events and language exchange programs. Help build bridges between diverse communities."
  },
  {
    id: 7,
    organization: "Habitat Builders",
    type: "Construction or community building",
    location: "Bronx, NY",
    distance: 11.4,
    description: "Help build affordable housing for families in need. No construction experience necessary - we provide training."
  },
  {
    id: 8,
    organization: "Community Sports Alliance",
    type: "Events or sports volunteering",
    location: "Jersey City, NJ",
    distance: 9.8,
    description: "Coach youth sports teams and organize community tournaments. Help kids develop teamwork and leadership skills."
  }
];

// State
let currentQuestionIndex = 0;
let userAnswers = [];
let userMatchCategory = null;

// Navigation
const menuToggle = document.getElementById('menuToggle');
const dropdownMenu = document.getElementById('dropdownMenu');
const menuItems = document.querySelectorAll('.menu-item');
const pages = document.querySelectorAll('.page');
const navigateButtons = document.querySelectorAll('[data-navigate]');

// Toggle dropdown menu
menuToggle.addEventListener('click', (e) => {
  e.stopPropagation();
  menuToggle.classList.toggle('active');
  dropdownMenu.classList.toggle('show');
});

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
  if (!menuToggle.contains(e.target) && !dropdownMenu.contains(e.target)) {
    menuToggle.classList.remove('active');
    dropdownMenu.classList.remove('show');
  }
});

// Navigate between pages
function navigateToPage(pageName) {
  // Hide all pages
  pages.forEach(page => page.classList.remove('active'));
  
  // Show selected page
  const targetPage = document.getElementById(pageName);
  if (targetPage) {
    targetPage.classList.add('active');
    window.scrollTo(0, 0);
  }
  
  // Update active menu item
  menuItems.forEach(item => {
    item.classList.remove('active');
    if (item.dataset.page === pageName) {
      item.classList.add('active');
    }
  });
  
  // Close dropdown
  menuToggle.classList.remove('active');
  dropdownMenu.classList.remove('show');
}

// Menu items click handlers
menuItems.forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    const pageName = item.dataset.page;
    navigateToPage(pageName);
  });
});

// Button navigation
navigateButtons.forEach(button => {
  button.addEventListener('click', () => {
    const pageName = button.dataset.navigate;
    navigateToPage(pageName);
  });
});

// Questionnaire Logic
const questionContainer = document.getElementById('questionContainer');
const progressBar = document.getElementById('progressBar');
const questionCounter = document.getElementById('questionCounter');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const questionnaireSection = document.getElementById('questionnaireSection');
const resultsSection = document.getElementById('resultsSection');
const opportunitiesSection = document.getElementById('opportunitiesSection');

function renderQuestion() {
  const question = questionnaireData[currentQuestionIndex];
  
  questionContainer.innerHTML = `
    <h2 class="question-title">${question.title}</h2>
    <div class="options-list">
      ${question.options.map((option, index) => `
        <div class="option-item ${userAnswers[currentQuestionIndex] === index ? 'selected' : ''}" data-index="${index}">
          <input type="radio" name="question${question.id}" id="option${index}" class="option-radio" value="${index}" ${userAnswers[currentQuestionIndex] === index ? 'checked' : ''}>
          <label for="option${index}" class="option-label">${option}</label>
        </div>
      `).join('')}
    </div>
  `;
  
  // Update progress
  const progress = ((currentQuestionIndex + 1) / questionnaireData.length) * 100;
  progressBar.style.width = `${progress}%`;
  questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${questionnaireData.length}`;
  
  // Update button visibility
  prevBtn.style.visibility = currentQuestionIndex > 0 ? 'visible' : 'hidden';
  nextBtn.textContent = currentQuestionIndex === questionnaireData.length - 1 ? 'See Results' : 'Next';
  
  // Add click handlers to options
  const optionItems = questionContainer.querySelectorAll('.option-item');
  optionItems.forEach(item => {
    item.addEventListener('click', () => {
      const index = parseInt(item.dataset.index);
      userAnswers[currentQuestionIndex] = index;
      
      // Update UI
      optionItems.forEach(opt => opt.classList.remove('selected'));
      item.classList.add('selected');
      
      // Check the radio button
      const radio = item.querySelector('input');
      radio.checked = true;
    });
  });
}

prevBtn.addEventListener('click', () => {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    renderQuestion();
  }
});

nextBtn.addEventListener('click', () => {
  if (userAnswers[currentQuestionIndex] === undefined) {
    alert('Please select an answer before continuing.');
    return;
  }
  
  if (currentQuestionIndex < questionnaireData.length - 1) {
    currentQuestionIndex++;
    renderQuestion();
  } else {
    // Calculate result and show results section
    calculateMatch();
    showResults();
  }
});

function calculateMatch() {
  // Simple matching logic based on answers
  const answerWeights = {
    0: [1, 1, 1, 1, 1, 1, 1],  // Social/healthcare
    1: [2, 2, 2, 2, 5, 2, 2],  // Environmental/animal
    2: [2, 3, 3, 3, 3, 3, 3],  // Education/culture
    3: [4, 4, 4, 4, 4, 4, 4],  // Construction
    4: [5, 5, 5, 5, 5, 5, 5]   // Events/sports
  };
  
  const categoryScores = {1: 0, 2: 0, 3: 0, 4: 0, 5: 0};
  
  // Question-specific scoring
  userAnswers.forEach((answer, qIndex) => {
    if (qIndex === 0) {
      if (answer === 0 || answer === 4) categoryScores[1] += 3;
      if (answer === 1 || answer === 2) categoryScores[2] += 3;
      if (answer === 3) categoryScores[4] += 3;
      if (answer === 5) categoryScores[3] += 3;
    }
    if (qIndex === 1) {
      if (answer === 0) categoryScores[2] += 2;
      if (answer === 1) categoryScores[3] += 2;
      if (answer === 2) categoryScores[1] += 2;
      if (answer === 4) categoryScores[5] += 2;
    }
    if (qIndex === 3) {
      if (answer === 0) categoryScores[1] += 2;
      if (answer === 3) categoryScores[4] += 2;
      if (answer === 4) categoryScores[5] += 2;
    }
    if (qIndex === 5) {
      if (answer === 0 || answer === 1 || answer === 2 || answer === 3) categoryScores[1] += 2;
      if (answer === 4) categoryScores[2] += 2;
    }
    if (qIndex === 6) {
      if (answer === 0) categoryScores[1] += 2;
      if (answer === 1) categoryScores[2] += 2;
      if (answer === 2) categoryScores[3] += 2;
      if (answer === 3) categoryScores[3] += 2;
    }
  });
  
  // Find highest score
  let maxScore = 0;
  let matchCategory = 1;
  
  Object.keys(categoryScores).forEach(category => {
    if (categoryScores[category] > maxScore) {
      maxScore = categoryScores[category];
      matchCategory = parseInt(category);
    }
  });
  
  userMatchCategory = matchCategory;
}

function showResults() {
  questionnaireSection.style.display = 'none';
  resultsSection.style.display = 'block';
  
  const matchResult = document.getElementById('matchResult');
  const category = resultCategories[userMatchCategory];
  
  matchResult.innerHTML = `
    <h3 class="match-category">${category.title}</h3>
    <p class="match-description">${category.description}</p>
  `;
  
  window.scrollTo(0, 0);
}

// Volunteer Form
const volunteerForm = document.getElementById('volunteerForm');

volunteerForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const name = document.getElementById('volunteerName').value;
  const email = document.getElementById('volunteerEmail').value;
  const location = document.getElementById('volunteerLocation').value;
  
  if (name && email && location) {
    showOpportunities();
  }
});

function showOpportunities() {
  resultsSection.style.display = 'none';
  opportunitiesSection.style.display = 'block';
  
  const opportunitiesList = document.getElementById('opportunitiesList');
  
  // Filter opportunities based on match category
  const matchedOpportunities = sampleOpportunities
    .filter(opp => opp.type === resultCategories[userMatchCategory].title)
    .sort((a, b) => a.distance - b.distance);
  
  // Also include some other opportunities
  const otherOpportunities = sampleOpportunities
    .filter(opp => opp.type !== resultCategories[userMatchCategory].title)
    .sort((a, b) => a.distance - b.distance)
    .slice(0, 3);
  
  const allOpportunities = [...matchedOpportunities, ...otherOpportunities];
  
  opportunitiesList.innerHTML = allOpportunities.map(opp => `
    <div class="opportunity-card">
      <div class="opportunity-header">
        <div>
          <h3 class="opportunity-org">${opp.organization}</h3>
          <span class="opportunity-type">${opp.type}</span>
        </div>
        <div class="opportunity-distance">${opp.distance} mi</div>
      </div>
      <p class="opportunity-location">📍 ${opp.location}</p>
      <p class="opportunity-description">${opp.description}</p>
      <button class="btn btn-primary opportunity-apply" onclick="applyToOpportunity('${opp.organization}')">Apply Now</button>
    </div>
  `).join('');
  
  window.scrollTo(0, 0);
}

function applyToOpportunity(orgName) {
  alert(`Thank you for your interest in volunteering with ${orgName}! We'll connect you with their coordinator shortly.`);
}

// NGO Form
const NGOForm = document.getElementById('NGOForm');

NGOForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const formData = {
    name: document.getElementById('NGOName').value,
    email: document.getElementById('NGOEmail').value,
    phone: document.getElementById('NGOPhone').value,
    address: document.getElementById('NGOAddress').value,
    website: document.getElementById('NGOWebsite').value,
    cause: document.getElementById('NGOCause').value
  };
  
  // Show success message
  const successMsg = document.createElement('div');
  successMsg.className = 'success-message';
  successMsg.textContent = 'Thank you for your interest! We\'ll review your application and get back to you within 48 hours.';
  
  NGOForm.insertAdjacentElement('beforebegin', successMsg);
  NGOForm.reset();
  
  // Remove success message after 5 seconds
  setTimeout(() => {
    successMsg.remove();
  }, 5000);
  
  window.scrollTo(0, 0);
});

// Contact Form
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const formData = {
    name: document.getElementById('contactName').value,
    email: document.getElementById('contactEmail').value,
    message: document.getElementById('contactMessage').value
  };
  
  // Show success message
  const successMsg = document.createElement('div');
  successMsg.className = 'success-message';
  successMsg.textContent = 'Thank you for reaching out! We\'ll get back to you as soon as possible.';
  
  contactForm.insertAdjacentElement('beforebegin', successMsg);
  contactForm.reset();
  
  // Remove success message after 5 seconds
  setTimeout(() => {
    successMsg.remove();
  }, 5000);
  
  window.scrollTo(0, 0);
});

// Donations Page
const donateButtons = document.querySelectorAll('.btn-donate');

donateButtons.forEach(button => {
  button.addEventListener('click', () => {
    alert('Thank you for your interest in donating! Payment processing will be integrated soon.');
  });
});

// Gallery Carousel
const galleryImages = [
  'gallery/1.jpeg',
  'gallery/2.jpeg',
  'gallery/3.jpeg',
  'gallery/4.jpeg',
  'gallery/5.jpeg',
  'gallery/6.jpeg',
  'gallery/7.jpeg'
];

let currentImageIndex = 0;

const galleryImg = document.getElementById('gallery-img');
const imageCounter = document.getElementById('image-counter');
const galleryPrevBtn = document.getElementById('gallery-prev');
const galleryNextBtn = document.getElementById('gallery-next');

function updateGalleryImage() {
  if (galleryImg && imageCounter) {
    // Add fade effect
    galleryImg.classList.add('fade');
    
    setTimeout(() => {
      galleryImg.src = galleryImages[currentImageIndex];
      galleryImg.alt = `Gallery Photo ${currentImageIndex + 1}`;
      imageCounter.textContent = `${currentImageIndex + 1} / ${galleryImages.length}`;
      galleryImg.classList.remove('fade');
    }, 150);
  }
}

function nextImage() {
  currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
  updateGalleryImage();
}

setInterval(() => {
  nextImage();
}, 3000);

function prevImage() {
  currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
  updateGalleryImage();
}

if (galleryPrevBtn && galleryNextBtn) {
  galleryPrevBtn.addEventListener('click', prevImage);
  galleryNextBtn.addEventListener('click', nextImage);
}

// Keyboard navigation for gallery
document.addEventListener('keydown', (e) => {
  const galleryPage = document.getElementById('gallery');
  if (galleryPage && galleryPage.classList.contains('active')) {
    if (e.key === 'ArrowLeft') {
      prevImage();
    } else if (e.key === 'ArrowRight') {
      nextImage();
    }
  }
});

// Initialize
renderQuestion();