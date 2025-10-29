/* Tutorial 4
Example 3 JavaScript code
*/
console.log("Arjun's Output from Tutorial 4 Example 3");

document.getElementById("sendBtn").addEventListener("click", () => {

  const travelData = {
    name: "Arjun Patel",
    countries: [
      { name: "India", year: 2023 },
      { name: "Canada", year: 2022 },
      { name: "Japan", year: 2019 },
      { name: "France", year: 2021 }
    ]
  };

  const url = "https://thejsway-server.herokuapp.com/api/countries";

  fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(travelData)
  })
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} - ${response.statusText}`);
      }
      return response.json();
    })
    .then(result => {
      console.log("Server confirmation message:", result.message);
    })
    .catch(error => {
      console.error("Error sending data to server:", error);
    });
});