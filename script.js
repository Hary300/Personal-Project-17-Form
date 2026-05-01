const isSuccess = Math.random() > 0.5;
const form = document.querySelector('form');

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const nama = this.querySelector('#nama');
  const email = this.querySelector('#email');
  const pesan = this.querySelector('#pesan');

  let isValid = true;

  const errorContainers = this.querySelectorAll('.error-container');
  const submitButton = this.querySelector('.submit-button');

  errorContainers.forEach((container) => {
    container.innerText = '';
  });

  isValid = validateField(nama, `Nama tidak boleh kosong`) && isValid;
  isValid = validateField(email, `Email tidak boleh kosong`) && isValid;
  isValid = validateField(pesan, `Pesan tidak boleh kosong`) && isValid;

  if (isValid === true) {
    const formInputs = form.querySelectorAll('.user-input');
    formInputs.forEach((i) => {
      i.disabled = true;
    });
    submitButton.disabled = true;
    submitButton.innerText = 'Sending...';

    setTimeout(() => {
      form.reset();
      formInputs.forEach((i) => {
        i.disabled = false;
      });

      submitButton.disabled = false;
      submitButton.innerText = 'Submit';
      document.body.classList.add('overflow-hidden');
      renderModal(isSuccess);
    }, 500);
  }
});

function validateField(inputElement, message) {
  const container = inputElement.closest('.container');
  const formInput = container.querySelector('.user-input');
  const errorContainer = container.querySelector('.error-container');

  if (inputElement.value.trim() === '') {
    formInput.classList.add('border-red-500');
    errorContainer.innerText = message;
    return false;
  } else {
    formInput.classList.remove('border-red-500');
  }
  return true;
}

const modal = document.querySelector('.modal');

function renderModal(isSuccess) {
  const title = modal.querySelector('.title');
  const successMessage = 'Success!!!';
  const errorMessage = 'Error!!';
  if (isSuccess) {
    title.innerText = successMessage;
  } else {
    title.innerText = errorMessage;
  }

  modal.classList.remove('opacity-0', 'scale-95', 'pointer-events-none');
  modal.classList.add('opacity-100', 'scale-100', 'pointer-events-auto');
}

document.addEventListener('click', function (e) {
  const isCloseButton = e.target.closest('.close-button');
  const isOverlay = e.target.closest('.overlay');

  if (isCloseButton || isOverlay) {
    modal.classList.remove('opacity-100', 'scale-100', 'pointer-events-auto');
    modal.classList.add('opacity-0', 'scale-95', 'pointer-events-none');
    document.body.classList.remove('overflow-hidden');
  }
});
