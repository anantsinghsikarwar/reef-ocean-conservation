const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

menuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});
// VOLUNTEER FORM VALIDATION
const volunteerForm = document.getElementById('volunteer-form');

if (volunteerForm) {
  volunteerForm.addEventListener('submit', function(e) {
    e.preventDefault(); // stops the page from refreshing on submit

    let isValid = true;

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');

    // Reset all errors first
    document.getElementById('name-error').classList.add('hidden');
    document.getElementById('email-error').classList.add('hidden');
    document.getElementById('phone-error').classList.add('hidden');

    // Validate name (not empty)
    if (name.value.trim() === '') {
      document.getElementById('name-error').classList.remove('hidden');
      isValid = false;
    }

    // Validate email (basic pattern check)
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value)) {
      document.getElementById('email-error').classList.remove('hidden');
      isValid = false;
    }

    // Validate phone (at least 10 digits)
    const phonePattern = /^[0-9]{10,}$/;
    if (!phonePattern.test(phone.value.replace(/\s/g, ''))) {
      document.getElementById('phone-error').classList.remove('hidden');
      isValid = false;
    }

    // If everything is valid, show success message and reset form
    if (isValid) {
      document.getElementById('success-msg').classList.remove('hidden');
      volunteerForm.reset();

      // Hide success message after 4 seconds
      setTimeout(() => {
        document.getElementById('success-msg').classList.add('hidden');
      }, 4000);
    }
  });
}
// DONATION TIER SELECTION
const tierCards = document.querySelectorAll('.tier-card');
const customAmountInput = document.getElementById('custom-amount');
const selectedAmountDisplay = document.getElementById('selected-amount');
const btnAmount = document.getElementById('btn-amount');

let selectedAmount = 0;

if (tierCards.length > 0) {
  tierCards.forEach(card => {
    card.addEventListener('click', () => {
      // Remove highlight from all cards first
      tierCards.forEach(c => {
        c.classList.remove('border-blue-600', 'bg-blue-50');
        c.classList.add('border-gray-200');
      });

      // Highlight the clicked card
      card.classList.remove('border-gray-200');
      card.classList.add('border-blue-600', 'bg-blue-50');

      // Update selected amount
      selectedAmount = card.getAttribute('data-amount');
      selectedAmountDisplay.textContent = '₹' + selectedAmount;
      btnAmount.textContent = selectedAmount;

      // Clear custom input since a tier was picked
      customAmountInput.value = '';
    });
  });

  // If user types a custom amount instead
  customAmountInput.addEventListener('input', () => {
    selectedAmount = customAmountInput.value || 0;
    selectedAmountDisplay.textContent = '₹' + selectedAmount;
    btnAmount.textContent = selectedAmount;

    // Remove highlight from all tier cards since custom is used
    tierCards.forEach(c => {
      c.classList.remove('border-blue-600', 'bg-blue-50');
      c.classList.add('border-gray-200');
    });
  });
}

// DONATE FORM VALIDATION
const donateForm = document.getElementById('donate-form');

if (donateForm) {
  donateForm.addEventListener('submit', function(e) {
    e.preventDefault();

    let isValid = true;
    const dName = document.getElementById('d-name');
    const dEmail = document.getElementById('d-email');

    document.getElementById('d-name-error').classList.add('hidden');
    document.getElementById('d-email-error').classList.add('hidden');

    if (dName.value.trim() === '') {
      document.getElementById('d-name-error').classList.remove('hidden');
      isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(dEmail.value)) {
      document.getElementById('d-email-error').classList.remove('hidden');
      isValid = false;
    }

    if (selectedAmount == 0) {
      alert('Please select or enter a donation amount');
      isValid = false;
    }

    if (isValid) {
      document.getElementById('donate-success').classList.remove('hidden');
      donateForm.reset();
      setTimeout(() => {
        document.getElementById('donate-success').classList.add('hidden');
      }, 4000);
    }
  });
}

// CONTACT FORM VALIDATION
const contactForm = document.getElementById('contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    let isValid = true;
    const cName = document.getElementById('c-name');
    const cEmail = document.getElementById('c-email');
    const cMessage = document.getElementById('c-message');

    document.getElementById('c-name-error').classList.add('hidden');
    document.getElementById('c-email-error').classList.add('hidden');
    document.getElementById('c-message-error').classList.add('hidden');

    if (cName.value.trim() === '') {
      document.getElementById('c-name-error').classList.remove('hidden');
      isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(cEmail.value)) {
      document.getElementById('c-email-error').classList.remove('hidden');
      isValid = false;
    }

    if (cMessage.value.trim() === '') {
      document.getElementById('c-message-error').classList.remove('hidden');
      isValid = false;
    }

    if (isValid) {
      document.getElementById('contact-success').classList.remove('hidden');
      contactForm.reset();
      setTimeout(() => {
        document.getElementById('contact-success').classList.add('hidden');
      }, 4000);
    }
  });
}