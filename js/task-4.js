const form = document.querySelector(".login-form");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const data = {};

  for (const [key, value] of formData) {
    const cleanValue = value.trim();

    if (cleanValue === "") {
      alert("All form fields must be filled in");
      return;
    }

    data[key] = cleanValue;
  }

  console.log(data);
  form.reset();
});
