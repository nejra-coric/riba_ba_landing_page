// Smooth animations and interactive elements
document.addEventListener('DOMContentLoaded', function() {
    // Add typing effect to the main message
    const mainMessage = document.querySelector('.main-message h2');
    const originalText = mainMessage.textContent;
    mainMessage.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
        if (i < originalText.length) {
            mainMessage.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    };
    
    // Start typing effect after a short delay
    setTimeout(typeWriter, 500);
    
    // Add progress counter animation
    const progressText = document.querySelector('.progress-text');
    let counter = 0;
    const progressMessages = [
        'Rad u toku...',
        'Pripremamo sadržaj...',
        'Optimizujemo performanse...',
        'Testiramo funkcionalnosti...',
        'Finalizujemo dizajn...'
    ];
    
    setInterval(() => {
        progressText.textContent = progressMessages[counter];
        counter = (counter + 1) % progressMessages.length;
    }, 2000);
    
    // Add entrance animation to content
    const content = document.querySelector('.content');
    content.style.opacity = '0';
    content.style.transform = 'translateY(50px)';
    
    setTimeout(() => {
        content.style.transition = 'all 0.8s ease-out';
        content.style.opacity = '1';
        content.style.transform = 'translateY(0)';
    }, 200);
    
    // Add gear click interaction
    const gears = document.querySelectorAll('.gear');
    gears.forEach(gear => {
        gear.addEventListener('click', function() {
            this.style.animationPlayState = this.style.animationPlayState === 'paused' ? 'running' : 'paused';
        });
    });
    
    // Add hover effect to logo
    const logo = document.querySelector('.logo h1');
    logo.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
        this.style.transition = 'transform 0.3s ease';
    });
    
    logo.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
    
    // Add parallax effect to floating fish on mouse move (water currents)
    window.addEventListener('mousemove', function(e) {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        fish.forEach((fishElement, index) => {
            const speed = (index + 1) * 0.2;
            const x = (mouseX - 0.5) * speed * 25;
            const y = (mouseY - 0.5) * speed * 20;
            
            fishElement.style.transform += ` translate(${x}px, ${y}px)`;
        });
    });
    
    // Add water bubble effect
    setInterval(() => {
        const bubble = document.createElement('div');
        bubble.innerHTML = '💧';
        bubble.style.cssText = `
            position: fixed;
            left: ${Math.random() * 100}%;
            bottom: -50px;
            font-size: ${Math.random() * 20 + 10}px;
            opacity: ${Math.random() * 0.5 + 0.3};
            pointer-events: none;
            z-index: 1;
            animation: bubbleRise 4s linear forwards;
        `;
        
        document.body.appendChild(bubble);
        
        setTimeout(() => {
            bubble.remove();
        }, 4000);
    }, 800);
    
    // Add CSS for bubble animation
    const bubbleStyle = document.createElement('style');
    bubbleStyle.textContent = `
        @keyframes bubbleRise {
            0% {
                transform: translateY(0px) scale(0.5);
                opacity: 0.7;
            }
            50% {
                transform: translateY(-200px) scale(1);
                opacity: 0.4;
            }
            100% {
                transform: translateY(-400px) scale(1.2);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(bubbleStyle);
    
    // Add CSS for ripple animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Enhanced fish animations for water theme
    const fish = document.querySelectorAll('.fish');
    
    // Add swimming patterns to each fish
    fish.forEach((fishElement, index) => {
        // Add individual swimming patterns with water-like movement
        setInterval(() => {
            const moveX = (Math.random() - 0.5) * 40; // -20px to +20px
            const moveY = (Math.random() - 0.5) * 30; // -15px to +15px
            const rotate = (Math.random() - 0.5) * 20; // -10deg to +10deg
            
            fishElement.style.transform += ` translate(${moveX}px, ${moveY}px) rotate(${rotate}deg)`;
            
            // Reset transform occasionally to prevent overflow
            if (Math.random() < 0.15) {
                fishElement.style.transform = '';
            }
        }, 1500 + (index * 150)); // Faster, more dynamic timing
        
        // Add occasional "dive" effect
        setInterval(() => {
            if (Math.random() < 0.3) {
                fishElement.style.transform += ` translateY(50px) scale(0.8)`;
                setTimeout(() => {
                    fishElement.style.transform = fishElement.style.transform.replace(' translateY(50px) scale(0.8)', '');
                }, 1000);
            }
        }, 3000 + (index * 300));
    });
});
