const form = document.querySelector('.feedback-form'),
  inputEmail = form.querySelector('input[name="email"]'),
  textareaMessage = form.querySelector('textarea[name="message"]'),
  jsonKey = 'feedback-form-state',
  savedData = localStorage.getItem('feedback-form-state'),
  formState = {
    email: '',
    message: '',
  };

if (savedData) {
  const savedDataParse = JSON.parse(savedData);
  inputEmail.value = savedDataParse.email;
  textareaMessage.value = savedDataParse.message;
  formState.email = savedDataParse.email;
  formState.message = savedDataParse.message;
}
form.addEventListener('input', () => {
  formState.email = inputEmail.value.trim();
  formState.message = textareaMessage.value.trim();
  localStorage.setItem(jsonKey, JSON.stringify(formState));
});

form.addEventListener('submit', e => {
  e.preventDefault();
  if (!formState.email || !formState.message) {
    alert('Fill please all fields');
  } else {
    console.log(formState);
    localStorage.removeItem(jsonKey);
    form.reset();
    formState.email = '';
    formState.message = '';
  }
});
