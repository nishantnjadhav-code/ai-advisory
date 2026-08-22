// ============================================================
// AgriSense - Advisory Engine
// ============================================================
//
// Responsibilities:
// 1. Receive farmer selections
// 2. Find the best matching advisory rule
// 3. Respect crop/stage/state/district/question hierarchy
// 4. Respect selected language
// 5. Support "*" wildcard rules
// 6. Return AdviceCard-compatible data
// 7. Support English / Hindi / Marathi
// 8. Never crash when a combination is unavailable
//
// Advisory content is stored in advisoryRules.js
// ============================================================

import { advisoryRules } from "../data/advisoryRules";


// ============================================================
// LANGUAGE HELPERS
// ============================================================

const LANGUAGE_NAMES = {
  en: "English",
  hi: "Hindi",
  mr: "Marathi"
};


function normalizeLanguage(language) {
  const value = String(language || "")
    .trim()
    .toLowerCase();

  if (
    value === "hi" ||
    value === "hindi" ||
    value === "हिंदी"
  ) {
    return "hi";
  }

  if (
    value === "mr" ||
    value === "marathi" ||
    value === "मराठी"
  ) {
    return "mr";
  }

  return "en";
}


// ============================================================
// NORMALIZE VALUE
// ============================================================

function normalize(value) {
  if (value === undefined || value === null) {
    return "";
  }

  return String(value)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "_");
}


// ============================================================
// DISPLAY NAME
// ============================================================

function formatDisplayName(value) {
  if (!value) {
    return "";
  }

  return String(value)
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) =>
      letter.toUpperCase()
    );
}


// ============================================================
// WILDCARD MATCH
// ============================================================

function matchesRule(ruleValue, selectedValue) {
  const rule = normalize(ruleValue);
  const selected = normalize(selectedValue);

  if (rule === "*" || rule === "") {
    return true;
  }

  return rule === selected;
}


// ============================================================
// LANGUAGE MATCH
// ============================================================

function matchesLanguage(rule, language) {
  const selectedLanguage = normalizeLanguage(language);

  // Rules without language are treated as English
  const ruleLanguage = normalizeLanguage(
    rule.language || "en"
  );

  return ruleLanguage === selectedLanguage;
}


// ============================================================
// RULE SCORE
// ============================================================

function calculateRuleScore(
  rule,
  crop,
  stage,
  state,
  district,
  question
) {
  let score = 0;

  const ruleCrop = normalize(rule.crop);
  const ruleStage = normalize(rule.stage);
  const ruleState = normalize(rule.state);
  const ruleDistrict = normalize(rule.district);
  const ruleQuestion = normalize(rule.question);

  const selectedCrop = normalize(crop);
  const selectedStage = normalize(stage);
  const selectedState = normalize(state);
  const selectedDistrict = normalize(district);
  const selectedQuestion = normalize(question);


  // Crop
  if (
    ruleCrop === selectedCrop &&
    ruleCrop !== "*"
  ) {
    score += 20;
  }


  // Stage
  if (
    ruleStage === selectedStage &&
    ruleStage !== "*"
  ) {
    score += 20;
  }


  // State
  if (
    ruleState === selectedState &&
    ruleState !== "*"
  ) {
    score += 15;
  }


  // District
  if (
    ruleDistrict === selectedDistrict &&
    ruleDistrict !== "*"
  ) {
    score += 15;
  }


  // Question
  if (
    ruleQuestion === selectedQuestion &&
    ruleQuestion !== "*"
  ) {
    score += 30;
  }


  return score;
}


// ============================================================
// RULE COMPATIBILITY
// ============================================================

function isCompatible(
  rule,
  crop,
  stage,
  state,
  district,
  question,
  language
) {
  return (
    matchesRule(rule.crop, crop) &&
    matchesRule(rule.stage, stage) &&
    matchesRule(rule.state, state) &&
    matchesRule(rule.district, district) &&
    matchesRule(rule.question, question) &&
    matchesLanguage(rule, language)
  );
}


// ============================================================
// FIND BEST RULE
// ============================================================
//
// IMPORTANT:
//
// Language is checked BEFORE scoring.
//
// Therefore:
//
// English selection -> English rule
// Hindi selection   -> Hindi rule
// Marathi selection -> Marathi rule
//
// English will NOT accidentally win when Hindi/Marathi
// is selected.
// ============================================================

function findBestRule({
  crop,
  stage,
  state,
  district,
  question,
  language
}) {
  if (!Array.isArray(advisoryRules)) {
    console.error(
      "advisoryRules is not an array."
    );

    return null;
  }


  const selectedLanguage =
    normalizeLanguage(language);


  // ----------------------------------------------------------
  // FIRST: only rules from selected language
  // ----------------------------------------------------------

  const languageRules = advisoryRules.filter(
    (rule) =>
      matchesLanguage(
        rule,
        selectedLanguage
      )
  );


  // ----------------------------------------------------------
  // SECOND: find compatible rules
  // ----------------------------------------------------------

  const compatibleRules = languageRules
    .filter((rule) =>
      isCompatible(
        rule,
        crop,
        stage,
        state,
        district,
        question,
        selectedLanguage
      )
    )
    .map((rule) => {

      const calculatedScore =
        calculateRuleScore(
          rule,
          crop,
          stage,
          state,
          district,
          question
        );


      return {
        rule,
        calculatedScore
      };
    });


  // ----------------------------------------------------------
  // No rule found in selected language
  // ----------------------------------------------------------

  if (compatibleRules.length === 0) {
    return null;
  }


  // ----------------------------------------------------------
  // Sort by:
  //
  // 1. Calculated specificity
  // 2. Explicit rule matchScore
  //
  // ----------------------------------------------------------

  compatibleRules.sort((a, b) => {

    if (
      b.calculatedScore !==
      a.calculatedScore
    ) {
      return (
        b.calculatedScore -
        a.calculatedScore
      );
    }


    return (
      Number(b.rule.matchScore || 0) -
      Number(a.rule.matchScore || 0)
    );
  });


  return compatibleRules[0];
}


// ============================================================
// TRANSLATION DATABASE
// ============================================================

const translations = {

  hi: {

    whatToDo: "क्या करें",

    whenToDo: "कब करें",

    monitor: "क्या निगरानी करें",

    fertilizer: "उर्वरक प्रबंधन",

    irrigation: "सिंचाई",

    pestCare: "कीट प्रबंधन",

    soilCare: "मृदा प्रबंधन",

    weatherCare: "मौसम के अनुसार देखभाल",

    caution: "महत्वपूर्ण सावधानी",

    source: "सलाह का स्रोत",

    farmerQuestion: "किसान का प्रश्न",

    crop: "फसल",

    stage: "अवस्था",

    region: "क्षेत्र",

    english: "अंग्रेज़ी",

    hindi: "हिंदी",

    marathi: "मराठी"
  },


  mr: {

    whatToDo: "काय करावे",

    whenToDo: "कधी करावे",

    monitor: "काय निरीक्षण करावे",

    fertilizer: "खत व्यवस्थापन",

    irrigation: "सिंचन",

    pestCare: "कीड व्यवस्थापन",

    soilCare: "जमीन व्यवस्थापन",

    weatherCare: "हवामानानुसार काळजी",

    caution: "महत्त्वाची सूचना",

    source: "सल्ल्याचा स्रोत",

    farmerQuestion: "शेतकऱ्याचा प्रश्न",

    crop: "पीक",

    stage: "पीक अवस्था",

    region: "प्रदेश",

    english: "इंग्रजी",

    hindi: "हिंदी",

    marathi: "मराठी"
  }

};


// ============================================================
// CROP TRANSLATIONS
// ============================================================

const termTranslations = {

  tomato: {
    hi: "टमाटर",
    mr: "टोमॅटो"
  },

  onion: {
    hi: "प्याज",
    mr: "कांदा"
  },

  pomegranate: {
    hi: "अनार",
    mr: "डाळिंब"
  },

  wheat: {
    hi: "गेहूं",
    mr: "गहू"
  },

  cotton: {
    hi: "कपास",
    mr: "कापूस"
  },

  rice: {
    hi: "धान",
    mr: "भात"
  },

  sugarcane: {
    hi: "गन्ना",
    mr: "ऊस"
  },

  soybean: {
    hi: "सोयाबीन",
    mr: "सोयाबीन"
  },

  maize: {
    hi: "मक्का",
    mr: "मका"
  },

  chickpea: {
    hi: "चना",
    mr: "हरभरा"
  },

  pigeon_pea: {
    hi: "अरहर",
    mr: "तूर"
  },

  green_gram: {
    hi: "मूंग",
    mr: "मूग"
  },

  black_gram: {
    hi: "उड़द",
    mr: "उडीद"
  },

  groundnut: {
    hi: "मूंगफली",
    mr: "भुईमूग"
  },

  sunflower: {
    hi: "सूरजमुखी",
    mr: "सूर्यफूल"
  },

  mustard: {
    hi: "सरसों",
    mr: "मोहरी"
  },

  safflower: {
    hi: "कुसुम",
    mr: "करडई"
  },

  chilli: {
    hi: "मिर्च",
    mr: "मिरची"
  },

  brinjal: {
    hi: "बैंगन",
    mr: "वांगी"
  },

  okra: {
    hi: "भिंडी",
    mr: "भेंडी"
  },

  potato: {
    hi: "आलू",
    mr: "बटाटा"
  },

  cabbage: {
    hi: "पत्तागोभी",
    mr: "कोबी"
  },

  cauliflower: {
    hi: "फूलगोभी",
    mr: "फुलकोबी"
  },

  capsicum: {
    hi: "शिमला मिर्च",
    mr: "ढोबळी मिरची"
  },

  cucumber: {
    hi: "खीरा",
    mr: "काकडी"
  },

  carrot: {
    hi: "गाजर",
    mr: "गाजर"
  },

  pea: {
    hi: "मटर",
    mr: "वाटाणा"
  },

  grape: {
    hi: "अंगूर",
    mr: "द्राक्ष"
  },

  banana: {
    hi: "केला",
    mr: "केळी"
  },

  mango: {
    hi: "आम",
    mr: "आंबा"
  },

  guava: {
    hi: "अमरूद",
    mr: "पेरू"
  },

  papaya: {
    hi: "पपीता",
    mr: "पपई"
  },

  watermelon: {
    hi: "तरबूज",
    mr: "कलिंगड"
  },

  turmeric: {
    hi: "हल्दी",
    mr: "हळद"
  },

  ginger: {
    hi: "अदरक",
    mr: "आले"
  },

  garlic: {
    hi: "लहसुन",
    mr: "लसूण"
  },

  coriander: {
    hi: "धनिया",
    mr: "कोथिंबीर"
  },

  cumin: {
    hi: "जीरा",
    mr: "जिरे"
  },

  coconut: {
    hi: "नारियल",
    mr: "नारळ"
  },

  cashew: {
    hi: "काजू",
    mr: "काजू"
  }

};


// ============================================================
// TRANSLATE CROP
// ============================================================

function translateCrop(
  crop,
  language
) {
  const key = normalize(crop);

  if (
    language === "en" ||
    !termTranslations[key]
  ) {
    return formatDisplayName(crop);
  }

  return (
    termTranslations[key][language] ||
    formatDisplayName(crop)
  );
}


// ============================================================
// STAGE TRANSLATIONS
// ============================================================

const stageTranslations = {

  land_preparation: {
    hi: "भूमि तैयारी",
    mr: "जमीन तयारी"
  },

  seed_selection: {
    hi: "बीज चयन",
    mr: "बियाणे निवड"
  },

  sowing: {
    hi: "बुवाई",
    mr: "पेरणी"
  },

  germination: {
    hi: "अंकुरण",
    mr: "उगवण"
  },

  seedling: {
    hi: "पौध अवस्था",
    mr: "रोप अवस्था"
  },

  transplanting: {
    hi: "रोपाई",
    mr: "लागवड"
  },

  early_vegetative_growth: {
    hi: "प्रारंभिक शाकीय वृद्धि",
    mr: "प्रारंभिक वाढीची अवस्था"
  },

  vegetative_growth: {
    hi: "शाकीय वृद्धि",
    mr: "वाढीची अवस्था"
  },

  canopy_development: {
    hi: "छत्री विकास",
    mr: "पर्णछत्र विकास"
  },

  bud_development: {
    hi: "कली विकास",
    mr: "कळी विकास"
  },

  flowering: {
    hi: "फूल अवस्था",
    mr: "फुलोरा अवस्था"
  },

  pollination: {
    hi: "परागण",
    mr: "परागीभवन"
  },

  fruit_set: {
    hi: "फल स्थापना",
    mr: "फळधारणा"
  },

  pod_grain_formation: {
    hi: "फली / दाना निर्माण",
    mr: "शेंगा / दाणे तयार होणे"
  },

  fruiting: {
    hi: "फलन अवस्था",
    mr: "फळधारणा अवस्था"
  },

  fruit_development: {
    hi: "फल विकास",
    mr: "फळ विकास"
  },

  grain_development: {
    hi: "दाना विकास",
    mr: "दाणा विकास"
  },

  bulb_development: {
    hi: "कंद / बल्ब विकास",
    mr: "कांदा विकास"
  },

  tuber_development: {
    hi: "कंद विकास",
    mr: "कंद विकास"
  },

  maturity: {
    hi: "परिपक्वता",
    mr: "परिपक्वता"
  },

  ripening: {
    hi: "पकना",
    mr: "पिकण्याची अवस्था"
  },

  harvest_preparation: {
    hi: "कटाई की तैयारी",
    mr: "काढणीची तयारी"
  },

  harvesting: {
    hi: "कटाई",
    mr: "काढणी"
  },

  post_harvest: {
    hi: "कटाई के बाद",
    mr: "काढणीनंतर"
  }

};


// ============================================================
// TRANSLATE STAGE
// ============================================================

function translateStage(
  stage,
  language
) {
  const key = normalize(stage);

  if (
    language === "en" ||
    !stageTranslations[key]
  ) {
    return formatDisplayName(stage);
  }

  return (
    stageTranslations[key][language] ||
    formatDisplayName(stage)
  );
}


// ============================================================
// QUESTION TRANSLATIONS
// ============================================================

const questionTranslations = {

  stage_care: {
    hi: "इस अवस्था में मुझे क्या करना चाहिए?",
    mr: "या अवस्थेत मी काय करावे?"
  },

  irrigation: {
    hi: "फसल को कितनी सिंचाई चाहिए?",
    mr: "पिकाला किती सिंचनाची गरज आहे?"
  },

  flowering_care: {
    hi: "फूल आने के समय क्या देखभाल करनी चाहिए?",
    mr: "फुलोऱ्याच्या वेळी कोणती काळजी घ्यावी?"
  },

  fruiting_monitoring: {
    hi: "फल बनने के समय क्या देखना चाहिए?",
    mr: "फळधारणेच्या वेळी काय निरीक्षण करावे?"
  },

  fertilizer: {
    hi: "कौन सा उर्वरक प्रबंधन करना चाहिए?",
    mr: "खत व्यवस्थापन कसे करावे?"
  },

  pest_monitoring: {
    hi: "कीटों के लिए क्या निगरानी करनी चाहिए?",
    mr: "किडींसाठी काय निरीक्षण करावे?"
  },

  harvest_preparation: {
    hi: "कटाई की तैयारी कब करनी चाहिए?",
    mr: "काढणीची तयारी कधी करावी?"
  },

  general_care: {
    hi: "सामान्य फसल देखभाल की सलाह दें।",
    mr: "पिकासाठी सामान्य काळजीचा सल्ला द्या."
  }

};


// ============================================================
// TRANSLATE QUESTION
// ============================================================

function translateQuestion(
  question,
  language
) {
  const key = normalize(question);

  if (
    language === "en" ||
    !questionTranslations[key]
  ) {
    return formatDisplayName(question);
  }

  return (
    questionTranslations[key][language] ||
    formatDisplayName(question)
  );
}


// ============================================================
// TRANSLATE SECTION HEADING
// ============================================================

function translateHeading(
  heading,
  language
) {
  if (language === "en") {
    return heading;
  }

  return (
    translations[language]?.[heading] ||
    heading
  );
}


// ============================================================
// PHRASE TRANSLATIONS
// ============================================================

const phraseTranslations = {

  hi: {

    "Maintain good drainage.":
      "अच्छी जल निकासी बनाए रखें।",

    "Avoid prolonged waterlogging.":
      "लंबे समय तक जलभराव से बचें।",

    "Avoid excessive nitrogen.":
      "अत्यधिक नाइट्रोजन से बचें।",

    "Maintain balanced nutrition.":
      "संतुलित पोषण बनाए रखें।",

    "Use soil testing where available.":
      "जहां उपलब्ध हो, मिट्टी की जांच के आधार पर निर्णय लें।",

    "Check soil moisture before irrigation.":
      "सिंचाई से पहले मिट्टी की नमी जांचें।",

    "Maintain suitable soil moisture.":
      "मिट्टी में उचित नमी बनाए रखें।",

    "Avoid severe moisture stress.":
      "अत्यधिक नमी की कमी से बचें।",

    "Adjust irrigation after rainfall.":
      "बारिश के बाद सिंचाई को समायोजित करें।",

    "Identify the pest before selecting a control measure.":
      "नियंत्रण उपाय चुनने से पहले कीट की सही पहचान करें।",

    "Use integrated pest-management practices.":
      "एकीकृत कीट प्रबंधन पद्धतियों का उपयोग करें।",

    "Maintain field sanitation.":
      "खेत की स्वच्छता बनाए रखें।"

  },


  mr: {

    "Maintain good drainage.":
      "चांगला निचरा राखा.",

    "Avoid prolonged waterlogging.":
      "दीर्घकाळ पाणी साचू देऊ नका.",

    "Avoid excessive nitrogen.":
      "अति नत्राचा वापर टाळा.",

    "Maintain balanced nutrition.":
      "संतुलित पोषण राखा.",

    "Use soil testing where available.":
      "उपलब्ध असल्यास माती परीक्षणाच्या आधारे निर्णय घ्या.",

    "Check soil moisture before irrigation.":
      "सिंचनापूर्वी जमिनीतील ओलावा तपासा.",

    "Maintain suitable soil moisture.":
      "जमिनीत योग्य ओलावा राखा.",

    "Avoid severe moisture stress.":
      "अति पाण्याच्या ताणापासून पिकाचे संरक्षण करा.",

    "Adjust irrigation after rainfall.":
      "पावसानंतर सिंचनाचे नियोजन समायोजित करा.",

    "Identify the pest before selecting a control measure.":
      "नियंत्रण उपाय निवडण्यापूर्वी किडीची योग्य ओळख करा.",

    "Use integrated pest-management practices.":
      "एकात्मिक कीड व्यवस्थापन पद्धतींचा वापर करा.",

    "Maintain field sanitation.":
      "शेताची स्वच्छता राखा."

  }

};


// ============================================================
// TRANSLATE TEXT
// ============================================================

function translateText(
  text,
  language
) {
  if (
    language === "en" ||
    !text
  ) {
    return text;
  }

  return (
    phraseTranslations[language]?.[text] ||
    text
  );
}


// ============================================================
// TRANSLATE ARRAY
// ============================================================

function translateArray(
  value,
  language
) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.map((item) =>
    translateText(item, language)
  );
}


// ============================================================
// BUILD ADVISORY
// ============================================================

function buildAdvisory({
  rule,
  calculatedScore,
  crop,
  stage,
  state,
  district,
  question,
  language
}) {

  const sections =
    rule.sections || {};


  // ----------------------------------------------------------
  // Final score
  // ----------------------------------------------------------

  const explicitScore =
    Number(rule.matchScore || 0);

  const finalScore = Math.max(
    calculatedScore,
    explicitScore
  );


  // ----------------------------------------------------------
  // Crop
  // ----------------------------------------------------------

  const cropName =
    translateCrop(
      crop,
      language
    );


  // ----------------------------------------------------------
  // Stage
  // ----------------------------------------------------------

  const stageName =
    translateStage(
      stage,
      language
    );


  // ----------------------------------------------------------
  // Region
  // ----------------------------------------------------------

  const regionParts = [];

  if (district) {
    regionParts.push(
      formatDisplayName(district)
    );
  }

  if (state) {
    regionParts.push(
      formatDisplayName(state)
    );
  }

  const regionName =
    regionParts.length > 0
      ? regionParts.join(", ")
      : "India";


  // ----------------------------------------------------------
  // Question
  // ----------------------------------------------------------

  const questionName =
    translateQuestion(
      question,
      language
    );


  // ----------------------------------------------------------
  // Return AdviceCard-compatible object
  // ----------------------------------------------------------

  return {

    crop: cropName,

    stage: stageName,

    region: regionName,

    question: questionName,

    language,

    languageName:
      LANGUAGE_NAMES[language] ||
      LANGUAGE_NAMES.en,

    matchScore:
      Math.min(
        100,
        finalScore
      ),

    advice:
      translateArray(
        sections.whatToDo,
        language
      ),

    timing:
      translateText(
        sections.whenToDo,
        language
      ),

    monitor:
      translateArray(
        sections.monitor,
        language
      ),

    fertilizer:
      translateArray(
        sections.fertilizer,
        language
      ),

    irrigation:
      translateArray(
        sections.irrigation,
        language
      ),

    pestCare:
      translateArray(
        sections.pestCare,
        language
      ),

    soilCare:
      translateArray(
        sections.soilCare,
        language
      ),

    weatherCare:
      translateArray(
        sections.weatherCare,
        language
      ),

    caution:
      translateText(
        sections.caution,
        language
      ),

    source:
      rule.source ||
      "AgriSense Advisory Rule",

    ruleLevel:
      rule.source ||
      "AgriSense Advisory Rule",

    ruleId:
      rule.id || ""

  };
}


// ============================================================
// FALLBACK ADVISORY
// ============================================================

function createFallbackAdvisory({
  crop,
  stage,
  state,
  district,
  question,
  language
}) {

  const cropName =
    translateCrop(
      crop,
      language
    );


  const stageName =
    translateStage(
      stage,
      language
    );


  const questionName =
    translateQuestion(
      question,
      language
    );


  const regionParts = [];

  if (district) {
    regionParts.push(
      formatDisplayName(district)
    );
  }

  if (state) {
    regionParts.push(
      formatDisplayName(state)
    );
  }


  return {

    crop: cropName,

    stage: stageName,

    region:
      regionParts.length
        ? regionParts.join(", ")
        : "India",

    question: questionName,

    language,

    languageName:
      LANGUAGE_NAMES[language] ||
      LANGUAGE_NAMES.en,

    matchScore: 0,

    advice: [
      "No crop-specific rule was found for this exact combination.",
      "Check the crop stage, region and farmer question.",
      "Use a crop-specific agricultural recommendation before applying fertilizer or plant-protection inputs."
    ],

    timing:
      "Review the crop condition and select the closest supported crop-stage-question combination.",

    monitor:
      [
        "Monitor crop growth, soil moisture, nutrient symptoms, pests, diseases and weather-related stress."
      ],

    fertilizer: [
      "Do not apply an additional fertilizer dose without confirming the crop requirement."
    ],

    irrigation: [
      "Maintain suitable soil moisture and avoid both severe moisture stress and prolonged waterlogging."
    ],

    pestCare: [
      "Identify the pest or disease before selecting any treatment."
    ],

    soilCare: [
      "Maintain good drainage and suitable root-zone conditions."
    ],

    weatherCare: [
      "Adjust irrigation and field operations according to rainfall and weather conditions."
    ],

    caution:
      "For an exact fertilizer or plant-protection recommendation, follow the locally approved crop-specific agricultural recommendation.",

    source:
      "General fallback rule",

    ruleLevel:
      "General fallback rule",

    ruleId: ""

  };
}


// ============================================================
// MAIN FUNCTION
// ============================================================

export function getAdvisory({

  crop,

  stage,

  state,

  district,

  question,

  language = "en"

}) {

  try {

    // --------------------------------------------------------
    // Normalize selected language
    // --------------------------------------------------------

    const selectedLanguage =
      normalizeLanguage(language);


    // --------------------------------------------------------
    // Validate required inputs
    // --------------------------------------------------------

    if (
      !crop ||
      !stage ||
      !question
    ) {

      return createFallbackAdvisory({

        crop,

        stage,

        state,

        district,

        question,

        language:
          selectedLanguage

      });

    }


    // --------------------------------------------------------
    // Find best rule
    //
    // IMPORTANT:
    // selectedLanguage is passed here.
    // --------------------------------------------------------

    const result =
      findBestRule({

        crop,

        stage,

        state,

        district,

        question,

        language:
          selectedLanguage

      });


    // --------------------------------------------------------
    // No rule found
    // --------------------------------------------------------

    if (!result) {

      console.warn(
        "No advisory rule found for selected language:",
        {
          crop,
          stage,
          state,
          district,
          question,
          language:
            selectedLanguage
        }
      );


      return createFallbackAdvisory({

        crop,

        stage,

        state,

        district,

        question,

        language:
          selectedLanguage

      });

    }


    // --------------------------------------------------------
    // Build final advisory
    // --------------------------------------------------------

    return buildAdvisory({

      rule:
        result.rule,

      calculatedScore:
        result.calculatedScore,

      crop,

      stage,

      state,

      district,

      question,

      language:
        selectedLanguage

    });

  }

  catch (error) {

    console.error(
      "Advisory Engine Error:",
      error
    );


    return createFallbackAdvisory({

      crop,

      stage,

      state,

      district,

      question,

      language:
        normalizeLanguage(language)

    });

  }

}


// ============================================================
// DEBUG FUNCTION
// ============================================================

export function debugAdvisory({

  crop,

  stage,

  state,

  district,

  question,

  language = "en"

}) {

  const selectedLanguage =
    normalizeLanguage(language);


  const result =
    findBestRule({

      crop,

      stage,

      state,

      district,

      question,

      language:
        selectedLanguage

    });


  if (!result) {

    return {

      found: false,

      message:
        "No compatible advisory rule found for the selected language.",

      input: {

        crop,

        stage,

        state,

        district,

        question,

        language:
          selectedLanguage

      }

    };

  }


  return {

    found: true,

    language:
      selectedLanguage,

    ruleId:
      result.rule.id,

    source:
      result.rule.source,

    calculatedScore:
      result.calculatedScore,

    declaredScore:
      result.rule.matchScore,

    rule:
      result.rule

  };

}


// ============================================================
// GET ALL MATCHING RULES
// ============================================================
//
// Useful later for analytics / data science.
// Language is included so analytics can compare
// English / Hindi / Marathi rule coverage.
// ============================================================

export function getMatchingRules({

  crop,

  stage,

  state,

  district,

  question,

  language = "en"

}) {

  const selectedLanguage =
    normalizeLanguage(language);


  if (!Array.isArray(advisoryRules)) {
    return [];
  }


  return advisoryRules

    .filter((rule) =>
      isCompatible(
        rule,
        crop,
        stage,
        state,
        district,
        question,
        selectedLanguage
      )
    )

    .map((rule) => ({

      id:
        rule.id,

      language:
        normalizeLanguage(
          rule.language || "en"
        ),

      source:
        rule.source,

      score:
        calculateRuleScore(
          rule,
          crop,
          stage,
          state,
          district,
          question
        ),

      matchScore:
        rule.matchScore || 0

    }))

    .sort(
      (a, b) =>
        b.score - a.score
    );

}


// ============================================================
// EXPORT DEFAULT
// ============================================================

export default getAdvisory;