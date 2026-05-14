// Popup Script - Main Controller

let currentLanguage = "fa";
let currentTheme = "light";
let currentProfileId = null;
let allProfiles = {};
let elements = {};

// Initialize DOM Elements after DOM is ready
function initializeDOMElements() {
  elements = {
    languageSelect: document.getElementById("languageSelect"),
    themeSelect: document.getElementById("themeSelect"),
    themeLabel: document.getElementById("themeLabel"),
    profileSelect: document.getElementById("profileSelect"),
    newProfileBtn: document.getElementById("newProfileBtn"),
    editProfileBtn: document.getElementById("editProfileBtn"),
    deleteProfileBtn: document.getElementById("deleteProfileBtn"),
    addCustomFieldBtn: document.getElementById("addCustomFieldBtn"),
    saveBtn: document.getElementById("save"),
    fillBtn: document.getElementById("fill"),
    addMappingBtn: document.getElementById("addMappingBtn"),
    name: document.getElementById("name"),
    email: document.getElementById("email"),
    phone: document.getElementById("phone"),
    address: document.getElementById("address"),
    customFieldsList: document.getElementById("customFieldsList"),
    fieldMappingList: document.getElementById("fieldMappingList"),
    toast: document.getElementById("toast"),
    profileModal: document.getElementById("profileModal"),
    confirmModal: document.getElementById("confirmModal"),
    profileNameInput: document.getElementById("profileNameInput"),
    profileModalSave: document.getElementById("profileModalSave"),
    profileModalCancel: document.getElementById("profileModalCancel"),
    confirmOk: document.getElementById("confirmOk"),
    confirmCancel: document.getElementById("confirmCancel"),
    confirmTitle: document.getElementById("confirmTitle"),
    confirmMessage: document.getElementById("confirmMessage"),
    customFieldNameInput: document.getElementById("customFieldNameInput"),
    profilesTab: document.getElementById("profilesTab"),
    fieldMappingTab: document.getElementById("fieldMappingTab"),
    profilesTabBtn: document.getElementById("profilesTabBtn"),
    fieldMappingTabBtn: document.getElementById("fieldMappingTabBtn"),
  };
}

// Initialization
async function init() {
  try {
    // Initialize DOM elements first
    initializeDOMElements();

    // Migrate old profile if exists
    await ProfileManager.migrateOldProfile();
    await ensureDefaultProfile();

    // Load current language
    currentLanguage = await getCurrentLanguage();
    if (elements.languageSelect)
      elements.languageSelect.value = currentLanguage;
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentLanguage === "fa" ? "rtl" : "ltr";
    document.body.dir = currentLanguage === "fa" ? "rtl" : "ltr";

    // Load current theme
    currentTheme = await getCurrentTheme();
    if (elements.themeSelect) elements.themeSelect.value = currentTheme;
    document.body.setAttribute("data-theme", currentTheme);

    // Load profiles
    await loadProfiles();

    // Setup event listeners
    setupEventListeners();

    // Apply translations
    await applyTranslations();

    // Load current profile
    currentProfileId = await ProfileManager.getCurrentProfileId();
    if (currentProfileId && allProfiles[currentProfileId]) {
      if (elements.profileSelect)
        elements.profileSelect.value = currentProfileId;
      loadProfileData(currentProfileId);
    }
  } catch (error) {
    console.error("Error during initialization:", error);
    showToast("خطا در بارگذاری برنامه: " + error.message);
  }
}

async function ensureDefaultProfile() {
  const profiles = await ProfileManager.getProfiles();
  if (Object.keys(profiles).length > 0) return;

  const profileId = await ProfileManager.createProfile("Default Profile");
  await ProfileManager.setCurrentProfile(profileId);
}

// Load all profiles
async function loadProfiles() {
  allProfiles = await ProfileManager.getProfiles();

  elements.profileSelect.innerHTML = "";

  if (Object.keys(allProfiles).length === 0) {
    const option = document.createElement("option");
    option.value = "";
    option.textContent = await t("selectProfile");
    elements.profileSelect.appendChild(option);
    return;
  }

  for (const [id, profile] of Object.entries(allProfiles)) {
    const option = document.createElement("option");
    option.value = id;
    option.textContent = profile.name;
    elements.profileSelect.appendChild(option);
  }
}

// Load profile data
async function loadProfileData(profileId) {
  if (!profileId || !allProfiles[profileId]) {
    // Clear form
    elements.name.value = "";
    elements.email.value = "";
    elements.phone.value = "";
    elements.address.value = "";
    elements.customFieldsList.innerHTML = "";
    return;
  }

  const profile = allProfiles[profileId];
  const data = profile.data || {};

  elements.name.value = data.name || "";
  elements.email.value = data.email || "";
  elements.phone.value = data.phone || "";
  elements.address.value = data.address || "";

  // Load custom fields
  renderCustomFields(data);

  // Load field mappings
  await renderFieldMappings(profileId);
}

// Render custom fields - Display as part of Your Information section
async function renderCustomFields(data) {
  elements.customFieldsList.innerHTML = "";

  for (const [key, value] of Object.entries(data)) {
    if (["name", "email", "phone", "address"].includes(key)) continue;

    const item = document.createElement("label");
    item.className = "field custom-field-item";
    item.innerHTML = `
      <div class="field-header">
        <span>${key}</span>
        <button type="button" class="btn btn-small btn-danger delete-custom-field" data-field="${key}" data-i18n="delete"></button>
      </div>
      <input type="text" value="${value || ""}" class="input custom-field-value" data-name="${key}">
    `;

    const deleteBtn = item.querySelector(".delete-custom-field");
    deleteBtn.textContent = await t("delete");
    deleteBtn.addEventListener("click", (e) => {
      e.preventDefault();
      deleteCustomField(key);
    });

    const valueInput = item.querySelector(".custom-field-value");
    valueInput.addEventListener("change", async () => {
      if (currentProfileId) {
        const newData = { ...allProfiles[currentProfileId].data };
        newData[key] = valueInput.value;
        await ProfileManager.updateProfile(currentProfileId, null, newData);
        allProfiles[currentProfileId].data = newData;
      }
    });

    elements.customFieldsList.appendChild(item);
  }
}

// Add custom field - Only takes field name
async function addCustomField() {
  if (!currentProfileId) {
    showToast(await t("selectProfileFirst"));
    return;
  }

  let fieldName = elements.customFieldNameInput?.value?.trim();

  if (!fieldName) {
    showToast(await t("enterFieldNamePrompt"));
    return;
  }

  // Check if field already exists
  if (allProfiles[currentProfileId].data[fieldName]) {
    showToast((await t("fieldName")) + " " + fieldName + " already exists");
    return;
  }

  const newData = { ...allProfiles[currentProfileId].data };
  newData[fieldName] = "";

  await ProfileManager.updateProfile(currentProfileId, null, newData);
  allProfiles[currentProfileId].data = newData;

  if (elements.customFieldNameInput) elements.customFieldNameInput.value = "";

  await renderCustomFields(newData);
  showToast(await t("fieldMappingAdded"));
}

// Delete custom field
async function deleteCustomField(fieldName) {
  if (!currentProfileId) return;

  const newData = { ...allProfiles[currentProfileId].data };
  delete newData[fieldName];

  await ProfileManager.updateProfile(currentProfileId, null, newData);
  allProfiles[currentProfileId].data = newData;

  await renderCustomFields(newData);
}

// Render field mappings
async function renderFieldMappings(profileId) {
  elements.fieldMappingList.innerHTML = "";

  if (!profileId || !allProfiles[profileId]) return;

  const mappings = allProfiles[profileId].fieldMappings || {};

  for (const [siteField, profileField] of Object.entries(mappings)) {
    const item = document.createElement("div");
    item.className = "field-mapping-item";

    item.innerHTML = `
      <input type="text" value="${siteField}" placeholder="${await t("fieldName")}" class="input" readonly>
      <select class="field-select">
        <option value="name">${await t("fullName")}</option>
        <option value="email">${await t("email")}</option>
        <option value="phone">${await t("phone")}</option>
        <option value="address">${await t("address")}</option>
      </select>
      <button class="btn btn-small btn-danger" data-i18n="delete"></button>
    `;

    const select = item.querySelector(".field-select");
    select.value = profileField;
    select.addEventListener("change", async () => {
      await ProfileManager.addFieldMapping(profileId, siteField, select.value);
      allProfiles[profileId].fieldMappings[siteField] = select.value;
    });

    const deleteBtn = item.querySelector("button");
    deleteBtn.textContent = await t("delete");
    deleteBtn.addEventListener("click", async () => {
      await ProfileManager.deleteFieldMapping(profileId, siteField);
      delete mappings[siteField];
      allProfiles[profileId].fieldMappings = { ...mappings };
      await renderFieldMappings(profileId);
    });

    elements.fieldMappingList.appendChild(item);
  }
}

// Setup event listeners
function setupEventListeners() {
  // Language change
  elements.languageSelect.addEventListener("change", async (e) => {
    currentLanguage = e.target.value;
    await setLanguage(currentLanguage);
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentLanguage === "fa" ? "rtl" : "ltr";
    document.body.dir = currentLanguage === "fa" ? "rtl" : "ltr";
    await applyTranslations();
    await loadProfiles();
  });

  // Theme change
  elements.themeSelect.addEventListener("change", async (e) => {
    currentTheme = e.target.value;
    await setTheme(currentTheme);
    document.body.setAttribute("data-theme", currentTheme);
  });

  // Profile selection
  elements.profileSelect.addEventListener("change", async (e) => {
    currentProfileId = e.target.value;
    if (currentProfileId) {
      await ProfileManager.setCurrentProfile(currentProfileId);
      loadProfileData(currentProfileId);
    }
  });

  // Profile management
  elements.newProfileBtn.addEventListener("click", openNewProfileModal);
  elements.editProfileBtn.addEventListener("click", openEditProfileModal);
  elements.deleteProfileBtn.addEventListener("click", openDeleteConfirmModal);

  // Form actions
  elements.saveBtn.addEventListener("click", saveProfile);
  elements.fillBtn.addEventListener("click", fillCurrentPage);

  // Custom fields
  elements.addCustomFieldBtn.addEventListener("click", addCustomField);

  // Field mapping
  elements.addMappingBtn.addEventListener("click", openNewMappingModal);

  // Tab switching
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", switchTab);
  });

  // Modal controls
  setupModalControls();
}

// Tab switching
function switchTab(e) {
  const tabName = e.target.dataset.tab;

  // Update buttons
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.remove("active");
  });
  e.target.classList.add("active");

  // Update content
  document.querySelectorAll(".tab-content").forEach((tab) => {
    tab.classList.remove("active");
  });
  document.getElementById(`${tabName}Tab`).classList.add("active");
}

// Modal controls
function setupModalControls() {
  // Close modal buttons
  document.querySelectorAll(".modal-close").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const modalId = e.target.dataset.modal;
      document.getElementById(modalId).classList.remove("show");
    });
  });

  // Profile modal
  elements.profileModalCancel.addEventListener("click", () => {
    elements.profileModal.classList.remove("show");
  });

  elements.profileModalSave.addEventListener("click", async () => {
    const profileName = elements.profileNameInput.value.trim();
    if (!profileName) {
      showToast("Please enter a profile name");
      return;
    }

    if (elements.profileModal.dataset.mode === "edit" && currentProfileId) {
      await ProfileManager.updateProfile(currentProfileId, profileName);
      showToast(await t("profileUpdated"));
    } else {
      const newProfileId = await ProfileManager.createProfile(profileName);
      currentProfileId = newProfileId;
      await ProfileManager.setCurrentProfile(newProfileId);
      showToast(await t("profileCreated"));
    }

    elements.profileModal.classList.remove("show");
    elements.profileNameInput.value = "";
    await loadProfiles();
    elements.profileSelect.value = currentProfileId;
    await loadProfileData(currentProfileId);
  });

  // Confirm modal
  elements.confirmCancel.addEventListener("click", () => {
    elements.confirmModal.classList.remove("show");
  });

  elements.confirmOk.addEventListener("click", async () => {
    if (
      elements.confirmModal.dataset.action === "deleteProfile" &&
      currentProfileId
    ) {
      await ProfileManager.deleteProfile(currentProfileId);
      showToast(await t("profileDeleted"));

      elements.confirmModal.classList.remove("show");
      await loadProfiles();

      const remainingProfiles = Object.keys(allProfiles);
      if (remainingProfiles.length > 0) {
        currentProfileId = remainingProfiles[0];
        await ProfileManager.setCurrentProfile(currentProfileId);
        elements.profileSelect.value = currentProfileId;
        loadProfileData(currentProfileId);
      } else {
        currentProfileId = null;
        loadProfileData(null);
      }
    }
  });

  // Close modal on backdrop click
  document.querySelectorAll(".modal").forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.classList.remove("show");
      }
    });
  });
}

// Open new profile modal
async function openNewProfileModal() {
  elements.profileModal.dataset.mode = "new";
  elements.profileNameInput.value = "";
  const title = await t("newProfile");
  elements.profileModal.querySelector(".modal-header h2").textContent = title;
  elements.profileModal.classList.add("show");
  elements.profileNameInput.focus();
}

// Open edit profile modal
async function openEditProfileModal() {
  if (!currentProfileId) {
    showToast(await t("selectProfileFirst"));
    return;
  }

  elements.profileModal.dataset.mode = "edit";
  elements.profileNameInput.value = allProfiles[currentProfileId].name;
  const title = await t("editProfile");
  elements.profileModal.querySelector(".modal-header h2").textContent = title;
  elements.profileModal.classList.add("show");
  elements.profileNameInput.focus();
}

// Open delete confirmation
async function openDeleteConfirmModal() {
  if (!currentProfileId) {
    showToast(await t("selectProfileFirst"));
    return;
  }

  elements.confirmModal.dataset.action = "deleteProfile";
  elements.confirmTitle.textContent = await t("deleteProfile");
  elements.confirmMessage.textContent = await t("deleteConfirm");
  elements.confirmOk.textContent = await t("delete");
  elements.confirmCancel.textContent = await t("cancel");
  elements.confirmModal.classList.add("show");
}

// Open new mapping modal
async function openNewMappingModal() {
  if (!currentProfileId) {
    showToast(await t("selectProfileFirst"));
    return;
  }

  const siteFieldName = prompt(await t("enterSiteFieldPrompt"));
  if (!siteFieldName) return;

  const profileField = prompt(
    (await t("enterFieldNamePrompt")) + " (name, email, phone, address)",
  );
  if (!profileField) return;

  if (!["name", "email", "phone", "address"].includes(profileField)) {
    showToast(await t("invalidFieldType"));
    return;
  }

  await ProfileManager.addFieldMapping(
    currentProfileId,
    siteFieldName,
    profileField,
  );
  allProfiles[currentProfileId].fieldMappings =
    await ProfileManager.getFieldMappings(currentProfileId);

  await renderFieldMappings(currentProfileId);
  showToast(await t("fieldMappingAdded"));
}

// Save profile
async function saveProfile() {
  if (!currentProfileId) {
    showToast(await t("selectProfileFirst"));
    return;
  }

  const data = {
    name: elements.name.value.trim(),
    email: elements.email.value.trim(),
    phone: elements.phone.value.trim(),
    address: elements.address.value.trim(),
  };

  // Include custom fields
  document.querySelectorAll(".custom-field-item").forEach((item) => {
    const nameInput = item.querySelector(".custom-field-name");
    const valueInput = item.querySelector(".custom-field-value");
    if (nameInput && valueInput) {
      data[nameInput.value] = valueInput.value;
    }
  });

  await ProfileManager.updateProfile(currentProfileId, null, data);
  allProfiles[currentProfileId].data = data;

  showToast(await t("saved"));
}

// Fill current page
async function fillCurrentPage() {
  if (!globalThis.chrome?.tabs) {
    showToast(
      "Autofill only works after loading this folder as a Chrome extension.",
    );
    return;
  }

  if (!currentProfileId) {
    showToast(await t("selectProfileFirst"));
    return;
  }

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) {
    console.error("No active tab found");
    return;
  }

  console.log("Sending autofill message to tab:", tab.id);
  const profileData = allProfiles[currentProfileId].data;
  const fieldMappings = allProfiles[currentProfileId].fieldMappings;

  console.log("Profile data to send:", profileData);
  console.log("Field mappings to send:", fieldMappings);

  chrome.tabs.sendMessage(
    tab.id,
    {
      type: "AUTOFILL_NOW",
      profileId: currentProfileId,
      profileData: profileData,
      fieldMappings: fieldMappings,
    },
    async (response) => {
      if (chrome.runtime.lastError) {
        console.error("Runtime error:", chrome.runtime.lastError);
        showToast(await t("notReady"));
        return;
      }

      console.log("Autofill response:", response);
      if (response?.success) {
        showToast(`${await t("filled")} (${response.filledCount})`);
      } else {
        showToast(await t("noFields"));
      }
    },
  );
}

// Translations
async function applyTranslations() {
  const labels = {
    appTitle: "title",
    selectProfileLabel: "selectProfile",
    yourInfoLabel: "yourInfoLabel",
    fullNameLabel: "fullName",
    emailLabel: "email",
    phoneLabel: "phone",
    addressLabel: "address",
    customFieldsLabel: "customFields",
    fieldMappingTitle: "fieldMapping",
    fieldMappingHint: "fieldMappingHint",
    profileModalTitle: "newProfile",
    profileNameLabel: "profileName",
    footer: "description",
  };

  for (const [elementId, key] of Object.entries(labels)) {
    const el = document.getElementById(elementId);
    if (el) {
      const text = await t(key);
      if (el.tagName === "INPUT" || el.tagName === "BUTTON") {
        el.placeholder = text;
      } else {
        el.textContent = text;
      }
    }
  }

  // Translate elements with data-i18n attribute
  const i18nElements = document.querySelectorAll("[data-i18n]");
  for (const el of i18nElements) {
    const key = el.getAttribute("data-i18n");
    const text = await t(key);
    if (el.tagName === "INPUT" || el.tagName === "BUTTON") {
      el.placeholder = text;
      el.textContent = text;
    } else {
      el.textContent = text;
    }
  }

  // Set button text
  if (elements.saveBtn) elements.saveBtn.textContent = await t("save");
  if (elements.fillBtn) elements.fillBtn.textContent = await t("autofillNow");
  if (elements.profileModalCancel)
    elements.profileModalCancel.textContent = await t("cancel");
  if (elements.profileModalSave)
    elements.profileModalSave.textContent = await t("save");
  if (elements.confirmCancel)
    elements.confirmCancel.textContent = await t("cancel");
  if (elements.confirmOk) elements.confirmOk.textContent = await t("delete");

  const faOption = elements.languageSelect?.querySelector('option[value="fa"]');
  const enOption = elements.languageSelect?.querySelector('option[value="en"]');
  if (faOption) faOption.textContent = await t("persian");
  if (enOption) enOption.textContent = await t("english");

  if (elements.themeLabel) elements.themeLabel.textContent = await t("theme");
  const lightOption = elements.themeSelect?.querySelector(
    'option[value="light"]',
  );
  const darkOption = elements.themeSelect?.querySelector(
    'option[value="dark"]',
  );
  if (lightOption) lightOption.textContent = await t("lightMode");
  if (darkOption) darkOption.textContent = await t("darkMode");

  elements.name.placeholder =
    currentLanguage === "fa" ?
      "\u0639\u0644\u06cc \u0631\u0636\u0627\u06cc\u06cc"
    : "Alex Morgan";
  elements.email.placeholder = "example@email.com";
  elements.phone.placeholder =
    currentLanguage === "fa" ? "0912 345 6789" : "+1 555 123 4567";
  elements.address.placeholder =
    currentLanguage === "fa" ? await t("address") : "Your address";
  if (elements.customFieldNameInput)
    elements.customFieldNameInput.placeholder = await t("fieldName");
  elements.profileNameInput.placeholder = await t("enterProfileName");
}

// Toast notification
async function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  setTimeout(() => {
    elements.toast.classList.remove("show");
  }, 2000);
}

// Start application
init();
