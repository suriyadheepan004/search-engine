// Get all necessary elements
const modal = document.getElementById("add-shortcut-modal");
const openModalBtn = document.getElementById("open-modal-btn");
const cancelBtn = document.getElementById("cancel-btn");
const doneBtn = document.getElementById("done-btn");
const shortcutLinksContainer = document.querySelector(".shortcut-links");
const shortcutNameInput = document.getElementById("shortcut-name");
const shortcutUrlInput = document.getElementById("shortcut-url");
const modalTitle = document.querySelector(".modal-title");

let editingShortcut = null; // A variable to store the shortcut being edited

// Function to open the modal
function openModal(isEdit = false, name = '', url = '') {
    modal.style.display = "block";
    if (isEdit) {
        modalTitle.textContent = "Edit shortcut";
        shortcutNameInput.value = name;
        shortcutUrlInput.value = url;
    } else {
        modalTitle.textContent = "Add shortcut";
    }
}

// Function to close the modal
function closeModal() {
    modal.style.display = "none";
    shortcutNameInput.value = "";
    shortcutUrlInput.value = "";
    editingShortcut = null; // Reset the editing state
}

// Function to create a new shortcut element with a dynamic icon
function createShortcut(name, url) {
    const newShortcut = document.createElement("a");
    newShortcut.href = url;
    newShortcut.target = "_blank";
    newShortcut.className = "shortcut";

    const iconUrl = `https://s2.googleusercontent.com/s2/favicons?domain=${url}`;
    const iconText = name.charAt(0).toUpperCase();

    // The HTML now includes an img tag and a text span for fallback
    newShortcut.innerHTML = `
        <span class="shortcut-icon">
            <img src="${iconUrl}" alt="${name} icon" onerror="this.onerror=null;this.src='';this.outerHTML='<span>${iconText}</span>'">
        </span>
        <span class="shortcut-text">${name}</span>
        <div class="shortcut-actions">
            <i class="fas fa-edit edit-btn"></i>
            <i class="fas fa-times-circle remove-btn"></i>
        </div>
    `;

    // Add event listeners for the new buttons
    newShortcut.querySelector(".remove-btn").addEventListener("click", (e) => {
        e.preventDefault();
        newShortcut.remove();
    });

    newShortcut.querySelector(".edit-btn").addEventListener("click", (e) => {
        e.preventDefault();
        editingShortcut = newShortcut;
        openModal(true, name, url);
    });

    return newShortcut;
}

// Event listeners
openModalBtn.addEventListener("click", function(event) {
    event.preventDefault(); 
    openModal();
});

cancelBtn.addEventListener("click", closeModal);

doneBtn.addEventListener("click", function() {
    const name = shortcutNameInput.value.trim();
    const url = shortcutUrlInput.value.trim();

    if (name && url) {
        if (editingShortcut) {
            // Logic for editing an existing shortcut
            editingShortcut.href = url;
            editingShortcut.querySelector(".shortcut-text").textContent = name;
            
            const iconUrl = `https://s2.googleusercontent.com/s2/favicons?domain=${url}`;
            const imgElement = editingShortcut.querySelector("img");
            imgElement.src = iconUrl;
            imgElement.alt = `${name} icon`;
            
            // Set the text fallback as well
            imgElement.outerHTML = `<img src="${iconUrl}" alt="${name} icon" onerror="this.onerror=null;this.src='';this.outerHTML='<span>${name.charAt(0).toUpperCase()}</span>'">`;
        } else {
            // Logic for adding a new shortcut
            const newShortcutElement = createShortcut(name, url);
            const addShortcutButton = document.querySelector(".add-shortcut");
            shortcutLinksContainer.insertBefore(newShortcutElement, addShortcutButton);
        }
        
        closeModal();
    } else {
        alert("Please enter both a name and a URL.");
    }
});

// Initializing listeners for the existing shortcuts on page load
document.querySelectorAll(".shortcut").forEach(shortcut => {
    const removeBtn = shortcut.querySelector(".remove-btn");
    const editBtn = shortcut.querySelector(".edit-btn");
    const name = shortcut.querySelector(".shortcut-text").textContent;
    const url = shortcut.href;

    if (removeBtn) {
        removeBtn.addEventListener("click", (e) => {
            e.preventDefault();
            shortcut.remove();
        });
    }

    if (editBtn) {
        editBtn.addEventListener("click", (e) => {
            e.preventDefault();
            editingShortcut = shortcut;
            openModal(true, name, url);
        });
    }
});