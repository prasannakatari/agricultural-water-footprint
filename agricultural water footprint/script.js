// Crop data - In production, load from JSON file
const cropData = [
    {
        id: 1,
        name: "Rice",
        waterPerAcre: 2200000, // liters per acre
        growingDays: 120,
        seasons: ["kharif"],
        soilTypes: ["clay", "loamy"],
        irrigationEfficiency: {
            "drip": 0.9,
            "sprinkler": 0.75,
            "flood": 0.6,
            "manual": 0.5
        }
    },
    {
        id: 2,
        name: "Wheat",
        waterPerAcre: 1500000,
        growingDays: 140,
        seasons: ["rabi"],
        soilTypes: ["loamy", "clay"],
        irrigationEfficiency: {
            "drip": 0.85,
            "sprinkler": 0.8,
            "flood": 0.65,
            "manual": 0.55
        }
    },
    {
        id: 3,
        name: "Sugarcane",
        waterPerAcre: 3500000,
        growingDays: 365,
        seasons: ["kharif", "zaid"],
        soilTypes: ["clay", "loamy"],
        irrigationEfficiency: {
            "drip": 0.88,
            "sprinkler": 0.78,
            "flood": 0.62,
            "manual": 0.52
        }
    },
    {
        id: 4,
        name: "Cotton",
        waterPerAcre: 1800000,
        growingDays: 180,
        seasons: ["kharif"],
        soilTypes: ["sandy", "loamy"],
        irrigationEfficiency: {
            "drip": 0.87,
            "sprinkler": 0.77,
            "flood": 0.63,
            "manual": 0.53
        }
    },
    {
        id: 5,
        name: "Maize",
        waterPerAcre: 1200000,
        growingDays: 110,
        seasons: ["kharif", "rabi"],
        soilTypes: ["loamy", "sandy"],
        irrigationEfficiency: {
            "drip": 0.86,
            "sprinkler": 0.76,
            "flood": 0.64,
            "manual": 0.54
        }
    },
    {
        id: 6,
        name: "Potato",
        waterPerAcre: 800000,
        growingDays: 100,
        seasons: ["rabi"],
        soilTypes: ["sandy", "loamy"],
        irrigationEfficiency: {
            "drip": 0.89,
            "sprinkler": 0.79,
            "flood": 0.66,
            "manual": 0.56
        }
    },
    {
        id: 7,
        name: "Tomato",
        waterPerAcre: 900000,
        growingDays: 90,
        seasons: ["zaid", "kharif"],
        soilTypes: ["loamy", "silty"],
        irrigationEfficiency: {
            "drip": 0.91,
            "sprinkler": 0.81,
            "flood": 0.67,
            "manual": 0.57
        }
    },
    {
        id: 8,
        name: "Soybean",
        waterPerAcre: 1100000,
        growingDays: 105,
        seasons: ["kharif"],
        soilTypes: ["loamy", "clay"],
        irrigationEfficiency: {
            "drip": 0.84,
            "sprinkler": 0.74,
            "flood": 0.61,
            "manual": 0.51
        }
    }
];

// Climate factors
const climateFactors = {
    "tropical": 1.2,
    "arid": 1.5,
    "temperate": 1.0,
    "coastal": 1.1
};

// Soil factors
const soilFactors = {
    "clay": 0.9,
    "loamy": 1.0,
    "sandy": 1.3,
    "silty": 1.1
};

// Language translations
const translations = {
    en: {
        home: "Home",
        calculator: "Calculator",
        about: "About",
        crops: "Crops",
        contact: "Contact",
        hero_title: "Smart Water Management for Sustainable Farming",
        hero_subtitle: "Calculate precise water requirements for your crops based on local conditions and save up to 40% water",
        calculate_now: "Calculate Water Needs",
        water_calculator: "Water Requirement Calculator",
        calculator_desc: "Enter your farm details to get accurate water requirements",
        crop_name: "Select Crop",
        select_crop: "Select a crop",
        season: "Season",
        select_season: "Select season",
        area: "Farm Area (Acres)",
        soil_type: "Soil Type",
        select_soil: "Select soil type",
        irrigation_type: "Irrigation Type",
        select_irrigation: "Select irrigation method",
        region: "Region/Climate",
        select_region: "Select your region",
        calculate: "Calculate Water Needs",
        reset: "Reset Form",
        water_report: "Water Requirement Report",
        placeholder_text: "Fill the form and click \"Calculate Water Needs\" to see detailed water requirements",
        total_water: "Total Water Required",
        growing_period: "Growing Period",
        irrigation_schedule: "Recommended Irrigation Schedule",
        water_saving_tips: "Water Saving Tips",
        print_report: "Print Report",
        save_report: "Save Report",
        share: "Share",
        chatbot_title: "Crop Assistant",
        chatbot_welcome: "👋 Hello! I'm your crop assistant. Ask me anything about water management, crops, or this calculator!",
        chat_placeholder: "Type your question...",
        chatbot_help: "Need Help?",
        footer_about: "AquaCrop Advisor",
        footer_desc: "Empowering farmers with smart water management tools for sustainable agriculture.",
        quick_links: "Quick Links",
        crop_library: "Crop Library",
        weather: "Weather Forecast",
        resources: "Resources",
        contact_us: "Contact Us",
        copyright: "© 2024 AquaCrop Advisor. All rights reserved."
    },
    hi: {
        home: "होम",
        calculator: "कैलकुलेटर",
        about: "हमारे बारे में",
        crops: "फसलें",
        contact: "संपर्क",
        hero_title: "सतत खेती के लिए स्मार्ट जल प्रबंधन",
        hero_subtitle: "स्थानीय परिस्थितियों के आधार पर अपनी फसलों की सटीक पानी की आवश्यकताओं की गणना करें और 40% तक पानी बचाएं",
        calculate_now: "पानी की आवश्यकता की गणना करें",
        water_calculator: "पानी की आवश्यकता कैलकुलेटर",
        calculator_desc: "सटीक पानी की आवश्यकताएं प्राप्त करने के लिए अपने खेत का विवरण दर्ज करें",
        crop_name: "फसल चुनें",
        select_crop: "फसल चुनें",
        season: "मौसम",
        select_season: "मौसम चुनें",
        area: "खेत का क्षेत्रफल (एकड़)",
        soil_type: "मिट्टी का प्रकार",
        select_soil: "मिट्टी का प्रकार चुनें",
        irrigation_type: "सिंचाई का प्रकार",
        select_irrigation: "सिंचाई विधि चुनें",
        region: "क्षेत्र/जलवायु",
        select_region: "अपना क्षेत्र चुनें",
        calculate: "पानी की आवश्यकता की गणना करें",
        reset: "फॉर्म रीसेट करें",
        water_report: "पानी की आवश्यकता रिपोर्ट",
        placeholder_text: "फॉर्म भरें और \"पानी की आवश्यकता की गणना करें\" पर क्लिक करके विस्तृत पानी की आवश्यकताएं देखें",
        total_water: "कुल पानी की आवश्यकता",
        growing_period: "उगाने की अवधि",
        irrigation_schedule: "अनुशंसित सिंचाई कार्यक्रम",
        water_saving_tips: "पानी बचाने के टिप्स",
        print_report: "रिपोर्ट प्रिंट करें",
        save_report: "रिपोर्ट सहेजें",
        share: "शेयर करें",
        chatbot_title: "फसल सहायक",
        chatbot_welcome: "👋 नमस्ते! मैं आपका फसल सहायक हूं। जल प्रबंधन, फसलों, या इस कैलकुलेटर के बारे में कुछ भी पूछें!",
        chat_placeholder: "अपना प्रश्न लिखें...",
        chatbot_help: "मदद चाहिए?",
        footer_about: "एक्वाक्रॉप सलाहकार",
        footer_desc: "सतत कृषि के लिए किसानों को स्मार्ट जल प्रबंधन उपकरणों से सशक्त बनाना।",
        quick_links: "त्वरित लिंक",
        crop_library: "फसल लाइब्रेरी",
        weather: "मौसम पूर्वानुमान",
        resources: "संसाधन",
        contact_us: "हमसे संपर्क करें",
        copyright: "© 2024 एक्वाक्रॉप सलाहकार। सर्वाधिकार सुरक्षित।"
    }
};

// DOM Elements
let currentLanguage = 'en';

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeCropDropdown();
    setCurrentDate();
    setupEventListeners();
    loadLanguage('en');
});

// Initialize crop dropdown
function initializeCropDropdown() {
    const cropSelect = document.getElementById('cropSelect');
    cropData.forEach(crop => {
        const option = document.createElement('option');
        option.value = crop.id;
        option.textContent = crop.name;
        cropSelect.appendChild(option);
    });
}

// Set current date in report
function setCurrentDate() {
    const now = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('reportDate').textContent = now.toLocaleDateString('en-US', options);
}

// Setup event listeners
function setupEventListeners() {
    // Calculate button
    document.getElementById('calculateBtn').addEventListener('click', calculateWaterRequirements);
    
    // Reset button
    document.getElementById('resetBtn').addEventListener('click', resetForm);
    
    // Language selector
    document.getElementById('languageSelect').addEventListener('change', function(e) {
        loadLanguage(e.target.value);
    });
    
    // Chatbot toggle
    document.getElementById('chatbotToggle').addEventListener('click', toggleChatbot);
    document.getElementById('closeChatbot').addEventListener('click', toggleChatbot);
    
    // Send message in chatbot
    document.getElementById('sendMessage').addEventListener('click', sendChatMessage);
    document.getElementById('userInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') sendChatMessage();
    });
    
    // Action buttons
    document.getElementById('printBtn').addEventListener('click', printReport);
    document.getElementById('saveBtn').addEventListener('click', saveReport);
    document.getElementById('shareBtn').addEventListener('click', shareReport);
}

// Load language translations
function loadLanguage(lang) {
    currentLanguage = lang;
    const elements = document.querySelectorAll('.lang');
    
    elements.forEach(element => {
        const key = element.getAttribute('key');
        if (translations[lang] && translations[lang][key]) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });
    
    // Update select options
    document.getElementById('languageSelect').value = lang;
}

// Calculate water requirements
function calculateWaterRequirements() {
    // Get input values
    const cropId = parseInt(document.getElementById('cropSelect').value);
    const season = document.getElementById('seasonSelect').value;
    const area = parseFloat(document.getElementById('areaInput').value);
    const soilType = document.getElementById('soilType').value;
    const irrigationType = document.getElementById('irrigationType').value;
    const region = document.getElementById('regionSelect').value;
    
    // Validate inputs
    if (!cropId || !season || !area || !soilType || !irrigationType || !region) {
        alert('Please fill all the fields!');
        return;
    }
    
    // Find selected crop
    const crop = cropData.find(c => c.id === cropId);
    if (!crop) return;
    
    // Calculate base water requirement
    let baseWater = crop.waterPerAcre * area;
    
    // Apply adjustments
    const climateFactor = climateFactors[region] || 1.0;
    const soilFactor = soilFactors[soilType] || 1.0;
    const irrigationEfficiency = crop.irrigationEfficiency[irrigationType] || 0.7;
    
    // Adjust water requirement
    let adjustedWater = baseWater * climateFactor * soilFactor;
    let effectiveWater = adjustedWater / irrigationEfficiency;
    
    // Calculate weekly water needs
    const weeklyWater = effectiveWater / (crop.growingDays / 7);
    
    // Display results
    displayResults(crop, area, effectiveWater, weeklyWater, irrigationType, soilType, region);
}

// Display calculation results
function displayResults(crop, area, totalWater, weeklyWater, irrigationType, soilType, region) {
    // Show results container
    document.getElementById('detailedResults').style.display = 'block';
    
    // Update crop info
    document.getElementById('selectedCropName').textContent = `${crop.name} - ${area} acres`;
    document.getElementById('cropSeason').textContent = `Season: ${getSeasonName(document.getElementById('seasonSelect').value)}`;
    document.getElementById('cropDuration').textContent = `Duration: ${crop.growingDays} days`;
    
    // Update water summary
    document.getElementById('totalWater').textContent = formatWater(totalWater);
    document.getElementById('growingPeriod').textContent = `${crop.growingDays} days (${Math.round(crop.growingDays/30)} months)`;
    
    // Generate irrigation schedule
    generateScheduleTable(crop.growingDays, weeklyWater);
    
    // Generate water saving tips
    generateWaterTips(irrigationType, soilType, region);
    
    // Add fade-in animation
    document.getElementById('detailedResults').classList.add('fade-in');
}

// Format water amount
function formatWater(liters) {
    if (liters >= 1000000) {
        return `${(liters / 1000000).toFixed(2)} million liters`;
    } else if (liters >= 1000) {
        return `${(liters / 1000).toFixed(1)} thousand liters`;
    } else {
        return `${liters.toFixed(0)} liters`;
    }
}

// Generate irrigation schedule table
function generateScheduleTable(growingDays, weeklyWater) {
    const weeks = Math.ceil(growingDays / 7);
    let tableHTML = `
        <table class="schedule-table">
            <thead>
                <tr>
                    <th>Week</th>
                    <th>Water Required</th>
                    <th>Crop Stage</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    for (let week = 1; week <= weeks; week++) {
        let stage = '';
        if (week <= 3) stage = 'Seedling';
        else if (week <= 8) stage = 'Vegetative';
        else if (week <= 12) stage = 'Flowering';
        else stage = 'Ripening';
        
        tableHTML += `
            <tr>
                <td>Week ${week}</td>
                <td>${formatWater(weeklyWater)}</td>
                <td>${stage}</td>
            </tr>
        `;
    }
    
    tableHTML += `</tbody></table>`;
    document.getElementById('scheduleTable').innerHTML = tableHTML;
}

// Generate water saving tips
function generateWaterTips(irrigationType, soilType, region) {
    const tips = [];
    
    // Tips based on irrigation type
    if (irrigationType === 'flood') {
        tips.push("Consider switching to drip irrigation to save up to 40% water");
        tips.push("Level your fields properly for even water distribution");
    } else if (irrigationType === 'sprinkler') {
        tips.push("Irrigate during early morning or late evening to reduce evaporation");
        tips.push("Regularly maintain sprinkler nozzles for optimal performance");
    } else if (irrigationType === 'drip') {
        tips.push("Check drippers regularly for clogs and clean filters monthly");
        tips.push("Monitor soil moisture to adjust irrigation schedule");
    }
    
    // Tips based on soil type
    if (soilType === 'sandy') {
        tips.push("Add organic matter to improve water retention in sandy soil");
        tips.push("Use mulch to reduce evaporation from sandy soil");
    } else if (soilType === 'clay') {
        tips.push("Avoid overwatering clay soil as it retains moisture longer");
        tips.push("Improve drainage in clay soil with compost");
    }
    
    // General tips
    tips.push("Collect rainwater for irrigation during dry periods");
    tips.push("Plant drought-resistant crop varieties suitable for your region");
    tips.push("Monitor weather forecasts and adjust irrigation accordingly");
    tips.push("Use soil moisture sensors for precise irrigation scheduling");
    
    // Display tips
    const tipsList = document.getElementById('waterTips');
    tipsList.innerHTML = '';
    tips.forEach(tip => {
        const li = document.createElement('li');
        li.textContent = tip;
        tipsList.appendChild(li);
    });
}

// Get season name
function getSeasonName(seasonValue) {
    const seasons = {
        'kharif': 'Kharif (Monsoon)',
        'rabi': 'Rabi (Winter)',
        'zaid': 'Zaid (Summer)'
    };
    return seasons[seasonValue] || seasonValue;
}

// Reset form
function resetForm() {
    document.getElementById('cropSelect').value = '';
    document.getElementById('seasonSelect').value = '';
    document.getElementById('areaInput').value = '';
    document.getElementById('soilType').value = '';
    document.getElementById('irrigationType').value = '';
    document.getElementById('regionSelect').value = '';
    
    document.getElementById('detailedResults').style.display = 'none';
}

// Print report
function printReport() {
    window.print();
}

// Save report
function saveReport() {
    const reportContent = document.getElementById('detailedResults').innerText;
    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `water-report-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    alert('Report saved successfully!');
}

// Share report
function shareReport() {
    if (navigator.share) {
        navigator.share({
            title: 'My Crop Water Requirement Report',
            text: 'Check out my crop water requirements calculated using AquaCrop Advisor',
            url: window.location.href
        });
    } else {
        alert('Share this URL: ' + window.location.href);
    }
}

// Toggle chatbot
function toggleChatbot() {
    const chatbot = document.getElementById('chatbotWidget');
    chatbot.style.display = chatbot.style.display === 'block' ? 'none' : 'block';
}

// Send chat message
function sendChatMessage() {
    const userInput = document.getElementById('userInput');
    const message = userInput.value.trim();
    
    if (message === '') return;
    
    // Add user message
    addMessage(message, 'user');
    
    // Get bot response
    const response = getBotResponse(message);
    
    // Add bot response after delay
    setTimeout(() => {
        addMessage(response, 'bot');
    }, 500);
    
    // Clear input
    userInput.value = '';
}

// Add message to chat
function addMessage(text, sender) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `${sender}-message`;
    messageDiv.innerHTML = `<p>${text}</p>`;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Get bot response
function getBotResponse(message) {
    const msg = message.toLowerCase();
    
    if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
        return "Hello! How can I help you with your crops today?";
    } else if (msg.includes('water') && msg.includes('save')) {
        return "Here are water saving tips: 1) Use drip irrigation 2) Irrigate in morning/evening 3) Use mulch 4) Collect rainwater 5) Choose drought-resistant crops";
    } else if (msg.includes('rice') && msg.includes('water')) {
        return "Rice typically requires 2-2.5 million liters per acre. Consider System of Rice Intensification (SRI) to reduce water usage by 30-40%.";
    } else if (msg.includes('wheat') && msg.includes('water')) {
        return "Wheat needs about 1.5 million liters per acre. Laser leveling and timely irrigation can optimize water use.";
    } else if (msg.includes('drip') || msg.includes('irrigation')) {
        return "Drip irrigation saves 30-60% water compared to flood irrigation. It delivers water directly to plant roots, reducing evaporation and runoff.";
    } else if (msg.includes('soil') || msg.includes('मिट्टी')) {
        return "Different soils need different water management: Sandy soil needs frequent watering, clay needs less but deeper watering, loamy soil is ideal.";
    } else if (msg.includes('calculator') || msg.includes('calculate')) {
        return "Fill the form with your crop, area, season, soil type, irrigation method, and region. Click calculate to get detailed water requirements!";
    } else if (msg.includes('thank')) {
        return "You're welcome! Happy farming! 🚜";
    } else {
        return "I can help with water management, crop requirements, irrigation methods, and using this calculator. Ask me specific questions!";
    }
}