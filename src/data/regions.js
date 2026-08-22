/*
=========================================================
AgriSense - India Region Master Data
=========================================================

This file contains:
- All Indian States
- All Union Territories
- English / Hindi / Marathi names
- General climate information
- General temperature profile
- Rainfall profile
- Major agricultural regions
- District / area data

IMPORTANT:
Temperature values are GENERAL CLIMATE RANGES.
They are NOT live weather data.

The advisory engine can use:
    crop
    stage
    state
    district
    climate
    temperatureProfile
    rainfallProfile

to select a more appropriate advisory.

Do not treat these values as today's weather.
=========================================================
*/

export const regions = [

  // =====================================================
  // NORTH INDIA
  // =====================================================

  {
    id: "jammu_kashmir",

    name: {
      en: "Jammu and Kashmir",
      hi: "जम्मू और कश्मीर",
      mr: "जम्मू आणि काश्मीर"
    },

    type: "Union Territory",

    climate: "Mountain / Temperate",

    temperatureProfile: {
      summer: "15-35°C",
      winter: "-5-20°C",
      general: "Cool to cold"
    },

    rainfallProfile: "Moderate to high",

    districts: [
      {
        id: "srinagar",
        name: {
          en: "Srinagar",
          hi: "श्रीनगर",
          mr: "श्रीनगर"
        }
      },
      {
        id: "jammu",
        name: {
          en: "Jammu",
          hi: "जम्मू",
          mr: "जम्मू"
        }
      },
      {
        id: "anantnag",
        name: {
          en: "Anantnag",
          hi: "अनंतनाग",
          mr: "अनंतनाग"
        }
      },
      {
        id: "baramulla",
        name: {
          en: "Baramulla",
          hi: "बारामूला",
          mr: "बारामुल्ला"
        }
      }
    ]
  },

  {
    id: "himachal_pradesh",

    name: {
      en: "Himachal Pradesh",
      hi: "हिमाचल प्रदेश",
      mr: "हिमाचल प्रदेश"
    },

    type: "State",

    climate: "Mountain / Temperate",

    temperatureProfile: {
      summer: "15-35°C",
      winter: "0-20°C",
      general: "Cool to cold"
    },

    rainfallProfile: "Moderate to high",

    districts: [
      {
        id: "shimla",
        name: {
          en: "Shimla",
          hi: "शिमला",
          mr: "शिमला"
        }
      },
      {
        id: "kullu",
        name: {
          en: "Kullu",
          hi: "कुल्लू",
          mr: "कुल्लू"
        }
      },
      {
        id: "kangra",
        name: {
          en: "Kangra",
          hi: "कांगड़ा",
          mr: "कांगडा"
        }
      },
      {
        id: "mandi",
        name: {
          en: "Mandi",
          hi: "मंडी",
          mr: "मंडी"
        }
      },
      {
        id: "solan",
        name: {
          en: "Solan",
          hi: "सोलन",
          mr: "सोलन"
        }
      }
    ]
  },

  {
    id: "punjab",

    name: {
      en: "Punjab",
      hi: "पंजाब",
      mr: "पंजाब"
    },

    type: "State",

    climate: "Semi-arid to Subtropical",

    temperatureProfile: {
      summer: "30-45°C",
      winter: "5-25°C",
      general: "Hot summers, cool winters"
    },

    rainfallProfile: "Low to moderate",

    districts: [
      {
        id: "amritsar",
        name: {
          en: "Amritsar",
          hi: "अमृतसर",
          mr: "अमृतसर"
        }
      },
      {
        id: "ludhiana",
        name: {
          en: "Ludhiana",
          hi: "लुधियाना",
          mr: "लुधियाना"
        }
      },
      {
        id: "patiala",
        name: {
          en: "Patiala",
          hi: "पटियाला",
          mr: "पटियाळा"
        }
      },
      {
        id: "bathinda",
        name: {
          en: "Bathinda",
          hi: "बठिंडा",
          mr: "भटिंडा"
        }
      }
    ]
  },

  {
    id: "haryana",

    name: {
      en: "Haryana",
      hi: "हरियाणा",
      mr: "हरियाणा"
    },

    type: "State",

    climate: "Semi-arid / Subtropical",

    temperatureProfile: {
      summer: "32-45°C",
      winter: "5-25°C",
      general: "Hot summers, cool winters"
    },

    rainfallProfile: "Low to moderate",

    districts: [
      {
        id: "hisar",
        name: {
          en: "Hisar",
          hi: "हिसार",
          mr: "हिसार"
        }
      },
      {
        id: "karnal",
        name: {
          en: "Karnal",
          hi: "करनाल",
          mr: "करनाल"
        }
      },
      {
        id: "rohtak",
        name: {
          en: "Rohtak",
          hi: "रोहतक",
          mr: "रोहतक"
        }
      },
      {
        id: "gurugram",
        name: {
          en: "Gurugram",
          hi: "गुरुग्राम",
          mr: "गुरुग्राम"
        }
      }
    ]
  },

  {
    id: "uttarakhand",

    name: {
      en: "Uttarakhand",
      hi: "उत्तराखंड",
      mr: "उत्तराखंड"
    },

    type: "State",

    climate: "Mountain / Subtropical",

    temperatureProfile: {
      summer: "15-35°C",
      winter: "0-20°C",
      general: "Cool to moderate"
    },

    rainfallProfile: "Moderate to high",

    districts: [
      {
        id: "dehradun",
        name: {
          en: "Dehradun",
          hi: "देहरादून",
          mr: "डेहराडून"
        }
      },
      {
        id: "haridwar",
        name: {
          en: "Haridwar",
          hi: "हरिद्वार",
          mr: "हरिद्वार"
        }
      },
      {
        id: "nainital",
        name: {
          en: "Nainital",
          hi: "नैनीताल",
          mr: "नैनीताल"
        }
      }
    ]
  },

  {
    id: "uttar_pradesh",

    name: {
      en: "Uttar Pradesh",
      hi: "उत्तर प्रदेश",
      mr: "उत्तर प्रदेश"
    },

    type: "State",

    climate: "Subtropical",

    temperatureProfile: {
      summer: "30-45°C",
      winter: "5-25°C",
      general: "Hot summers, cool winters"
    },

    rainfallProfile: "Moderate",

    districts: [
      {
        id: "lucknow",
        name: {
          en: "Lucknow",
          hi: "लखनऊ",
          mr: "लखनौ"
        }
      },
      {
        id: "kanpur",
        name: {
          en: "Kanpur",
          hi: "कानपुर",
          mr: "कानपूर"
        }
      },
      {
        id: "agra",
        name: {
          en: "Agra",
          hi: "आगरा",
          mr: "आग्रा"
        }
      },
      {
        id: "varanasi",
        name: {
          en: "Varanasi",
          hi: "वाराणसी",
          mr: "वाराणसी"
        }
      },
      {
        id: "meerut",
        name: {
          en: "Meerut",
          hi: "मेरठ",
          mr: "मेरठ"
        }
      }
    ]
  },

  {
    id: "delhi",

    name: {
      en: "Delhi",
      hi: "दिल्ली",
      mr: "दिल्ली"
    },

    type: "Union Territory",

    climate: "Semi-arid Subtropical",

    temperatureProfile: {
      summer: "32-45°C",
      winter: "5-25°C",
      general: "Hot summers, cool winters"
    },

    rainfallProfile: "Low to moderate",

    districts: [
      {
        id: "new_delhi",
        name: {
          en: "New Delhi",
          hi: "नई दिल्ली",
          mr: "नवी दिल्ली"
        }
      }
    ]
  },

  // =====================================================
  // WEST INDIA
  // =====================================================

  {
    id: "rajasthan",

    name: {
      en: "Rajasthan",
      hi: "राजस्थान",
      mr: "राजस्थान"
    },

    type: "State",

    climate: "Arid / Semi-arid",

    temperatureProfile: {
      summer: "35-50°C",
      winter: "5-25°C",
      general: "Very hot and dry"
    },

    rainfallProfile: "Very low to low",

    districts: [
      {
        id: "jaipur",
        name: {
          en: "Jaipur",
          hi: "जयपुर",
          mr: "जयपूर"
        }
      },
      {
        id: "jodhpur",
        name: {
          en: "Jodhpur",
          hi: "जोधपुर",
          mr: "जोधपूर"
        }
      },
      {
        id: "kota",
        name: {
          en: "Kota",
          hi: "कोटा",
          mr: "कोटा"
        }
      },
      {
        id: "udaipur",
        name: {
          en: "Udaipur",
          hi: "उदयपुर",
          mr: "उदयपूर"
        }
      },
      {
        id: "bikaner",
        name: {
          en: "Bikaner",
          hi: "बीकानेर",
          mr: "बिकानेर"
        }
      }
    ]
  },

  {
    id: "gujarat",

    name: {
      en: "Gujarat",
      hi: "गुजरात",
      mr: "गुजरात"
    },

    type: "State",

    climate: "Semi-arid / Tropical",

    temperatureProfile: {
      summer: "30-45°C",
      winter: "10-30°C",
      general: "Warm to hot"
    },

    rainfallProfile: "Low to moderate",

    districts: [
      {
        id: "ahmedabad",
        name: {
          en: "Ahmedabad",
          hi: "अहमदाबाद",
          mr: "अहमदाबाद"
        }
      },
      {
        id: "rajkot",
        name: {
          en: "Rajkot",
          hi: "राजकोट",
          mr: "राजकोट"
        }
      },
      {
        id: "surat",
        name: {
          en: "Surat",
          hi: "सूरत",
          mr: "सुरत"
        }
      },
      {
        id: "vadodara",
        name: {
          en: "Vadodara",
          hi: "वडोदरा",
          mr: "वडोदरा"
        }
      },
      {
        id: "bhavnagar",
        name: {
          en: "Bhavnagar",
          hi: "भावनगर",
          mr: "भावनगर"
        }
      }
    ]
  },

  {
    id: "maharashtra",

    name: {
      en: "Maharashtra",
      hi: "महाराष्ट्र",
      mr: "महाराष्ट्र"
    },

    type: "State",

    climate: "Tropical / Semi-arid / Coastal",

    temperatureProfile: {
      summer: "25-42°C",
      winter: "12-32°C",
      general: "Warm to hot"
    },

    rainfallProfile: "Low to very high depending on region",

    districts: [

      {
        id: "solapur",
        name: {
          en: "Solapur",
          hi: "सोलापुर",
          mr: "सोलापूर"
        }
      },

      {
        id: "pune",
        name: {
          en: "Pune",
          hi: "पुणे",
          mr: "पुणे"
        }
      },

      {
        id: "nashik",
        name: {
          en: "Nashik",
          hi: "नासिक",
          mr: "नाशिक"
        }
      },

      {
        id: "nagpur",
        name: {
          en: "Nagpur",
          hi: "नागपुर",
          mr: "नागपूर"
        }
      },

      {
        id: "ahmednagar",
        name: {
          en: "Ahmednagar",
          hi: "अहमदनगर",
          mr: "अहिल्यानगर"
        }
      },

      {
        id: "satara",
        name: {
          en: "Satara",
          hi: "सातारा",
          mr: "सातारा"
        }
      },

      {
        id: "kolhapur",
        name: {
          en: "Kolhapur",
          hi: "कोल्हापुर",
          mr: "कोल्हापूर"
        }
      },

      {
        id: "sangli",
        name: {
          en: "Sangli",
          hi: "सांगली",
          mr: "सांगली"
        }
      },

      {
        id: "jalgaon",
        name: {
          en: "Jalgaon",
          hi: "जलगांव",
          mr: "जळगाव"
        }
      },

      {
        id: "dhule",
        name: {
          en: "Dhule",
          hi: "धुले",
          mr: "धुळे"
        }
      },

      {
        id: "nanded",
        name: {
          en: "Nanded",
          hi: "नांदेड",
          mr: "नांदेड"
        }
      },

      {
        id: "chhatrapati_sambhajinagar",
        name: {
          en: "Chhatrapati Sambhajinagar",
          hi: "छत्रपति संभाजीनगर",
          mr: "छत्रपती संभाजीनगर"
        }
      },

      {
        id: "latur",
        name: {
          en: "Latur",
          hi: "लातूर",
          mr: "लातूर"
        }
      },

      {
        id: "akola",
        name: {
          en: "Akola",
          hi: "अकोला",
          mr: "अकोला"
        }
      },

      {
        id: "amravati",
        name: {
          en: "Amravati",
          hi: "अमरावती",
          mr: "अमरावती"
        }
      }
    ]
  },

  {
    id: "goa",

    name: {
      en: "Goa",
      hi: "गोवा",
      mr: "गोवा"
    },

    type: "State",

    climate: "Tropical Coastal",

    temperatureProfile: {
      summer: "25-35°C",
      winter: "20-32°C",
      general: "Warm and humid"
    },

    rainfallProfile: "Very high",

    districts: [
      {
        id: "north_goa",
        name: {
          en: "North Goa",
          hi: "उत्तर गोवा",
          mr: "उत्तर गोवा"
        }
      },
      {
        id: "south_goa",
        name: {
          en: "South Goa",
          hi: "दक्षिण गोवा",
          mr: "दक्षिण गोवा"
        }
      }
    ]
  },

  // =====================================================
  // CENTRAL INDIA
  // =====================================================

  {
    id: "madhya_pradesh",

    name: {
      en: "Madhya Pradesh",
      hi: "मध्य प्रदेश",
      mr: "मध्य प्रदेश"
    },

    type: "State",

    climate: "Subtropical / Semi-arid",

    temperatureProfile: {
      summer: "30-45°C",
      winter: "8-28°C",
      general: "Hot summers, moderate winters"
    },

    rainfallProfile: "Moderate",

    districts: [
      {
        id: "bhopal",
        name: {
          en: "Bhopal",
          hi: "भोपाल",
          mr: "भोपाळ"
        }
      },
      {
        id: "indore",
        name: {
          en: "Indore",
          hi: "इंदौर",
          mr: "इंदूर"
        }
      },
      {
        id: "ujjain",
        name: {
          en: "Ujjain",
          hi: "उज्जैन",
          mr: "उज्जैन"
        }
      },
      {
        id: "jabalpur",
        name: {
          en: "Jabalpur",
          hi: "जबलपुर",
          mr: "जबलपूर"
        }
      },
      {
        id: "gwalior",
        name: {
          en: "Gwalior",
          hi: "ग्वालियर",
          mr: "ग्वाल्हेर"
        }
      }
    ]
  },

  // =====================================================
  // SOUTH INDIA
  // =====================================================

  {
    id: "karnataka",

    name: {
      en: "Karnataka",
      hi: "कर्नाटक",
      mr: "कर्नाटक"
    },

    type: "State",

    climate: "Tropical / Semi-arid / Coastal",

    temperatureProfile: {
      summer: "25-40°C",
      winter: "15-30°C",
      general: "Warm to hot"
    },

    rainfallProfile: "Low to very high depending on region",

    districts: [
      {
        id: "bengaluru",
        name: {
          en: "Bengaluru",
          hi: "बेंगलुरु",
          mr: "बेंगळुरू"
        }
      },
      {
        id: "mysuru",
        name: {
          en: "Mysuru",
          hi: "मैसूरु",
          mr: "म्हैसूर"
        }
      },
      {
        id: "belagavi",
        name: {
          en: "Belagavi",
          hi: "बेलगावी",
          mr: "बेळगावी"
        }
      },
      {
        id: "hubballi_dharwad",
        name: {
          en: "Hubballi-Dharwad",
          hi: "हुबली-धारवाड़",
          mr: "हुबळी-धारवाड"
        }
      },
      {
        id: "mandya",
        name: {
          en: "Mandya",
          hi: "मांड्या",
          mr: "मांड्या"
        }
      }
    ]
  },

  {
    id: "kerala",

    name: {
      en: "Kerala",
      hi: "केरल",
      mr: "केरळ"
    },

    type: "State",

    climate: "Tropical Humid",

    temperatureProfile: {
      summer: "25-35°C",
      winter: "20-32°C",
      general: "Warm and humid"
    },

    rainfallProfile: "Very high",

    districts: [
      {
        id: "thiruvananthapuram",
        name: {
          en: "Thiruvananthapuram",
          hi: "तिरुवनंतपुरम",
          mr: "तिरुवनंतपुरम"
        }
      },
      {
        id: "kochi",
        name: {
          en: "Ernakulam",
          hi: "एर्नाकुलम",
          mr: "एर्नाकुलम"
        }
      },
      {
        id: "thrissur",
        name: {
          en: "Thrissur",
          hi: "त्रिशूर",
          mr: "त्रिशूर"
        }
      },
      {
        id: "kozhikode",
        name: {
          en: "Kozhikode",
          hi: "कोझिकोड",
          mr: "कोझिकोड"
        }
      }
    ]
  },

  {
    id: "tamil_nadu",

    name: {
      en: "Tamil Nadu",
      hi: "तमिलनाडु",
      mr: "तामिळनाडू"
    },

    type: "State",

    climate: "Tropical",

    temperatureProfile: {
      summer: "28-42°C",
      winter: "18-32°C",
      general: "Warm to hot"
    },

    rainfallProfile: "Low to moderate",

    districts: [
      {
        id: "chennai",
        name: {
          en: "Chennai",
          hi: "चेन्नई",
          mr: "चेन्नई"
        }
      },
      {
        id: "coimbatore",
        name: {
          en: "Coimbatore",
          hi: "कोयंबटूर",
          mr: "कोयंबतूर"
        }
      },
      {
        id: "madurai",
        name: {
          en: "Madurai",
          hi: "मदुरै",
          mr: "मदुराई"
        }
      },
      {
        id: "salem",
        name: {
          en: "Salem",
          hi: "सेलम",
          mr: "सेलम"
        }
      }
    ]
  },

  {
    id: "andhra_pradesh",

    name: {
      en: "Andhra Pradesh",
      hi: "आंध्र प्रदेश",
      mr: "आंध्र प्रदेश"
    },

    type: "State",

    climate: "Tropical",

    temperatureProfile: {
      summer: "30-45°C",
      winter: "18-32°C",
      general: "Hot and humid"
    },

    rainfallProfile: "Low to moderate",

    districts: [
      {
        id: "guntur",
        name: {
          en: "Guntur",
          hi: "गुंटूर",
          mr: "गुंटूर"
        }
      },
      {
        id: "krishna",
        name: {
          en: "Krishna",
          hi: "कृष्णा",
          mr: "कृष्णा"
        }
      },
      {
        id: "tirupati",
        name: {
          en: "Tirupati",
          hi: "तिरुपति",
          mr: "तिरुपती"
        }
      }
    ]
  },

  {
    id: "telangana",

    name: {
      en: "Telangana",
      hi: "तेलंगाना",
      mr: "तेलंगणा"
    },

    type: "State",

    climate: "Tropical Semi-arid",

    temperatureProfile: {
      summer: "30-45°C",
      winter: "15-30°C",
      general: "Hot summers"
    },

    rainfallProfile: "Moderate",

    districts: [
      {
        id: "hyderabad",
        name: {
          en: "Hyderabad",
          hi: "हैदराबाद",
          mr: "हैदराबाद"
        }
      },
      {
        id: "warangal",
        name: {
          en: "Warangal",
          hi: "वारंगल",
          mr: "वारंगल"
        }
      },
      {
        id: "nizamabad",
        name: {
          en: "Nizamabad",
          hi: "निजामाबाद",
          mr: "निजामाबाद"
        }
      }
    ]
  },

  // =====================================================
  // EAST INDIA
  // =====================================================

  {
    id: "bihar",

    name: {
      en: "Bihar",
      hi: "बिहार",
      mr: "बिहार"
    },

    type: "State",

    climate: "Subtropical",

    temperatureProfile: {
      summer: "30-42°C",
      winter: "8-25°C",
      general: "Hot summers, cool winters"
    },

    rainfallProfile: "Moderate to high",

    districts: [
      {
        id: "patna",
        name: {
          en: "Patna",
          hi: "पटना",
          mr: "पाटणा"
        }
      },
      {
        id: "gaya",
        name: {
          en: "Gaya",
          hi: "गया",
          mr: "गया"
        }
      },
      {
        id: "muzaffarpur",
        name: {
          en: "Muzaffarpur",
          hi: "मुजफ्फरपुर",
          mr: "मुजफ्फरपूर"
        }
      }
    ]
  },

  {
    id: "jharkhand",

    name: {
      en: "Jharkhand",
      hi: "झारखंड",
      mr: "झारखंड"
    },

    type: "State",

    climate: "Tropical Sub-humid",

    temperatureProfile: {
      summer: "28-42°C",
      winter: "8-25°C",
      general: "Warm with seasonal variation"
    },

    rainfallProfile: "Moderate to high",

    districts: [
      {
        id: "ranchi",
        name: {
          en: "Ranchi",
          hi: "रांची",
          mr: "रांची"
        }
      },
      {
        id: "jamshedpur",
        name: {
          en: "Jamshedpur",
          hi: "जमशेदपुर",
          mr: "जमशेदपूर"
        }
      }
    ]
  },

  {
    id: "odisha",

    name: {
      en: "Odisha",
      hi: "ओडिशा",
      mr: "ओडिशा"
    },

    type: "State",

    climate: "Tropical Humid",

    temperatureProfile: {
      summer: "30-42°C",
      winter: "15-30°C",
      general: "Warm and humid"
    },

    rainfallProfile: "High",

    districts: [
      {
        id: "bhubaneswar",
        name: {
          en: "Bhubaneswar",
          hi: "भुवनेश्वर",
          mr: "भुवनेश्वर"
        }
      },
      {
        id: "cuttack",
        name: {
          en: "Cuttack",
          hi: "कटक",
          mr: "कटक"
        }
      }
    ]
  },

  {
    id: "west_bengal",

    name: {
      en: "West Bengal",
      hi: "पश्चिम बंगाल",
      mr: "पश्चिम बंगाल"
    },

    type: "State",

    climate: "Tropical / Subtropical Humid",

    temperatureProfile: {
      summer: "28-40°C",
      winter: "10-28°C",
      general: "Warm and humid"
    },

    rainfallProfile: "Moderate to very high",

    districts: [
      {
        id: "kolkata",
        name: {
          en: "Kolkata",
          hi: "कोलकाता",
          mr: "कोलकाता"
        }
      },
      {
        id: "darjeeling",
        name: {
          en: "Darjeeling",
          hi: "दार्जिलिंग",
          mr: "दार्जिलिंग"
        }
      },
      {
        id: "malda",
        name: {
          en: "Malda",
          hi: "मालदा",
          mr: "मालदा"
        }
      }
    ]
  },

  // =====================================================
  // NORTH EAST INDIA
  // =====================================================

  {
    id: "assam",

    name: {
      en: "Assam",
      hi: "असम",
      mr: "आसाम"
    },

    type: "State",

    climate: "Humid Subtropical / Tropical",

    temperatureProfile: {
      summer: "25-35°C",
      winter: "10-25°C",
      general: "Warm and humid"
    },

    rainfallProfile: "Very high",

    districts: [
      {
        id: "guwahati",
        name: {
          en: "Guwahati",
          hi: "गुवाहाटी",
          mr: "गुवाहाटी"
        }
      },
      {
        id: "jorhat",
        name: {
          en: "Jorhat",
          hi: "जोरहाट",
          mr: "जोरहाट"
        }
      },
      {
        id: "dibrugarh",
        name: {
          en: "Dibrugarh",
          hi: "डिब्रूगढ़",
          mr: "डिब्रूगड"
        }
      }
    ]
  },

  {
    id: "sikkim",

    name: {
      en: "Sikkim",
      hi: "सिक्किम",
      mr: "सिक्कीम"
    },

    type: "State",

    climate: "Mountain / Temperate",

    temperatureProfile: {
      summer: "15-28°C",
      winter: "2-20°C",
      general: "Cool"
    },

    rainfallProfile: "High",

    districts: [
      {
        id: "gangtok",
        name: {
          en: "Gangtok",
          hi: "गंगटोक",
          mr: "गंगटोक"
        }
      }
    ]
  },

  {
    id: "meghalaya",

    name: {
      en: "Meghalaya",
      hi: "मेघालय",
      mr: "मेघालय"
    },

    type: "State",

    climate: "Humid Subtropical",

    temperatureProfile: {
      summer: "20-30°C",
      winter: "5-22°C",
      general: "Cool and humid"
    },

    rainfallProfile: "Very high",

    districts: [
      {
        id: "shillong",
        name: {
          en: "Shillong",
          hi: "शिलांग",
          mr: "शिलाँग"
        }
      }
    ]
  },

  {
    id: "tripura",

    name: {
      en: "Tripura",
      hi: "त्रिपुरा",
      mr: "त्रिपुरा"
    },

    type: "State",

    climate: "Tropical Humid",

    temperatureProfile: {
      summer: "25-35°C",
      winter: "12-28°C",
      general: "Warm and humid"
    },

    rainfallProfile: "High",

    districts: [
      {
        id: "agartala",
        name: {
          en: "Agartala",
          hi: "अगरतला",
          mr: "अगरतळा"
        }
      }
    ]
  },

  {
    id: "nagaland",

    name: {
      en: "Nagaland",
      hi: "नागालैंड",
      mr: "नागालँड"
    },

    type: "State",

    climate: "Mountain / Humid",

    temperatureProfile: {
      summer: "20-32°C",
      winter: "5-22°C",
      general: "Cool to moderate"
    },

    rainfallProfile: "High",

    districts: [
      {
        id: "kohima",
        name: {
          en: "Kohima",
          hi: "कोहिमा",
          mr: "कोहिमा"
        }
      },
      {
        id: "dimapur",
        name: {
          en: "Dimapur",
          hi: "दीमापुर",
          mr: "दिमापूर"
        }
      }
    ]
  },

  {
    id: "manipur",

    name: {
      en: "Manipur",
      hi: "मणिपुर",
      mr: "मणिपूर"
    },

    type: "State",

    climate: "Mountain / Subtropical",

    temperatureProfile: {
      summer: "20-32°C",
      winter: "5-22°C",
      general: "Moderate"
    },

    rainfallProfile: "High",

    districts: [
      {
        id: "imphal",
        name: {
          en: "Imphal",
          hi: "इम्फाल",
          mr: "इम्फाळ"
        }
      }
    ]
  },

  {
    id: "mizoram",

    name: {
      en: "Mizoram",
      hi: "मिजोरम",
      mr: "मिझोरम"
    },

    type: "State",

    climate: "Tropical Humid / Mountain",

    temperatureProfile: {
      summer: "20-32°C",
      winter: "10-25°C",
      general: "Cool and humid"
    },

    rainfallProfile: "High",

    districts: [
      {
        id: "aizawl",
        name: {
          en: "Aizawl",
          hi: "आइजोल",
          mr: "आयझॉल"
        }
      }
    ]
  },

  {
    id: "arunachal_pradesh",

    name: {
      en: "Arunachal Pradesh",
      hi: "अरुणाचल प्रदेश",
      mr: "अरुणाचल प्रदेश"
    },

    type: "State",

    climate: "Mountain / Humid",

    temperatureProfile: {
      summer: "15-32°C",
      winter: "0-22°C",
      general: "Cool to cold"
    },

    rainfallProfile: "Very high",

    districts: [
      {
        id: "itanagar",
        name: {
          en: "Itanagar",
          hi: "ईटानगर",
          mr: "इटानगर"
        }
      }
    ]
  },

  // =====================================================
  // UNION TERRITORIES
  // =====================================================

  {
    id: "ladakh",

    name: {
      en: "Ladakh",
      hi: "लद्दाख",
      mr: "लडाख"
    },

    type: "Union Territory",

    climate: "Cold Desert",

    temperatureProfile: {
      summer: "5-30°C",
      winter: "-25-5°C",
      general: "Very cold and dry"
    },

    rainfallProfile: "Very low",

    districts: [
      {
        id: "leh",
        name: {
          en: "Leh",
          hi: "लेह",
          mr: "लेह"
        }
      },
      {
        id: "kargil",
        name: {
          en: "Kargil",
          hi: "कारगिल",
          mr: "कारगिल"
        }
      }
    ]
  },

  {
    id: "chandigarh",

    name: {
      en: "Chandigarh",
      hi: "चंडीगढ़",
      mr: "चंदीगड"
    },

    type: "Union Territory",

    climate: "Subtropical",

    temperatureProfile: {
      summer: "30-45°C",
      winter: "5-25°C",
      general: "Hot summers, cool winters"
    },

    rainfallProfile: "Moderate",

    districts: [
      {
        id: "chandigarh",
        name: {
          en: "Chandigarh",
          hi: "चंडीगढ़",
          mr: "चंदीगड"
        }
      }
    ]
  },

  {
    id: "puducherry",

    name: {
      en: "Puducherry",
      hi: "पुडुचेरी",
      mr: "पुडुचेरी"
    },

    type: "Union Territory",

    climate: "Tropical Coastal",

    temperatureProfile: {
      summer: "28-40°C",
      winter: "20-32°C",
      general: "Warm and humid"
    },

    rainfallProfile: "Moderate",

    districts: [
      {
        id: "puducherry",
        name: {
          en: "Puducherry",
          hi: "पुडुचेरी",
          mr: "पुडुचेरी"
        }
      }
    ]
  },

  {
    id: "andaman_nicobar",

    name: {
      en: "Andaman and Nicobar Islands",
      hi: "अंडमान और निकोबार द्वीपसमूह",
      mr: "अंदमान आणि निकोबार बेटे"
    },

    type: "Union Territory",

    climate: "Tropical Island",

    temperatureProfile: {
      summer: "25-35°C",
      winter: "20-32°C",
      general: "Warm and humid"
    },

    rainfallProfile: "Very high",

    districts: [
      {
        id: "port_blair",
        name: {
          en: "Port Blair",
          hi: "पोर्ट ब्लेयर",
          mr: "पोर्ट ब्लेअर"
        }
      }
    ]
  },

  {
    id: "lakshadweep",

    name: {
      en: "Lakshadweep",
      hi: "लक्षद्वीप",
      mr: "लक्षद्वीप"
    },

    type: "Union Territory",

    climate: "Tropical Island",

    temperatureProfile: {
      summer: "27-34°C",
      winter: "24-31°C",
      general: "Warm and humid"
    },

    rainfallProfile: "High",

    districts: [
      {
        id: "kavaratti",
        name: {
          en: "Kavaratti",
          hi: "कवरत्ती",
          mr: "कवरत्ती"
        }
      }
    ]
  }

];


/*
=========================================================
HELPER FUNCTIONS
=========================================================
*/


export function getRegionById(id) {

  return regions.find(
    (region) => region.id === id
  );

}


export function getRegionName(
  id,
  language = "en"
) {

  const region = getRegionById(id);

  if (!region) {
    return id;
  }

  return (
    region.name[language] ||
    region.name.en
  );

}


export function getDistrictById(
  stateId,
  districtId
) {

  const region =
    getRegionById(stateId);

  if (!region) {
    return null;
  }

  return region.districts.find(
    (district) =>
      district.id === districtId
  );

}


export function getDistrictName(
  stateId,
  districtId,
  language = "en"
) {

  const district =
    getDistrictById(
      stateId,
      districtId
    );

  if (!district) {
    return districtId;
  }

  return (
    district.name[language] ||
    district.name.en
  );

}


export function getRegionsByType(
  type
) {

  return regions.filter(
    (region) =>
      region.type === type
  );

}


export function getRegionClimate(
  stateId
) {

  const region =
    getRegionById(stateId);

  if (!region) {
    return null;
  }

  return {
    climate: region.climate,
    temperature:
      region.temperatureProfile,
    rainfall:
      region.rainfallProfile
  };

}