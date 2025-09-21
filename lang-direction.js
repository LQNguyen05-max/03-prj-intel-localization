// This script detects language changes and applies RTL mode for Arabic/Hebrew, or LTR for other languages.
// Add this script to your HTML before the closing </body> tag.

function applyDirectionByLang(lang) {
  var rtlLangs = ['ar', 'he', 'fa', 'ur']; // Add more RTL language codes as needed
  document.documentElement.dir = rtlLangs.includes(lang) ? 'rtl' : 'ltr';
}

// Detect language change (for example, from a dropdown)
document.addEventListener('DOMContentLoaded', function () {
  // Initial direction based on <html lang="...">
  applyDirectionByLang(document.documentElement.lang);

  // Example: listen for a language selector change
  var langSelector = document.getElementById('lang-selector');
  if (langSelector) {
    langSelector.addEventListener('change', function (e) {
      var selectedLang = e.target.value;
      document.documentElement.lang = selectedLang;
      applyDirectionByLang(selectedLang);
    });
  }
});
