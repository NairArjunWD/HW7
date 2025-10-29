/* Tutorial 4
Example 4 JavaScript code
*/
console.log("Arjun's Output from Tutorial 4 Example 4");

const form = document.getElementById("infoForm");
const table = document.getElementById("formDataTable");

// Function to clear previous table rows (keep header)
function clearTable() {
  while (table.rows.length > 1) {
    table.deleteRow(1);
  }
}

// Stop page reload
form.addEventListener("submit", (event) => {
  event.preventDefault(); 
  clearTable();

  const formData = new FormData(form);

  // Display all key value pairs in console and table
  for (const [key, value] of formData.entries()) {
    console.log(`${key}: ${value}`);

    const row = document.createElement("tr");
    const keyCell = document.createElement("td");
    const valueCell = document.createElement("td");

    keyCell.textContent = key;
    valueCell.textContent = value;

    row.appendChild(keyCell);
    row.appendChild(valueCell);
    table.appendChild(row);
  }
});