
document.addEventListener('DOMContentLoaded', function() {
    const noBtn = document.getElementById('noBtn');
    const yesBtn = document.getElementById('yesBtn');
    const container = document.querySelector('.container');
    
    // Modern escape effect with smooth animation
    noBtn.addEventListener('mouseover', function() {
        const btnRect = noBtn.getBoundingClientRect();
        const maxX = window.innerWidth - btnRect.width - 20;
        const maxY = window.innerHeight - btnRect.height - 20;
        
        // Calculate position that keeps button visible
        const randomX = Math.max(20, Math.floor(Math.random() * maxX));
        const randomY = Math.max(20, Math.floor(Math.random() * maxY));
        
        // Smooth transition with transform
        noBtn.style.transition = 'transform 0.3s ease-out';
        noBtn.style.transform = `translate(${randomX - btnRect.left}px, ${randomY - btnRect.top}px)`;
        
        // Add subtle container shake effect
        container.style.transform = 'translateX(4px)';
        setTimeout(() => {
            container.style.transform = 'translateX(-4px)';
            setTimeout(() => {
                container.style.transform = '';
            }, 100);
        }, 100);
    });
    
    // Reset transform after animation
    noBtn.addEventListener('transitionend', function() {
        const computedStyle = window.getComputedStyle(noBtn);
        const matrix = new DOMMatrix(computedStyle.transform);
        noBtn.style.position = 'absolute';
        noBtn.style.left = `${matrix.m41}px`;
        noBtn.style.top = `${matrix.m42}px`;
        noBtn.style.transform = '';
    });
    
    // Modern yes button action with confetti
    yesBtn.addEventListener('click', function() {
        // Create confetti effect
        for (let i = 0; i < 100; i++) {
            createConfetti();
        }
        
        // Modern alert alternative
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 flex items-center justify-center bg-black/50 z-50';
        modal.innerHTML = `
            <div class="bg-white p-8 rounded-2xl max-w-sm text-center animate-bounce-in">
                <h2 class="text-2xl font-bold text-pink-500 mb-4">I knew it!</h2>
                <p class="text-gray-700 mb-6">I love you too! ❤️</p>
                <button class="bg-pink-500 text-white px-6 py-2 rounded-full">
                    Close
                </button>
            </div>
        `;
        document.body.appendChild(modal);
        
        modal.querySelector('button').addEventListener('click', () => {
            modal.remove();
        });
    });
    
    // Prevent tab navigation to the No button
    noBtn.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            e.preventDefault();
            yesBtn.focus();
        }
    });
    
    // Confetti creation function
    function createConfetti() {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.backgroundColor = `hsl(${Math.random() * 60 + 330}, 100%, 50%)`;
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        confetti.style.width = Math.random() * 10 + 5 + 'px';
        confetti.style.height = Math.random() * 10 + 5 + 'px';
        document.body.appendChild(confetti);
        
        const animation = confetti.animate([
            { top: '-10px', opacity: 1 },
            { top: window.innerHeight + 'px', opacity: 0 }
        ], {
            duration: Math.random() * 3000 + 2000,
            easing: 'cubic-bezier(0.1, 0.8, 0.3, 1)'
        });
        
        animation.onfinish = () => confetti.remove();
    }
});