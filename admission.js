// Replace with your deployed Apps Script Web App URL
const API_URL = "https://script.google.com/macros/s/AKfycbwkujUyKcGcnsuE5MJoHLKTfDdvh8x7E5OIeOwgDNw9FDdd2A95HwFd7ewHAnWChx0WKA/exec";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("admissionForm");
  const msgEl = document.getElementById("message");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    let formData = {};
    new FormData(form).forEach((v,k)=>formData[k]=v);

    msgEl.textContent = "Submitting...";
    msgEl.style.color = "blue";

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if(result.status==="success"){
        msgEl.textContent = "Student added successfully ✔️";
        msgEl.style.color = "green";
        form.reset();
      } else {
        msgEl.textContent = "Error: " + (result.message || "Unknown error");
        msgEl.style.color = "red";
      }

    } catch(err) {
      msgEl.textContent = "Network error!";
      msgEl.style.color = "red";
      console.error(err);
    }
  });
});
