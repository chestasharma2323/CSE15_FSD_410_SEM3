const handleSubmit = (e) => {
  e.preventDefault();

  if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
    setMessageColor("red");
    setMessage("Please fill all fields.");
    return;
  }

  if (!validateEmail(formData.email)) {
    setMessageColor("red");
    setMessage("Invalid email.");
    return;
  }

  if (formData.password !== formData.confirmPassword) {
    setMessageColor("red");
    setMessage("Passwords do not match.");
    return;
  }

  // Store user details
  localStorage.setItem("user", JSON.stringify({
    name: formData.name,
    email: formData.email,
    password: formData.password,
  }));

  setMessageColor("green");
  setMessage("Signup Successful!");

  setFormData({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
};