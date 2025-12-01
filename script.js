// Check if page is opened via file:// protocol
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.protocol === 'file:') {
        const container = document.querySelector('.container');
        if (container) {
            container.innerHTML = `
                <div style="text-align: center; padding: 40px; background: white; border-radius: 20px;">
                    <div style="font-size: 4em; margin-bottom: 20px;">⚠️</div>
                    <h2 style="color: #667eea; margin-bottom: 20px;">Server Required</h2>
                    <p style="color: #555; margin-bottom: 30px; line-height: 1.6;">
                        This page must be opened through a web server!<br>
                        FormSubmit requires HTTP/HTTPS to work properly.
                    </p>
                    <div style="background: #f5f7fa; padding: 20px; border-radius: 10px; text-align: left; margin-bottom: 20px;">
                        <h3 style="color: #333; margin-bottom: 15px;">Quick Start Options:</h3>
                        <div style="margin-bottom: 15px;">
                            <strong style="color: #667eea;">Option 1 - Python (Recommended):</strong>
                            <code style="display: block; background: white; padding: 10px; margin-top: 5px; border-radius: 5px; color: #333;">
                                python -m http.server 8000
                            </code>
                            <p style="margin-top: 5px; color: #666; font-size: 0.9em;">Then open: <strong>http://localhost:8000</strong></p>
                        </div>
                        <div style="margin-bottom: 15px;">
                            <strong style="color: #667eea;">Option 2 - Node.js:</strong>
                            <code style="display: block; background: white; padding: 10px; margin-top: 5px; border-radius: 5px; color: #333;">
                                npx http-server
                            </code>
                        </div>
                        <div>
                            <strong style="color: #667eea;">Option 3 - VS Code:</strong>
                            <p style="margin-top: 5px; color: #666; font-size: 0.9em;">Install "Live Server" extension and click "Go Live"</p>
                        </div>
                    </div>
                    <p style="color: #999; font-size: 0.9em;">See SERVER_SETUP.md for detailed instructions</p>
                </div>
            `;
        }
        return;
    }
    
    const form = document.getElementById('contactForm');
    const contactInput = document.getElementById('contact');
    const submitBtn = form ? form.querySelector('.submit-btn') : null;
    
    // Restrict contact input to numbers only
    if (contactInput) {
        contactInput.addEventListener('input', function(e) {
            // Remove any non-numeric characters
            this.value = this.value.replace(/[^0-9]/g, '');
        });
        
        contactInput.addEventListener('keypress', function(e) {
            // Prevent non-numeric characters from being typed
            const char = String.fromCharCode(e.which);
            if (!/[0-9]/.test(char)) {
                e.preventDefault();
            }
        });
    }
    
    if (form) {
        form.addEventListener('submit', function(e) {
            const name = document.getElementById('name').value.trim();
            const contact = document.getElementById('contact').value.trim();
            
            // Basic validation
            if (!name || !contact) {
                e.preventDefault();
                alert('Please fill in all fields');
                return;
            }
            
            // Validate contact number is numeric only
            if (!/^[0-9]+$/.test(contact)) {
                e.preventDefault();
                alert('Contact number must contain only numbers');
                return;
            }
            
            // Validate contact number length
            if (contact.length < 10) {
                e.preventDefault();
                alert('Please enter a valid contact number (at least 10 digits)');
                return;
            }
            
            // Store user data in sessionStorage before form submission
            sessionStorage.setItem('userName', name);
            sessionStorage.setItem('userContact', contact);
            
            // Calculate redirect URL
            const currentPath = window.location.pathname;
            const basePath = currentPath.substring(0, currentPath.lastIndexOf('/') + 1);
            const nextUrl = window.location.origin + basePath + 'portfolio.html';
            
            // Set the redirect URL for FormSubmit
            const nextInput = form.querySelector('input[name="_next"]');
            if (nextInput) {
                nextInput.value = nextUrl;
            }
            
            // Disable submit button and show loading state
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Sending...';
            }
            
            // Submit form via fetch to handle redirect manually
            e.preventDefault();
            
            // Prepare form data
            const formData = new FormData(form);
            
            // Submit to FormSubmit
            fetch(form.action, {
                method: 'POST',
                body: formData
            })
            .then(function(response) {
                // Redirect to portfolio page after submission
                window.location.href = nextUrl;
            })
            .catch(function(error) {
                console.error('Form submission error:', error);
                // Still redirect even if there's an error
                window.location.href = nextUrl;
            });
        });
    }
    
    // Load user data on portfolio page
    const userNameElement = document.getElementById('userName');
    const userContactElement = document.getElementById('userContact');
    
    if (userNameElement) {
        const storedName = sessionStorage.getItem('userName');
        const storedContact = sessionStorage.getItem('userContact');
        
        if (storedName) {
            userNameElement.textContent = storedName;
        } else {
            userNameElement.textContent = 'Guest';
        }
        
        if (userContactElement && storedContact) {
            userContactElement.textContent = storedContact;
        } else if (userContactElement) {
            userContactElement.textContent = 'Not provided';
        }
    }
});

