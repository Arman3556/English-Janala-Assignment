
const lessonButtonsContainer = document.getElementById('lesson-buttons-container');


// ----- Fetch All Levels (API-01) -----
function loadLessons() {
    fetch('https://openapi.programming-hero.com/api/levels/all')
        .then(res => res.json())
        .then(data => {
            displayLessons(data.data);
        })
        .catch(error => console.error('Error loading lessons:', error));
}


// ----- Render Lesson Buttons -----
function displayLessons(lessons) {
    lessonButtonsContainer.innerHTML = ''; // clear old buttons if any

    lessons.forEach(lesson => {
        const button = document.createElement('button');
        button.classList.add('btn', 'btn-outline', 'btn-primary');
        button.innerHTML = `<i class="fa-solid fa-book-open-reader"></i> Lesson ${lesson.level_no}`;

        lessonButtonsContainer.appendChild(button);
    });
}

// Call it once, right away, so lessons load on page load
loadLessons();













const mainContent = document.getElementById('main-content')

const nameInput = document.getElementById('name-input');
const passwordInput = document.getElementById('password-input');
const loginBtn = document.getElementById('login-btn');
const logoutBtn = document.getElementById('logout-btn');

const bannerSection = document.getElementById('banner-section');
const navbar = document.getElementById('main-navbar');
const vocabularySection = document.getElementById('vocabulary-section');
const faqSection = document.getElementById('faq-section');

const faqBtn = document.getElementById('faq-btn');
const learnBtn = document.getElementById('learn-btn');


// Reusable Function: Toggle Visibility 
// Takes an array of elements to show, and an array of elements to hide
function toggleSections(elementsToShow, elementsToHide) {
    elementsToShow.forEach(el => el.classList.remove('hidden'));
    elementsToHide.forEach(el => el.classList.add('hidden'));
}


// Login Logic 
loginBtn.addEventListener('click', () => {
    const name = nameInput.value.trim();
    const password = passwordInput.value.trim();

    if (name === '') {
        alert('Please enter your name.');
        return;
    }

    if (password !== '123456') {
        alert('Incorrect password. Please try again.');
        return;
    }

    alert(`Welcome, ${name}! You're in!`);

    toggleSections(
        [navbar, vocabularySection, faqSection],  // show these
        [bannerSection]                           // hide this
    );

    mainContent.classList.add('pt-24');
});


// Logout Logic 
logoutBtn.addEventListener('click', () => {
    toggleSections(
        [bannerSection],                           // show this
        [navbar, vocabularySection, faqSection]    // hide these
    );

    mainContent.classList.remove('pt-24');

    nameInput.value = '';
    passwordInput.value = '';
});



// Reusable Function: Smooth Scroll 
function smoothScrollTo(targetElement) {
    targetElement.scrollIntoView({ behavior: 'smooth' });
}


// Smooth Scroll Buttons 
faqBtn.addEventListener('click', () => smoothScrollTo(faqSection));
learnBtn.addEventListener('click', () => smoothScrollTo(vocabularySection));

