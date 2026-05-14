// Smart Field Matching Algorithm

class FieldMatcher {
  // Extended field patterns with Persian translations
  static FIELD_PATTERNS = {
    name: {
      en: [
        "name",
        "full name",
        "fullname",
        "your name",
        "first name",
        "last name",
        "full-name",
        "fname",
        "lname",
        "نام",
      ],
      fa: [
        "نام",
        "نام کامل",
        "نام و نام خانوادگی",
        "نام شما",
        "نام اول",
        "نام خانوادگی",
      ],
      weight: 1,
    },
    email: {
      en: ["email", "e-mail", "mail", "your email", "email address", "e mail"],
      fa: ["ایمیل", "ای‌میل", "پست الکترونیکی", "ایمیل شما"],
      weight: 1,
    },
    phone: {
      en: [
        "phone",
        "mobile",
        "tel",
        "telephone",
        "cell",
        "cellphone",
        "phone number",
        "mobile number",
        "phone no",
        "contact number",
        "emergency contact",
      ],
      fa: [
        "تلفن",
        "موبایل",
        "شماره تلفن",
        "شماره موبایل",
        "تلفن تماس",
        "تماس اضطراری",
      ],
      weight: 1,
    },
    address: {
      en: [
        "address",
        "street",
        "location",
        "addr",
        "shipping address",
        "billing address",
        "home address",
        "residential address",
        "street address",
      ],
      fa: [
        "آدرس",
        "خیابان",
        "موقعیت",
        "آدرس ارسال",
        "آدرس صورتحساب",
        "آدرس منزل",
      ],
      weight: 1,
    },
  };

  static normalize(text) {
    if (!text) return "";
    return text
      .toString()
      .toLowerCase()
      .replace(/[-_\s]+/g, " ")
      .trim();
  }

  // Calculate similarity between two strings (0-1) using Levenshtein distance
  static calculateSimilarity(str1, str2) {
    const s1 = this.normalize(str1);
    const s2 = this.normalize(str2);

    if (s1 === s2) return 1;
    if (!s1 || !s2) return 0;

    // Check if one string contains the other
    if (s1.includes(s2) || s2.includes(s1)) {
      const ratio =
        Math.min(s1.length, s2.length) / Math.max(s1.length, s2.length);
      return Math.min(0.95, ratio * 1.2);
    }

    // Calculate Levenshtein distance
    const matrix = [];
    for (let i = 0; i <= s2.length; i++) {
      matrix[i] = [i];
    }
    for (let j = 0; j <= s1.length; j++) {
      matrix[0][j] = j;
    }

    for (let i = 1; i <= s2.length; i++) {
      for (let j = 1; j <= s1.length; j++) {
        if (s2.charAt(i - 1) === s1.charAt(j - 1)) {
          matrix[i][j] = matrix[i - 1][j - 1];
        } else {
          matrix[i][j] = Math.min(
            matrix[i - 1][j - 1] + 1,
            matrix[i][j - 1] + 1,
            matrix[i - 1][j] + 1,
          );
        }
      }
    }

    const distance = matrix[s2.length][s1.length];
    const maxLen = Math.max(s1.length, s2.length);
    const similarityScore = 1 - distance / maxLen;
    return Math.max(0, similarityScore);
  }

  static getLabelText(element) {
    const id = element.id;
    let text = "";

    // Get associated label
    if (id) {
      const label = document.querySelector(`label[for="${CSS.escape(id)}"]`);
      if (label) text += " " + label.innerText;
    }

    // Get parent label
    const parentLabel = element.closest("label");
    if (parentLabel) text += " " + parentLabel.innerText;

    return this.normalize(text);
  }

  static getPlaceholder(element) {
    return this.normalize(element.placeholder || "");
  }

  static getName(element) {
    return this.normalize(element.name || "");
  }

  static getId(element) {
    return this.normalize(element.id || "");
  }

  static getAriaLabel(element) {
    return this.normalize(element.getAttribute("aria-label") || "");
  }

  static getAutocomplete(element) {
    return this.normalize(element.getAttribute("autocomplete") || "");
  }

  static getType(element) {
    return this.normalize(element.type || "");
  }

  static collectFieldHints(element) {
    const hints = [
      this.getName(element),
      this.getId(element),
      this.getPlaceholder(element),
      this.getAriaLabel(element),
      this.getAutocomplete(element),
      this.getLabelText(element),
    ]
      .filter(Boolean)
      .join(" ");

    return this.normalize(hints);
  }

  static detectFieldType(element) {
    const hints = this.collectFieldHints(element);
    const elementType = this.getType(element);

    // Quick win: check HTML5 type attribute first
    if (elementType === "email") return { type: "email", confidence: 0.95 };
    if (elementType === "tel") return { type: "phone", confidence: 0.9 };

    // Pattern matching with scoring
    const scores = {};

    for (const [fieldType, patterns] of Object.entries(this.FIELD_PATTERNS)) {
      let maxScore = 0;

      // Check English patterns
      for (const pattern of patterns.en) {
        const normalizedPattern = this.normalize(pattern);

        // Direct containment check (highest priority)
        if (hints.includes(normalizedPattern)) {
          maxScore = Math.max(maxScore, 0.9);
          continue;
        }

        // Similarity calculation
        const similarity = this.calculateSimilarity(normalizedPattern, hints);
        if (similarity > maxScore) maxScore = similarity;
      }

      // Check Persian patterns
      for (const pattern of patterns.fa) {
        const normalizedPattern = this.normalize(pattern);

        // Direct containment check
        if (hints.includes(normalizedPattern)) {
          maxScore = Math.max(maxScore, 0.9);
          continue;
        }

        // Similarity calculation
        const similarity = this.calculateSimilarity(normalizedPattern, hints);
        if (similarity > maxScore) maxScore = similarity;
      }

      if (maxScore > 0.45) {
        scores[fieldType] = maxScore;
      }
    }

    if (Object.keys(scores).length === 0) {
      return { type: null, confidence: 0 };
    }

    // Return field type with highest score
    const bestMatch = Object.entries(scores).sort((a, b) => b[1] - a[1])[0];
    return { type: bestMatch[0], confidence: bestMatch[1] };
  }

  // Check if two field names should be considered as the same
  static areFieldsSimilar(fieldName1, fieldName2, threshold = 0.7) {
    const similarity = this.calculateSimilarity(fieldName1, fieldName2);
    return similarity >= threshold;
  }

  // Find best matching field from a list of fields for a given type
  static findBestMatch(targetType, availableFields, threshold = 0.6) {
    const patterns = this.FIELD_PATTERNS[targetType];
    if (!patterns) return null;

    let bestMatch = null;
    let bestScore = threshold;

    for (const field of availableFields) {
      const hints = this.collectFieldHints(field);

      for (const pattern of [...patterns.en, ...patterns.fa]) {
        const similarity = this.calculateSimilarity(pattern, hints);
        if (similarity > bestScore) {
          bestScore = similarity;
          bestMatch = field;
        }
      }
    }

    return bestMatch ? { field: bestMatch, confidence: bestScore } : null;
  }
}

FieldMatcher.FIELD_PATTERNS.name.fa = [
  "نام",
  "نام کامل",
  "نام و نام خانوادگی",
  "نام شما",
  "نام اول",
  "نام خانوادگی",
];

FieldMatcher.FIELD_PATTERNS.email.fa = [
  "ایمیل",
  "ای‌میل",
  "پست الکترونیکی",
  "ایمیل شما",
];

FieldMatcher.FIELD_PATTERNS.phone.fa = [
  "تلفن",
  "موبایل",
  "شماره تلفن",
  "شماره موبایل",
  "تلفن تماس",
  "تماس اضطراری",
];

FieldMatcher.FIELD_PATTERNS.address.fa = [
  "آدرس",
  "خیابان",
  "موقعیت",
  "آدرس ارسال",
  "آدرس صورت‌حساب",
  "آدرس منزل",
];

FieldMatcher.FIELD_PATTERNS.name.fa = [
  "\u0646\u0627\u0645",
  "\u0646\u0627\u0645 \u06a9\u0627\u0645\u0644",
  "\u0646\u0627\u0645 \u0648 \u0646\u0627\u0645 \u062e\u0627\u0646\u0648\u0627\u062f\u06af\u06cc",
  "\u0646\u0627\u0645 \u0634\u0645\u0627",
  "\u0646\u0627\u0645 \u0627\u0648\u0644",
  "\u0646\u0627\u0645 \u062e\u0627\u0646\u0648\u0627\u062f\u06af\u06cc",
];

FieldMatcher.FIELD_PATTERNS.email.fa = [
  "\u0627\u06cc\u0645\u06cc\u0644",
  "\u0627\u06cc\u200c\u0645\u06cc\u0644",
  "\u067e\u0633\u062a \u0627\u0644\u06a9\u062a\u0631\u0648\u0646\u06cc\u06a9\u06cc",
  "\u0627\u06cc\u0645\u06cc\u0644 \u0634\u0645\u0627",
];

FieldMatcher.FIELD_PATTERNS.phone.fa = [
  "\u062a\u0644\u0641\u0646",
  "\u0645\u0648\u0628\u0627\u06cc\u0644",
  "\u0634\u0645\u0627\u0631\u0647 \u062a\u0644\u0641\u0646",
  "\u0634\u0645\u0627\u0631\u0647 \u0645\u0648\u0628\u0627\u06cc\u0644",
  "\u062a\u0644\u0641\u0646 \u062a\u0645\u0627\u0633",
  "\u062a\u0645\u0627\u0633 \u0627\u0636\u0637\u0631\u0627\u0631\u06cc",
];

FieldMatcher.FIELD_PATTERNS.address.fa = [
  "\u0622\u062f\u0631\u0633",
  "\u062e\u06cc\u0627\u0628\u0627\u0646",
  "\u0645\u0648\u0642\u0639\u06cc\u062a",
  "\u0622\u062f\u0631\u0633 \u0627\u0631\u0633\u0627\u0644",
  "\u0622\u062f\u0631\u0633 \u0635\u0648\u0631\u062a\u200c\u062d\u0633\u0627\u0628",
  "\u0622\u062f\u0631\u0633 \u0645\u0646\u0632\u0644",
];
