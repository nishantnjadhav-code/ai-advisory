/*
=========================================================
AgriSense - Farmer Question Master Data
=========================================================

These questions are selected by the farmer.

IMPORTANT:
The ID is the stable key used by advisoryRules.js.

The displayed question changes according to language:

en → English
hi → Hindi
mr → Marathi

Do NOT use translated text as the rule key.
=========================================================
*/

export const questions = [

  // =====================================================
  // 1. STAGE CARE
  // =====================================================

  {
    id: "stage_care",

    name: {
      en: "What should I do at this stage?",
      hi: "इस अवस्था में मुझे क्या करना चाहिए?",
      mr: "या अवस्थेत मी काय करावे?"
    },

    category: "crop_care"
  },


  // =====================================================
  // 2. IRRIGATION
  // =====================================================

  {
    id: "irrigation",

    name: {
      en: "How much irrigation is needed?",
      hi: "कितनी सिंचाई की जरूरत है?",
      mr: "किती पाणी द्यावे?"
    },

    category: "water_management"
  },


  // =====================================================
  // 3. WATERING FREQUENCY
  // =====================================================

  {
    id: "irrigation_frequency",

    name: {
      en: "How often should I water the crop?",
      hi: "फसल को कितनी बार पानी देना चाहिए?",
      mr: "पिकाला किती वेळा पाणी द्यावे?"
    },

    category: "water_management"
  },


  // =====================================================
  // 4. FLOWERING CARE
  // =====================================================

  {
    id: "flowering_care",

    name: {
      en: "What care is needed during flowering?",
      hi: "फूल आने के समय क्या देखभाल करनी चाहिए?",
      mr: "फुलोऱ्याच्या वेळी कोणती काळजी घ्यावी?"
    },

    category: "crop_care"
  },


  // =====================================================
  // 5. FRUITING MONITORING
  // =====================================================

  {
    id: "fruiting_monitoring",

    name: {
      en: "What should I monitor during fruiting?",
      hi: "फल बनने के समय क्या देखना चाहिए?",
      mr: "फळधारणेच्या वेळी काय पाहावे?"
    },

    category: "crop_monitoring"
  },


  // =====================================================
  // 6. FRUIT DEVELOPMENT
  // =====================================================

  {
    id: "fruit_development",

    name: {
      en: "How can I take care of developing fruits?",
      hi: "बढ़ते हुए फलों की देखभाल कैसे करें?",
      mr: "वाढणाऱ्या फळांची काळजी कशी घ्यावी?"
    },

    category: "crop_care"
  },


  // =====================================================
  // 7. FERTILIZER
  // =====================================================

  {
    id: "fertilizer",

    name: {
      en: "What fertilizer care is needed?",
      hi: "कौन सी खाद की जरूरत है?",
      mr: "कोणत्या खताची गरज आहे?"
    },

    category: "nutrient_management"
  },


  // =====================================================
  // 8. FERTILIZER TIMING
  // =====================================================

  {
    id: "fertilizer_timing",

    name: {
      en: "When should I apply fertilizer?",
      hi: "खाद कब डालनी चाहिए?",
      mr: "खत कधी द्यावे?"
    },

    category: "nutrient_management"
  },


  // =====================================================
  // 9. SOIL CONDITION
  // =====================================================

  {
    id: "soil_condition",

    name: {
      en: "How should I maintain the soil?",
      hi: "मिट्टी की देखभाल कैसे करें?",
      mr: "जमिनीची काळजी कशी घ्यावी?"
    },

    category: "soil_management"
  },


  // =====================================================
  // 10. WEED CONTROL
  // =====================================================

  {
    id: "weed_control",

    name: {
      en: "How should I control weeds?",
      hi: "खरपतवार को कैसे नियंत्रित करें?",
      mr: "तणांचे नियंत्रण कसे करावे?"
    },

    category: "weed_management"
  },


  // =====================================================
  // 11. PEST MONITORING
  // =====================================================

  {
    id: "pest_monitoring",

    name: {
      en: "What should I monitor for pests?",
      hi: "कीटों के लिए क्या देखना चाहिए?",
      mr: "किडींसाठी काय पाहावे?"
    },

    category: "pest_management"
  },


  // =====================================================
  // 12. PEST PREVENTION
  // =====================================================

  {
    id: "pest_prevention",

    name: {
      en: "How can I prevent pest problems?",
      hi: "कीटों की समस्या से कैसे बचें?",
      mr: "किडींचा प्रादुर्भाव कसा टाळावा?"
    },

    category: "pest_management"
  },


  // =====================================================
  // 13. DISEASE MONITORING
  // =====================================================

  {
    id: "disease_monitoring",

    name: {
      en: "What signs of crop problems should I watch for?",
      hi: "फसल में समस्या के कौन से लक्षण देखें?",
      mr: "पिकातील समस्यांची कोणती लक्षणे पाहावीत?"
    },

    category: "crop_monitoring"
  },


  // =====================================================
  // 14. LEAF HEALTH
  // =====================================================

  {
    id: "leaf_health",

    name: {
      en: "What should I check on the leaves?",
      hi: "पत्तियों में क्या देखना चाहिए?",
      mr: "पानांमध्ये काय पाहावे?"
    },

    category: "crop_monitoring"
  },


  // =====================================================
  // 15. PLANT GROWTH
  // =====================================================

  {
    id: "plant_growth",

    name: {
      en: "Is the crop growing properly?",
      hi: "क्या फसल सही तरीके से बढ़ रही है?",
      mr: "पीक योग्य प्रकारे वाढत आहे का?"
    },

    category: "crop_monitoring"
  },


  // =====================================================
  // 16. FLOWER DROP
  // =====================================================

  {
    id: "flower_drop",

    name: {
      en: "Why are flowers falling?",
      hi: "फूल क्यों गिर रहे हैं?",
      mr: "फुले का गळत आहेत?"
    },

    category: "flowering"
  },


  // =====================================================
  // 17. FRUIT DROP
  // =====================================================

  {
    id: "fruit_drop",

    name: {
      en: "Why are fruits falling?",
      hi: "फल क्यों गिर रहे हैं?",
      mr: "फळे का गळत आहेत?"
    },

    category: "fruiting"
  },


  // =====================================================
  // 18. FRUIT QUALITY
  // =====================================================

  {
    id: "fruit_quality",

    name: {
      en: "How can I maintain fruit quality?",
      hi: "फलों की गुणवत्ता कैसे बनाए रखें?",
      mr: "फळांची गुणवत्ता कशी टिकवावी?"
    },

    category: "fruiting"
  },


  // =====================================================
  // 19. HARVEST PREPARATION
  // =====================================================

  {
    id: "harvest_preparation",

    name: {
      en: "When should I prepare for harvesting?",
      hi: "कटाई की तैयारी कब करनी चाहिए?",
      mr: "काढणीची तयारी कधी करावी?"
    },

    category: "harvesting"
  },


  // =====================================================
  // 20. HARVEST TIME
  // =====================================================

  {
    id: "harvest_time",

    name: {
      en: "When is the right time to harvest?",
      hi: "कटाई का सही समय कब है?",
      mr: "काढणीची योग्य वेळ कधी आहे?"
    },

    category: "harvesting"
  },


  // =====================================================
  // 21. HARVEST SIGNS
  // =====================================================

  {
    id: "harvest_signs",

    name: {
      en: "How do I know the crop is ready to harvest?",
      hi: "फसल कटाई के लिए तैयार है यह कैसे पता चलेगा?",
      mr: "पीक काढणीसाठी तयार आहे हे कसे ओळखावे?"
    },

    category: "harvesting"
  },


  // =====================================================
  // 22. STORAGE
  // =====================================================

  {
    id: "storage",

    name: {
      en: "How should I store the harvested crop?",
      hi: "कटाई के बाद फसल को कैसे रखें?",
      mr: "काढणीनंतर पीक कसे साठवावे?"
    },

    category: "post_harvest"
  },


  // =====================================================
  // 23. WEATHER
  // =====================================================

  {
    id: "weather_care",

    name: {
      en: "What care is needed according to the weather?",
      hi: "मौसम के अनुसार क्या देखभाल करनी चाहिए?",
      mr: "हवामानानुसार कोणती काळजी घ्यावी?"
    },

    category: "weather"
  },


  // =====================================================
  // 24. RAIN
  // =====================================================

  {
    id: "rain_care",

    name: {
      en: "What should I do after heavy rain?",
      hi: "भारी बारिश के बाद क्या करना चाहिए?",
      mr: "जोरदार पावसानंतर काय करावे?"
    },

    category: "weather"
  },


  // =====================================================
  // 25. HOT WEATHER
  // =====================================================

  {
    id: "heat_care",

    name: {
      en: "How should I protect the crop in hot weather?",
      hi: "गर्म मौसम में फसल की देखभाल कैसे करें?",
      mr: "उष्ण हवामानात पिकाची काळजी कशी घ्यावी?"
    },

    category: "weather"
  },


  // =====================================================
  // 26. COLD WEATHER
  // =====================================================

  {
    id: "cold_care",

    name: {
      en: "How should I protect the crop in cold weather?",
      hi: "ठंडे मौसम में फसल की देखभाल कैसे करें?",
      mr: "थंड हवामानात पिकाची काळजी कशी घ्यावी?"
    },

    category: "weather"
  },


  // =====================================================
  // 27. GENERAL CROP CARE
  // =====================================================

  {
    id: "general_care",

    name: {
      en: "Give me general crop-care advice.",
      hi: "मुझे फसल की सामान्य देखभाल की सलाह दें।",
      mr: "मला पिकाच्या सामान्य काळजीबद्दल सल्ला द्या."
    },

    category: "general"
  },


  // =====================================================
  // 28. WHAT TO DO TODAY
  // =====================================================

  {
    id: "today_care",

    name: {
      en: "What should I do for my crop now?",
      hi: "अभी मुझे अपनी फसल के लिए क्या करना चाहिए?",
      mr: "आत्ता माझ्या पिकासाठी काय करावे?"
    },

    category: "general"
  },


  // =====================================================
  // 29. WHAT TO CHECK
  // =====================================================

  {
    id: "field_check",

    name: {
      en: "What should I check in my field?",
      hi: "मुझे अपने खेत में क्या देखना चाहिए?",
      mr: "माझ्या शेतात काय तपासावे?"
    },

    category: "crop_monitoring"
  },


  // =====================================================
  // 30. INPUT CHECK
  // =====================================================

  {
    id: "input_need",

    name: {
      en: "Does my crop need any input now?",
      hi: "क्या मेरी फसल को अभी किसी इनपुट की जरूरत है?",
      mr: "माझ्या पिकाला आत्ता कोणत्या इनपुटची गरज आहे का?"
    },

    category: "input_management"
  }

];


/*
=========================================================
HELPER FUNCTIONS
=========================================================
*/


// Get question by ID
export function getQuestionById(id) {

  return questions.find(
    (question) => question.id === id
  );

}


// Get translated question
export function getQuestionName(
  id,
  language = "en"
) {

  const question =
    getQuestionById(id);

  if (!question) {
    return id;
  }

  return (
    question.name[language] ||
    question.name.en
  );

}


// Get questions by category
export function getQuestionsByCategory(
  category
) {

  return questions.filter(
    (question) =>
      question.category === category
  );

}