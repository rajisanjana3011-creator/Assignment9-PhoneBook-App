let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

// Save or Update Contact
function addOrUpdateContact() {
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const email = document.getElementById("email").value;
  const editIndex = document.getElementById("editIndex").value;

  if (!name || !phone) {
    alert("Name and Phone required");
    return;
  }

  const contact = { name, phone, email };

  if (editIndex === "") {
    contacts.push(contact);
  } else {
    contacts[editIndex] = contact;
  }

  localStorage.setItem("contacts", JSON.stringify(contacts));
  clearForm();
  displayContacts(contacts);
}

// Display Contacts
function displayContacts(data) {
  const list = document.getElementById("contactList");
  list.innerHTML = "";

  data.forEach((c, index) => {
    const li = document.createElement("li");
    li.className = "list-group-item";

    li.innerHTML = `
      <div>
        <strong>${c.name}</strong><br>
        📞 ${c.phone}<br>
        📧 ${c.email || ""}
      </div>
      <div class="actions">
        <i class="fa fa-edit text-primary" onclick="editContact(${index})"></i>
        <i class="fa fa-trash text-danger" onclick="deleteContact(${index})"></i>
      </div>
    `;

    list.appendChild(li);
  });
}

// Edit
function editContact(index) {
  const c = contacts[index];

  document.getElementById("name").value = c.name;
  document.getElementById("phone").value = c.phone;
  document.getElementById("email").value = c.email;
  document.getElementById("editIndex").value = index;
}

// Delete
function deleteContact(index) {
  if (confirm("Delete this contact?")) {
    contacts.splice(index, 1);
    localStorage.setItem("contacts", JSON.stringify(contacts));
    displayContacts(contacts);
  }
}

// Clear Form
function clearForm() {
  document.getElementById("name").value = "";
  document.getElementById("phone").value = "";
  document.getElementById("email").value = "";
  document.getElementById("editIndex").value = "";
}

// Search
document.getElementById("search").addEventListener("input", function () {
  const value = this.value.toLowerCase();

  const filtered = contacts.filter(c =>
    c.name.toLowerCase().includes(value) ||
    c.phone.includes(value)
  );

  displayContacts(filtered);
});

// Load FakeStore API Users
async function loadAPI() {
  try {
    const res = await fetch("https://fakestoreapi.com/users");
    const data = await res.json();

    const apiContacts = data.map(user => ({
      name: user.name.firstname + " " + user.name.lastname,
      phone: user.phone,
      email: user.email
    }));

    contacts = [...contacts, ...apiContacts];
    localStorage.setItem("contacts", JSON.stringify(contacts));
    displayContacts(contacts);

  } catch (err) {
    alert("API Error");
  }
}

// Initial Load
displayContacts(contacts);