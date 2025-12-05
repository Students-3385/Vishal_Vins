// Enhanced Auth System with Drag & Effects
class EnhancedAuthSystem {
    constructor() {
        this.isDragging = false;
        this.dragOffset = { x: 0, y: 0 };
        this.particles = [];
        this.init();
    }
    
    init() {
        this.setupParticles();
        this.setupDrag();
        this.setupForms();
        this.setupAnimations();
        this.setupSoundEffects();
        this.setupDemoLogin();
    }
    
    setupParticles() {
        const container = document.getElementById('particles');
        if (!container) return;
        
        // Create particles
        for (let i = 0; i < 50; i++) {
            this.createParticle(container);
        }
        
        // Animate particles
        this.animateParticles();
    }
    
    createParticle(container) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random properties
        const size = Math.random() * 3 + 1;
        const color = this.getRandomColor();
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const duration = Math.random() * 10 + 5;
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: 50%;
            left: ${x}%;
            top: ${y}%;
            opacity: ${Math.random() * 0.5 + 0.2};
            box-shadow: 0 0 ${size * 2}px ${color};
            animation: floatParticle ${duration}s linear infinite;
        `;
        
        container.appendChild(particle);
        this.particles.push({
            element: particle,
            x, y,
            speedX: (Math.random() - 0.5) * 0.5,
            speedY: (Math.random() - 0.5) * 0.5,
            amplitude: Math.random() * 20 + 10,
            frequency: Math.random() * 0.05 + 0.02
        });
    }
    
    getRandomColor() {
        const colors = [
            'var(--neon-pink)',
            'var(--neon-blue)',
            'var(--neon-green)',
            'var(--neon-purple)',
            'var(--neon-yellow)'
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    animateParticles() {
        const update = () => {
            this.particles.forEach(particle => {
                particle.x += particle.speedX;
                particle.y += particle.speedY;
                
                // Bounce off edges
                if (particle.x < 0 || particle.x > 100) particle.speedX *= -1;
                if (particle.y < 0 || particle.y > 100) particle.speedY *= -1;
                
                // Add wave motion
                const waveX = Math.sin(Date.now() * particle.frequency) * particle.amplitude;
                const waveY = Math.cos(Date.now() * particle.frequency) * particle.amplitude;
                
                particle.element.style.left = `calc(${particle.x}% + ${waveX}px)`;
                particle.element.style.top = `calc(${particle.y}% + ${waveY}px)`;
            });
            
            requestAnimationFrame(update);
        };
        
        update();
    }
    
    setupDrag() {
        const container = document.getElementById('draggableContainer');
        const card = document.getElementById('loginCard');
        
        if (!container || !card) return;
        
        let startX, startY, initialX, initialY;
        
        // Mouse events
        card.addEventListener('mousedown', (e) => {
            if (e.target.tagName === 'INPUT' || 
                e.target.tagName === 'BUTTON' || 
                e.target.tagName === 'SELECT' ||
                e.target.closest('button') ||
                e.target.closest('input') ||
                e.target.closest('select')) {
                return;
            }
            
            this.isDragging = true;
            container.classList.add('dragging');
            
            startX = e.clientX;
            startY = e.clientY;
            initialX = container.offsetLeft;
            initialY = container.offsetTop;
            
            this.playSound('clickSound');
        });
        
        document.addEventListener('mousemove', (e) => {
            if (!this.isDragging) return;
            
            e.preventDefault();
            
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            
            const newX = initialX + dx;
            const newY = initialY + dy;
            
            // Keep within viewport
            const maxX = window.innerWidth - container.offsetWidth;
            const maxY = window.innerHeight - container.offsetHeight;
            
            container.style.left = `${Math.max(0, Math.min(newX, maxX))}px`;
            container.style.top = `${Math.max(0, Math.min(newY, maxY))}px`;
            container.style.transform = 'none';
        });
        
        document.addEventListener('mouseup', () => {
            this.isDragging = false;
            container.classList.remove('dragging');
            this.playSound('clickSound');
        });
        
        // Touch events for mobile
        card.addEventListener('touchstart', (e) => {
            if (e.target.tagName === 'INPUT' || 
                e.target.tagName === 'BUTTON' || 
                e.target.tagName === 'SELECT') {
                return;
            }
            
            this.isDragging = true;
            container.classList.add('dragging');
            
            const touch = e.touches[0];
            startX = touch.clientX;
            startY = touch.clientY;
            initialX = container.offsetLeft;
            initialY = container.offsetTop;
            
            e.preventDefault();
        });
        
        document.addEventListener('touchmove', (e) => {
            if (!this.isDragging) return;
            
            const touch = e.touches[0];
            const dx = touch.clientX - startX;
            const dy = touch.clientY - startY;
            
            const newX = initialX + dx;
            const newY = initialY + dy;
            
            // Keep within viewport
            const maxX = window.innerWidth - container.offsetWidth;
            const maxY = window.innerHeight - container.offsetHeight;
            
            container.style.left = `${Math.max(0, Math.min(newX, maxX))}px`;
            container.style.top = `${Math.max(0, Math.min(newY, maxY))}px`;
            container.style.transform = 'none';
            
            e.preventDefault();
        });
        
        document.addEventListener('touchend', () => {
            this.isDragging = false;
            container.classList.remove('dragging');
        });
    }
    
    setupForms() {
        // Tab switching
        const tabButtons = document.querySelectorAll('.tab-btn');
        const forms = document.querySelectorAll('.auth-form');
        const switchLinks = document.querySelectorAll('.switch-link');
        
        tabButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const tab = btn.dataset.tab;
                
                // Update active tab
                tabButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                // Show corresponding form
                forms.forEach(form => {
                    form.classList.remove('active');
                    if (form.id === `${tab}Form`) {
                        form.classList.add('active');
                    }
                });
                
                this.playSound('hoverSound');
            });
        });
        
        switchLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const tab = link.dataset.tab;
                
                // Switch to tab
                tabButtons.forEach(btn => {
                    btn.classList.remove('active');
                    if (btn.dataset.tab === tab) {
                        btn.classList.add('active');
                    }
                });
                
                // Show corresponding form
                forms.forEach(form => {
                    form.classList.remove('active');
                    if (form.id === `${tab}Form`) {
                        form.classList.add('active');
                    }
                });
                
                this.playSound('clickSound');
            });
        });
        
        // Form validation
        this.setupValidation();
        
        // Form submission
        const loginForm = document.getElementById('loginForm');
        const registerForm = document.getElementById('registerForm');
        
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }
        
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => this.handleRegister(e));
        }
        
        // Close button
        const closeBtn = document.getElementById('closeBtn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.playSound('clickSound');
                // Shake animation
                const card = document.getElementById('loginCard');
                card.style.animation = 'shake 0.5s ease';
                setTimeout(() => {
                    card.style.animation = '';
                }, 500);
            });
        }
    }
    
    setupValidation() {
        // Real-time validation
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');
        const regPasswordInput = document.getElementById('regPassword');
        
        if (emailInput) {
            emailInput.addEventListener('input', () => {
                this.validateEmail(emailInput.value);
            });
        }
        
        if (passwordInput) {
            passwordInput.addEventListener('input', () => {
                this.validatePassword(passwordInput.value);
            });
        }
        
        if (regPasswordInput) {
            regPasswordInput.addEventListener('input', () => {
                this.updatePasswordStrength(regPasswordInput.value);
            });
        }
        
        // Password visibility toggle
        const toggleButtons = document.querySelectorAll('.toggle-password');
        toggleButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const input = btn.parentElement.querySelector('input');
                const icon = btn.querySelector('i');
                
                if (input.type === 'password') {
                    input.type = 'text';
                    icon.className = 'fas fa-eye-slash';
                } else {
                    input.type = 'password';
                    icon.className = 'fas fa-eye';
                }
                
                this.playSound('clickSound');
            });
        });
    }
    
    setupAnimations() {
        // Add CSS for shake animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes shake {
                0%, 100% { transform: translateX(0); }
                10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
                20%, 40%, 60%, 80% { transform: translateX(5px); }
            }
            
            @keyframes floatParticle {
                0%, 100% { transform: translate(0, 0); }
                50% { transform: translate(10px, -10px); }
            }
        `;
        document.head.appendChild(style);
        
        // Hover effects on inputs
        const inputs = document.querySelectorAll('input, button, select');
        inputs.forEach(input => {
            input.addEventListener('mouseenter', () => {
                this.playSound('hoverSound');
            });
            
            input.addEventListener('focus', () => {
                input.parentElement.classList.add('focused');
            });
            
            input.addEventListener('blur', () => {
                input.parentElement.classList.remove('focused');
            });
        });
    }
    
    setupSoundEffects() {
        // Preload sounds
        this.sounds = {
            hover: document.getElementById('hoverSound'),
            click: document.getElementById('clickSound')
        };
        
        // Set volume
        Object.values(this.sounds).forEach(sound => {
            if (sound) sound.volume = 0.3;
        });
    }
    
    playSound(soundId) {
        const sound = document.getElementById(soundId);
        if (sound) {
            sound.currentTime = 0;
            sound.play().catch(e => console.log('Sound play failed:', e));
        }
    }
    
    setupDemoLogin() {
        const demoBtn = document.getElementById('demoLogin');
        if (!demoBtn) return;
        
        demoBtn.addEventListener('click', () => {
            this.playSound('clickSound');
            
            // Fill demo credentials
            document.getElementById('email').value = 'demo@vinschron.com';
            document.getElementById('password').value = 'Demo@123';
            
            // Trigger validation
            this.validateEmail('demo@vinschron.com');
            this.validatePassword('Demo@123');
            
            // Simulate login
            setTimeout(() => {
                this.showSuccess();
            }, 1000);
        });
    }
    
    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    validatePassword(password) {
        return password.length >= 8;
    }
    
    updatePasswordStrength(password) {
        const strengthBar = document.querySelector('.strength-fill');
        if (!strengthBar) return;
        
        let strength = 0;
        
        // Length check
        if (password.length >= 8) strength += 20;
        if (password.length >= 12) strength += 10;
        
        // Character type checks
        if (/[A-Z]/.test(password)) strength += 20;
        if (/[a-z]/.test(password)) strength += 20;
        if (/\d/.test(password)) strength += 20;
        if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength += 20;
        
        // Update bar
        strengthBar.style.width = `${Math.min(strength, 100)}%`;
        
        // Update color
        if (strength < 40) {
            strengthBar.style.background = 'linear-gradient(90deg, #ff0000, #ff4000)';
        } else if (strength < 70) {
            strengthBar.style.background = 'linear-gradient(90deg, #ff4000, #ffff00)';
        } else {
            strengthBar.style.background = 'linear-gradient(90deg, #ffff00, #00ff00)';
        }
    }
    
    async handleLogin(e) {
        e.preventDefault();
        this.playSound('clickSound');
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        // Validate
        if (!this.validateEmail(email)) {
            this.showError('Please enter a valid email address');
            return;
        }
        
        if (!this.validatePassword(password)) {
            this.showError('Password must be at least 8 characters');
            return;
        }
        
        // Show loading
        const submitBtn = e.target.querySelector('.btn-login-submit');
        const btnText = submitBtn.querySelector('.btn-text');
        const loader = submitBtn.querySelector('.btn-loader');
        
        btnText.style.opacity = '0.5';
        loader.style.display = 'block';
        submitBtn.disabled = true;
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Check credentials (demo or stored)
        const users = JSON.parse(localStorage.getItem('vinschron_users')) || [];
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user || (email === 'demo@vinschron.com' && password === 'Demo@123')) {
            // Save user session
            localStorage.setItem('vinschron_currentUser', JSON.stringify(
                user || {
                    email: 'demo@vinschron.com',
                    firstName: 'Demo',
                    lastName: 'User',
                    userType: 'developer'
                }
            ));
            
            // Show success
            this.showSuccess();
        } else {
            // Show error
            this.showError('Invalid email or password');
            
            // Reset button
            btnText.style.opacity = '1';
            loader.style.display = 'none';
            submitBtn.disabled = false;
            
            // Shake form
            e.target.style.animation = 'shake 0.5s ease';
            setTimeout(() => {
                e.target.style.animation = '';
            }, 500);
        }
    }
    
    async handleRegister(e) {
        e.preventDefault();
        this.playSound('clickSound');
        
        const firstName = document.getElementById('firstName').value;
        const email = document.getElementById('regEmail').value;
        const password = document.getElementById('regPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const terms = document.getElementById('terms').checked;
        
        // Validate
        if (!firstName) {
            this.showError('First name is required');
            return;
        }
        
        if (!this.validateEmail(email)) {
            this.showError('Please enter a valid email address');
            return;
        }
        
        if (!this.validatePassword(password)) {
            this.showError('Password must be at least 8 characters');
            return;
        }
        
        if (password !== confirmPassword) {
            this.showError('Passwords do not match');
            return;
        }
        
        if (!terms) {
            this.showError('You must accept the terms and conditions');
            return;
        }
        
        // Show loading
        const submitBtn = e.target.querySelector('.btn-register-submit');
        const btnText = submitBtn.querySelector('.btn-text');
        const loader = submitBtn.querySelector('.btn-loader');
        
        btnText.style.opacity = '0.5';
        loader.style.display = 'block';
        submitBtn.disabled = true;
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Save user
        const users = JSON.parse(localStorage.getItem('vinschron_users')) || [];
        
        // Check if email exists
        if (users.find(u => u.email === email)) {
            this.showError('Email already registered');
            
            btnText.style.opacity = '1';
            loader.style.display = 'none';
            submitBtn.disabled = false;
            return;
        }
        
        // Create new user
        const newUser = {
            id: Date.now().toString(),
            firstName,
            lastName: document.getElementById('lastName').value,
            email,
            password, // Note: In production, hash this!
            userType: document.getElementById('userType').value,
            createdAt: new Date().toISOString()
        };
        
        users.push(newUser);
        localStorage.setItem('vinschron_users', JSON.stringify(users));
        
        // Show success and switch to login
        this.showMessage('Registration successful! Please sign in.');
        
        setTimeout(() => {
            // Switch to login tab
            document.querySelector('.tab-btn[data-tab="login"]').click();
            
            // Reset button
            btnText.style.opacity = '1';
            loader.style.display = 'none';
            submitBtn.disabled = false;
            
            // Clear form
            e.target.reset();
        }, 2000);
    }
    
    showError(message) {
        this.showMessage(message, 'error');
    }
    
    showMessage(message, type = 'info') {
        // Create notification
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'error' ? 'rgba(255, 0, 0, 0.2)' : 'rgba(0, 255, 0, 0.2)'};
            backdrop-filter: blur(10px);
            border: 1px solid ${type === 'error' ? 'rgba(255, 0, 0, 0.3)' : 'rgba(0, 255, 0, 0.3)'};
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            z-index: 10000;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
    
    showSuccess() {
        const successMessage = document.getElementById('successMessage');
        if (successMessage) {
            successMessage.style.display = 'flex';
            
            // Go to dashboard button
            const dashboardBtn = document.getElementById('goToDashboard');
            if (dashboardBtn) {
                dashboardBtn.addEventListener('click', () => {
                    this.playSound('clickSound');
                    window.location.href = 'dashboard.html';
                });
            }
        }
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.enhancedAuth = new EnhancedAuthSystem();
    
    // Add notification animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
});