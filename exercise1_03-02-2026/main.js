function checkAge() {
  const age = document.getElementById('age').value;
  const message = document.getElementById('message');

  if (age === '') {
    message.textContent = 'Please enter your age!';
    return;
  }

  if (age >= 18) {
    message.textContent = 'Welcome to the class';
  } else {
    message.textContent = 'Ты слишком маленький для этого курса';
  }
}
