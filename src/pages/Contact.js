import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // =========================
  // FULL NAME
  // =========================

  function handleNameKeyDown(event) {
    const key = event.key;

    const allowedKeys = [
      "Backspace",
      "Delete",
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown",
      "Tab",
      "Home",
      "End"
    ];

    // Block numbers and special characters immediately
    if (!/^[A-Za-z ]$/.test(key) && !allowedKeys.includes(key)) {
      event.preventDefault();

      setErrors((previousErrors) => ({
        ...previousErrors,
        fullName: "Only letters and spaces are allowed."
      }));

      return;
    }

    // Maximum 30 characters
    if (
      /^[A-Za-z ]$/.test(key) &&
      formData.fullName.length >= 30
    ) {
      event.preventDefault();

      setErrors((previousErrors) => ({
        ...previousErrors,
        fullName: "Full Name cannot exceed 30 characters."
      }));

      return;
    }

    setErrors((previousErrors) => ({
      ...previousErrors,
      fullName: ""
    }));
  }

  function handleNameChange(event) {
    let value = event.target.value;

    // Remove anything that is not a letter or space
    value = value.replace(/[^A-Za-z ]/g, "");

    // Maximum 30 characters
    value = value.slice(0, 30);

    setFormData((previousData) => ({
      ...previousData,
      fullName: value
    }));

    if (value.length >= 30) {
      setErrors((previousErrors) => ({
        ...previousErrors,
        fullName: "Full Name has a maximum of 30 characters."
      }));
    } else {
      setErrors((previousErrors) => ({
        ...previousErrors,
        fullName: ""
      }));
    }
  }

  // =========================
  // EMAIL
  // =========================

  function handleEmailKeyDown(event) {
    // Block a number if it is the first character
    if (
      formData.email.length === 0 &&
      /^[0-9]$/.test(event.key)
    ) {
      event.preventDefault();

      setErrors((previousErrors) => ({
        ...previousErrors,
        email: "Email address cannot start with a number."
      }));

      return;
    }

    // Block spaces
    if (event.key === " ") {
      event.preventDefault();

      setErrors((previousErrors) => ({
        ...previousErrors,
        email: "Email address cannot contain spaces."
      }));
    }
  }

  function handleEmailChange(event) {
    let value = event.target.value;

    // Prevent pasted email from starting with a number
    if (/^[0-9]/.test(value)) {
      setErrors((previousErrors) => ({
        ...previousErrors,
        email: "Email address cannot start with a number."
      }));

      return;
    }

    // Remove spaces
    value = value.replace(/\s/g, "");

    setFormData((previousData) => ({
      ...previousData,
      email: value
    }));

    setErrors((previousErrors) => ({
      ...previousErrors,
      email: ""
    }));
  }

  // =========================
  // PHONE NUMBER
  // =========================

  function handlePhoneKeyDown(event) {
    const key = event.key;

    const allowedKeys = [
      "Backspace",
      "Delete",
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown",
      "Tab",
      "Home",
      "End"
    ];

    // Allow + only as the first character
    if (key === "+" && formData.phone.length === 0) {
      return;
    }

    // Allow numbers
    if (/^[0-9]$/.test(key)) {
      // Maximum 13 characters including +
      if (formData.phone.length >= 13) {
        event.preventDefault();

        setErrors((previousErrors) => ({
          ...previousErrors,
          phone: "Phone number cannot exceed 13 characters."
        }));

        return;
      }

      return;
    }

    // Allow editing/navigation keys
    if (allowedKeys.includes(key)) {
      return;
    }

    // Block everything else
    event.preventDefault();

    setErrors((previousErrors) => ({
      ...previousErrors,
      phone: "Phone number must start with + and contain numbers only."
    }));
  }

  function handlePhoneChange(event) {
    let value = event.target.value;

    // Allow only numbers and +
    value = value.replace(/[^0-9+]/g, "");

    // + must be first
    if (value.includes("+") && !value.startsWith("+")) {
      value = value.replace(/\+/g, "");
    }

    // Only one +
    if (value.indexOf("+") !== value.lastIndexOf("+")) {
      value =
        "+" +
        value.substring(1).replace(/\+/g, "");
    }

    // Maximum 13 characters
    value = value.slice(0, 13);

    setFormData((previousData) => ({
      ...previousData,
      phone: value
    }));

    // Must start with +
    if (value.length > 0 && !value.startsWith("+")) {
      setErrors((previousErrors) => ({
        ...previousErrors,
        phone:
          "Phone number must start with a country code, e.g. +266."
      }));

      return;
    }

    // Show message while the number is still short
    if (value.length > 0 && value.length < 13) {
      setErrors((previousErrors) => ({
        ...previousErrors,
        phone: "Phone number must contain 13 characters."
      }));

      return;
    }

    setErrors((previousErrors) => ({
      ...previousErrors,
      phone: ""
    }));
  }

  // =========================
  // SUBJECT AND MESSAGE
  // =========================

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  }

  // =========================
  // FORM SUBMISSION
  // =========================

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = {};

    // Full Name
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full Name is required.";
    } else if (formData.fullName.length > 30) {
      newErrors.fullName =
        "Full Name cannot exceed 30 characters.";
    }

    // Email
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (/^[0-9]/.test(formData.email)) {
      newErrors.email =
        "Email address cannot start with a number.";
    } else if (
      !/^[A-Za-z][A-Za-z0-9._%+-]*@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(
        formData.email
      )
    ) {
      newErrors.email =
        "Please enter a valid email address.";
    }

    // Phone
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!formData.phone.startsWith("+")) {
      newErrors.phone =
        "Phone number must start with a country code, e.g. +266.";
    } else if (formData.phone.length !== 13) {
      newErrors.phone =
        "Phone number must contain exactly 13 characters.";
    }

    // Subject
    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required.";
    }

    // Message
    if (!formData.message.trim()) {
      newErrors.message = "Message is required.";
    }

    setErrors(newErrors);

    // Stop submission if there are errors
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    // Successful submission
    setSubmitted(true);
  }

  return (
    <main className="contact-page">

      {!submitted ? (
        <>
          <h2>Contact Us</h2>

          <p>
            Book an appointment or send us a message.
          </p>

          <form onSubmit={handleSubmit}>

            {/* FULL NAME */}
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onKeyDown={handleNameKeyDown}
              onChange={handleNameChange}
              maxLength={30}
              required
            />

            {errors.fullName && (
              <p className="error">
                {errors.fullName}
              </p>
            )}

            {/* EMAIL */}
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onKeyDown={handleEmailKeyDown}
              onChange={handleEmailChange}
              required
            />

            {errors.email && (
              <p className="error">
                {errors.email}
              </p>
            )}

            {/* PHONE */}
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number (+266...)"
              value={formData.phone}
              onKeyDown={handlePhoneKeyDown}
              onChange={handlePhoneChange}
              maxLength={13}
              required
            />

            {errors.phone && (
              <p className="error">
                {errors.phone}
              </p>
            )}

            {/* SUBJECT */}
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />

            {errors.subject && (
              <p className="error">
                {errors.subject}
              </p>
            )}

            {/* MESSAGE */}
            <textarea
              name="message"
              placeholder="Message"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>

            {errors.message && (
              <p className="error">
                {errors.message}
              </p>
            )}

            <button type="submit">
              Send Message
            </button>

          </form>
        </>
      ) : (
        <section className="thank-you">

          <h2>
            Thank You for Choosing Luxe Beauty
          </h2>

          <p>
            Your message has been received with care.
          </p>

          <p>
            We look forward to welcoming you and creating
            a beauty experience tailored especially for you.
          </p>

          <p className="luxury-message">
            We can't wait to beautify you. ✨
          </p>

        </section>
      )}

    </main>
  );
}

export default Contact;