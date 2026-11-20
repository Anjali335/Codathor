// Main Application Script for Codathor

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
        });
    }

    // 2. Animated Word Rotator in Logo
    const words = document.querySelectorAll('.word');
    if (words.length > 0) {
        let currentWordIndex = 0;
        const maxWordIndex = words.length - 1;

        // Split letters into spans
        words.forEach(word => {
            const letters = word.textContent.split('');
            word.textContent = '';
            letters.forEach(letter => {
                const span = document.createElement('span');
                span.textContent = letter;
                span.className = 'letter';
                word.appendChild(span);
            });
        });

        const changeWord = () => {
            const currentWord = words[currentWordIndex];
            const nextWord = currentWordIndex === maxWordIndex ? words[0] : words[currentWordIndex + 1];

            // Animate current word letters out
            Array.from(currentWord.children).forEach((letter, i) => {
                setTimeout(() => {
                    letter.className = 'letter out';
                }, i * 80);
            });

            // Animate next word letters in
            nextWord.style.opacity = '1';
            Array.from(nextWord.children).forEach((letter, i) => {
                letter.className = 'letter behind';
                setTimeout(() => {
                    letter.className = 'letter in';
                }, 340 + i * 80);
            });

            currentWordIndex = currentWordIndex === maxWordIndex ? 0 : currentWordIndex + 1;
        };

        // Initialize first word
        words[0].style.opacity = '1';
        setInterval(changeWord, 3500);
    }

    // 3. Smooth scrolling for internal anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId && targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                    if (mobileMenu && mobileMenu.classList.contains('active')) {
                        mobileMenu.classList.remove('active');
                    }
                }
            }
        });
    });
});
