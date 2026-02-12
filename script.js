const morseCodeDict = {
    'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.', 'F': '..-.', 'G': '--.', 'H': '....', 'I': '..', 'J': '.---',
    'K': '-.-', 'L': '.-..', 'M': '--', 'N': '-.', 'O': '---', 'P': '.--.', 'Q': '--.-', 'R': '.-.', 'S': '...', 'T': '-',
    'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-', 'Y': '-.--', 'Z': '--..',
    '0': '-----', '1': '.----', '2': '..---', '3': '...--', '4': '....-', '5': '.....', '6': '-....', '7': '--...', '8': '---..', '9': '----.',
    '.': '.-.-.-', ',': '--..--', '?': '..--..', '\'': '.----.', '!': '-.-.--', '/': '-..-.', '(': '-.--.', ')': '-.--.-', '&': '.-...',
    ':': '---...', ';': '-.-.-.', '=': '-...-', '+': '.-.-.', '-': '-....-', '_': '..--.-', '"': '.-..-.', '$': '...-..-', '@': '.--.-.'
};

const reverseMorseCodeDict = Object.fromEntries(Object.entries(morseCodeDict).map(([k, v]) => [v, k]));

// Translate text to Morse code
function translateToMorse() {
    const text = document.getElementById('textInput').value.toUpperCase().trim();
    let morseCode = '';
    
    for (let char of text) {
        if (char === ' ') {
            morseCode += ' / ';
        } else if (morseCodeDict[char]) {
            morseCode += morseCodeDict[char] + ' ';
        }
    }
    
    document.getElementById('morseOutput').value = morseCode.trim();
    animateTranslation('morseOutput');
}

// Translate Morse code to text
function translateToText() {
    const morse = document.getElementById('morseInput').value.trim();
    let text = '';
    
    const morseArr = morse.split(' ');
    
    for (let code of morseArr) {
        if (code === '/') {
            text += ' ';
        } else if (reverseMorseCodeDict[code]) {
            text += reverseMorseCodeDict[code];
        }
    }
    
    document.getElementById('textOutput').value = text.trim();
    animateTranslation('textOutput');
}

// Animation for translating output
function animateTranslation(outputId) {
    const output = document.getElementById(outputId);
    output.classList.add('translate-animation');
    
    setTimeout(() => {
        output.classList.remove('translate-animation');
    }, 1000);
}
