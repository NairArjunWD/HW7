/* Tutorial 4
Example 1 JavaScript code
*/
console.log("Arjun's Output from Tutorial 4 Example 1");

const url = "https://raw.githubusercontent.com/bpesquet/thejsway/master/resources/paintings.json";

fetch(url)
  .then(response => {
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  })
  .then(paintings => {
    const table = document.getElementById("paintings");

    paintings.forEach(painting => {
      const row = document.createElement("tr");

      const nameCell = document.createElement("td");
      nameCell.textContent = painting.name;
      row.appendChild(nameCell);

      const yearCell = document.createElement("td");
      yearCell.textContent = painting.year;
      row.appendChild(yearCell);

      const artistCell = document.createElement("td");
      artistCell.textContent = painting.artist;
      row.appendChild(artistCell);

      table.appendChild(row);
    });
  })
  .catch(error => {
    console.error("Error fetching painting data:", error);
  });