// Produktedaten (aus Produktedatenbank.csv)
const productCatalog = [
    /*
    {
        id: "basic-ac-7",
        name: "moduBasic AC - 7",
        ac: true,
        acSet: false,
        capacity: 7.2,
        img: "assets/img/moduBasic-ac-1x1.png"
    },
 
    {
        id: "basic-ac-11",
        name: "moduBasic DC + Wechselrichter - 11",
        ac: true,
        capacity: 11.5,
        img: "assets/img/modual_basic_dc_with_inverter_1x1.png"
    },
    */
    {
        id: "basic-ac-11",
        name: "moduBasic AC - 11",
        ac: true,
        capacity: 11.5,
        img: "assets/img/moduBasic-ac-1x1.png"
    },

    /*
    {
        id: "basic-ac-14",
        name: "moduBasic AC - 14",
        ac: true,
        acSet: false,
        capacity: 14.4,
        img: "assets/img/moduBasic-ac-1x1.png"
    },
    {
        id: "basic-ac-21",
        name: "moduBasic AC - 21",
        ac: true,
        acSet: false,
        capacity: 21.6,
        img: "assets/img/moduBasic-ac-1x1.png"
    },
    */

    {
        id: "basic-ac-23",
        name: "moduBasic AC - 23",
        ac: true,
        capacity: 23,
        img: "assets/img/moduBasic-ac-1x2.png"
    },
    /*
    {
        id: "basic-ac-28",
        name: "moduBasic AC - 28",
        ac: true,
        acSet: false,
        capacity: 28.8,
        img: "assets/img/moduBasic-ac-1x1.png"
    },
    */
    {
        id: "basic-ac-34",
        name: "moduBasic AC - 34",
        ac: true,
        capacity: 34.5,
        img: "assets/img/moduBasic-ac-1x3.png"
    },

    {
        id: "basic-ac-46",
        name: "moduBasic AC - 46",
        ac: true,
        capacity: 46,
        img: "assets/img/moduBasic-ac-1x4.png"
    },

    {
        id: "basic-ac-69",
        name: "moduPro DC + Wechselrichter - 69",
        ac: true,
        capacity: 69,
        img: "assets/img/moduBasic-ac-1x1.png"
    },

    {
        id: "basic-ac-92",
        name: "moduPro DC + Wechselrichter - 92",
        ac: true,
        capacity: 92,
        img: "assets/img/moduBasic-ac-1x4.png"
    },
   

    {
        id: "basic-dc-11",
        name: "moduBasic DC - 11",
        ac: false,
        capacity: 11.5,
        img: "assets/img/moduBasic-dc-1x1.png"
    },

    {
        id: "basic-dc-23",
        name: "moduBasic DC - 23",
        ac: false,
        capacity: 23,
        img: "assets/img/moduBasic-dc-1x2.png"
    },

    {
        id: "basic-dc-34",
        name: "moduBasic DC - 34",
        ac: false,
        capacity: 34.5,
        img: "assets/img/moduBasic-dc-1x3.png"
    },

    {
        id: "basic-dc-46",
        name: "moduBasic DC - 46",
        ac: false,
        capacity: 46,
        img: "assets/img/moduBasic-dc-1x4.png"
    },

    {
        id: "pro-dc-69",
        name: "moduPro DC - 69",
        ac: false,
        capacity: 69,
        img: "assets/img/moduPro.png"
    },

    {
        id: "pro-dc-92",
        name: "moduPro DC - 92",
        ac: false,
        capacity: 92,
        img: "assets/img/moduPro.png"
    },
    
    {
        id: "pro-138",
        name: "moduPro - 138",
        ac: true,
        capacity: 138,
        img: "assets/img/moduPro.png"
    },

    {
        id: "pro-184",
        name: "moduPro - 184",
        ac: true,
        capacity: 184,
        img: "assets/img/moduPro.png"
    },

    {
        id: "pro-230",
        name: "moduPro - 230",
        ac: true,
        capacity: 230,
        img: "assets/img/moduPro.png"
    },

    {
        id: "pro-276",
        name: "moduPro - 276",
        ac: true,
        capacity: 276,
        img: "assets/img/moduPro.png"
    },

    {
        id: "pro-552",
        name: "moduPro - 552",
        ac: true,
        capacity: 552,
        img: "assets/img/moduPro.png"
    }
];

let currentStep = 0;
const totalSteps = 3;

document.addEventListener("DOMContentLoaded", function() {
    
    // Check URL parameter to hide header
    const urlParams = new URLSearchParams(window.location.search);
    const hideHeader = urlParams.get('showheader') === 'true';
    
    if (hideHeader) {
        const header = document.querySelector('header');
        if (header) {
            header.style.display = 'flex';
        }
    }
    
    // Add this function to dynamically set body padding based on header height
    function adjustBodyPadding() {
        const header = document.querySelector('header');
        const body = document.body;
        
        if (header) {
            const headerHeight = header.offsetHeight;
            body.style.paddingTop = `${headerHeight}px`;
        }
    }

    // Call on window resize to handle responsive changes
    window.addEventListener('resize', adjustBodyPadding);
    adjustBodyPadding();

    const nextBtn = document.getElementById("next-btn");
    const prevBtn = document.getElementById("prev-btn");
    const submitBtn = document.getElementById("submit-btn");
    const heatPumpInput = document.getElementById("heat-pump-consumption");
    const heatPumpInputPlaceHolder = heatPumpInput.placeholder;

    // Initialize form
    updateStepDisplay();
    updateButtonStates(nextBtn, prevBtn, submitBtn);

    nextBtn.addEventListener("click", function() {
        if (validateCurrentStep()) {
            if (currentStep < totalSteps) {
                currentStep++;
                updateStepDisplay();
                updateButtonStates(nextBtn, prevBtn, submitBtn);
                scrollToTop();
            }
        }
    });

    prevBtn.addEventListener("click", function() {
        if (currentStep > 0) {
            currentStep--;
            updateStepDisplay();
            updateButtonStates(nextBtn, prevBtn, submitBtn);
            scrollToTop();
        }
    });

    // Help toggle functionality
    const helpToggles = document.querySelectorAll(".help-toggle");

    helpToggles.forEach((toggle) => {
        toggle.addEventListener("click", function() {
            const helpText = this.parentElement.querySelector(".fieldset-help-text");

            if (helpText.classList.contains("show")) {
                helpText.classList.remove("show");
                // Use the multilingual system to get the correct "toggle" text
                this.textContent = multilingualManager.getTranslation('help.toggle');
            } else {
                helpText.classList.add("show");
                // Use the multilingual system to get the correct "hide" text
                this.textContent = multilingualManager.getTranslation('help.hide');
            }
        });
    });

    // Behaviour for PV System status selection
    const isExistingPVSystem = document.getElementById("system-existing");
    const isPlannedPVSystem = document.getElementById("system-planned");
    const notYetDeterminedOption = document.querySelector('[data-value="not-yet-determined"]');

    function updateInverterDropdownOptions() {
        if (!notYetDeterminedOption) return;
        
        const plannedSystemSelected = isPlannedPVSystem && isPlannedPVSystem.checked;
        
        if (plannedSystemSelected) {
            // Show "Not yet determined" option
            notYetDeterminedOption.style.display = "flex";
        } else {
            // Hide "Not yet determined" option
            notYetDeterminedOption.style.display = "none";
            
            // If "not yet determined" was selected, reset the dropdown
            const hiddenInverterInput = document.getElementById('inverter-type');
            if (hiddenInverterInput && hiddenInverterInput.value === "not-yet-determined") {
                const dropdownSelected = document.getElementById('inverter-dropdown-selected');
                const selectedText = dropdownSelected.querySelector('.selected-text');
                const selectedLogo = dropdownSelected.querySelector('.selected-logo');
                
                // Reset dropdown to default state
                selectedText.textContent = selectedText.getAttribute('data-i18n') ? 
                    selectedText.textContent : "Select your inverter...";
                selectedLogo.innerHTML = '';
                hiddenInverterInput.value = '';
            }
        }
    }

    if (isExistingPVSystem && isPlannedPVSystem && notYetDeterminedOption) {
        isExistingPVSystem.addEventListener("change", function() {
            if (this.checked) {
                updateInverterDropdownOptions();
            }
        });

        isPlannedPVSystem.addEventListener("change", function() {
            if (this.checked) {
                updateInverterDropdownOptions();
            }
        });
        
        // Initialize the dropdown state
        updateInverterDropdownOptions();
    }

    // Consumer option toggle functionality
    const consumerCheckboxes = document.querySelectorAll(
        '.consumer-header input[type="checkbox"]'
    );

    // Function to calculate heat pump default value based on household size
    function getHeatPumpDefaultValue() {
        const householdPersons = parseInt(document.getElementById("household-persons").value) || 2;
        return (householdPersons * 1.3).toFixed(1);
    }

    consumerCheckboxes.forEach((checkbox) => {
        checkbox.addEventListener("change", function() {
            const consumerOption = this.closest(".consumer-option");
            const consumerInput = consumerOption.querySelector(".consumer-input");
            const inputField = consumerInput.querySelector("input");

            if (this.checked) {
                consumerOption.classList.add("active");
                consumerInput.classList.add("show");
                inputField.removeAttribute("disabled");
                
                // Set default values based on consumer type
                if (this.id === "heat-pump-checkbox") {
                    inputField.value = getHeatPumpDefaultValue();
                } else if (this.id === "electric-vehicle-checkbox") {
                    inputField.value = "30";
                } else if (this.id === "other-consumers-checkbox") {
                    inputField.value = "2";
                }
                
            } else {
                consumerOption.classList.remove("active");
                consumerInput.classList.remove("show");
                inputField.setAttribute("disabled", true);
                inputField.value = "";
            }
        });
    });

    // Update heat pump default value when household size changes
    const householdPersonsInput = document.getElementById("household-persons");
    const heatPumpCheckbox = document.getElementById("heat-pump-checkbox");

    householdPersonsInput.addEventListener("input", function() {
        // Only update if heat pump is checked and input field is enabled
        const heatPumpField = document.getElementById("heat-pump-consumption");
        if (heatPumpCheckbox.checked && !heatPumpField.disabled) {
            heatPumpField.value = getHeatPumpDefaultValue();
        }
    });

    // Custom dropdown functionality for inverter selection
    const dropdownSelected = document.getElementById('inverter-dropdown-selected');
    const dropdownOptions = document.getElementById('inverter-dropdown-options');
    const hiddenInverterInput = document.getElementById('inverter-type');
    const otherInverterInput = document.querySelector(".inverter-input");
    const otherInverterField = document.getElementById("other-inverter-specification");
    const selectedText = dropdownSelected.querySelector('.selected-text');
    const selectedLogo = dropdownSelected.querySelector('.selected-logo');

    // Toggle dropdown open/close
    dropdownSelected.addEventListener('click', function() {
        const isActive = dropdownOptions.classList.contains('active');
        
        if (isActive) {
            dropdownOptions.classList.remove('active');
            dropdownSelected.classList.remove('active');
        } else {
            dropdownOptions.classList.add('active');
            dropdownSelected.classList.add('active');
        }
    });

    // Handle dropdown option selection
    const dropdownOptionElements = dropdownOptions.querySelectorAll('.dropdown-option');
    dropdownOptionElements.forEach(option => {
        option.addEventListener('click', function(e) {
            e.stopPropagation();
            
            const value = this.getAttribute('data-value');
            const text = this.querySelector('.option-text').textContent;
            const logo = this.querySelector('.option-logo');
            
            // Update selected display
            selectedText.textContent = text;
            
            // Update logo
            selectedLogo.innerHTML = '';
            if (logo) {
                const logoClone = logo.cloneNode(true);
                selectedLogo.appendChild(logoClone);
            }
            
            // Update hidden input
            hiddenInverterInput.value = value;
            
            // Clear validation error if present
            const customDropdown = hiddenInverterInput.closest(".custom-dropdown");
            if (customDropdown) {
                customDropdown.classList.remove("has-error");
            }
            
            // Handle "other" option
            if (value === "other") {
                otherInverterInput.classList.add("show");
                otherInverterField.disabled = false;
                otherInverterField.required = true;
            } else {
                otherInverterInput.classList.remove("show");
                otherInverterField.disabled = true;
                otherInverterField.value = "";
                otherInverterField.required = false;
            }
            
            // Close dropdown
            dropdownOptions.classList.remove('active');
            dropdownSelected.classList.remove('active');
        });
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (!dropdownSelected.contains(e.target) && !dropdownOptions.contains(e.target)) {
            dropdownOptions.classList.remove('active');
            dropdownSelected.classList.remove('active');
        }
    });

    /* CONFIGURATOR FORM CHECK AND CALCULATION */
    const form = document.getElementById("configurator-form");
    form.addEventListener("submit", function(e) {
        e.preventDefault();
        const dataConfigurationForm = getDataConfigurationForm();
        const dataRecommendation = calculateBatteryRecommendation(dataConfigurationForm);
        // console.log("Configurator Form data:", dataConfigurationForm);
        showResultsPage(dataRecommendation, dataConfigurationForm);
    });

    // Back to configurator button and form navigation
    document.addEventListener("click", function(e) {
        if (e.target.id === "back-to-configurator") {
            const configuratorMain = document.querySelector("main");
            const resultsPage = document.getElementById("results-page");

            resultsPage.classList.add("hidden");
            configuratorMain.classList.remove("hidden");

            // Scroll to top
            window.scrollTo(0, 0);
        }

        // Get offer button - show contact form
        if (e.target.id === "get-offer-btn") {
            showContactForm();
        }

        // Back to results button
        if (e.target.id === "back-to-results") {
            const contactPage = document.getElementById("contact-form-page");
            const resultsPage = document.getElementById("results-page");
            contactPage.classList.add("hidden");
            resultsPage.classList.remove("hidden");

            window.scrollTo(0, 0);
        }
    });

    // Contact form validation and submission
    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", function(e) {
            e.preventDefault();

            if (validateContactForm()) {
                submitContactForm();
            }
        });
    }
});



/* ================================
            FUNCTIONS 
================================ */

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function submitContactForm() {
    const form = document.getElementById("contact-form");
    const submitButton = form.querySelector('button[type="submit"]');

    // Disable submit button
    submitButton.textContent = "Submitting...";
    submitButton.disabled = true;

    // Get current language from multilingual manager
    const currentLang = multilingualManager.currentLanguage || 'en';

    // CONTACT FORM DATA
    const contactFormData = getDataContactForm(form);

    // CONFIGURATOR FORM DATA
    const configuratorFormData = getDataConfigurationForm();

    // RECCOMENDATION DATA
    const recommendationData = calculateBatteryRecommendation(configuratorFormData);

    const combinedData = {
        contact: contactFormData,
        configuration: configuratorFormData,
        recommendation: recommendationData,
        language: currentLang,
    };

    // console.log("Contact form submission:", combinedData);
    sendData(combinedData).then(() => {
        showSuccessPage();
    });
    
    // Redirect to language-specific success page (direct file for testing)
}



/* GET FUNCTIONS */

function getDataConsumer() {
    const consumers = {};

    // Heat pump
    const heatPumpChecked =
        document.getElementById("heat-pump-checkbox").checked;
    if (heatPumpChecked) {
        consumers.heatPump =
            parseFloat(document.getElementById("heat-pump-consumption").value) || 0;
    }

    // Electric vehicle
    const evChecked = document.getElementById(
        "electric-vehicle-checkbox"
    ).checked;
    if (evChecked) {
        consumers.electricVehicle =
            parseFloat(
                document.getElementById("electric-vehicle-consumption").value
            ) || 0;
    }

    // Other consumers
    const otherChecked = document.getElementById(
        "other-consumers-checkbox"
    ).checked;
    if (otherChecked) {
        consumers.otherConsumers =
            parseFloat(
                document.getElementById("other-consumers-consumption").value
            ) || 0;
    }

    return consumers;
}

function getDataContactForm(form) {
    const formData = new FormData(form);
    const contactData = {};
    for (let [key, value] of formData.entries()) {
        contactData[key] = value;
    }
    
    // console.log("getDataContactForm:", contactData);
    return contactData;
}

function getDataConfigurationForm() {

    /* PV System Size */
    const value_pvSystemSize = parseFloat(parseFloat(document.getElementById("pv-system-size").value).toFixed(1));
    /* PV System Status */
    const value_pvSystemStatus = document.querySelector('input[name="pv-system-status"]:checked').value;
    /* Persons in Household */
    const value_personsInHousehold = parseInt(document.getElementById("household-persons").value);
    /* Additional Consumer Data */
    const value_consumers = getDataConsumer();
    /* Inverter Type */
    const inverterInputElement = document.getElementById('inverter-type');
    let value_inverterType;
    if (!inverterInputElement || !inverterInputElement.value) {
        // console.log("Inverter Input Reference not found or no value selected!");
        value_inverterType = null;
    } else if (inverterInputElement.value === "other") {
        const otherInverterElement = document.getElementById("other-inverter-specification");
        value_inverterType = otherInverterElement.value || "other";
    } else {
        value_inverterType = inverterInputElement.value;
    }

    /*
    console.log("submitContactForm getDataConfiguration:", {
        pvSystemSize: value_pvSystemSize,
        pvSystemStatus: value_pvSystemStatus,
        inverterType: value_inverterType,
        personsInHousehold: value_personsInHousehold,
        consumers: value_consumers
    });
    */
    return {
        pvSystemSize: value_pvSystemSize,
        pvSystemStatus: value_pvSystemStatus,
        inverterType: value_inverterType,
        personsInHousehold: value_personsInHousehold,
        consumers: value_consumers
    };
}



/* BATTERY RECOMMENDATION CALCULATION */

function getFilteredProductPool(data) {
    let pool;

    const compatibleInverters = [
        "Solis S6-EH3P(8-15)K02-NV-YD-L",
        "SolarEdge StorEdge SExK-RWS",
        "Victron MultiPlus II 48/5000/70-50 GX",
        "Victron MultiPlus II 48/3000/35-32 GX",
        "Victron MultiPlus 48/3000/35-16",
        "SMA Sunny Island",
        "Studer next3"
    ];

    if (compatibleInverters.includes(data.inverterType)) {
        // Compatible inverter = DC solution only
        pool = productCatalog
            .filter((p) => !p.ac)
            .sort((a, b) => a.capacity - b.capacity);
        return { pool };
    } else {
        pool = productCatalog
            .filter((p) => p.ac)
            .sort((a, b) => a.capacity - b.capacity);

        return { pool };
    }
}

function getClosestProduct(pool, data) {
    // Helper function for consistent rounding
    const roundToOneDecimal = (number) => parseFloat((number || 0).toFixed(1));
    
    // System information
    const pvSystem = parseFloat(data.pvSystemSize || 0);
    const personCount = parseInt(data.personsInHousehold || 0);

    const minCapacity = roundToOneDecimal(pvSystem * 1.2); //=> kWh : 1.2× PV-Leistung
    const maxCapacity = roundToOneDecimal(2 * pvSystem); // => kWh : nicht mehr als 2x PV-Leistung
    const personCapacity = roundToOneDecimal(personCount * 3.9); // => kWh : 3.9 kWh pro Person
    const base = roundToOneDecimal(0.5 * minCapacity + 0.5 * personCapacity); // => kWh

    // Additional Consumers - ensure consumers object exists
    const consumers = data.consumers || {};
    
    // Check if the property exists (checkbox was checked) rather than truthiness of the value
    const heat = consumers.hasOwnProperty('heatPump') ? roundToOneDecimal(Math.max(consumers.heatPump, 2.0) * 0.6) : 0; // => min 2.0 kWh * 0.6 Reduktionsfaktor Tag only if heat pump is selected
    const ev = consumers.hasOwnProperty('electricVehicle') ? roundToOneDecimal(consumers.electricVehicle * 0.2) : 0; // => kWh : 0.2 * km/Tag only if EV is selected
    const other = consumers.hasOwnProperty('otherConsumers') ? roundToOneDecimal(consumers.otherConsumers) : 0; // Only if other consumers are selected

    const totalReqCapacity = roundToOneDecimal(base + heat + ev + other);
    const requiredBatteryCapacity = roundToOneDecimal(Math.min(totalReqCapacity, maxCapacity));

    // BATTERY CHOICE CALCULATION
    const choice = pool.reduce((closest, current) => {
        return Math.abs(current.capacity - requiredBatteryCapacity) <
            Math.abs(closest.capacity - requiredBatteryCapacity) ?
            current :
            closest;
    }, pool[0]);

    // console.log('Battery Choice Calculation: ', choice);

    return {
        chosenBattery: choice,
        requiredBatteryCapacity: requiredBatteryCapacity,
        totalReqCapacity: totalReqCapacity,
        maxCapacity: maxCapacity,
        base: base,
        heat: heat,
        ev: ev,
        other: other,
    };
}

function calculateBatteryRecommendation(dataConfiguration) {
    // Basic calculation logic (you'll replace this with real calculations)

    const filteredProductPool = getFilteredProductPool(dataConfiguration);
    const reqBat = getClosestProduct(filteredProductPool.pool, dataConfiguration);

    // console.log("Filtered Product Pool:", filteredProductPool);
    // console.log("Recommended Battery:", reqBat);

    return { reqBat: reqBat }
}



/* UPDATE UI FUNCTIONS */

function updateStepDisplay() {
    // Hide/show step indicator based on current step
    const stepIndicator = document.querySelector(".step-indicator");
    if (currentStep === 0) {
        stepIndicator.style.display = "none";
    } else {
        stepIndicator.style.display = "flex";
    }

    // Update form steps
    document.querySelectorAll(".form-step").forEach((step, index) => {
        if (index === currentStep) {
            step.classList.add("active");
        } else {
            step.classList.remove("active");
        }
    });

    // Update step indicator (adjust for removed step 0)
    document.querySelectorAll(".step").forEach((step, index) => {
        const stepNumber = index + 1; // Since we removed step 0, step 1 is at index 0
        if (stepNumber < currentStep) {
            step.classList.add("completed");
            step.classList.remove("active");
        } else if (stepNumber === currentStep) {
            step.classList.add("active");
            step.classList.remove("completed");
        } else {
            step.classList.remove("active", "completed");
        }
    });
}

function updateButtonStates(buttonNext, buttonPrev, buttonSubmit) {
    const formNavigation = document.querySelector('.form-navigation');
    
    // Show/hide previous button
    if (currentStep === 0) {
        buttonPrev.style.display = "none";
        // Center the navigation on step 0
        formNavigation.classList.add("centered");
    } else {
        buttonPrev.style.display = "block";
        // Remove centering for other steps
        formNavigation.classList.remove("centered");
    }

    // Show/hide next/submit button and update button text
    if (currentStep === totalSteps) {
        buttonNext.style.display = "none";
        buttonSubmit.style.display = "block";
    } else {
        buttonNext.style.display = "block";
        buttonSubmit.style.display = "none";
        
        // Update button text based on current step
        const buttonText = buttonNext.querySelector('span[data-i18n]');
        if (currentStep === 0) {
            buttonText.setAttribute('data-i18n', 'navigation.start');
            // Use the multilingual manager to get the translation
            const translation = multilingualManager.translations?.navigation?.start || 'Start';
            buttonText.textContent = translation;
        } else {
            buttonText.setAttribute('data-i18n', 'navigation.next');
            // Use the multilingual manager to get the translation
            const translation = multilingualManager.translations?.navigation?.next || 'Next →';
            buttonText.textContent = translation;
        }
    }
}

function populateResultsPlaceholders(dataRecommendation, dataConfigurationForm) {

    /* PV SYSTEM DATA */
    document.getElementById("pv-size").textContent = `${dataConfigurationForm.pvSystemSize}`;
    
    // Get the correct translation for system status based on current language
    const statusKey = dataConfigurationForm.pvSystemStatus === "existing" 
        ? "system_status_existing" 
        : "system_status_planned";
    
    // Get translation with fallback
    let statusText;
    if (multilingualManager && multilingualManager.getTranslation) {
        statusText = multilingualManager.getTranslation(`results.${statusKey}`);
        
        // If translation is not found, use fallback based on language
        if (!statusText || statusText === `results.${statusKey}`) {
            // Fallback translations
            const fallbackTranslations = {
                'en': {
                    'system_status_existing': 'Installed and running',
                    'system_status_planned': 'Under planning'
                },
                'de': {
                    'system_status_existing': 'Installiert und in Betrieb',
                    'system_status_planned': 'In Planung'
                },
                'fr': {
                    'system_status_existing': 'Installée et opérationnelle',
                    'system_status_planned': 'En cours de planification'
                },
                'it': {
                    'system_status_existing': 'Installato e funzionante',
                    'system_status_planned': 'In fase di pianificazione'
                }
            };
            
            const currentLang = multilingualManager.currentLanguage || 'en';
            statusText = fallbackTranslations[currentLang]?.[statusKey] || fallbackTranslations['en'][statusKey];
        }
    } else {
        // Default fallback if multilingual manager is not available
        statusText = dataConfigurationForm.pvSystemStatus === "existing" 
            ? "Installed and running" 
            : "Under planning";
    }
    
    document.getElementById("system-status").textContent = statusText;
    
    /* INVERTER DETAILS */
    document.getElementById("inverter-model").textContent = `${dataConfigurationForm.inverterType}`;

    /* HOUSEHOLD DATA */
    document.getElementById("num-persons").textContent = `${dataConfigurationForm.personsInHousehold}`;

    /* ADDITIONAL CONSUMERS DATA */
    const showEnergyConsumer = (consumerKey, containerId, displayElementId) => {
        const container = document.getElementById(containerId);
        if (dataConfigurationForm.consumers[consumerKey] > 0) {
            container.classList.remove("hidden");
            document.getElementById(
                displayElementId
            ).textContent = `${dataConfigurationForm.consumers[consumerKey].toFixed(1)}`;
        } else {
            container.classList.add("hidden");
        }
    };
    const showCalculationDetails = (consumerKey, containerId, displayElementId) => {
        const container = document.getElementById(containerId);
        if (dataRecommendation.reqBat[consumerKey] > 0) {
            container.classList.remove("hidden");
            document.getElementById(
                displayElementId
            ).textContent = `${dataRecommendation.reqBat[consumerKey].toFixed(1)}`;
        } else {
            container.classList.add("hidden");
        }
    };
    showEnergyConsumer(
        "heatPump",
        "heat-value-container",
        "heat-value"
    );
    showEnergyConsumer(
        "electricVehicle",
        "electric-vehicle-value-container",
        "electric-vehicle-value"
    );
    showEnergyConsumer(
        "otherConsumers",
        "other-value-container",
        "other-value"
    );

    /* RECOMMENDED BATTERY DATA */
    document.getElementById("recommended-capacity").textContent = `${dataRecommendation.reqBat.requiredBatteryCapacity.toFixed(1)}`;
    document.getElementById("chosenBattery-name").textContent = `${dataRecommendation.reqBat.chosenBattery.name}`;
    document.getElementById("chosenBattery-capacity").textContent = `${dataRecommendation.reqBat.chosenBattery.capacity.toFixed(1)}`;

    /* BATTERY IMAGE */
    const batteryImageElement = document.getElementById("battery-image");
    if (batteryImageElement && dataRecommendation.reqBat.chosenBattery.img) {
        batteryImageElement.src = dataRecommendation.reqBat.chosenBattery.img;
        batteryImageElement.alt = `${dataRecommendation.reqBat.chosenBattery.name} Battery Image`;
    }

    /* CALCULATION DETAILS */
    document.getElementById("base-consumption").textContent = `${dataRecommendation.reqBat.base.toFixed(1)}`;
    document.getElementById("total-required-capacity").textContent = `${dataRecommendation.reqBat.totalReqCapacity.toFixed(1)}`;
    document.getElementById("max-capacity").textContent = `${dataRecommendation.reqBat.maxCapacity.toFixed(1)}`;

    showCalculationDetails("heat", "heat-calculation-container", "heat-consumption");
    showCalculationDetails("ev", "ev-calculation-container", "ev-consumption");
    showCalculationDetails("other", "other-calculation-container", "other-consumption");

    /* CONDITIONAL VISIBILITY AND INVERTER SET INFORMATION */
    const compatibleInverters = [
        "Solis S6-EH3P(8-15)K02-NV-YD-L",
        "SolarEdge StorEdge SExK-RWS",
        "Victron MultiPlus II 48/5000/70-50 GX",
        "Victron MultiPlus II 48/3000/35-32 GX",
        "Victron MultiPlus 48/3000/35-16",
        "SMA Sunny Island",
        "Studer next3"
    ];

    const isInverterCompatible = compatibleInverters.includes(dataConfigurationForm.inverterType);
    
    // Get containers for conditional visibility
    const inverterSetContainer = document.getElementById("inverter-set-container");
    const alternativeProductContainer = document.getElementById("alternative-product-container");
    
    if (isInverterCompatible) {
        // Compatible inverter = DC solution only, hide inverter set and alternative sections
        if (inverterSetContainer) inverterSetContainer.style.display = "none";
        if (alternativeProductContainer) alternativeProductContainer.style.display = "none";
    } else {
        // Non-compatible inverter = DC with inverter set + alternative AC option
        if (inverterSetContainer) {
            inverterSetContainer.style.display = "flex";
            
            // Display inverter name from the recommended DC battery (acSet)
            if (dataRecommendation.reqBat.chosenBattery.inverterName) {
                const inverterNameElement = document.getElementById("inverter-name");
                if (inverterNameElement) {
                    inverterNameElement.textContent = dataRecommendation.reqBat.chosenBattery.inverterName;
                }
            }
        }
        
        if (alternativeProductContainer && dataRecommendation.hasAlternative && dataRecommendation.altBat) {
            alternativeProductContainer.style.display = "block";
            
            // Populate alternative battery data
            const altBatteryNameElement = document.getElementById("alternativeBattery-name");
            const altBatteryCapacityElement = document.getElementById("alternativeBattery-capacity");
            const altBatteryImageElement = document.getElementById("alternative-battery-image");
            
            if (altBatteryNameElement) {
                altBatteryNameElement.textContent = dataRecommendation.altBat.chosenBattery.name;
            }
            if (altBatteryCapacityElement) {
                altBatteryCapacityElement.textContent = `${dataRecommendation.altBat.chosenBattery.capacity.toFixed(1)}`;
            }
            if (altBatteryImageElement && dataRecommendation.altBat.chosenBattery.img) {
                altBatteryImageElement.src = dataRecommendation.altBat.chosenBattery.img;
                altBatteryImageElement.alt = `${dataRecommendation.altBat.chosenBattery.name} Battery Image`;
            }
        } else if (alternativeProductContainer) {
            alternativeProductContainer.style.display = "none";
        }
    }

}

function showResultsPage(dataRecommendation, dataConfigurationForm) {
    // Hide configurator page
    const configuratorMain = document.querySelector("main");
    const resultsPage = document.getElementById("results-page");

    configuratorMain.classList.add("hidden");
    resultsPage.classList.remove("hidden");

    populateResultsPlaceholders(dataRecommendation, dataConfigurationForm);
    window.scrollTo(0, 0);
}

function showContactForm() {
    const resultsPage = document.getElementById("results-page");
    const contactPage = document.getElementById("contact-form-page");
    resultsPage.classList.add("hidden");
    contactPage.classList.remove("hidden");
    window.scrollTo(0, 0);
}



/* USER INPUT VALIDATION */

function validateCurrentStep() {
    // Step 0 is the intro step with no validation required
    if (currentStep === 0) {
        return true;
    }
    
    const currentStepElement = document.getElementById(`step-${currentStep}`);
    const requiredFields = currentStepElement.querySelectorAll("[required]");
    let isValid = true;

    // Clear previous errors in current step (including all types of containers)
    currentStepElement.querySelectorAll(".input-group, .radio-group, .consumer-option, .custom-dropdown").forEach((group) => {
        group.classList.remove("has-error");
        // Remove error popups
        const errorPopup = group.querySelector(".error-popup");
        if (errorPopup) {
            errorPopup.remove();
        }
        // Remove error styling from inputs
        const input = group.querySelector("input, select, textarea");
        if (input) {
            input.classList.remove("error");
        }
    });

    // Track radio groups that have been checked to avoid duplicate validation
    const checkedRadioGroups = new Set();

    for (let field of requiredFields) {
        const inputGroup = field.closest(".input-group") || field.closest(".radio-group") || field.closest(".consumer-option");
        
        // Handle custom dropdown validation
        if (field.id === "inverter-type" && field.type === "hidden") {
            if (!field.value.trim()) {
                const customDropdown = field.closest(".custom-dropdown");
                
                if (customDropdown) {
                    customDropdown.classList.add("has-error");
                    isValid = false;
                }
            }
            continue;
        }
        
        if (field.type === "radio") {
            // Skip if this radio group has already been validated
            if (checkedRadioGroups.has(field.name)) {
                continue;
            }
            checkedRadioGroups.add(field.name);
            
            // Get all radio buttons in this group (not just required ones)
            const radioGroup = currentStepElement.querySelectorAll(
                `[name="${field.name}"]`
            );
            const isChecked = Array.from(radioGroup).some((radio) => radio.checked && !radio.disabled);
            
            if (!isChecked) {
                const fieldLabel = field.name.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase());
                // Find the radio group container for error display
                const radioGroupContainer = currentStepElement.querySelector(`[name="${field.name}"]`).closest(".radio-group");
                
                // Get appropriate error message based on current language
                let errorMessage;
                const currentPath = window.location.pathname;
                const pathParts = currentPath.split('/');
                const currentLang = pathParts.length > 1 && ['en', 'de', 'fr', 'it'].includes(pathParts[1]) ? pathParts[1] : 'en';
                
                switch(currentLang) {
                    case 'de':
                        errorMessage = `Bitte wählen Sie eine Option aus.`;
                        break;
                    case 'fr':
                        errorMessage = `Veuillez sélectionner une option.`;
                        break;
                    case 'it':
                        errorMessage = `Si prega di selezionare un'opzione.`;
                        break;
                    default:
                        errorMessage = `Please select an option.`;
                }
                
                showErrorPopup(radioGroupContainer || inputGroup, errorMessage);
                isValid = false;
            }
        } else if (!field.value.trim()) {
            const fieldLabel = field.labels[0]?.textContent || field.name.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase());
            
            // Disable browser native validation temporarily to prevent conflicts
            field.setCustomValidity('');
            
            // Get appropriate error message based on current language
            let errorMessage;
            const currentPath = window.location.pathname;
            const pathParts = currentPath.split('/');
            const currentLang = pathParts.length > 1 && ['en', 'de', 'fr', 'it'].includes(pathParts[1]) ? pathParts[1] : 'en';
            
            switch(currentLang) {
                case 'de':
                    errorMessage = `Fülle dieses Feld aus.`;
                    break;
                case 'fr':
                    errorMessage = `Veuillez remplir ce champ.`;
                    break;
                case 'it':
                    errorMessage = `Si prega di compilare questo campo.`;
                    break;
                default:
                    errorMessage = `Please fill out this field.`;
            }
            
            showErrorPopup(inputGroup, errorMessage);
            isValid = false;
        }
    }

    // Additional validation for PV system size decimal places
    const pvSizeField = currentStepElement.querySelector("#pv-system-size");
    if (pvSizeField && pvSizeField.value.trim()) {
        const value = pvSizeField.value.trim();
        const decimalIndex = value.indexOf('.');
        
        // Check if there are more than 1 decimal places
        if (decimalIndex !== -1 && value.length - decimalIndex - 1 > 1) {
            const inputGroup = pvSizeField.closest(".input-group");
            
            // Get appropriate error message based on current language
            let errorMessage;
            
            // Try to get language from multilingual manager first, then fallback to URL detection
            let currentLang = 'en';
            if (typeof multilingualManager !== 'undefined' && multilingualManager.currentLanguage) {
                currentLang = multilingualManager.currentLanguage;
            } else {
                // Fallback to URL detection
                const currentPath = window.location.pathname;
                const pathParts = currentPath.split('/');
                currentLang = pathParts.length > 1 && ['en', 'de', 'fr', 'it'].includes(pathParts[1]) ? pathParts[1] : 'en';
            }
            
            switch(currentLang) {
                case 'de':
                    errorMessage = `Bitte verwenden Sie maximal eine Nachkommastelle.`;
                    break;
                case 'fr':
                    errorMessage = `Veuillez utiliser au maximum une décimale.`;
                    break;
                case 'it':
                    errorMessage = `Si prega di utilizzare al massimo un decimale.`;
                    break;
                default:
                    errorMessage = `Please use at most one decimal place.`;
            }
            
            showErrorPopup(inputGroup, errorMessage);
            isValid = false;
        }
    }

    return isValid;
}

function showErrorPopup(container, message) {
    container.classList.add("has-error");

    // Create error popup
    const errorPopup = document.createElement("div");
    errorPopup.className = "error-popup";
    errorPopup.textContent = message;
    
    // Add the popup to the container
    container.appendChild(errorPopup);

    // Add error styling to input
    const input = container.querySelector("input, select, textarea");
    if (input) {
        input.classList.add("error");
        
        // Clear any browser native validation messages
        input.setCustomValidity('');
        
        // Add event listeners to hide error when user starts interacting
        const hideError = () => {
            if (errorPopup && errorPopup.parentNode) {
                container.classList.remove("has-error");
                input.classList.remove("error");
                // Clear custom validation message
                input.setCustomValidity('');
                errorPopup.style.animation = "fadeOut 0.3s ease-in-out";
                setTimeout(() => {
                    if (errorPopup.parentNode) {
                        errorPopup.remove();
                    }
                }, 300);
            }
            // Remove event listeners after hiding
            input.removeEventListener("input", hideError);
            input.removeEventListener("change", hideError);
            input.removeEventListener("focus", hideError);
        };
        
        input.addEventListener("input", hideError);
        input.addEventListener("change", hideError);
        input.addEventListener("focus", hideError);
    }

    // Auto-hide popup after 5 seconds
    setTimeout(() => {
        if (errorPopup && errorPopup.parentNode) {
            errorPopup.style.animation = "fadeOut 0.3s ease-in-out";
            setTimeout(() => {
                if (errorPopup.parentNode) {
                    errorPopup.remove();
                }
            }, 300);
        }
    }, 5000);
}

function validateContactForm() {
    let isValid = true;
    let requiredFields = [
        "first-name",
        "last-name",
        "email",
        "street",
        "postal-code",
        "city",
        "privacy-consent",
    ];

    // Clear previous errors
    document.querySelectorAll(".input-group, .checkbox-option").forEach((group) => {
        group.classList.remove("has-error");
        // Remove error popups
        const errorPopup = group.querySelector(".error-popup");
        if (errorPopup) {
            errorPopup.remove();
        }
        // Remove error styling from inputs
        const input = group.querySelector("input, select, textarea");
        if (input) {
            input.classList.remove("error");
        }
    });

    // Get appropriate error messages based on current language
    const currentPath = window.location.pathname;
    const pathParts = currentPath.split('/');
    const currentLang = pathParts.length > 1 && ['en', 'de', 'fr', 'it'].includes(pathParts[1]) ? pathParts[1] : 'en';
    
    let requiredMessage, emailMessage, postalMessage;
    switch(currentLang) {
        case 'de':
            requiredMessage = "Fülle dieses Feld aus.";
            emailMessage = "Bitte geben Sie eine gültige E-Mail-Adresse ein.";
            postalMessage = "Bitte geben Sie eine gültige 4-stellige Postleitzahl ein.";
            break;
        case 'fr':
            requiredMessage = "Veuillez remplir ce champ.";
            emailMessage = "Veuillez saisir une adresse e-mail valide.";
            postalMessage = "Veuillez saisir un code postal valide à 4 chiffres.";
            break;
        case 'it':
            requiredMessage = "Si prega di compilare questo campo.";
            emailMessage = "Si prega di inserire un indirizzo email valido.";
            postalMessage = "Si prega di inserire un codice postale valido di 4 cifre.";
            break;
        default:
            requiredMessage = "Please fill out this field.";
            emailMessage = "Please enter a valid email address.";
            postalMessage = "Please enter a valid 4-digit postal code.";
    }

    // Validate required fields
    requiredFields.forEach((fieldId) => {
        const field = document.getElementById(fieldId);
        const inputGroup =
            field.closest(".input-group") || field.closest(".checkbox-option");

        if (field.type === "checkbox") {
            if (!field.checked) {
                showErrorPopup(inputGroup, requiredMessage);
                isValid = false;
            }
        } else if (!field.value.trim()) {
            showFieldError(inputGroup, "This field is required");
            isValid = false;
        }
    });

    // Validate email format
    const emailField = document.getElementById("email");
    if (emailField.value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailField.value.trim())) {
            const inputGroup = emailField.closest(".input-group");
            showErrorPopup(inputGroup, emailMessage);
            isValid = false;
        }
    }

    // Validate postal code format (Swiss format)
    const postalField = document.getElementById("postal-code");
    if (postalField.value.trim()) {
        const postalRegex = /^\d{4}$/;
        if (!postalRegex.test(postalField.value.trim())) {
            const inputGroup = postalField.closest(".input-group");
            showErrorPopup(inputGroup, postalMessage);
            isValid = false;
        }
    }

    return isValid;
}

async function sendData(payload) {
    try {
        const response = await fetch('https://modual.odoo.com/web/hook/89061d06-b673-4d6b-abaf-f5553ffc645c', {
            method: 'POST',
            mode: 'no-cors',
            body: JSON.stringify(payload),
        });

        // console.log('success', 'Data transmission successful');
        return true;

    } catch (error) {
        console.log('error', `Network error: ${error.message}`);
        return false;
    }
}

// Language switching function
function changeLanguage(language) {
    // Save the language preference
    localStorage.setItem('preferred-language', language);
    
    // Redirect to configurator with new language parameter
    window.location.href = `/configurator.html?lang=${language}`;
}

// Toggle function for collapsible result cards
function toggleResultCard(button) {
    const resultCard = button.parentElement;
    const content = resultCard.querySelector('.result-card-content');
    
    // Handle both collapsed and default-collapsed states
    const isCurrentlyCollapsed = resultCard.classList.contains('collapsed') || 
                                resultCard.classList.contains('default-collapsed');
    
    // Remove both classes and add the appropriate one
    resultCard.classList.remove('collapsed', 'default-collapsed');
    
    if (isCurrentlyCollapsed) {
        // Expand the card
        content.style.maxHeight = content.scrollHeight + 'px';
    } else {
        // Collapse the card
        resultCard.classList.add('collapsed');
        content.style.maxHeight = '0';
    }
}

// Success page functions
function showSuccessPage() {
    // Hide all other pages
    document.getElementById('configurator-form-page').classList.add('hidden');
    document.getElementById('contact-form-page').classList.add('hidden');
    document.getElementById('results-page').classList.add('hidden');
    
    // Show the success page
    document.getElementById('success-page').classList.remove('hidden');
    
    // Trigger checkmark animations after a brief delay to ensure the page is visible
    setTimeout(() => {
        const checkmark = document.querySelector('.checkmark');
        const checkmarkCircle = document.querySelector('.checkmark-circle');
        const checkmarkCheck = document.querySelector('.checkmark-check');
        
        if (checkmark && checkmarkCircle && checkmarkCheck) {
            // Reset animations by removing and re-adding classes
            checkmark.classList.remove('animate');
            checkmarkCircle.classList.remove('animate');
            checkmarkCheck.classList.remove('animate');
            
            // Force a reflow to ensure the classes are removed
            checkmark.offsetHeight;
            
            // Add animate classes to start the animations
            checkmark.classList.add('animate');
            checkmarkCircle.classList.add('animate');
            checkmarkCheck.classList.add('animate');
        }
    }, 100);
    
    // Scroll to top
    window.scrollTo(0, 0);
}