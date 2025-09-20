document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("registrationform");
  const output = document.getElementById("output");

  form.addEventListener("submit", function (event) {
    event.preventDefault(); 

    let name = document.getElementById("name").value;
    let father = document.getElementById("fathername").value;
    let mother = document.getElementById("mothername").value;
    let dob = document.getElementById("dob").value;
    let phone = document.getElementById("phone").value;
    let email = document.getElementById("email").value;
    let gender = document.querySelector('input[name="gender"]:checked')?.value;
    let dept = document.querySelector('input[name="department"]:checked')?.value;
    let course = document.querySelector('input[name="course"]:checked')?.value;

    if (phone.length !== 10) {
      alert("Phone number must be 10 digits!");
      return;
    }

    let details = `
    Name: ${name}
    Father's Name: ${father}
    Mother's Name: ${mother}
    DOB: ${dob}
    Phone: ${phone}
    Email: ${email}
    Gender: ${gender}
    Department: ${dept}
    Course: ${course}
    `;

    output.textContent = details;
    alert("Form submitted successfully!");
  });
});
