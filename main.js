// Fitness Pro - Main JavaScript File

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Initialize typed text effect
    initializeTypedText();
    
    // Initialize mobile menu
    initializeMobileMenu();
    
    // Initialize animations on scroll
    initializeScrollAnimations();
    
    // Initialize visitor counter animation
    initializeVisitorCounter();
    
    // Initialize daily quote rotation
    initializeDailyQuote();
    
    // Load saved progress
    loadProgress();
}

// Typed text effect for hero section
function initializeTypedText() {
    const typed = new Typed('#typed-text', {
        strings: [
            'TRANSFORME TON CORPS',
            'DÉPASSE TES LIMITES',
            'DEVIENS PLUS FORT',
            'ATTEINS TES OBJECTIFS'
        ],
        typeSpeed: 80,
        backSpeed: 50,
        backDelay: 2000,
        loop: true,
        showCursor: true,
        cursorChar: '|'
    });
}

// Mobile menu functionality
function initializeMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }
}

// Smooth scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Calculate IMC (Body Mass Index)
function calculateIMC() {
    const weight = parseFloat(document.getElementById('weight-imc').value);
    const height = parseFloat(document.getElementById('height-imc').value) / 100; // Convert cm to m
    
    if (!weight || !height || weight <= 0 || height <= 0) {
        alert('Veuillez entrer des valeurs valides');
        return;
    }
    
    const imc = weight / (height * height);
    const resultDiv = document.getElementById('imc-result');
    const imcValue = document.getElementById('imc-value');
    const imcCategory = document.getElementById('imc-category');
    
    let category = '';
    let color = '';
    
    if (imc < 18.5) {
        category = 'Insuffisance pondérale';
        color = 'text-blue-400';
    } else if (imc < 25) {
        category = 'Poids normal';
        color = 'text-green-400';
    } else if (imc < 30) {
        category = 'Surpoids';
        color = 'text-yellow-400';
    } else {
        category = 'Obésité';
        color = 'text-red-400';
    }
    
    imcValue.textContent = `IMC: ${imc.toFixed(1)}`;
    imcValue.className = `text-center font-bold text-lg ${color}`;
    imcCategory.textContent = category;
    imcCategory.className = `text-center text-sm mt-2 ${color}`;
    
    resultDiv.classList.remove('hidden');
    
    // Animate the result appearance
    anime({
        targets: resultDiv,
        opacity: [0, 1],
        translateY: [-20, 0],
        duration: 500,
        easing: 'easeOutQuart'
    });
}

// Calculate daily calories
function calculateCalories() {
    const weight = parseFloat(document.getElementById('weight-cal').value);
    const activity = parseFloat(document.getElementById('activity-cal').value);
    
    if (!weight || weight <= 0) {
        alert('Veuillez entrer un poids valide');
        return;
    }
    
    // Using Mifflin-St Jeor Equation (simplified)
    const calories = weight * 22 * activity;
    const resultDiv = document.getElementById('calories-result');
    const caloriesValue = document.getElementById('calories-value');
    
    caloriesValue.textContent = `${Math.round(calories)} kcal`;
    
    resultDiv.classList.remove('hidden');
    
    // Animate the result appearance
    anime({
        targets: resultDiv,
        opacity: [0, 1],
        translateY: [-20, 0],
        duration: 500,
        easing: 'easeOutQuart'
    });
}

// Calculate protein needs
function calculateProteins() {
    const weight = parseFloat(document.getElementById('weight-prot').value);
    const goal = parseFloat(document.getElementById('goal-prot').value);
    
    if (!weight || weight <= 0) {
        alert('Veuillez entrer un poids valide');
        return;
    }
    
    const proteins = weight * goal;
    const resultDiv = document.getElementById('proteins-result');
    const proteinsValue = document.getElementById('proteins-value');
    
    proteinsValue.textContent = `${Math.round(proteins)}g`;
    
    resultDiv.classList.remove('hidden');
    
    // Animate the result appearance
    anime({
        targets: resultDiv,
        opacity: [0, 1],
        translateY: [-20, 0],
        duration: 500,
        easing: 'easeOutQuart'
    });
}

// Update challenge progress
function updateProgress(challengeType) {
    const progressKey = `${challengeType}_progress`;
    let currentProgress = parseInt(localStorage.getItem(progressKey) || '0');
    
    // Increase progress by 10% (simulating daily completion)
    currentProgress = Math.min(currentProgress + 10, 100);
    
    // Save to localStorage
    localStorage.setItem(progressKey, currentProgress.toString());
    
    // Update UI
    const progressBar = document.getElementById(`${challengeType}-bar`);
    const progressText = document.getElementById(`${challengeType}-progress`);
    
    if (progressBar && progressText) {
        anime({
            targets: progressBar,
            width: `${currentProgress}%`,
            duration: 1000,
            easing: 'easeOutQuart'
        });
        
        progressText.textContent = `${currentProgress}%`;
        
        // Show completion message
        if (currentProgress === 100) {
            setTimeout(() => {
                alert(`Félicitations ! Tu as complété le défi ${challengeType === 'abs' ? '30 jours d\'abdos' : challengeType === 'pushups' ? '100 pompes' : 'Cardio intense'} !`);
            }, 1200);
        }
    }
}

// Load saved progress from localStorage
function loadProgress() {
    const challenges = ['abs', 'pushups', 'cardio'];
    
    challenges.forEach(challenge => {
        const progressKey = `${challenge}_progress`;
        const savedProgress = localStorage.getItem(progressKey);
        
        if (savedProgress) {
            const progress = parseInt(savedProgress);
            const progressBar = document.getElementById(`${challenge}-bar`);
            const progressText = document.getElementById(`${challenge}-progress`);
            
            if (progressBar && progressText) {
                progressBar.style.width = `${progress}%`;
                progressText.textContent = `${progress}%`;
            }
        }
    });
}

// Initialize scroll animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all cards and sections
    const animatedElements = document.querySelectorAll('.card-hover, section > div');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Initialize visitor counter animation
function initializeVisitorCounter() {
    const counter = document.getElementById('visitor-count');
    if (counter) {
        const target = 12847;
        let current = 12000;
        
        const increment = () => {
            if (current < target) {
                current += Math.ceil((target - current) / 50);
                counter.textContent = current.toLocaleString();
                requestAnimationFrame(increment);
            } else {
                counter.textContent = target.toLocaleString();
            }
        };
        
        // Start animation when element is visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    increment();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(counter);
    }
}

// Initialize daily quote rotation
function initializeDailyQuote() {
    const quotes = [
        {
            text: "Le seul mauvais entraînement est celui qui n'a pas eu lieu.",
            author: "Sagesse Fitness"
        },
        {
            text: "Votre corps peut le faire. C'est votre esprit qu'il faut convaincre.",
            author: "Arnold Schwarzenegger"
        },
        {
            text: "La différence entre le possible et l'impossible dépend de votre détermination.",
            author: "Tommy Lasorda"
        },
        {
            text: "Le succès est la somme de petits efforts, répétés jour après jour.",
            author: "Robert Collier"
        },
        {
            text: "Ne limitez pas vos défis, défiez vos limites.",
            author: "Jerry Dunn"
        }
    ];
    
    const quoteElement = document.getElementById('daily-quote');
    const authorElement = quoteElement?.nextElementSibling;
    
    if (quoteElement && authorElement) {
        // Get quote based on current day
        const today = new Date().getDate();
        const quoteIndex = today % quotes.length;
        const todayQuote = quotes[quoteIndex];
        
        quoteElement.textContent = `"${todayQuote.text}"`;
        authorElement.textContent = `- ${todayQuote.author}`;
    }
}

// Workout timer functionality (for workouts page)
let workoutTimer = null;
let timerSeconds = 0;
let isTimerRunning = false;

function startWorkoutTimer(seconds) {
    if (workoutTimer) {
        clearInterval(workoutTimer);
    }
    
    timerSeconds = seconds;
    isTimerRunning = true;
    
    const timerDisplay = document.getElementById('workout-timer');
    const startBtn = document.getElementById('start-timer-btn');
    const pauseBtn = document.getElementById('pause-timer-btn');
    
    if (startBtn) startBtn.style.display = 'none';
    if (pauseBtn) pauseBtn.style.display = 'inline-block';
    
    workoutTimer = setInterval(() => {
        if (timerSeconds > 0) {
            timerSeconds--;
            updateTimerDisplay(timerSeconds);
        } else {
            completeWorkoutTimer();
        }
    }, 1000);
}

function pauseWorkoutTimer() {
    if (workoutTimer) {
        clearInterval(workoutTimer);
        workoutTimer = null;
        isTimerRunning = false;
    }
    
    const startBtn = document.getElementById('start-timer-btn');
    const pauseBtn = document.getElementById('pause-timer-btn');
    
    if (startBtn) startBtn.style.display = 'inline-block';
    if (pauseBtn) pauseBtn.style.display = 'none';
}

function completeWorkoutTimer() {
    clearInterval(workoutTimer);
    workoutTimer = null;
    isTimerRunning = false;
    
    const startBtn = document.getElementById('start-timer-btn');
    const pauseBtn = document.getElementById('pause-timer-btn');
    
    if (startBtn) startBtn.style.display = 'inline-block';
    if (pauseBtn) pauseBtn.style.display = 'none';
    
    // Show completion message
    alert('Exercice terminé ! Excellent travail !');
}

function updateTimerDisplay(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    const display = `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
    
    const timerDisplay = document.getElementById('workout-timer');
    if (timerDisplay) {
        timerDisplay.textContent = display;
    }
}

// Filter workouts functionality (for workouts page)
function filterWorkouts(category) {
    const workouts = document.querySelectorAll('.workout-card');
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    // Update active filter button
    filterBtns.forEach(btn => {
        btn.classList.remove('bg-red-600', 'text-white');
        btn.classList.add('bg-gray-700', 'text-gray-300');
    });
    
    event.target.classList.remove('bg-gray-700', 'text-gray-300');
    event.target.classList.add('bg-red-600', 'text-white');
    
    // Filter workouts
    workouts.forEach(workout => {
        const workoutCategory = workout.dataset.category;
        
        if (category === 'all' || workoutCategory === category) {
            workout.style.display = 'block';
            anime({
                targets: workout,
                opacity: [0, 1],
                scale: [0.9, 1],
                duration: 300,
                easing: 'easeOutQuart'
            });
        } else {
            anime({
                targets: workout,
                opacity: [1, 0],
                scale: [1, 0.9],
                duration: 200,
                easing: 'easeInQuart',
                complete: () => {
                    workout.style.display = 'none';
                }
            });
        }
    });
}

// Class booking functionality (for classes page)
function bookClass(className, time, instructor) {
    const message = `Réservation confirmée pour le cours ${className} à ${time} avec ${instructor} !`;
    
    // Create and show notification
    showNotification(message, 'success');
    
    // Update button state
    const button = event.target;
    button.textContent = 'RÉSERVÉ';
    button.classList.remove('bg-red-600', 'hover:bg-red-700');
    button.classList.add('bg-green-600');
    button.disabled = true;
}

// Show notification function
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm transform translate-x-full transition-transform duration-300`;
    
    if (type === 'success') {
        notification.classList.add('bg-green-600', 'text-white');
    } else if (type === 'error') {
        notification.classList.add('bg-red-600', 'text-white');
    } else {
        notification.classList.add('bg-blue-600', 'text-white');
    }
    
    notification.innerHTML = `
        <div class="flex items-center">
            <span class="flex-1">${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" class="ml-4 text-white hover:text-gray-200">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"></path>
                </svg>
            </button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 300);
    }, 5000);
}

// Utility function to format time
function formatTime(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
        return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    } else {
        return `${minutes}:${secs.toString().padStart(2, '0')}`;
    }
}

// Export functions for global access
window.scrollToSection = scrollToSection;
window.calculateIMC = calculateIMC;
window.calculateCalories = calculateCalories;
window.calculateProteins = calculateProteins;
window.updateProgress = updateProgress;
window.startWorkoutTimer = startWorkoutTimer;
window.pauseWorkoutTimer = pauseWorkoutTimer;
window.filterWorkouts = filterWorkouts;
window.bookClass = bookClass;
window.showNotification = showNotification;