(() => {
  if (window.__quickAutofillInjected) return;
  window.__quickAutofillInjected = true;

  let autofillButton = null;
  let activeField = null;
  let currentProfileData = {};
  let currentFieldMappings = {};

  function setNativeValue(element, value) {
    const prototype = Object.getPrototypeOf(element);
    const descriptor = Object.getOwnPropertyDescriptor(prototype, "value");
    if (descriptor && descriptor.set) {
      descriptor.set.call(element, value);
    } else {
      element.value = value;
    }

    // Trigger input and change events
    element.dispatchEvent(new Event("input", { bubbles: true }));
    element.dispatchEvent(new Event("change", { bubbles: true }));
    element.dispatchEvent(new Event("blur", { bubbles: true }));
  }

  function getFillableFields() {
    return [...document.querySelectorAll("input, textarea")].filter((el) => {
      const tag = el.tagName.toLowerCase();
      const type = (el.type || "").toLowerCase();

      if (el.disabled || el.readOnly) return false;
      if (
        [
          "hidden",
          "password",
          "file",
          "submit",
          "button",
          "checkbox",
          "radio",
          "image",
          "color",
          "range",
          "date",
          "week",
          "month",
          "time",
        ].includes(type)
      )
        return false;

      return true;
    });
  }

  // Detect field type using smart matching
  function detectFieldType(element) {
    if (!FieldMatcher) return null;

    const result = FieldMatcher.detectFieldType(element);
    return result.type;
  }

  // Get hints from a field
  function collectFieldHints(element) {
    if (!FieldMatcher) return "";
    return FieldMatcher.collectFieldHints(element);
  }

  // Fill a single field with value
  function fillField(field, value) {
    if (!value) return false;

    try {
      setNativeValue(field, value);
      return true;
    } catch (e) {
      console.error("Error filling field:", e);
      return false;
    }
  }

  async function loadCurrentProfileFromStorage() {
    try {
      const profile = await ProfileManager.getCurrentProfile();
      currentProfileData = profile?.data || {};
      currentFieldMappings = profile?.fieldMappings || {};
    } catch (error) {
      console.error("Could not load current profile:", error);
    }
  }

  // Smart autofill with custom mappings
  async function autofillPage() {
    console.log(
      "Autofill started. Data:",
      currentProfileData,
      "Mappings:",
      currentFieldMappings,
    );

    if (!currentProfileData || Object.keys(currentProfileData).length === 0) {
      console.warn("No profile data available for autofill");
      return { success: false, filledCount: 0 };
    }

    let filledCount = 0;
    const fields = getFillableFields();
    console.log("Found fillable fields:", fields.length);

    const filledFields = new Set();

    // First pass: Use custom field mappings if available
    if (currentFieldMappings && Object.keys(currentFieldMappings).length > 0) {
      console.log("Using custom field mappings");
      for (const field of fields) {
        const hints = collectFieldHints(field);
        console.log("Field hints:", hints);

        for (const [siteFieldName, profileFieldKey] of Object.entries(
          currentFieldMappings,
        )) {
          // Check if field hints match the site field name
          if (
            FieldMatcher &&
            FieldMatcher.areFieldsSimilar(siteFieldName, hints, 0.5)
          ) {
            const value = currentProfileData[profileFieldKey];
            console.log(
              `Mapping match: ${siteFieldName} -> ${profileFieldKey}, value:`,
              value,
            );
            if (value && fillField(field, value)) {
              filledCount++;
              filledFields.add(field);
              break;
            }
          }
        }
      }
    }

    // Second pass: Smart detection for remaining fields
    if (FieldMatcher) {
      console.log("Using smart field detection for remaining fields");
      for (const field of fields) {
        if (filledFields.has(field)) continue;

        const result = FieldMatcher.detectFieldType(field);
        console.log("Field type detected:", result);
        if (!result.type) continue;

        const value = currentProfileData[result.type];
        console.log(`Smart match: field type ${result.type}, value:`, value);
        if (value && fillField(field, value)) {
          filledCount++;
          filledFields.add(field);
        }
      }
    }

    console.log("Autofill completed. Fields filled:", filledCount);
    return { success: filledCount > 0, filledCount };
  }

  // Inline button management
  function removeInlineButton() {
    if (autofillButton) {
      autofillButton.remove();
      autofillButton = null;
    }
    activeField = null;
  }

  function createInlineButton() {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "⚡ Autofill";
    btn.setAttribute("aria-label", "Autofill this form");
    Object.assign(btn.style, {
      position: "fixed",
      zIndex: "2147483647",
      padding: "8px 12px",
      borderRadius: "999px",
      border: "1px solid rgba(37,99,235,.18)",
      background: "linear-gradient(135deg, #2563eb, #3b82f6)",
      color: "white",
      fontSize: "12px",
      fontWeight: "700",
      fontFamily: "system-ui, sans-serif",
      boxShadow: "0 10px 20px rgba(37,99,235,.22)",
      cursor: "pointer",
      transition: "filter 0.18s ease",
    });

    btn.addEventListener("mouseenter", () => {
      btn.style.filter = "brightness(1.05)";
    });

    btn.addEventListener("mouseleave", () => {
      btn.style.filter = "brightness(1)";
    });

    btn.addEventListener("click", async (e) => {
      e.preventDefault();
      e.stopPropagation();
      await loadCurrentProfileFromStorage();
      await autofillPage();
      removeInlineButton();
    });

    document.documentElement.appendChild(btn);
    return btn;
  }

  function positionInlineButton(field) {
    if (!autofillButton) return;

    try {
      const rect = field.getBoundingClientRect();
      const top = rect.top + Math.min(rect.height / 2, 20);
      const left = Math.min(rect.right - 110, window.innerWidth - 120);

      autofillButton.style.top = `${Math.max(8, top)}px`;
      autofillButton.style.left = `${Math.max(8, left)}px`;
    } catch (e) {
      // Field might be removed from DOM
    }
  }

  function shouldShowButton(field) {
    if (!field) return false;
    if (
      !(
        field instanceof HTMLInputElement ||
        field instanceof HTMLTextAreaElement
      )
    )
      return false;
    if (field.disabled || field.readOnly) return false;

    const type = (field.type || "").toLowerCase();
    if (
      [
        "hidden",
        "password",
        "file",
        "checkbox",
        "radio",
        "submit",
        "button",
      ].includes(type)
    )
      return false;

    // Check if field can be matched
    if (FieldMatcher) {
      const result = FieldMatcher.detectFieldType(field);
      return result && result.type !== null;
    }

    return true;
  }

  // Event listeners for inline button
  document.addEventListener("focusin", (event) => {
    const field = event.target;
    if (!shouldShowButton(field)) {
      removeInlineButton();
      return;
    }

    activeField = field;

    if (!autofillButton) {
      autofillButton = createInlineButton();
    }

    positionInlineButton(field);
  });

  document.addEventListener("click", (event) => {
    if (!autofillButton) return;

    const clickedInsideButton = autofillButton.contains(event.target);
    const clickedField = activeField && activeField.contains(event.target);

    if (!clickedInsideButton && !clickedField) {
      removeInlineButton();
    }
  });

  window.addEventListener(
    "scroll",
    () => {
      if (autofillButton && activeField) {
        positionInlineButton(activeField);
      }
    },
    true,
  );

  window.addEventListener("resize", () => {
    if (autofillButton && activeField) {
      positionInlineButton(activeField);
    }
  });

  // Handle messages from popup
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === "AUTOFILL_NOW") {
      // Store profile data and mappings
      currentProfileData = message.profileData || {};
      currentFieldMappings = message.fieldMappings || {};

      autofillPage().then((result) => {
        sendResponse(result);
      });

      return true;
    }
  });

  loadCurrentProfileFromStorage();
})();
