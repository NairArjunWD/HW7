/* Tutorial 4
Example 2 JavaScript code
*/
console.log("Arjun's Output from Tutorial 4 Example 2");

const input = document.getElementById("ghUser");
const button = document.getElementById("lookupBtn");
const table = document.getElementById("profile");
const avatarPara = document.getElementById("avatar");

function clearOutput() {
  // Keep the header row, remove any data rows
  while (table.rows.length > 1) {
    table.deleteRow(1);
  }
  avatarPara.textContent = "";
}

function renderProfile(user) {
  clearOutput();

  // Paragraph with the profile picture
  const img = document.createElement("img");
  img.src = user.avatar_url;
  img.alt = `${user.login}'s avatar`;
  img.referrerPolicy = "no-referrer"; // avoid referrer issues
  img.style.maxWidth = "160px";
  img.style.borderRadius = "8px";
  avatarPara.appendChild(img);

  // Table row: Name, Blog, Created
  const row = document.createElement("tr");

  const nameCell = document.createElement("td");
  nameCell.textContent = user.name || "(none)";
  row.appendChild(nameCell);

  const blogCell = document.createElement("td");
  if (user.blog && user.blog.trim() !== "") {
    const a = document.createElement("a");
    // Blog can be missing protocol; try to normalize a bit
    const blogUrl = user.blog.match(/^https?:\/\//i) ? user.blog : `https://${user.blog}`;
    a.href = blogUrl;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = user.blog;
    blogCell.appendChild(a);
  } else {
    blogCell.textContent = "(none)";
  }
  row.appendChild(blogCell);

  const createdCell = document.createElement("td");
  const created = new Date(user.created_at);
  createdCell.textContent = isNaN(created) ? user.created_at : created.toLocaleString();
  row.appendChild(createdCell);

  table.appendChild(row);
}

function lookup() {
  const login = input.value.trim();
  if (!login) {
    clearOutput();
    console.warn("Please enter a GitHub login.");
    return;
  }

  const url = `https://api.github.com/users/${encodeURIComponent(login)}`;

  fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} - ${response.statusText}`);
      }
      return response.json();
    })
    .then(user => {
      renderProfile(user);
      console.log(`Loaded profile for ${user.login}`);
    })
    .catch(err => {
      console.error("Error fetching GitHub user:", err);
      clearOutput();
    });
}

button.addEventListener("click", lookup);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    lookup();
  }
});