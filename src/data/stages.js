/*
=========================================================
AgriSense - Crop Growth Stage Master Data
=========================================================

These stages are used by the advisory engine.

Each stage contains:
- id       → Stable internal ID
- name     → English / Hindi / Marathi
- icon     → UI icon
- order    → Display/order sequence
- group    → General agricultural stage group

IMPORTANT:
The ID is used by advisoryRules.js.
Do not change IDs after creating advisory rules.
=========================================================
*/

export const stages = [

  // =====================================================
  // 1. LAND / FIELD PREPARATION
  // =====================================================

  {
    id: "land_preparation",

    name: {
      en: "Land Preparation",
      hi: "भूमि तैयारी",
      mr: "जमीन तयारी"
    },

    icon: "🚜",
    order: 1,
    group: "pre_sowing"
  },


  // =====================================================
  // 2. SEED SELECTION
  // =====================================================

  {
    id: "seed_selection",

    name: {
      en: "Seed Selection",
      hi: "बीज चयन",
      mr: "बियाणे निवड"
    },

    icon: "🌱",
    order: 2,
    group: "pre_sowing"
  },


  // =====================================================
  // 3. SOWING / PLANTING
  // =====================================================

  {
    id: "sowing",

    name: {
      en: "Sowing",
      hi: "बुवाई",
      mr: "पेरणी"
    },

    icon: "🌱",
    order: 3,
    group: "establishment"
  },


  // =====================================================
  // 4. GERMINATION
  // =====================================================

  {
    id: "germination",

    name: {
      en: "Germination",
      hi: "अंकुरण",
      mr: "उगवण"
    },

    icon: "🌱",
    order: 4,
    group: "establishment"
  },


  // =====================================================
  // 5. SEEDLING
  // =====================================================

  {
    id: "seedling",

    name: {
      en: "Seedling",
      hi: "पौध अवस्था",
      mr: "रोप अवस्था"
    },

    icon: "🌿",
    order: 5,
    group: "establishment"
  },


  // =====================================================
  // 6. TRANSPLANTING
  // =====================================================

  {
    id: "transplanting",

    name: {
      en: "Transplanting",
      hi: "रोपाई",
      mr: "लागवड / पुनर्लागवड"
    },

    icon: "🌱",
    order: 6,
    group: "establishment"
  },


  // =====================================================
  // 7. EARLY VEGETATIVE
  // =====================================================

  {
    id: "early_vegetative",

    name: {
      en: "Early Vegetative Growth",
      hi: "प्रारंभिक शाकीय वृद्धि",
      mr: "सुरुवातीची शाकीय वाढ"
    },

    icon: "🌿",
    order: 7,
    group: "vegetative"
  },


  // =====================================================
  // 8. VEGETATIVE / GROWING
  // =====================================================

  {
    id: "vegetative",

    name: {
      en: "Vegetative Growth",
      hi: "शाकीय वृद्धि",
      mr: "शाकीय वाढ"
    },

    icon: "🌿",
    order: 8,
    group: "vegetative"
  },


  // =====================================================
  // 9. CANOPY DEVELOPMENT
  // =====================================================

  {
    id: "canopy_development",

    name: {
      en: "Canopy Development",
      hi: "छत्र विकास",
      mr: "पर्णसंभार वाढ"
    },

    icon: "🌿",
    order: 9,
    group: "vegetative"
  },


  // =====================================================
  // 10. BUD DEVELOPMENT
  // =====================================================

  {
    id: "bud_development",

    name: {
      en: "Bud Development",
      hi: "कली विकास",
      mr: "कळी विकास"
    },

    icon: "🌱",
    order: 10,
    group: "reproductive"
  },


  // =====================================================
  // 11. FLOWERING
  // =====================================================

  {
    id: "flowering",

    name: {
      en: "Flowering",
      hi: "फूल आने की अवस्था",
      mr: "फुलोऱ्याची अवस्था"
    },

    icon: "🌼",
    order: 11,
    group: "reproductive"
  },


  // =====================================================
  // 12. POLLINATION
  // =====================================================

  {
    id: "pollination",

    name: {
      en: "Pollination",
      hi: "परागण",
      mr: "परागीभवन"
    },

    icon: "🐝",
    order: 12,
    group: "reproductive"
  },


  // =====================================================
  // 13. FRUIT SET
  // =====================================================

  {
    id: "fruit_set",

    name: {
      en: "Fruit Set",
      hi: "फल लगना",
      mr: "फळधारणा"
    },

    icon: "🍅",
    order: 13,
    group: "reproductive"
  },


  // =====================================================
  // 14. POD / GRAIN FORMATION
  // =====================================================

  {
    id: "pod_grain_formation",

    name: {
      en: "Pod / Grain Formation",
      hi: "फली / दाना निर्माण",
      mr: "शेंगा / दाणा तयार होणे"
    },

    icon: "🌾",
    order: 14,
    group: "reproductive"
  },


  // =====================================================
  // 15. FRUITING
  // =====================================================

  {
    id: "fruiting",

    name: {
      en: "Fruiting",
      hi: "फल बनने की अवस्था",
      mr: "फळधारणेची अवस्था"
    },

    icon: "🍅",
    order: 15,
    group: "fruit_development"
  },


  // =====================================================
  // 16. FRUIT DEVELOPMENT
  // =====================================================

  {
    id: "fruit_development",

    name: {
      en: "Fruit Development",
      hi: "फल विकास",
      mr: "फळांची वाढ"
    },

    icon: "🍎",
    order: 16,
    group: "fruit_development"
  },


  // =====================================================
  // 17. GRAIN DEVELOPMENT
  // =====================================================

  {
    id: "grain_development",

    name: {
      en: "Grain Development",
      hi: "दाना विकास",
      mr: "दाण्यांची वाढ"
    },

    icon: "🌾",
    order: 17,
    group: "grain_development"
  },


  // =====================================================
  // 18. BULB DEVELOPMENT
  // =====================================================

  {
    id: "bulb_development",

    name: {
      en: "Bulb Development",
      hi: "कंद / बल्ब विकास",
      mr: "कंद / गड्डा वाढ"
    },

    icon: "🧅",
    order: 18,
    group: "bulb_development"
  },


  // =====================================================
  // 19. TUBER DEVELOPMENT
  // =====================================================

  {
    id: "tuber_development",

    name: {
      en: "Tuber Development",
      hi: "कंद विकास",
      mr: "कंद वाढ"
    },

    icon: "🥔",
    order: 19,
    group: "tuber_development"
  },


  // =====================================================
  // 20. MATURITY
  // =====================================================

  {
    id: "maturity",

    name: {
      en: "Maturity",
      hi: "परिपक्वता",
      mr: "पक्वता"
    },

    icon: "🌾",
    order: 20,
    group: "maturity"
  },


  // =====================================================
  // 21. RIPENING
  // =====================================================

  {
    id: "ripening",

    name: {
      en: "Ripening",
      hi: "पकना",
      mr: "पिकण्याची अवस्था"
    },

    icon: "🍎",
    order: 21,
    group: "maturity"
  },


  // =====================================================
  // 22. HARVEST PREPARATION
  // =====================================================

  {
    id: "harvest_preparation",

    name: {
      en: "Harvest Preparation",
      hi: "कटाई की तैयारी",
      mr: "काढणीची तयारी"
    },

    icon: "🌾",
    order: 22,
    group: "harvest"
  },


  // =====================================================
  // 23. HARVESTING
  // =====================================================

  {
    id: "harvesting",

    name: {
      en: "Harvesting",
      hi: "कटाई",
      mr: "काढणी"
    },

    icon: "🌾",
    order: 23,
    group: "harvest"
  },


  // =====================================================
  // 24. POST HARVEST
  // =====================================================

  {
    id: "post_harvest",

    name: {
      en: "Post-Harvest",
      hi: "कटाई के बाद",
      mr: "काढणीनंतरची अवस्था"
    },

    icon: "📦",
    order: 24,
    group: "post_harvest"
  }

];


/*
=========================================================
HELPER FUNCTIONS
=========================================================
*/


export function getStageById(id) {

  return stages.find(
    (stage) => stage.id === id
  );

}


export function getStageName(
  id,
  language = "en"
) {

  const stage = getStageById(id);

  if (!stage) {
    return id;
  }

  return (
    stage.name[language] ||
    stage.name.en
  );

}


export function getStages() {

  return [...stages].sort(
    (a, b) => a.order - b.order
  );

}


export function getStagesByGroup(
  group
) {

  return stages.filter(
    (stage) => stage.group === group
  );

}