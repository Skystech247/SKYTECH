function showLogin() {
            document.getElementById('loginPage').classList.add('active');
            document.getElementById('signupPage').classList.remove('active');
        }

        function showSignup() {
            document.getElementById('signupPage').classList.add('active');
            document.getElementById('loginPage').classList.remove('active');
        }

        function togglePassword(button) {
            const passwordInput = button.parentElement.querySelector('input');
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                button.textContent = '🙈';
            } else {
                passwordInput.type = 'password';
                button.textContent = '👁️';
            }
        }

        // Form submissions
        document.getElementById('loginForm').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Login functionality would be implemented here!');
        });

        document.getElementById('signupForm').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Sign up functionality would be implemented here!');
        });