let contacts = JSON.parse(localStorage.getItem("my_contacts")) || [];

const form = document.getElementById("contactForm");
const nameInput = document.getElementById("nameInput");
const numberInput = document.getElementById("numberInput");
const gmailInput = document.getElementById("gmailInput");

const contactList = document.getElementById("contactList");
const searchInput = document.getElementById("searchInput");
const clearSearch = document.getElementById("clearSearch");

function save() {
  localStorage.setItem("my_contacts", JSON.stringify(contacts));
}

function render(query = "") {
  contactList.innerHTML = "";

  let visible = contacts.filter(c =>
    (c.name + c.number + c.gmail).toLowerCase().includes(query.toLowerCase())
  );

  visible.forEach(c => {
    const li = document.createElement("li");
    li.className = "contact-card";

    li.innerHTML = `
      <div class="contact-info">
        <div><strong>${c.name}</strong></div>
        <div>📞 ${c.number}</div>
        <div>📧 ${c.gmail}</div>
      </div>

      <div class="actions">
        <button class="edit" onclick="editContact('${c.id}')">✎</button>
        <button class="delete" onclick="deleteContact('${c.id}')">🗑</button>
      </div>
    `;

    contactList.appendChild(li);
  });

  save();
}

form.addEventListener("submit", e => {
  e.preventDefault();

  const newContact = {
    id: Date.now().toString(),
    name: nameInput.value.trim(),
    number: numberInput.value.trim(),
    gmail: gmailInput.value.trim()
  };

  contacts.unshift(newContact);

  form.reset();
  render(searchInput.value);
});

function deleteContact(id) {
  if (confirm("Delete this contact?")) {
    contacts = contacts.filter(c => c.id !== id);
    render(searchInput.value);
  }
}

function editContact(id) {
  const c = contacts.find(x => x.id === id);

  let newName = prompt("Edit Name:", c.name);
  if (newName === null) return;

  let newNum = prompt("Edit Number:", c.number);
  if (newNum === null) return;

  let newGmail = prompt("Edit Gmail:", c.gmail);
  if (newGmail === null) return;

  c.name = newName.trim();
  c.number = newNum.trim();
  c.gmail = newGmail.trim();

  render(searchInput.value);
}

searchInput.addEventListener("input", () => {
  render(searchInput.value);
});

clearSearch.addEventListener("click", () => {
  searchInput.value = "";
  render("");
});

render();
