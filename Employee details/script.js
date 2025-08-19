document.getElementById("userForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const age = document.getElementById("age").value.trim();
  const position = document.getElementById("position").value.trim();

  const resultDiv = document.getElementById("result");
  resultDiv.innerHTML = `<strong>Name:</strong> ${name}<br>
                         <strong>Age:</strong> ${age}<br>
                         <strong>Position:</strong> ${position}`;
});
