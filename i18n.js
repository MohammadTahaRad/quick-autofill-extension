// Language translations
const translations = {
  en: {
    // Headers & Titles
    title: "Quick Autofill",
    description: "Save profiles and autofill forms instantly",

    // Profile Management
    profiles: "Profiles",
    profileName: "Profile Name",
    newProfile: "New Profile",
    editProfile: "Edit Profile",
    deleteProfile: "Delete Profile",
    addProfile: "Add Profile",
    selectProfile: "Select Profile",
    enterProfileName: "Enter profile name",
    profileDeleted: "Profile deleted ",
    profileCreated: "Profile created ",
    profileUpdated: "Profile updated ",
    yourInfoLabel: "Your Information",

    // Form Fields
    fullName: "Full Name",
    email: "Email",
    phone: "Phone Number",
    address: "Address",

    // Field Mapping
    fieldMapping: "Field Mapping",
    fieldMappingHint:
      "You can map website field names to your profile fields for better matching.",
    customFields: "Custom Fields",
    fieldName: "Field Name",
    fieldValue: "Field Value",
    removeField: "Remove",

    // Actions
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    edit: "Edit",
    close: "Close",
    autofill: "Autofill",
    autofillNow: "Fill Form",

    // Messages
    saved: "Saved successfully ✅",
    filled: "Form filled automatically ⚡",
    field: "field",
    noFields: "No matching fields found",
    notReady: "Page is not ready yet",
    deleteConfirm: "Are you sure? This cannot be undone.",
    selectProfileFirst: "Please select a profile first",

    // Language
    language: "Language",
    english: "English",
    persian: "Persian",

    // Theme
    theme: "Theme",
    lightMode: "Light",
    darkMode: "Dark",

    // Prompts
    enterFieldNamePrompt: "Enter field name",
    enterFieldValuePrompt: "Enter field value",
    enterSiteFieldPrompt: "Enter website field name",
    invalidFieldType: "Invalid field type",
    fieldMappingAdded: "Field mapping added",
  },
  fa: {
    // Headers & Titles
    title: "پرکن خودکار",
    description: "پروفایل‌ها را ذخیره کن و فرم‌ها را خودکار پر کن",

    // Profile Management
    profiles: "پروفایل‌ها",
    profileName: "نام پروفایل",
    newProfile: "پروفایل جدید",
    editProfile: "ویرایش پروفایل",
    deleteProfile: "حذف پروفایل",
    addProfile: "اضافه کردن پروفایل",
    selectProfile: "انتخاب پروفایل",
    enterProfileName: "نام پروفایل را وارد کنید",
    profileDeleted: "پروفایل حذف شد ",
    profileCreated: "پروفایل ایجاد شد ",
    profileUpdated: "پروفایل بروزرسانی شد ",
    yourInfoLabel: "اطلاعات شما",

    // Form Fields
    fullName: "نام و نام خانوادگی",
    email: "ایمیل",
    phone: "شماره تلفن",
    address: "آدرس",

    // Field Mapping
    fieldMapping: "نگاشت فیلدها",
    fieldMappingHint:
      "می‌توانید نام‌های فیلد‌های سایت را به فیلدهای پروفایل خود نگاشت کنید تا تطابق بهتری صورت گیرد.",
    customFields: "فیلدهای سفارشی",
    addField: "اضافه کردن فیلد",
    fieldName: "نام فیلد",
    fieldValue: "مقدار فیلد",
    removeField: "حذف",

    // Actions
    save: "ذخیره",
    cancel: "لغو",
    delete: "حذف",
    edit: "ویرایش",
    close: "بستن",
    autofill: "پرکن خودکار",
    autofillNow: "پر کردن فرم",

    // Messages
    saved: "با موفقیت ذخیره شد ",
    filled: "فرم خودکار پر شد ",
    field: "فیلد",
    noFields: "فیلدی مطابقت نیافت",
    notReady: "صفحه آماده نیست",
    deleteConfirm: "آیا مطمئن هستید؟ این عمل قابل بازگشت نیست.",
    selectProfileFirst: "ابتدا یک پروفایل را انتخاب کنید",

    // Language
    language: "زبان",
    english: "انگلیسی",
    persian: "فارسی",

    // Theme
    theme: "تم",
    lightMode: "روشن",
    darkMode: "تیره",

    // Prompts
    enterFieldNamePrompt: "نام فیلد را وارد کنید",
    enterFieldValuePrompt: "مقدار فیلد را وارد کنید",
    enterSiteFieldPrompt: "نام فیلد سایت را وارد کنید",
    invalidFieldType: "نوع فیلد نامعتبر است",
    fieldMappingAdded: "نگاشت فیلد اضافه شد",
  },
};

Object.assign(translations.fa, {
  title: "پرکن خودکار",
  description: "پروفایل‌ها را ذخیره کن و فرم‌ها را خودکار پر کن",
  profiles: "پروفایل‌ها",
  profileName: "نام پروفایل",
  newProfile: "پروفایل جدید",
  editProfile: "ویرایش پروفایل",
  deleteProfile: "حذف پروفایل",
  addProfile: "اضافه کردن پروفایل",
  selectProfile: "انتخاب پروفایل",
  enterProfileName: "نام پروفایل را وارد کنید",
  profileDeleted: "پروفایل حذف شد",
  profileCreated: "پروفایل ایجاد شد",
  profileUpdated: "پروفایل به‌روزرسانی شد",
  yourInfoLabel: "اطلاعات شما",
  fullName: "نام و نام خانوادگی",
  email: "ایمیل",
  phone: "شماره تلفن",
  address: "آدرس",
  fieldMapping: "نگاشت فیلدها",
  fieldMappingHint:
    "می‌توانید نام فیلدهای سایت را به فیلدهای پروفایل خود نگاشت کنید تا تطابق بهتری انجام شود.",
  fieldName: "نام فیلد",
  removeField: "حذف",
  save: "ذخیره",
  cancel: "لغو",
  delete: "حذف",
  edit: "ویرایش",
  close: "بستن",
  autofill: "پرکن خودکار",
  autofillNow: "پر کردن فرم",
  saved: "با موفقیت ذخیره شد",
  filled: "فرم خودکار پر شد",
  field: "فیلد",
  noFields: "فیلد مطابقی پیدا نشد",
  notReady: "صفحه آماده نیست",
  deleteConfirm: "آیا مطمئن هستید؟ این عمل قابل بازگشت نیست.",
  selectProfileFirst: "ابتدا یک پروفایل را انتخاب کنید",
  language: "زبان",
  english: "انگلیسی",
  persian: "فارسی",
});

Object.assign(translations.en, {
  profileDeleted: "Profile deleted",
  profileCreated: "Profile created",
  profileUpdated: "Profile updated",
  saved: "Saved successfully",
  filled: "Form filled automatically",
  persian: "Persian",
});

// Set language
function setLanguage(lang) {
  return new Promise((resolve) => {
    if (!globalThis.chrome?.storage?.sync) {
      localStorage.setItem("language", lang);
      resolve();
      return;
    }

    chrome.storage.sync.set({ language: lang }, resolve);
  });
}

// Get current language
function getCurrentLanguage() {
  return new Promise((resolve) => {
    if (!globalThis.chrome?.storage?.sync) {
      resolve(localStorage.getItem("language") || "fa");
      return;
    }

    chrome.storage.sync.get("language", ({ language }) => {
      resolve(language || "fa");
    });
  });
}

// Get current theme
function getCurrentTheme() {
  return new Promise((resolve) => {
    if (!globalThis.chrome?.storage?.sync) {
      resolve(localStorage.getItem("theme") || "light");
      return;
    }

    chrome.storage.sync.get("theme", ({ theme }) => {
      resolve(theme || "light");
    });
  });
}

// Set theme
function setTheme(theme) {
  return new Promise((resolve) => {
    if (!globalThis.chrome?.storage?.sync) {
      localStorage.setItem("theme", theme);
      resolve();
      return;
    }

    chrome.storage.sync.set({ theme }, resolve);
  });
}

// Get translation
function t(key, lang = null) {
  return new Promise((resolve) => {
    if (lang) {
      resolve(translations[lang]?.[key] || key);
    } else {
      getCurrentLanguage().then((currentLang) => {
        resolve(translations[currentLang]?.[key] || key);
      });
    }
  });
}

// Get translation synchronously (use with caution)
function tSync(key, lang = "fa") {
  return translations[lang]?.[key] || key;
}

// Async version that returns all translations for a language
function getTranslations(lang = null) {
  return new Promise((resolve) => {
    if (lang) {
      resolve(translations[lang] || translations.fa);
    } else {
      getCurrentLanguage().then((currentLang) => {
        resolve(translations[currentLang] || translations.fa);
      });
    }
  });
}

Object.assign(translations.fa, {
  title: "\u067e\u0631\u06a9\u0646 \u062e\u0648\u062f\u06a9\u0627\u0631",
  description:
    "\u067e\u0631\u0648\u0641\u0627\u06cc\u0644\u200c\u0647\u0627 \u0631\u0627 \u0630\u062e\u06cc\u0631\u0647 \u06a9\u0646 \u0648 \u0641\u0631\u0645\u200c\u0647\u0627 \u0631\u0627 \u062e\u0648\u062f\u06a9\u0627\u0631 \u067e\u0631 \u06a9\u0646",
  profiles: "\u067e\u0631\u0648\u0641\u0627\u06cc\u0644\u200c\u0647\u0627",
  profileName: "\u0646\u0627\u0645 \u067e\u0631\u0648\u0641\u0627\u06cc\u0644",
  newProfile:
    "\u067e\u0631\u0648\u0641\u0627\u06cc\u0644 \u062c\u062f\u06cc\u062f",
  editProfile:
    "\u0648\u06cc\u0631\u0627\u06cc\u0634 \u067e\u0631\u0648\u0641\u0627\u06cc\u0644",
  deleteProfile:
    "\u062d\u0630\u0641 \u067e\u0631\u0648\u0641\u0627\u06cc\u0644",
  addProfile:
    "\u0627\u0636\u0627\u0641\u0647 \u06a9\u0631\u062f\u0646 \u067e\u0631\u0648\u0641\u0627\u06cc\u0644",
  selectProfile:
    "\u0627\u0646\u062a\u062e\u0627\u0628 \u067e\u0631\u0648\u0641\u0627\u06cc\u0644",
  enterProfileName:
    "\u0646\u0627\u0645 \u067e\u0631\u0648\u0641\u0627\u06cc\u0644 \u0631\u0627 \u0648\u0627\u0631\u062f \u06a9\u0646\u06cc\u062f",
  profileDeleted:
    "\u067e\u0631\u0648\u0641\u0627\u06cc\u0644 \u062d\u0630\u0641 \u0634\u062f",
  profileCreated:
    "\u067e\u0631\u0648\u0641\u0627\u06cc\u0644 \u0627\u06cc\u062c\u0627\u062f \u0634\u062f",
  profileUpdated:
    "\u067e\u0631\u0648\u0641\u0627\u06cc\u0644 \u0628\u0647\u200c\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06cc \u0634\u062f",
  yourInfoLabel:
    "\u0627\u0637\u0644\u0627\u0639\u0627\u062a \u0634\u0645\u0627",
  fullName:
    "\u0646\u0627\u0645 \u0648 \u0646\u0627\u0645 \u062e\u0627\u0646\u0648\u0627\u062f\u06af\u06cc",
  email: "\u0627\u06cc\u0645\u06cc\u0644",
  phone: "\u0634\u0645\u0627\u0631\u0647 \u062a\u0644\u0641\u0646",
  address: "\u0622\u062f\u0631\u0633",
  fieldMapping:
    "\u0646\u06af\u0627\u0634\u062a \u0641\u06cc\u0644\u062f\u0647\u0627",
  fieldMappingHint:
    "\u0645\u06cc\u200c\u062a\u0648\u0627\u0646\u06cc\u062f \u0646\u0627\u0645 \u0641\u06cc\u0644\u062f\u0647\u0627\u06cc \u0633\u0627\u06cc\u062a \u0631\u0627 \u0628\u0647 \u0641\u06cc\u0644\u062f\u0647\u0627\u06cc \u067e\u0631\u0648\u0641\u0627\u06cc\u0644 \u062e\u0648\u062f \u0646\u06af\u0627\u0634\u062a \u06a9\u0646\u06cc\u062f \u062a\u0627 \u062a\u0637\u0627\u0628\u0642 \u0628\u0647\u062a\u0631\u06cc \u0627\u0646\u062c\u0627\u0645 \u0634\u0648\u062f.",
  customFields:
    "\u0641\u06cc\u0644\u062f\u0647\u0627\u06cc \u0633\u0641\u0627\u0631\u0634\u06cc",
  addField:
    "\u0627\u0636\u0627\u0641\u0647 \u06a9\u0631\u062f\u0646 \u0641\u06cc\u0644\u062f",
  fieldName: "\u0646\u0627\u0645 \u0641\u06cc\u0644\u062f",
  fieldValue: "\u0645\u0642\u062f\u0627\u0631 \u0641\u06cc\u0644\u062f",
  removeField: "\u062d\u0630\u0641",
  save: "\u0630\u062e\u06cc\u0631\u0647",
  cancel: "\u0644\u063a\u0648",
  delete: "\u062d\u0630\u0641",
  edit: "\u0648\u06cc\u0631\u0627\u06cc\u0634",
  close: "\u0628\u0633\u062a\u0646",
  autofill: "\u067e\u0631\u06a9\u0646 \u062e\u0648\u062f\u06a9\u0627\u0631",
  autofillNow: "\u067e\u0631 \u06a9\u0631\u062f\u0646 \u0641\u0631\u0645",
  saved:
    "\u0628\u0627 \u0645\u0648\u0641\u0642\u06cc\u062a \u0630\u062e\u06cc\u0631\u0647 \u0634\u062f",
  filled:
    "\u0641\u0631\u0645 \u062e\u0648\u062f\u06a9\u0627\u0631 \u067e\u0631 \u0634\u062f",
  field: "\u0641\u06cc\u0644\u062f",
  noFields:
    "\u0641\u06cc\u0644\u062f \u0645\u0637\u0627\u0628\u0642\u06cc \u067e\u06cc\u062f\u0627 \u0646\u0634\u062f",
  notReady:
    "\u0635\u0641\u062d\u0647 \u0622\u0645\u0627\u062f\u0647 \u0646\u06cc\u0633\u062a",
  deleteConfirm:
    "\u0622\u06cc\u0627 \u0645\u0637\u0645\u0626\u0646 \u0647\u0633\u062a\u06cc\u062f\u061f \u0627\u06cc\u0646 \u0639\u0645\u0644 \u0642\u0627\u0628\u0644 \u0628\u0627\u0632\u06af\u0634\u062a \u0646\u06cc\u0633\u062a.",
  selectProfileFirst:
    "\u0627\u0628\u062a\u062f\u0627 \u06cc\u06a9 \u067e\u0631\u0648\u0641\u0627\u06cc\u0644 \u0631\u0627 \u0627\u0646\u062a\u062e\u0627\u0628 \u06a9\u0646\u06cc\u062f",
  language: "\u0632\u0628\u0627\u0646",
  english: "English",
  persian: "\u0641\u0627\u0631\u0633\u06cc",
});
