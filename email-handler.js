// js/email-handler.js
console.log('📧 Email handler loading...');

document.addEventListener('DOMContentLoaded', function() {
    console.log('📧 Email handler DOM ready');
    
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    
    if (!contactForm) {
        console.error('❌ Contact form not found');
        return;
    }
    
    console.log('✅ Contact form found');
    
    // Remove FormSubmit action if it exists
    contactForm.action = '';
    contactForm.method = 'POST';
    
    // Real-time validation
    const inputs = contactForm.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('focus', function() {
            this.classList.remove('invalid');
            const errorEl = document.getElementById(this.id + 'Error');
            if (errorEl) {
                errorEl.textContent = '';
                errorEl.classList.remove('visible');
            }
        });
        
        input.addEventListener('input', function() {
            if (this.classList.contains('invalid')) {
                validateField(this);
            }
        });
    });
    
    // Validate individual field
    function validateField(field) {
        const errorEl = document.getElementById(field.id + 'Error');
        let isValid = true;
        let errorMessage = '';
        
        if (!field.value.trim()) {
            isValid = false;
            errorMessage = `${field.name.charAt(0).toUpperCase() + field.name.slice(1)} is required`;
        } else if (field.type === 'email' && !isValidEmail(field.value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        } else if (field.id === 'name' && field.value.trim().length < 2) {
            isValid = false;
            errorMessage = 'Name must be at least 2 characters';
        } else if (field.id === 'subject' && field.value.trim().length < 3) {
            isValid = false;
            errorMessage = 'Subject must be at least 3 characters';
        } else if (field.id === 'message' && field.value.trim().length < 10) {
            isValid = false;
            errorMessage = 'Message must be at least 10 characters';
        }
        
        if (errorEl) {
            if (!isValid) {
                field.classList.add('invalid');
                field.classList.remove('valid');
                errorEl.textContent = errorMessage;
                errorEl.classList.add('visible');
            } else {
                field.classList.remove('invalid');
                field.classList.add('valid');
                errorEl.textContent = '';
                errorEl.classList.remove('visible');
            }
        }
        
        return isValid;
    }
    
    // Validate all fields
    function validateForm() {
        let isValid = true;
        
        inputs.forEach(input => {
            if (!validateField(input)) {
                isValid = false;
            }
        });
        
        return isValid;
    }
    
    // Handle form submission
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        console.log('📤 Form submitted');
        
        // Validate all fields
        if (!validateForm()) {
            showMessage('❌ Please fix the errors above', 'error');
            return;
        }
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Show loading
        const submitButton = contactForm.querySelector('.btn-primary');
        const originalHTML = submitButton.innerHTML;
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitButton.disabled = true;
        
        try {
            console.log('🚀 Sending email to backend...');
            
            const response = await fetch('/api/send-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name,
                    email,
                    subject,
                    message
                })
            });
            
            const data = await response.json();
            
            console.log('📨 Response:', data);
            
            if (response.ok) {
                console.log('✅ Email sent successfully!');
                showMessage('✅ Message sent successfully! I will get back to you soon.', 'success');
                
                // Reset form
                contactForm.reset();
                inputs.forEach(input => {
                    input.classList.remove('valid', 'invalid');
                });
                
                setTimeout(() => {
                    submitButton.innerHTML = originalHTML;
                    submitButton.disabled = false;
                }, 3000);
            } else {
                throw new Error(data.error || 'Failed to send email');
            }
            
        } catch (error) {
            console.error('❌ Error:', error);
            showMessage(`❌ ${error.message}`, 'error');
            submitButton.innerHTML = originalHTML;
            submitButton.disabled = false;
        }
    });
    
    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
    
    function showMessage(text, type) {
        if (formMessage) {
            formMessage.textContent = text;
            formMessage.className = `form-message ${type}`;
            
            setTimeout(() => {
                formMessage.className = 'form-message';
                formMessage.style.display = 'none';
            }, 5000);
        }
    }
    
    console.log('✅ Email handler initialized');
});