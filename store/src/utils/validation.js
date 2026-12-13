// Checks the checkout form. Returns an object of error messages (empty = all good).
import { isBugOn } from "../bugs/bugs.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Is this a real-looking email?
function isValidEmail(email) {
  // 🐞 BUG: Fake Email only checks for an @ sign
  if (isBugOn("fake-email")) return email.includes("@");

  return EMAIL_PATTERN.test(email);
}

export function validateCheckout({ name, email }) {
  const errors = {};

  if (name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }

  if (email.trim() === "") {
    errors.email = "Please enter your email.";
  } else if (!isValidEmail(email.trim())) {
    errors.email =
      "That email doesn’t look right. Try something like you@example.com";
  }

  return errors;
}
