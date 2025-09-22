document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();

  // Get form values
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const formMessage = document.getElementById('formMessage');

  // Basic validation
  if (!name || !email || !message) {
    formMessage.textContent = 'Please fill in all fields.';
    formMessage.style.color = 'red';
  } else {
    formMessage.textContent = 'Message sent successfully!';
    formMessage.style.color = 'green';

    // Clear the form
    document.getElementById('contactForm').reset();
  }
});