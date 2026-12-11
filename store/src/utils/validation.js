// Checks the checkout form. Returns an object of error messages (empty = all good).

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateCheckout({ name, email }) {
  const errors = {};

  if (name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }

  if (email.trim() === "") {
    errors.email = "Please enter your email.";
  } else if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email =
      "That email doesn’t look right. Try something like you@example.com";
  }

  return errors;
}
