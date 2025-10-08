// Zodiac compatibility data
const zodiacCompatibility = {
    'Aries': {
        'Aries': 80, 'Taurus': 50, 'Gemini': 70, 'Cancer': 40, 'Leo': 90, 'Virgo': 45,
        'Libra': 60, 'Scorpio': 75, 'Sagittarius': 85, 'Capricorn': 55, 'Aquarius': 65, 'Pisces': 50
    },
    'Taurus': {
        'Aries': 50, 'Taurus': 85, 'Gemini': 45, 'Cancer': 75, 'Leo': 60, 'Virgo': 90,
        'Libra': 65, 'Scorpio': 80, 'Sagittarius': 40, 'Capricorn': 95, 'Aquarius': 50, 'Pisces': 70
    },
    'Gemini': {
        'Aries': 70, 'Taurus': 45, 'Gemini': 75, 'Cancer': 50, 'Leo': 65, 'Virgo': 60,
        'Libra': 85, 'Scorpio': 55, 'Sagittarius': 90, 'Capricorn': 40, 'Aquarius': 95, 'Pisces': 60
    },
    'Cancer': {
        'Aries': 40, 'Taurus': 75, 'Gemini': 50, 'Cancer': 90, 'Leo': 55, 'Virgo': 80,
        'Libra': 60, 'Scorpio': 95, 'Sagittarius': 45, 'Capricorn': 70, 'Aquarius': 50, 'Pisces': 85
    },
    'Leo': {
        'Aries': 90, 'Taurus': 60, 'Gemini': 65, 'Cancer': 55, 'Leo': 85, 'Virgo': 50,
        'Libra': 75, 'Scorpio': 70, 'Sagittarius': 80, 'Capricorn': 45, 'Aquarius': 60, 'Pisces': 65
    },
    'Virgo': {
        'Aries': 45, 'Taurus': 90, 'Gemini': 60, 'Cancer': 80, 'Leo': 50, 'Virgo': 85,
        'Libra': 70, 'Scorpio': 75, 'Sagittarius': 40, 'Capricorn': 95, 'Aquarius': 55, 'Pisces': 80
    },
    'Libra': {
        'Aries': 60, 'Taurus': 65, 'Gemini': 85, 'Cancer': 60, 'Leo': 75, 'Virgo': 70,
        'Libra': 90, 'Scorpio': 65, 'Sagittarius': 70, 'Capricorn': 60, 'Aquarius': 80, 'Pisces': 75
    },
    'Scorpio': {
        'Aries': 75, 'Taurus': 80, 'Gemini': 55, 'Cancer': 95, 'Leo': 70, 'Virgo': 75,
        'Libra': 65, 'Scorpio': 85, 'Sagittarius': 50, 'Capricorn': 80, 'Aquarius': 60, 'Pisces': 90
    },
    'Sagittarius': {
        'Aries': 85, 'Taurus': 40, 'Gemini': 90, 'Cancer': 45, 'Leo': 80, 'Virgo': 40,
        'Libra': 70, 'Scorpio': 50, 'Sagittarius': 80, 'Capricorn': 50, 'Aquarius': 85, 'Pisces': 65
    },
    'Capricorn': {
        'Aries': 55, 'Taurus': 95, 'Gemini': 40, 'Cancer': 70, 'Leo': 45, 'Virgo': 95,
        'Libra': 60, 'Scorpio': 80, 'Sagittarius': 50, 'Capricorn': 90, 'Aquarius': 55, 'Pisces': 75
    },
    'Aquarius': {
        'Aries': 65, 'Taurus': 50, 'Gemini': 95, 'Cancer': 50, 'Leo': 60, 'Virgo': 55,
        'Libra': 80, 'Scorpio': 60, 'Sagittarius': 85, 'Capricorn': 55, 'Aquarius': 85, 'Pisces': 70
    },
    'Pisces': {
        'Aries': 50, 'Taurus': 70, 'Gemini': 60, 'Cancer': 85, 'Leo': 65, 'Virgo': 80,
        'Libra': 75, 'Scorpio': 90, 'Sagittarius': 65, 'Capricorn': 75, 'Aquarius': 70, 'Pisces': 90
    }
};

// Love messages
const loveMessages = [
    "You guys are most alive when you're in love with each other. Cheerio!!",
    "Your love story is written in the stars! ✨",
    "Together, you create magic that others only dream of! 🌟",
    "Your hearts beat as one, creating a rhythm of pure love! 💕",
    "Love is in the air, and it's all around you two! 💖",
    "Your souls were destined to find each other in this lifetime! 💫",
    "The universe celebrates your love every single day! 🌈",
    "Together, you're an unstoppable force of love and joy! 💗",
    "Your love lights up the world around you! ✨",
    "You two are proof that true love exists! 💝"
];

// Function to clear input field
function clearInput(inputId) {
    document.getElementById(inputId).value = '';
    // Remove error class and message when clearing input
    document.getElementById(inputId).classList.remove('error');
    document.getElementById(inputId + '-error').style.display = 'none';
}

// Function to calculate love compatibility
function calculateLove() {
    // Reset all error states
    document.querySelectorAll('.error-message').forEach(el => el.style.display = 'none');
    document.querySelectorAll('.input-field, .zodiac-select').forEach(el => el.classList.remove('error'));
    
    // Get form values
    const name1 = document.getElementById('name1').value.trim();
    const name2 = document.getElementById('name2').value.trim();
    const zodiac1 = document.getElementById('zodiac1').value;
    const zodiac2 = document.getElementById('zodiac2').value;
    const gender1 = document.querySelector('input[name="gender1"]:checked');
    const gender2 = document.querySelector('input[name="gender2"]:checked');
    
    let hasError = false;
    
    // Validate form
    if (!name1) {
        document.getElementById('name1').classList.add('error');
        document.getElementById('name1-error').style.display = 'block';
        hasError = true;
    }
    
    if (!name2) {
        document.getElementById('name2').classList.add('error');
        document.getElementById('name2-error').style.display = 'block';
        hasError = true;
    }
    
    if (!zodiac1) {
        document.getElementById('zodiac1').classList.add('error');
        document.getElementById('zodiac1-error').style.display = 'block';
        hasError = true;
    }
    
    if (!zodiac2) {
        document.getElementById('zodiac2').classList.add('error');
        document.getElementById('zodiac2-error').style.display = 'block';
        hasError = true;
    }
    
    if (!gender1) {
        document.getElementById('gender1-error').style.display = 'block';
        hasError = true;
    }
    
    if (!gender2) {
        document.getElementById('gender2-error').style.display = 'block';
        hasError = true;
    }
    
    if (hasError) {
        return;
    }
    
    // Show loading animation
    document.getElementById('loading').style.display = 'block';
    
    // Simulate calculation time
    setTimeout(() => {
        // Get compatibility percentage based on zodiac signs
        let compatibility = zodiacCompatibility[zodiac1][zodiac2];
        
        // Add some randomness to make it more interesting (±10%)
        const randomFactor = Math.floor(Math.random() * 21) - 10;
        
        // Calculate final percentage
        let percentage = compatibility + randomFactor;
        percentage = Math.min(100, Math.max(0, percentage));
        
        // Get a random love message
        const randomMessage = loveMessages[Math.floor(Math.random() * loveMessages.length)];
        
        // Update result display
        document.getElementById('percentage').textContent = percentage + '%';
        document.getElementById('message').textContent = randomMessage;
        
        // Hide loading and form, show result
        document.getElementById('loading').style.display = 'none';
        document.getElementById('form-section').style.display = 'none';
        document.getElementById('result-section').style.display = 'block';
    }, 2000);
}

// Function to show form again
function showForm() {
    // Reset form
    document.getElementById('name1').value = '';
    document.getElementById('name2').value = '';
    document.getElementById('zodiac1').value = '';
    document.getElementById('zodiac2').value = '';
    document.querySelectorAll('input[name="gender1"]').forEach(radio => radio.checked = false);
    document.querySelectorAll('input[name="gender2"]').forEach(radio => radio.checked = false);
    
    // Reset error states
    document.querySelectorAll('.error-message').forEach(el => el.style.display = 'none');
    document.querySelectorAll('.input-field, .zodiac-select').forEach(el => el.classList.remove('error'));
    
    // Show form and hide result
    document.getElementById('form-section').style.display = 'block';
    document.getElementById('result-section').style.display = 'none';
}

// Allow Enter key to trigger calculation
document.getElementById('name1').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        calculateLove();
    }
});

document.getElementById('name2').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        calculateLove();
    }
});
