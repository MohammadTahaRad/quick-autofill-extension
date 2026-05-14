# Quick Autofill - Enhanced Edition 🚀

A powerful Chrome extension for saving and auto-filling web form data with support for multiple profiles, bilingual interface, and smart field matching.

## ✨ Features

### 🌍 **Bilingual Interface**

- Full support for **English** and **Persian (Farsi)**
- Switch languages anytime - your preference is saved automatically
- All UI elements, messages, and labels translated

### 👤 **Multiple Profiles**

- Create unlimited profiles for different use cases
- Examples: "Work", "Personal", "School", "Travel"
- Each profile is independent with its own data and field mappings
- Easy switching between profiles

### 🧠 **Smart Field Matching**

- Automatically detects form field types across different websites
- Matches fields by name, ID, placeholder, labels, and more
- Works with both English and Persian field names
- Similarity-based matching handles variations in naming

### 🎯 **Custom Field Mappings**

- Define how website field names map to your profile fields
- Map "شماره موبایل" to "Phone Number" or any custom mapping
- Improves accuracy across different websites

### 📝 **Custom Fields**

- Add any field beyond the standard ones
- Store company name, ID number, postal code, etc.
- Organize data however you need

## 🚀 Quick Start

1. **Click the extension icon** in your Chrome toolbar
2. **Select language** (English/Persian)
3. **Create a profile** - Click ➕ and enter a name
4. **Fill in your information** - Name, Email, Phone, Address
5. **Save** - Click the "Save" button
6. **Go to any website** with a form
7. **Click "Fill Form"** or use the inline ⚡ button

## 🎨 UI Tabs

### Profiles Tab

- Profile selection dropdown
- Manage profiles (Create, Edit, Delete)
- Enter/edit profile data
- Add custom fields

### Field Mappings Tab

- View existing field mappings
- Add custom field mappings for tricky websites
- Map website field names to profile fields

## 📋 Supported Fields

**Built-in Fields**

- Full Name (نام و نام خانوادگی)
- Email (ایمیل)
- Phone Number (شماره تلفن)
- Address (آدرس)

**Plus unlimited Custom Fields**

## 🔐 Privacy & Security

- ✅ Your data stays on your computer
- ✅ Syncs to your Google account (optional)
- ✅ Never sent to external servers
- ✅ No analytics or tracking
- ✅ Full control - delete anytime

## 📋 Form Field Detection

### English Patterns

- name, full name, fullname, your name, first name, last name
- email, e-mail, mail
- phone, mobile, tel, telephone, cell, mobile number, phone number
- address, street, location, shipping address, billing address

### Persian Patterns

- نام, نام کامل, نام و نام خانوادگی
- ایمیل, ای‌میل, پست الکترونیکی
- تلفن, موبایل, شماره تلفن, شماره موبایل
- آدرس, خیابان, موقعیت

## 🐛 Troubleshooting

**Fields not filling?**

- Ensure profile is selected and has data
- Use Field Mappings tab for non-standard field names

**Wrong data being filled?**

- Create custom mappings for confusing field names
- Mappings take priority over auto-detection

## 💡 Pro Tips

1. Create website-specific profiles if needed
2. Use custom fields for recurring information
3. Map confusing field names for better accuracy
4. Organize profiles by context (Work, Personal, Shopping)

## 🔄 Data Migration

If upgrading from v1.0:

- Your existing profile is automatically migrated to "Default Profile"
- All data is preserved
- Create additional profiles as needed

## 📁 Project Structure

```
quick-autofill-extension/
├── manifest.json           # Extension configuration
├── i18n.js                # Language translations
├── profile-manager.js     # Profile management system
├── field-matcher.js       # Smart field matching algorithm
├── popup.html             # Extension popup UI
├── popup.js               # Popup logic
├── content.js             # Website interaction script
├── style.css              # UI styling
├── fonts/                 # Custom fonts
└── icons/                 # Extension icons
```

## 🔧 Installation

1. Clone or download this repository
2. Open Chrome and go to `chrome://extensions`
3. Enable **Developer Mode** (top right)
4. Click **Load Unpacked**
5. Select the extension folder
6. Start using it!

## 📝 Files Overview

| File                 | Purpose                         |
| -------------------- | ------------------------------- |
| `i18n.js`            | Bilingual translations (EN/FA)  |
| `profile-manager.js` | CRUD operations for profiles    |
| `field-matcher.js`   | Smart field detection algorithm |
| `popup.js`           | Main extension controller       |
| `popup.html`         | UI structure with tabs          |
| `content.js`         | Website interaction & auto-fill |
| `style.css`          | Modern, responsive styling      |

## 🎯 Advanced Features

### Smart Matching Algorithm

- Two-phase autofill process
- Phase 1: Uses custom field mappings (highest priority)
- Phase 2: Smart detection via FieldMatcher
- Similarity scoring for fuzzy matching
- Support for both English and Persian

### Storage System

- Chrome Sync Storage for cloud sync
- Automatic migration from old format
- Persistent language preferences
- Per-profile field mappings

## 🌟 Version History

### v2.0 (Current)

- ✨ Bilingual support (English/Persian)
- ✨ Multiple profiles system
- ✨ Smart field matching algorithm
- ✨ Custom field mappings
- ✨ Custom fields support
- ✨ Redesigned UI with tabs
- ✨ Improved form detection

### v1.0

- Basic profile storage
- Simple auto-fill functionality

## 📄 License

MIT License - Open source and free to use

## 🤝 Contributing

Pull requests welcome! Help make form filling easier for everyone.

---

**Made with ❤️ for effortless form filling**

Try it now and save hours of typing! 🚀

- content.js
- icons/

## Roadmap

- Improve field detection
- Support more input types
- Multiple profiles
- Import / export profiles
- Keyboard shortcuts
- Per-site autofill rules

## License

MIT License

Developed by Mashhood
