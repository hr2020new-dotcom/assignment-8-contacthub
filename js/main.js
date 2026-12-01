// ! Variables ---------------------------------------------
var addContactBtn = document.getElementById("addContactBtn");
var closeBtn = document.getElementById("closeBtn");
var cancelBtn = document.getElementById("cancelBtn");
var saveNewDataBtn = document.getElementById("saveNewDataBtn");
var saveUpdateDataBtn = document.getElementById("saveUpdateDataBtn");
var fullNameInput = document.getElementById("fullNameInput");
var phoneNumberInput = document.getElementById("phoneNumberInput");
var emailAddressInput = document.getElementById("emailAddressInput");
var addressInput = document.getElementById("addressInput");
var searchInput = document.getElementById("searchInput");
var group = document.getElementById("group");
var modalContainer = document.getElementById("modalContainer");
var contactBoxList = document.getElementById("contactBoxList");
var totalContacts = document.getElementById("totalContacts");
var totalFavorites = document.getElementById("totalFavorites");
var totalEmergency = document.getElementById("totalEmergency");
var contactsTotal = document.getElementById("contactsTotal");
var favChecked = document.getElementById("favoriteCheckbox");
var emergencyChecked = document.getElementById("emergencyCheckbox");
var notes = document.getElementById("notes");
var favContactsList = document.getElementById("favContactsList");
var emergencyContactsList = document.getElementById("emergencyContactsList");
var contactList = [];
var totalCounter = 0;
var contactsCounter = 0;
var index;

if (localStorage.getItem("allContacts")) {
  contactList = JSON.parse(localStorage.getItem("allContacts"));
  totalCounter = contactList.length;
  contactsCounter = contactList.length;
  displayContact();
}

// ! Events --------------------------------
addContactBtn.addEventListener("click", function () {
  showModalContainer();
  document.getElementById("modalTitle").innerHTML = "Add New Contact";
  clearData();
});

closeBtn.addEventListener("click", function () {
  hideModalContainer();
});

cancelBtn.addEventListener("click", function () {
  hideModalContainer();
});

saveNewDataBtn.addEventListener("click", function () {
  if (fullNameInput.value === "") {
    Swal.fire({
      icon: "error",
      title: "Missing Name",
      text: "Please enter a name for the contact!",
    });
  } else if (phoneNumberInput.value === "") {
    Swal.fire({
      icon: "error",
      title: "Missing Phone",
      text: "Please enter a phone number!",
    });
  } else if (nameValidation() && phoneValidation()) {
    hideModalContainer();
    Swal.fire({
      title: "Added!",
      text: "Contact has been added successfully.",
      icon: "success",
      showConfirmButton: false,
      timer: 2000,
    });
    addContact();
  }
});

saveUpdateDataBtn.addEventListener("click", function () {
  if (fullNameInput.value === "") {
    Swal.fire({
      icon: "error",
      title: "Missing Name",
      text: "Please enter a name for the contact!",
    });
  } else if (phoneNumberInput.value === "") {
    Swal.fire({
      icon: "error",
      title: "Missing Phone",
      text: "Please enter a phone number!",
    });
  } else if (nameValidation() && phoneValidation()) {
    hideModalContainer();
    Swal.fire({
      title: "Updated!",
      text: "Contact has been updated successfully.",
      icon: "success",
      showConfirmButton: false,
      timer: 2000,
    });
    updateContact(index);
  }
});

searchInput.addEventListener("input", function () {
  searchContact();
});

fullNameInput.addEventListener("input", function () {
  nameValidation();
});

phoneNumberInput.addEventListener("input", function () {
  phoneValidation();
});

// ! Functions ----------------------------------------

// show and hide modal container
function showModalContainer() {
  modalContainer.classList.remove("d-none");
}

function hideModalContainer() {
  modalContainer.classList.add("d-none");
}

// add contact
function addContact() {
  var contact = {
    name: fullNameInput.value,
    phone: phoneNumberInput.value,
    email: emailAddressInput.value,
    address: addressInput.value,
    group: group.value,
    isFav: favChecked.checked,
    isEmergency: emergencyChecked.checked,
    notes: notes.value,
  };
  saveUpdateDataBtn.classList.add("d-none");
  contactList.push(contact);
  localStorage.setItem("allContacts", JSON.stringify(contactList));
  totalCounter++;
  contactsCounter++;
  displayContact();
  clearData();
  return contact;
}

// display contact
function displayContact() {
  var allContacts = "";
  var favContacts = "";
  var emergencyContacts = "";
  var favCounter = 0;
  var emergencyCounter = 0;

  for (var i = 0; i < contactList.length; i++) {
    var avatar = createAvatar(contactList[i].name);
    if (contactList.length > 0) {
      if (contactList[i].isFav) {
        favCounter++;
        favContacts += `
      <div class="favorite-contact d-flex align-items-center">
                                <div class="contact-avatar d-flex justify-content-center align-items-center rounded-3" style="background: ${avatar.color}">
                                    <span class="text-white fw-bold">${avatar.name}</span>
                                </div>
                                <div class="contact-name-tel">
                                    <h4 class="mb-0">${contactList[i].name}</h4>
                                    <p class="mb-0">${contactList[i].phone}</p>
                                </div>
                                <a href="tel:${contactList[i].phone}"
                                    class="d-flex justify-content-center align-items-center text-decoration-none ms-auto"><i
                                        class="fa-solid fa-phone fa-xs"></i></a>
                            </div>
      `;
      }
      if (contactList[i].isEmergency) {
        emergencyCounter++;
        emergencyContacts += `
        <div class="emergency-contact">
                                <div class="contact-avatar rounded-3 d-flex justify-content-center align-items-center text-white fw-bold"
                                    id="contactAvatar" style="background: ${avatar.color}">
                                    <span id="charName">${avatar.name}</span>
                                </div>
                                <div class="contact-name-tel">
                                    <h4 class="mb-0" id="contactName">${contactList[i].name}</h4>
                                    <p class="mb-0" id="contactTel">${contactList[i].phone}</p>
                                </div>
                                <div class="phone-icon ms-auto">
                                    <a href="tel:${contactList[i].phone}"
                                        class="rounded-3 d-flex justify-content-center align-items-center text-decoration-none"><i
                                            class="fa-solid fa-phone fa-xs"></i></a>
                                </div>
                            </div>
        `;
      }
      allContacts += `
        <div class="contact-box rounded-4 bg-white d-flex flex-column gap-3">
                            <div class="contact-box-header d-flex gap-3">
                                <div class="contact-avatar d-flex justify-content-center align-items-center"
                                    id="contactAvatar" style="background: ${avatar.color}">
                                    <span id="charName">${avatar.name}</span>
                                    <div class="favorite-badge rounded-circle ${contactList[i].isFav ? "d-block" : "d-none"}" id="favoriteBadge">
                                        <i
                                            class="fa-solid fa-star text-white d-flex justify-content-center align-items-center w-100 h-100"></i>
                                    </div>
                                    <div class="emergency-badge rounded-circle ${contactList[i].isEmergency ? "d-block" : "d-none"}" id="emergencyBadge">
                                        <i
                                            class="fa-solid fa-heart-pulse text-white d-flex justify-content-center align-items-center w-100 h-100"></i>
                                    </div>
                                </div>
                                <div class="name-tel">
                                    <h3 class="fs-6 fw-bold" id="contactName">${contactList[i].name}</h3>
                                    <div class="tel d-flex gap-2">
                                        <div class="phone-icon d-flex justify-content-center align-items-center">
                                            <i class="fa-solid fa-phone"></i>
                                        </div>
                                        <span>${contactList[i].phone}</span>
                                    </div>
                                </div>
                            </div>
                            <div class="contact-box-content">
                            <div class="email d-flex gap-2 align-items-center mb-2">
                                <div class="email-icon d-flex justify-content-center align-items-center">
                                    <i class="fa-solid fa-envelope"></i>
                                </div>
                                <span id="email">${contactList[i].email}</span>
                            </div>
                            <div class="address d-flex gap-2 align-items-center mb-2">
                                <div class="location-icon d-flex justify-content-center align-items-center">
                                    <i class="fa-solid fa-location-dot"></i>
                                </div>
                                <span id="address">${contactList[i].address}</span>
                            </div>
                            <div class="group_box d-flex align-items-center gap-2">
                                <div class="group">
                                    <span class="py-1 px-2 ${contactList[i].group}">${contactList[i].group}</span>
                                </div>
                                <div class="emergency_box py-1 px-2 ${contactList[i].isEmergency ? "d-flex align-items-center" : "d-none"}" id="emergencySpan">
                                    <i class="fa-solid fa-heart-pulse me-1"></i>
                                    <span>Emergency</span>
                                </div>
                            </div>
                            </div>
                            <div class="tools-bottom d-flex justify-content-between">
                                <div class="contacts-tools d-flex gap-2">
                                    <a href="tel:${contactList[i].phone}"
                                        class="phone-link rounded-3 d-flex justify-content-center align-items-center text-decoration-none" title="Call">
                                        <i class="fa-solid fa-phone fa-xs"></i>
                                    </a>
                                    <a href="mailto:${contactList[i].email}"
                                        class="email-link rounded-3 d-flex justify-content-center align-items-center text-decoration-none" title="Email">
                                        <i class="fa-solid fa-envelope fa-xs"></i>
                                    </a>
                                </div>
                                <div class="crud-tools">
                                    <button
                                        class="star-active rounded-3 d-flex justify-content-center align-items-center border-0 ${contactList[i].isFav ? "active" : ""}"
                                        id="favoriteBtn" title="Favorite" onclick="toggleFavButton(${i})">
                                        <i class="fa-regular fa-star" id="starIcon"></i>
                                    </button>
                                    <button
                                        class="emergency-active rounded-3 d-flex justify-content-center align-items-center border-0 ${contactList[i].isEmergency ? "active" : ""}"
                                        id="emergencyBtn" title="Emergency" onclick="toggleEmergencyButton(${i})">
                                        <i class="fa-regular fa-heart" id="heartIcon"></i>
                                    </button>
                                    <button
                                        class="edit-btn rounded-3 d-flex justify-content-center align-items-center border-0"
                                        id="editBtn" onclick="editContact(${i})" title="Edit">
                                        <i class="fa-solid fa-pen fa-sm"></i>
                                    </button>
                                    <button
                                        class="trash-btn rounded-3 d-flex justify-content-center align-items-center border-0"
                                        id="deleteBtn" onclick="deleteContact(${i})" title="Delete">
                                        <i class="fa-solid fa-trash fa-sm"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
        `;
    }
  }
  contactBoxList.innerHTML =
    allContacts ||
    `<div class="no-contacts-found mx-auto" id="noContactsFound">
      <div class="d-flex flex-column justify-content-center align-items-center">
        <div class="contact-avatar rounded-4 d-flex justify-content-center align-items-center mb-3">
          <i class="fa-solid fa-address-book fa-lg"></i>
        </div>
        <p class="not-found mb-1">Not contacts found</p>
        <p class="click-add">Click "Add Contact" to get started</p>
      </div>
    </div>`;
  contactsTotal.innerHTML = contactsCounter;
  totalContacts.innerHTML = totalCounter;
  totalFavorites.innerHTML = favCounter;
  totalEmergency.innerHTML = emergencyCounter;
  favContactsList.innerHTML =
    favContacts ||
    `<p class="no-favorites-yet fw-medium" id="noFavoritesRecorded">No favorites yet</p>`;
  emergencyContactsList.innerHTML =
    emergencyContacts ||
    `<p class="no-favorites-yet fw-medium" id="noEmergencyRecorded">No emergency yet</p>`;
}

// Clear Data
function clearData() {
  fullNameInput.value = "";
  phoneNumber.value = "";
  emailAddressInput.value = "";
  addressInput.value = "";
  group.value = "";
  favChecked.checked = false;
  emergencyChecked.checked = false;
}

// edit contact
function editContact(editIndex) {
  showModalContainer();
  document.getElementById("modalTitle").innerHTML = "Edit Contact";
  setDataToUpdate(editIndex);
}

// set data to input for update
function setDataToUpdate(dataIndex) {
  index = dataIndex;
  fullNameInput.value = contactList[dataIndex].name;
  phoneNumberInput.value = contactList[dataIndex].phone;
  emailAddressInput.value = contactList[dataIndex].email;
  addressInput.value = contactList[dataIndex].address;
  group.value = contactList[dataIndex].group;
  favChecked.checked = contactList[dataIndex].isFav;
  emergencyChecked.checked = contactList[dataIndex].isEmergency;

  saveUpdateDataBtn.classList.remove("d-none");
  saveNewDataBtn.classList.add("d-none");
}

// update contact
function updateContact(updateContactIndex) {
  index = updateContactIndex;
  contactList[updateContactIndex].name = fullNameInput.value;
  contactList[updateContactIndex].phone = phoneNumberInput.value;
  contactList[updateContactIndex].email = emailAddressInput.value;
  contactList[updateContactIndex].address = addressInput.value;
  contactList[updateContactIndex].group = group.value;
  contactList[updateContactIndex].isFav = favChecked.checked;
  contactList[updateContactIndex].isEmergency = emergencyChecked.checked;

  localStorage.setItem("allContacts", JSON.stringify(contactList));
  displayContact();
}

// delete contact
function deleteContact(deleteIndex) {
  Swal.fire({
    title: "Delete Contact?",
    text: `Are you sure you want to delete ${contactList[deleteIndex].name}? This action cannot be undone.`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#6b7280",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success",
        showConfirmButton: false,
        timer: 2000,
      });
      contactList.splice(deleteIndex, 1);
      localStorage.setItem("allContacts", JSON.stringify(contactList));
      totalCounter--;
      contactsCounter--;
      displayContact();
    }
  });
}

// search contact
function searchContact() {
  var searchValue = searchInput.value;
  var allContacts = "";
  var flag = false;
  for (var i = 0; i < contactList.length; i++) {
    var avatar = createAvatar(contactList[i].name);
    if (
      contactList[i].name
        .toLowerCase()
        .toLowerCase()
        .includes(searchValue.toLowerCase())
    ) {
      flag = true;
      allContacts += `
        <div class="contact-box rounded-4 bg-white d-flex flex-column gap-3">
                            <div class="contact-box-header d-flex gap-3">
                                <div class="contact-avatar d-flex justify-content-center align-items-center"
                                    id="contactAvatar" style="background: ${avatar.color}">
                                    <span id="charName">${avatar.name}</span>
                                    <div class="favorite-badge rounded-circle ${contactList[i].isFav ? "d-block" : "d-none"}" id="favoriteBadge">
                                        <i
                                            class="fa-solid fa-star text-white d-flex justify-content-center align-items-center w-100 h-100"></i>
                                    </div>
                                    <div class="emergency-badge rounded-circle ${contactList[i].isEmergency ? "d-block" : "d-none"}" id="emergencyBadge">
                                        <i
                                            class="fa-solid fa-heart-pulse text-white d-flex justify-content-center align-items-center w-100 h-100"></i>
                                    </div>
                                </div>
                                <div class="name-tel">
                                    <h3 class="fs-6 fw-bold" id="contactName">${contactList[i].name}</h3>
                                    <div class="tel d-flex gap-2">
                                        <div class="phone-icon d-flex justify-content-center align-items-center">
                                            <i class="fa-solid fa-phone"></i>
                                        </div>
                                        <span>${contactList[i].phone}</span>
                                    </div>
                                </div>
                            </div>
                            <div class="contact-box-content">
                            <div class="email d-flex gap-2 align-items-center mb-2">
                                <div class="email-icon d-flex justify-content-center align-items-center">
                                    <i class="fa-solid fa-envelope"></i>
                                </div>
                                <span id="email">${contactList[i].email}</span>
                            </div>
                            <div class="address d-flex gap-2 align-items-center mb-2">
                                <div class="location-icon d-flex justify-content-center align-items-center">
                                    <i class="fa-solid fa-location-dot"></i>
                                </div>
                                <span id="address">${contactList[i].address}</span>
                            </div>
                            <div class="group_box d-flex align-items-center gap-2">
                                <div class="group">
                                    <span class="py-1 px-2 ${contactList[i].group}">${contactList[i].group}</span>
                                </div>
                                <div class="emergency_box py-1 px-2 ${contactList[i].isEmergency ? "d-flex align-items-center" : "d-none"}" id="emergencySpan">
                                    <i class="fa-solid fa-heart-pulse me-1"></i>
                                    <span>Emergency</span>
                                </div>
                            </div>
                            </div>
                            <div class="tools-bottom d-flex justify-content-between">
                                <div class="contacts-tools d-flex gap-2">
                                    <a href="tel:${contactList[i].phone}"
                                        class="phone-link rounded-3 d-flex justify-content-center align-items-center text-decoration-none" title="Call">
                                        <i class="fa-solid fa-phone fa-xs"></i>
                                    </a>
                                    <a href="mailto:${contactList[i].email}"
                                        class="email-link rounded-3 d-flex justify-content-center align-items-center text-decoration-none" title="Email">
                                        <i class="fa-solid fa-envelope fa-xs"></i>
                                    </a>
                                </div>
                                <div class="crud-tools">
                                    <button
                                        class="star-active rounded-3 d-flex justify-content-center align-items-center border-0 ${contactList[i].isFav ? "active" : ""}"
                                        id="favoriteBtn" title="Favorite" onclick="toggleFavButton(${i})">
                                        <i class="fa-regular fa-star" id="starIcon"></i>
                                    </button>
                                    <button
                                        class="emergency-active rounded-3 d-flex justify-content-center align-items-center border-0 ${contactList[i].isEmergency ? "active" : ""}"
                                        id="emergencyBtn" title="Emergency" onclick="toggleEmergencyButton(${i})">
                                        <i class="fa-regular fa-heart" id="heartIcon"></i>
                                    </button>
                                    <button
                                        class="edit-btn rounded-3 d-flex justify-content-center align-items-center border-0"
                                        id="editBtn" onclick="editContact(${i})" title="Edit">
                                        <i class="fa-solid fa-pen fa-sm"></i>
                                    </button>
                                    <button
                                        class="trash-btn rounded-3 d-flex justify-content-center align-items-center border-0"
                                        id="deleteBtn" onclick="deleteContact(${i})" title="Delete">
                                        <i class="fa-solid fa-trash fa-sm"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
        `;
    }
  }

  if (flag !== true) {
    allContacts += `
  <div class="no-contacts-found mx-auto" id="noContactsFound">
      <div class="d-flex flex-column justify-content-center align-items-center">
        <div class="contact-avatar rounded-4 d-flex justify-content-center align-items-center mb-3">
          <i class="fa-solid fa-address-book fa-lg"></i>
        </div>
        <p class="not-found mb-1">Not contacts found</p>
        <p class="click-add">Click "Add Contact" to get started</p>
      </div>
    </div>
  `;
  }

  contactBoxList.innerHTML = allContacts;

  return flag;
}

// create avatar
function createAvatar(fullName) {
  var avatar = {
    color: generateColor(fullName),
    name: fullName
      .trim()
      .split(" ")
      .map(function (word) {
        return word[0];
      })
      .slice(0, 2)
      .join("")
      .toUpperCase(),
  };

  return avatar;
}

// generate color avatar
function generateColor(fullName) {
  const colors = [
    "linear-gradient(to bottom right, #2b7fff, #155dfc)",
    "linear-gradient(to bottom right, #fe9a00, #f54a00)",
    "linear-gradient(to bottom right, #00bc7d, #009689)",
    "linear-gradient(to bottom right, #8e51ff, #9810fa)",
    "linear-gradient(to bottom right, #615fff, #7f22fe)",
    "linear-gradient(to bottom right, #ff2056, #e60076)",
    "linear-gradient(to bottom right, #e12afb, #e60076)",
  ];

  return colors[fullName.length % colors.length];
}

// toggle fav button
function toggleFavButton(favIndex) {
  if (contactList[favIndex].isFav) {
    contactList[favIndex].isFav = false;
  } else {
    contactList[favIndex].isFav = true;
  }
  localStorage.setItem("allContacts", JSON.stringify(contactList));
  displayContact();
}

// toggle emergency button
function toggleEmergencyButton(emergencyIndex) {
  if (contactList[emergencyIndex].isEmergency) {
    contactList[emergencyIndex].isEmergency = false;
  } else {
    contactList[emergencyIndex].isEmergency = true;
  }
  localStorage.setItem("allContacts", JSON.stringify(contactList));
  displayContact();
}

// name validation
function nameValidation() {
  var namePattern = /^[A-Za-z ]{2,50}$/;
  var nameValue = fullNameInput.value;

  if (namePattern.test(nameValue) || nameValue === "") {
    document.getElementById("nameAlert").classList.add("d-none");
    fullNameInput.classList.remove("alert-border");
    return true;
  } else {
    document.getElementById("nameAlert").classList.remove("d-none");
    fullNameInput.classList.add("alert-border");
    return false;
  }
}

// phone number validation
function phoneValidation() {
  var phonePattern = /^01(0|2|1|5)\d{8}$/;
  var phoneValue = phoneNumberInput.value;

  if (phonePattern.test(phoneValue) || phoneValue === "") {
    document.getElementById("phoneAlert").classList.add("d-none");
    phoneNumberInput.classList.remove("alert-border");
    return true;
  } else {
    document.getElementById("phoneAlert").classList.remove("d-none");
    phoneNumberInput.classList.add("alert-border");
    return false;
  }
}
