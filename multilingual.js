// Multilingual functionality based on best practices
class MultilingualManager {
    constructor() {
        this.currentLanguage = 'en';
        this.translations = {};
        this.supportedLanguages = ['en', 'de', 'fr', 'it'];
        this.init();
    }

    async init() {
        // Detect language from URL parameters, localStorage, or browser preference
        this.currentLanguage = this.detectLanguage();
        
        // Load translations for current language
        await this.loadTranslations(this.currentLanguage);
        
        // Update content
        this.updateContent();
        
        // Set language selector
        this.setLanguageSelector();
    }

    detectLanguage() {
        // 1. Check URL parameters (e.g., ?lang=fr)
        const urlParams = new URLSearchParams(window.location.search);
        const urlLang = urlParams.get('lang');
        if (urlLang && this.supportedLanguages.includes(urlLang)) {
            return urlLang;
        }

        // 2. Check localStorage
        const savedLang = localStorage.getItem('preferred-language');
        if (savedLang && this.supportedLanguages.includes(savedLang)) {
            return savedLang;
        }

        // 3. Check browser language
        const browserLang = navigator.language.split('-')[0];
        if (this.supportedLanguages.includes(browserLang)) {
            return browserLang;
        }

        // 4. Default to English
        return 'en';
    }

    async loadTranslations(lang) {
        try {
            const response = await fetch(`languages/${lang}.json`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            this.translations = await response.json();
        } catch (error) {
            console.error(`Error loading translations for ${lang}:`, error);
            // Fallback to English if translation loading fails
            if (lang !== 'en') {
                await this.loadTranslations('en');
            }
        }
    }

    updateContent() {
        // Update all elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = this.getTranslation(key);
            
            if (translation) {
                if (element.tagName === 'INPUT' && (element.type === 'text' || element.type === 'number')) {
                    element.placeholder = translation;
                } else if (element.tagName === 'TEXTAREA') {
                    element.placeholder = translation;
                } else {
                    element.textContent = translation;
                }
            }
        });

        // Update document title and meta description
        document.title = this.getTranslation('meta.title');
        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription) {
            metaDescription.setAttribute('content', this.getTranslation('meta.meta_description'));
        }

        // Update lang attribute
        document.documentElement.lang = this.currentLanguage;
    }

    getTranslation(key) {
        // Handle nested keys using dot notation (e.g., 'meta.title')
        const keys = key.split('.');
        let value = this.translations;
        
        for (const k of keys) {
            value = value[k];
            if (value === undefined) {
                return `[${key}]`;
            }
        }
        
        return value || `[${key}]`;
    }

    setLanguageSelector() {
        const languageDropdown = document.getElementById('language-dropdown');
        if (languageDropdown) {
            // Set the current language as selected
            languageDropdown.value = this.currentLanguage;
        }
    }

    async changeLanguage(newLang) {
        if (!this.supportedLanguages.includes(newLang)) {
            console.error(`Unsupported language: ${newLang}`);
            return;
        }

        // Save preference
        localStorage.setItem('preferred-language', newLang);

        // Update current language
        this.currentLanguage = newLang;

        // Load new translations
        await this.loadTranslations(newLang);

        // Update content
        this.updateContent();

        // Update language selector
        this.setLanguageSelector();

        // Update URL parameter without reload
        const url = new URL(window.location);
        url.searchParams.set('lang', newLang);
        window.history.pushState({}, '', url);
    }
}

// Initialize multilingual manager
const multilingualManager = new MultilingualManager();

// Make changeLanguage function globally available for HTML onclick handlers
function changeLanguage(lang) {
    multilingualManager.changeLanguage(lang);
}

// Export for use in other modules if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { MultilingualManager, multilingualManager };
}
