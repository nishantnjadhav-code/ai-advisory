/* =========================================================
   AgriSense
   ADVANCED ADVISORY RULE DATABASE
   30 DETAILED CROP × STAGE × QUESTION COMBINATIONS
   WITH ENGLISH, MARATHI AND HINDI SUPPORT

   Compatible with:
   getAdvisoryRule({
     crop,
     stage,
     state,
     district,
     question,
     language // 'en', 'mr', 'hi'
   })

   Rule priority is handled by advisoryEngine.js
========================================================= */

export const advisoryRules = [

  /* =======================================================
     1. TOMATO — FLOWERING — PEST
  ======================================================= */

  {
    id: "tomato_flowering_pest",
    crop: "tomato",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "pest_monitoring",
    matchScore: 95,
    source: "Tomato + Flowering + Pest monitoring",
    language: "en",

    sections: {
      whatToDo: [
        "Inspect young leaves, tender shoots and flower clusters regularly.",
        "Check the underside of leaves for small insects, eggs or feeding injury.",
        "Remove severely damaged plant material where practical.",
        "Keep the field and surrounding area reasonably clean.",
        "Use integrated pest-management practices before considering chemical control."
      ],

      whenToDo:
        "Scout at least twice a week during flowering and increase monitoring when pest activity or favorable pest weather is observed.",

      monitor: [
        "Leaf curling or distortion.",
        "Discoloration of young leaves.",
        "Insects on tender shoots.",
        "Flower damage.",
        "Sticky honeydew.",
        "Webbing or unusual feeding marks.",
        "Increasing flower drop or poor fruit set."
      ],

      fertilizer: [
        "Maintain balanced nutrition during flowering.",
        "Avoid excessive nitrogen because excessive vegetative growth can interfere with reproductive growth.",
        "Use soil-test information where available."
      ],

      irrigation: [
        "Maintain relatively uniform soil moisture.",
        "Avoid severe moisture stress during flowering.",
        "Avoid prolonged waterlogging."
      ],

      pestCare: [
        "Identify the pest before selecting a control measure.",
        "Prefer integrated pest management and monitoring.",
        "Use only locally approved crop-protection products when treatment is justified."
      ],

      soilCare: [
        "Maintain good drainage.",
        "Avoid prolonged standing water around the root zone."
      ],

      weatherCare: [
        "Increase scouting during hot, dry weather or sudden weather changes.",
        "Adjust irrigation after effective rainfall."
      ],

      caution:
        "Do not apply an insecticide only because insects or symptoms are seen. Confirm the pest and follow the locally approved label and agricultural recommendation."
    }
  },

  {
    id: "tomato_flowering_pest_mr",
    crop: "tomato",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "pest_monitoring",
    matchScore: 95,
    source: "Tomato + Flowering + Pest monitoring",
    language: "mr",

    sections: {
      whatToDo: [
        "तरुण पाने, कोवळी कोंब आणि फुलांच्या गुच्छांची नियमितपणे तपासणी करा.",
        "पानांच्या खालील बाजूस लहान किडी, अंडी किंवा खाद्याच्या जखमा तपासा.",
        "गंभीरपणे नुकसान झालेला वनस्पतीचा भाग शक्य असेल तेथे काढून टाका.",
        "शेत आणि आजूबाजूचा परिसर योग्य प्रकारे स्वच्छ ठेवा.",
        "रासायनिक नियंत्रणाचा विचार करण्यापूर्वी एकात्मिक कीड व्यवस्थापन पद्धती वापरा."
      ],

      whenToDo:
        "फुलोऱ्याच्या काळात आठवड्यातून किमान दोनदा पाहणी करा आणि कीड क्रियाकलाप किंवा अनुकूल हवामान दिसल्यास पाहणी वाढवा.",

      monitor: [
        "पानांची वाकडी होणे किंवा विकृत होणे.",
        "तरुण पानांचा रंग बदलणे.",
        "कोवळ्या कोंबांवर किडी.",
        "फुलांचे नुकसान.",
        "चिकट मधुस्राव.",
        "जाळे किंवा असामान्य खाद्याच्या खुणा.",
        "फुलांची वाढती गळती किंवा खराब फळधारणा."
      ],

      fertilizer: [
        "फुलोऱ्याच्या काळात संतुलित पोषण राखा.",
        "अत्यधिक नत्र टाळा कारण अत्यधिक वाढीमुळे प्रजनन वाढीमध्ये अडथळा येऊ शकतो.",
        "उपलब्ध असेल तेथे मृदा चाचणी माहिती वापरा."
      ],

      irrigation: [
        "तुलनेने एकसमान मृदा आर्द्रता राखा.",
        "फुलोऱ्याच्या काळात तीव्र ओलावा ताण टाळा.",
        "दीर्घकाळ पाणी साचणे टाळा."
      ],

      pestCare: [
        "नियंत्रण उपाय निवडण्यापूर्वी कीड ओळखा.",
        "एकात्मिक कीड व्यवस्थापन आणि पाहणीला प्राधान्य द्या.",
        "उपचार योग्य असेल तेव्हाच स्थानिक मान्यताप्राप्त पीक संरक्षण उत्पादने वापरा."
      ],

      soilCare: [
        "उत्तम निचरा राखा.",
        "मुळांच्या क्षेत्राभोवती दीर्घकाळ पाणी साचणे टाळा."
      ],

      weatherCare: [
        "उष्ण, कोरड्या हवामानात किंवा अचानक हवामान बदलाच्या वेळी पाहणी वाढवा.",
        "प्रभावी पाऊस झाल्यानंतर सिंचन समायोजित करा."
      ],

      caution:
        "केवळ किडी किंवा लक्षणे दिसली म्हणून कीटकनाशक लावू नका. कीड पुष्टी करा आणि स्थानिक मान्यताप्राप्त लेबल आणि कृषी शिफारसीचे अनुसरण करा."
    }
  },

  {
    id: "tomato_flowering_pest_hi",
    crop: "tomato",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "pest_monitoring",
    matchScore: 95,
    source: "Tomato + Flowering + Pest monitoring",
    language: "hi",

    sections: {
      whatToDo: [
        "युवा पत्तियों, कोमल टहनियों और फूलों के गुच्छों का नियमित निरीक्षण करें।",
        "पत्तियों के नीचे की तरफ छोटे कीड़े, अंडे या भोजन के निशान की जाँच करें।",
        "गंभीर रूप से क्षतिग्रस्त पौधे सामग्री को व्यावहारिक रूप से हटा दें।",
        "खेत और आसपास के क्षेत्र को उचित रूप से साफ रखें।",
        "रासायनिक नियंत्रण पर विचार करने से पहले एकीकृत कीट प्रबंधन पद्धतियों का उपयोग करें।"
      ],

      whenToDo:
        "फूल आने के दौरान सप्ताह में कम से कम दो बार निगरानी करें और कीट गतिविधि या अनुकूल मौसम दिखने पर निगरानी बढ़ाएँ।",

      monitor: [
        "पत्तियों का मुड़ना या विकृत होना।",
        "युवा पत्तियों का रंग बदलना।",
        "कोमल टहनियों पर कीड़े।",
        "फूलों की क्षति।",
        "चिपचिपा हनीड्यू।",
        "जाली या असामान्य भोजन के निशान।",
        "फूलों का बढ़ता गिरना या खराब फल सेट।"
      ],

      fertilizer: [
        "फूल आने के दौरान संतुलित पोषण बनाए रखें।",
        "अत्यधिक नाइट्रोजन से बचें क्योंकि अत्यधिक वानस्पतिक वृद्धि प्रजनन वृद्धि में बाधा डाल सकती है।",
        "उपलब्ध होने पर मृदा परीक्षण जानकारी का उपयोग करें।"
      ],

      irrigation: [
        "अपेक्षाकृत समान मृदा नमी बनाए रखें।",
        "फूल आने के दौरान गंभीर नमी तनाव से बचें।",
        "लंबे समय तक जल जमाव से बचें।"
      ],

      pestCare: [
        "नियंत्रण उपाय चुनने से पहले कीट की पहचान करें।",
        "एकीकृत कीट प्रबंधन और निगरानी को प्राथमिकता दें।",
        "जब उपचार उचित हो तभी स्थानीय रूप से अनुमोदित फसल सुरक्षा उत्पादों का उपयोग करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।",
        "जड़ क्षेत्र के आसपास लंबे समय तक पानी जमा होने से बचें।"
      ],

      weatherCare: [
        "गर्म, शुष्क मौसम या अचानक मौसम परिवर्तन के दौरान निगरानी बढ़ाएँ।",
        "प्रभावी वर्षा के बाद सिंचाई समायोजित करें।"
      ],

      caution:
        "केवल कीड़े या लक्षण दिखने पर कीटनाशक न लगाएं। कीट की पुष्टि करें और स्थानीय रूप से अनुमोदित लेबल और कृषि अनुशंसा का पालन करें।"
    }
  },


  /* =======================================================
     2. TOMATO — FLOWERING — IRRIGATION
  ======================================================= */

  {
    id: "tomato_flowering_irrigation",
    crop: "tomato",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 95,
    source: "Tomato + Flowering + Irrigation",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain uniform moisture in the active root zone.",
        "Check soil moisture before irrigation instead of following a fixed schedule blindly.",
        "Avoid severe drying during flowering.",
        "Avoid prolonged waterlogging.",
        "Use drip or another efficient method where available."
      ],

      whenToDo:
        "Check soil moisture regularly and irrigate when the active root zone begins to dry, considering rainfall, soil type and irrigation method.",

      monitor: [
        "Soil moisture.",
        "Leaf wilting.",
        "Flower drop.",
        "Uneven plant growth.",
        "Standing water.",
        "Root-zone condition."
      ],

      fertilizer: [
        "Maintain balanced nutrition.",
        "Avoid applying fertilizer to severely dry or waterlogged soil.",
        "Use soil-test information where available."
      ],

      irrigation: [
        "Maintain relatively uniform soil moisture.",
        "Avoid large wet-dry fluctuations.",
        "Reduce unnecessary irrigation after effective rainfall."
      ],

      pestCare: [
        "Continue regular scouting of flowers and tender growth."
      ],

      soilCare: [
        "Maintain good drainage.",
        "Keep the active root zone aerated."
      ],

      weatherCare: [
        "Increase attention during hot and dry periods.",
        "Reduce irrigation after significant rainfall."
      ],

      caution:
        "Actual irrigation frequency depends on soil type, weather, crop density, rainfall and irrigation system."
    }
  },

  {
    id: "tomato_flowering_irrigation_mr",
    crop: "tomato",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 95,
    source: "Tomato + Flowering + Irrigation",
    language: "mr",

    sections: {
      whatToDo: [
        "सक्रिय मूळ क्षेत्रात एकसमान आर्द्रता राखा.",
        "आंधळेपणाने निश्चित वेळापत्रकाचे अनुसरण करण्याऐवजी सिंचनापूर्वी मृदा आर्द्रता तपासा.",
        "फुलोऱ्याच्या काळात तीव्र कोरडेपणा टाळा.",
        "दीर्घकाळ पाणी साचणे टाळा.",
        "उपलब्ध असेल तेथे ठिबक किंवा अन्य कार्यक्षम पद्धत वापरा."
      ],

      whenToDo:
        "मृदा आर्द्रता नियमितपणे तपासा आणि सक्रिय मूळ क्षेत्र कोरडे होऊ लागल्यावर सिंचन करा, पाऊस, मृदा प्रकार आणि सिंचन पद्धतीचा विचार करून.",

      monitor: [
        "मृदा आर्द्रता.",
        "पानांचे कोमेजणे.",
        "फुलांची गळती.",
        "असमान वनस्पती वाढ.",
        "साचलेले पाणी.",
        "मूळ क्षेत्राची स्थिती."
      ],

      fertilizer: [
        "संतुलित पोषण राखा.",
        "अत्यंत कोरड्या किंवा पाणी साचलेल्या मृदेवर खत देणे टाळा.",
        "उपलब्ध असेल तेथे मृदा चाचणी माहिती वापरा."
      ],

      irrigation: [
        "तुलनेने एकसमान मृदा आर्द्रता राखा.",
        "मोठ्या ओल्या-कोरड्या चढउतार टाळा.",
        "प्रभावी पाऊस झाल्यानंतर अनावश्यक सिंचन कमी करा."
      ],

      pestCare: [
        "फुले आणि कोवळी वाढ यांची नियमित पाहणी सुरू ठेवा."
      ],

      soilCare: [
        "उत्तम निचरा राखा.",
        "सक्रिय मूळ क्षेत्र हवेशीर ठेवा."
      ],

      weatherCare: [
        "उष्ण आणि कोरड्या कालावधीत अधिक लक्ष द्या.",
        "महत्त्वपूर्ण पाऊस झाल्यानंतर सिंचन कमी करा."
      ],

      caution:
        "वास्तविक सिंचन वारंवारता मृदा प्रकार, हवामान, पीक घनता, पाऊस आणि सिंचन प्रणालीवर अवलंबून असते."
    }
  },

  {
    id: "tomato_flowering_irrigation_hi",
    crop: "tomato",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 95,
    source: "Tomato + Flowering + Irrigation",
    language: "hi",

    sections: {
      whatToDo: [
        "सक्रिय जड़ क्षेत्र में समान नमी बनाए रखें।",
        "आँख बंद करके निश्चित कार्यक्रम का पालन करने के बजाय सिंचाई से पहले मृदा नमी की जाँच करें।",
        "फूल आने के दौरान गंभीर सूखने से बचें।",
        "लंबे समय तक जल जमाव से बचें।",
        "उपलब्ध होने पर ड्रिप या अन्य कुशल विधि का उपयोग करें।"
      ],

      whenToDo:
        "मृदा नमी की नियमित जाँच करें और सक्रिय जड़ क्षेत्र सूखने लगे तो सिंचाई करें, वर्षा, मृदा प्रकार और सिंचाई विधि पर विचार करके।",

      monitor: [
        "मृदा नमी।",
        "पत्तियों का मुरझाना।",
        "फूलों का गिरना।",
        "असमान पौधे की वृद्धि।",
        "जमा पानी।",
        "जड़ क्षेत्र की स्थिति।"
      ],

      fertilizer: [
        "संतुलित पोषण बनाए रखें।",
        "अत्यंत सूखी या जल भरी मृदा पर उर्वरक लगाने से बचें।",
        "उपलब्ध होने पर मृदा परीक्षण जानकारी का उपयोग करें।"
      ],

      irrigation: [
        "अपेक्षाकृत समान मृदा नमी बनाए रखें।",
        "बड़े गीले-सूखे उतार-चढ़ाव से बचें।",
        "प्रभावी वर्षा के बाद अनावश्यक सिंचाई कम करें।"
      ],

      pestCare: [
        "फूलों और कोमल विकास की नियमित निगरानी जारी रखें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।",
        "सक्रिय जड़ क्षेत्र को हवादार रखें।"
      ],

      weatherCare: [
        "गर्म और शुष्क अवधि के दौरान अधिक ध्यान दें।",
        "महत्वपूर्ण वर्षा के बाद सिंचाई कम करें।"
      ],

      caution:
        "वास्तविक सिंचाई आवृत्ति मृदा प्रकार, मौसम, फसल घनत्व, वर्षा और सिंचाई प्रणाली पर निर्भर करती है।"
    }
  },


  /* =======================================================
     3. TOMATO — FLOWERING — FERTILIZER
  ======================================================= */

  {
    id: "tomato_flowering_fertilizer",
    crop: "tomato",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 95,
    source: "Tomato + Flowering + Nutrient management",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain balanced nutrition during flowering.",
        "Use soil-test information wherever available.",
        "Prefer split nutrient application when recommended.",
        "Avoid excessive nitrogen during reproductive growth.",
        "Check crop vigor before adding any extra fertilizer."
      ],

      whenToDo:
        "Apply the scheduled nutrient dose according to the tomato production system, soil condition and local recommendation.",

      monitor: [
        "Leaf colour.",
        "Flower development.",
        "Plant vigor.",
        "Excessive vegetative growth.",
        "Poor flower formation.",
        "Symptoms of nutrient deficiency."
      ],

      fertilizer: [
        "ICAR field demonstrations have reported tomato nutrient schedules that include NPK 150 kg/ha with FYM 500 q/ha at planting in specific production contexts.",
        "For protected tomato production, ICAR has reported a standard nutrient schedule of N:P:K 120:80:60 kg/ha.",
        "Urea, DAP or SSP and MOP/SOP may be nutrient sources, but product quantities must be calculated from the required nutrient dose.",
        "Do not repeat a complete fertilizer dose simply because the crop is flowering.",
        "Adjust the program according to soil test, variety and cultivation system."
      ],

      irrigation: [
        "Maintain adequate soil moisture for nutrient uptake.",
        "Avoid fertilizer application during severe moisture stress."
      ],

      pestCare: [
        "Continue monitoring flowers and tender shoots."
      ],

      soilCare: [
        "Use soil testing to guide nutrient corrections.",
        "Maintain good drainage."
      ],

      weatherCare: [
        "Adjust nutrient and irrigation operations after heavy rainfall."
      ],

      caution:
        "The cited nutrient values are production-system-specific and must not be treated as a universal fertilizer dose for every tomato field."
    }
  },

  {
    id: "tomato_flowering_fertilizer_mr",
    crop: "tomato",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 95,
    source: "Tomato + Flowering + Nutrient management",
    language: "mr",

    sections: {
      whatToDo: [
        "फुलोऱ्याच्या काळात संतुलित पोषण राखा.",
        "उपलब्ध असेल तेथे मृदा चाचणी माहिती वापरा.",
        "शिफारस केल्यावर विभाजित पोषक द्रव्य वापरास प्राधान्य द्या.",
        "प्रजनन वाढीच्या काळात अत्यधिक नत्र टाळा.",
        "कोणतेही अतिरिक्त खत घालण्यापूर्वी पिकाची जोम तपासा."
      ],

      whenToDo:
        "टोमॅटो उत्पादन प्रणाली, मृदा स्थिती आणि स्थानिक शिफारसीनुसार निश्चित पोषक द्रव्य मात्रा लावा.",

      monitor: [
        "पानांचा रंग.",
        "फुलांचा विकास.",
        "वनस्पतींचा जोम.",
        "अत्यधिक वाढीव वाढ.",
        "खराब फुलांची निर्मिती.",
        "पोषक तत्वांच्या कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "आयसीएआर क्षेत्रीय प्रात्यक्षिकांनी टोमॅटो पोषक द्रव्य वेळापत्रकांची नोंद केली आहे ज्यात विशिष्ट उत्पादन संदर्भात लागवडीच्या वेळी 500 क्विंटल/हेक्टर शेणखतासह 150 किलो/हेक्टर NPK समाविष्ट आहे.",
        "संरक्षित टोमॅटो उत्पादनासाठी, ICAR ने N:P:K 120:80:60 kg/ha चे मानक पोषक द्रव्य वेळापत्रक नोंदवले आहे.",
        "युरिया, DAP किंवा SSP आणि MOP/SOP हे पोषक स्रोत असू शकतात, परंतु उत्पादनाची मात्रा आवश्यक पोषक द्रव्य मात्रेवरून मोजली पाहिजे.",
        "फक्त पीक फुलत आहे म्हणून संपूर्ण खताची मात्रा पुन्हा लावू नका.",
        "मृदा चाचणी, वाण आणि लागवड पद्धतीनुसार कार्यक्रम समायोजित करा."
      ],

      irrigation: [
        "पोषक द्रव्ये शोषण्यासाठी पुरेशी मृदा आर्द्रता राखा.",
        "तीव्र ओलावा ताणाच्या वेळी खत वापर टाळा."
      ],

      pestCare: [
        "फुले आणि कोवळ्या कोंबांचे निरीक्षण सुरू ठेवा."
      ],

      soilCare: [
        "पोषक द्रव्य सुधारणांसाठी मृदा चाचणी वापरा.",
        "उत्तम निचरा राखा."
      ],

      weatherCare: [
        "मुसळधार पावसानंतर पोषक आणि सिंचन कार्ये समायोजित करा."
      ],

      caution:
        "उद्धृत पोषक मूल्ये उत्पादन-प्रणाली-विशिष्ट आहेत आणि प्रत्येक टोमॅटो शेतासाठी सार्वत्रिक खत मात्रा म्हणून वागवले जाऊ नये."
    }
  },

  {
    id: "tomato_flowering_fertilizer_hi",
    crop: "tomato",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 95,
    source: "Tomato + Flowering + Nutrient management",
    language: "hi",

    sections: {
      whatToDo: [
        "फूल आने के दौरान संतुलित पोषण बनाए रखें।",
        "उपलब्ध होने पर मृदा परीक्षण जानकारी का उपयोग करें।",
        "सिफारिश करने पर विभाजित पोषक तत्व अनुप्रयोग को प्राथमिकता दें।",
        "प्रजनन वृद्धि के दौरान अत्यधिक नाइट्रोजन से बचें।",
        "कोई अतिरिक्त उर्वरक डालने से पहले फसल की ताकत की जाँच करें।"
      ],

      whenToDo:
        "टमाटर उत्पादन प्रणाली, मृदा स्थिति और स्थानीय अनुशंसा के अनुसार निर्धारित पोषक तत्व मात्रा लागू करें।",

      monitor: [
        "पत्तियों का रंग।",
        "फूलों का विकास।",
        "पौधों की ताकत।",
        "अत्यधिक वानस्पतिक वृद्धि।",
        "खराब फूल गठन।",
        "पोषक तत्वों की कमी के लक्षण।"
      ],

      fertilizer: [
        "आईसीएआर क्षेत्रीय प्रदर्शनों ने टमाटर पोषक तत्व कार्यक्रमों की सूचना दी है जिसमें विशिष्ट उत्पादन संदर्भों में रोपण के समय 500 क्विंटल/हेक्टर FYM के साथ NPK 150 किग्रा/हेक्टर शामिल है।",
        "संरक्षित टमाटर उत्पादन के लिए, ICAR ने N:P:K 120:80:60 किग्रा/हेक्टर का मानक पोषक तत्व कार्यक्रम सूचित किया है।",
        "यूरिया, DAP या SSP और MOP/SOP पोषक स्रोत हो सकते हैं, लेकिन उत्पाद मात्रा की गणना आवश्यक पोषक तत्व मात्रा से की जानी चाहिए।",
        "केवल फसल में फूल आ रहे हैं, इसलिए उर्वरक की पूरी मात्रा को दोहराएं नहीं।",
        "मृदा परीक्षण, किस्म और खेती प्रणाली के अनुसार कार्यक्रम को समायोजित करें।"
      ],

      irrigation: [
        "पोषक तत्वों के अवशोषण के लिए पर्याप्त मृदा नमी बनाए रखें।",
        "गंभीर नमी तनाव के दौरान उर्वरक आवेदन से बचें।"
      ],

      pestCare: [
        "फूलों और कोमल टहनियों की निगरानी जारी रखें।"
      ],

      soilCare: [
        "पोषक तत्व सुधारों के लिए मृदा परीक्षण का उपयोग करें।",
        "अच्छी जल निकासी बनाए रखें।"
      ],

      weatherCare: [
        "भारी वर्षा के बाद पोषक तत्व और सिंचाई संचालन को समायोजित करें।"
      ],

      caution:
        "उद्धृत पोषक मूल्य उत्पादन-प्रणाली-विशिष्ट हैं और प्रत्येक टमाटर के खेत के लिए सार्वभौमिक उर्वरक मात्रा के रूप में नहीं माना जाना चाहिए।"
    }
  },


  /* =======================================================
     4. TOMATO — FRUITING — FERTILIZER
  ======================================================= */

  {
    id: "tomato_fruiting_fertilizer",
    crop: "tomato",
    stage: "fruiting",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 95,
    source: "Tomato + Fruiting + Nutrient management",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain balanced nutrition during fruit development.",
        "Use soil-test information before increasing fertilizer.",
        "Prefer split nutrient application when recommended.",
        "Avoid excessive nitrogen during fruit development.",
        "Check crop moisture before nutrient application."
      ],

      whenToDo:
        "Apply nutrients according to the recommended tomato nutrient schedule and crop condition.",

      monitor: [
        "Fruit size.",
        "Fruit development.",
        "Leaf colour.",
        "Uneven fruit development.",
        "Excessive vegetative growth.",
        "Nutrient deficiency symptoms."
      ],

      fertilizer: [
        "ICAR tomato recommendations include crop-specific NPK programs rather than one universal dose.",
        "Use the recommended nitrogen schedule instead of repeatedly applying nitrogen during fruiting.",
        "Potassium management should be maintained according to soil test and production-system recommendation.",
        "Use fertigation or split application where the production system supports it.",
        "Calculate fertilizer product quantity from the nutrient requirement rather than guessing by product weight."
      ],

      irrigation: [
        "Maintain uniform moisture during fruit development.",
        "Avoid severe drying followed by excessive irrigation."
      ],

      pestCare: [
        "Monitor fruits, leaves and tender shoots regularly."
      ],

      soilCare: [
        "Maintain drainage.",
        "Use soil testing to guide nutrient corrections."
      ],

      weatherCare: [
        "Adjust irrigation after heavy rain and during prolonged hot weather."
      ],

      caution:
        "Exact fertilizer requirement depends on variety, soil fertility, cultivation system, crop load and previous fertilizer application."
    }
  },

  {
    id: "tomato_fruiting_fertilizer_mr",
    crop: "tomato",
    stage: "fruiting",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 95,
    source: "Tomato + Fruiting + Nutrient management",
    language: "mr",

    sections: {
      whatToDo: [
        "फळ विकासादरम्यान संतुलित पोषण राखा.",
        "खत वाढवण्यापूर्वी मृदा चाचणी माहिती वापरा.",
        "शिफारस केल्यावर विभाजित पोषक द्रव्य वापरास प्राधान्य द्या.",
        "फळ विकासादरम्यान अत्यधिक नत्र टाळा.",
        "पोषक द्रव्य वापरापूर्वी पिकाची आर्द्रता तपासा."
      ],

      whenToDo:
        "शिफारस केलेल्या टोमॅटो पोषक वेळापत्रक आणि पीक स्थितीनुसार पोषक द्रव्ये लावा.",

      monitor: [
        "फळांचा आकार.",
        "फळांचा विकास.",
        "पानांचा रंग.",
        "असमान फळ विकास.",
        "अत्यधिक वाढीव वाढ.",
        "पोषक तत्वांच्या कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "आयसीएआर टोमॅटो शिफारशींमध्ये एक सार्वत्रिक मात्राऐवजी पीक-विशिष्ट NPK कार्यक्रम समाविष्ट आहेत.",
        "फळधारणेदरम्यान वारंवार नत्र लावण्याऐवजी शिफारस केलेले नत्र वेळापत्रक वापरा.",
        "मृदा चाचणी आणि उत्पादन-प्रणाली शिफारसीनुसार पोटॅशियम व्यवस्थापन राखले पाहिजे.",
        "उत्पादन प्रणाली समर्थन करते तेथे फर्टिगेशन किंवा विभाजित वापर वापरा.",
        "उत्पादनाच्या वजनानुसार अंदाज लावण्याऐवजी पोषक आवश्यकतेनुसार खत उत्पादनाची मात्रा मोजा."
      ],

      irrigation: [
        "फळ विकासादरम्यान एकसमान आर्द्रता राखा.",
        "तीव्र कोरडेपणा आणि त्यानंतर अत्यधिक सिंचन टाळा."
      ],

      pestCare: [
        "फळे, पाने आणि कोवळ्या कोंबांचे नियमितपणे निरीक्षण करा."
      ],

      soilCare: [
        "निचरा राखा.",
        "पोषक द्रव्य सुधारणांसाठी मृदा चाचणी वापरा."
      ],

      weatherCare: [
        "मुसळधार पावसानंतर आणि दीर्घकाळ उष्ण हवामानात सिंचन समायोजित करा."
      ],

      caution:
        "खताची नेमकी आवश्यकता वाण, मृदा सुपीकता, लागवड पद्धती, पीक भार आणि मागील खत वापरावर अवलंबून असते."
    }
  },

  {
    id: "tomato_fruiting_fertilizer_hi",
    crop: "tomato",
    stage: "fruiting",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 95,
    source: "Tomato + Fruiting + Nutrient management",
    language: "hi",

    sections: {
      whatToDo: [
        "फल विकास के दौरान संतुलित पोषण बनाए रखें।",
        "उर्वरक बढ़ाने से पहले मृदा परीक्षण जानकारी का उपयोग करें।",
        "सिफारिश करने पर विभाजित पोषक तत्व अनुप्रयोग को प्राथमिकता दें।",
        "फल विकास के दौरान अत्यधिक नाइट्रोजन से बचें।",
        "पोषक तत्व आवेदन से पहले फसल की नमी की जाँच करें।"
      ],

      whenToDo:
        "अनुशंसित टमाटर पोषक तत्व कार्यक्रम और फसल की स्थिति के अनुसार पोषक तत्व लागू करें।",

      monitor: [
        "फलों का आकार।",
        "फलों का विकास।",
        "पत्तियों का रंग।",
        "असमान फल विकास।",
        "अत्यधिक वानस्पतिक वृद्धि।",
        "पोषक तत्वों की कमी के लक्षण।"
      ],

      fertilizer: [
        "आईसीएआर टमाटर सिफारिशों में एक सार्वभौमिक मात्रा के बजाय फसल-विशिष्ट NPK कार्यक्रम शामिल हैं।",
        "फलने के दौरान बार-बार नाइट्रोजन लगाने के बजाय अनुशंसित नाइट्रोजन कार्यक्रम का उपयोग करें।",
        "मृदा परीक्षण और उत्पादन-प्रणाली अनुशंसा के अनुसार पोटेशियम प्रबंधन बनाए रखा जाना चाहिए।",
        "जहाँ उत्पादन प्रणाली समर्थन करती है वहाँ फर्टिगेशन या विभाजित अनुप्रयोग का उपयोग करें।",
        "उत्पाद वजन से अनुमान लगाने के बजाय पोषक तत्व आवश्यकता से उर्वरक उत्पाद की मात्रा की गणना करें।"
      ],

      irrigation: [
        "फल विकास के दौरान समान नमी बनाए रखें।",
        "गंभीर सूखने के बाद अत्यधिक सिंचाई से बचें।"
      ],

      pestCare: [
        "फलों, पत्तियों और कोमल टहनियों की नियमित निगरानी करें।"
      ],

      soilCare: [
        "जल निकासी बनाए रखें।",
        "पोषक तत्व सुधारों के लिए मृदा परीक्षण का उपयोग करें।"
      ],

      weatherCare: [
        "भारी वर्षा के बाद और लंबे समय तक गर्म मौसम के दौरान सिंचाई समायोजित करें।"
      ],

      caution:
        "सटीक उर्वरक आवश्यकता किस्म, मृदा उर्वरता, खेती प्रणाली, फसल भार और पिछले उर्वरक आवेदन पर निर्भर करती है।"
    }
  },


  /* =======================================================
     5. TOMATO — FRUITING — PEST
  ======================================================= */

  {
    id: "tomato_fruiting_pest",
    crop: "tomato",
    stage: "fruiting",
    state: "*",
    district: "*",
    question: "pest_monitoring",
    matchScore: 95,
    source: "Tomato + Fruiting + Pest monitoring",
    language: "en",

    sections: {
      whatToDo: [
        "Inspect fruits, leaves and tender shoots regularly.",
        "Check fruits for holes, feeding injury and abnormal marks.",
        "Remove severely damaged plant material where practical.",
        "Maintain field sanitation.",
        "Use pest monitoring before deciding on treatment."
      ],

      whenToDo:
        "Scout at least twice a week and increase observation when pest activity increases.",

      monitor: [
        "Fruit holes.",
        "Feeding damage.",
        "Leaf curling.",
        "Insects on fruits and shoots.",
        "Fruit discoloration.",
        "Increasing fruit damage."
      ],

      fertilizer: [
        "Maintain balanced nutrition.",
        "Avoid excessive nitrogen."
      ],

      irrigation: [
        "Maintain uniform soil moisture.",
        "Avoid prolonged waterlogging."
      ],

      pestCare: [
        "Identify the pest before choosing a pesticide.",
        "Use integrated pest management.",
        "Follow the approved label and local recommendation."
      ],

      soilCare: [
        "Maintain good drainage.",
        "Remove severely affected plant debris where practical."
      ],

      weatherCare: [
        "Increase monitoring after weather conditions that favor pest buildup."
      ],

      caution:
        "Do not spray pesticide from a general visual suspicion. Confirm the pest and follow the locally approved recommendation."
    }
  },

  {
    id: "tomato_fruiting_pest_mr",
    crop: "tomato",
    stage: "fruiting",
    state: "*",
    district: "*",
    question: "pest_monitoring",
    matchScore: 95,
    source: "Tomato + Fruiting + Pest monitoring",
    language: "mr",

    sections: {
      whatToDo: [
        "फळे, पाने आणि कोवळ्या कोंबांची नियमितपणे तपासणी करा.",
        "फळांमधील छिद्रे, खाद्याच्या जखमा आणि असामान्य खुणा तपासा.",
        "गंभीरपणे नुकसान झालेला वनस्पतीचा भाग शक्य असेल तेथे काढून टाका.",
        "शेताची स्वच्छता राखा.",
        "उपचाराचा निर्णय घेण्यापूर्वी कीड निरीक्षण वापरा."
      ],

      whenToDo:
        "आठवड्यातून किमान दोनदा पाहणी करा आणि कीड क्रियाकलाप वाढल्यास निरीक्षण वाढवा.",

      monitor: [
        "फळांमधील छिद्रे.",
        "खाद्याचे नुकसान.",
        "पानांची वाकडी होणे.",
        "फळे आणि कोंबांवर किडी.",
        "फळांचा रंग बदलणे.",
        "फळांचे वाढते नुकसान."
      ],

      fertilizer: [
        "संतुलित पोषण राखा.",
        "अत्यधिक नत्र टाळा."
      ],

      irrigation: [
        "एकसमान मृदा आर्द्रता राखा.",
        "दीर्घकाळ पाणी साचणे टाळा."
      ],

      pestCare: [
        "कीटकनाशक निवडण्यापूर्वी कीड ओळखा.",
        "एकात्मिक कीड व्यवस्थापन वापरा.",
        "मान्यताप्राप्त लेबल आणि स्थानिक शिफारसीचे अनुसरण करा."
      ],

      soilCare: [
        "उत्तम निचरा राखा.",
        "गंभीरपणे प्रभावित वनस्पतींचा कचरा शक्य असेल तेथे काढून टाका."
      ],

      weatherCare: [
        "कीड वाढीस अनुकूल हवामान स्थितीनंतर निरीक्षण वाढवा."
      ],

      caution:
        "सामान्य दृश्य संशयावरून कीटकनाशक फवारू नका. कीड पुष्टी करा आणि स्थानिक मान्यताप्राप्त शिफारसीचे अनुसरण करा."
    }
  },

  {
    id: "tomato_fruiting_pest_hi",
    crop: "tomato",
    stage: "fruiting",
    state: "*",
    district: "*",
    question: "pest_monitoring",
    matchScore: 95,
    source: "Tomato + Fruiting + Pest monitoring",
    language: "hi",

    sections: {
      whatToDo: [
        "फलों, पत्तियों और कोमल टहनियों का नियमित निरीक्षण करें।",
        "फलों में छेद, भोजन के निशान और असामान्य चिह्नों की जाँच करें।",
        "गंभीर रूप से क्षतिग्रस्त पौधे सामग्री को व्यावहारिक रूप से हटा दें।",
        "खेत की सफाई बनाए रखें।",
        "उपचार का निर्णय लेने से पहले कीट निगरानी का उपयोग करें।"
      ],

      whenToDo:
        "सप्ताह में कम से कम दो बार निरीक्षण करें और कीट गतिविधि बढ़ने पर अवलोकन बढ़ाएँ।",

      monitor: [
        "फलों में छेद।",
        "भोजन की क्षति।",
        "पत्तियों का मुड़ना।",
        "फलों और टहनियों पर कीड़े।",
        "फलों का रंग बदलना।",
        "बढ़ती फल क्षति।"
      ],

      fertilizer: [
        "संतुलित पोषण बनाए रखें।",
        "अत्यधिक नाइट्रोजन से बचें।"
      ],

      irrigation: [
        "समान मृदा नमी बनाए रखें।",
        "लंबे समय तक जल जमाव से बचें।"
      ],

      pestCare: [
        "कीटनाशक चुनने से पहले कीट की पहचान करें।",
        "एकीकृत कीट प्रबंधन का उपयोग करें।",
        "अनुमोदित लेबल और स्थानीय अनुशंसा का पालन करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।",
        "गंभीर रूप से प्रभावित पौधे के मलबे को व्यावहारिक रूप से हटा दें।"
      ],

      weatherCare: [
        "कीट वृद्धि के अनुकूल मौसम की स्थिति के बाद निगरानी बढ़ाएँ।"
      ],

      caution:
        "सामान्य दृश्य संदेह से कीटनाशक का छिड़काव न करें। कीट की पुष्टि करें और स्थानीय रूप से अनुमोदित अनुशंसा का पालन करें।"
    }
  },


  /* =======================================================
     6. TOMATO — FRUIT DEVELOPMENT — FRUITING MONITORING
  ======================================================= */

  {
    id: "tomato_fruit_development_monitoring",
    crop: "tomato",
    stage: "fruit_development",
    state: "*",
    district: "*",
    question: "fruiting_monitoring",
    matchScore: 90,
    source: "Tomato + Fruit development + Fruit monitoring",
    language: "en",

    sections: {
      whatToDo: [
        "Observe developing fruits regularly.",
        "Maintain uniform moisture during fruit enlargement.",
        "Remove badly damaged fruits where practical.",
        "Maintain adequate canopy health.",
        "Avoid unnecessary stress during rapid fruit development."
      ],

      whenToDo:
        "Inspect fruit development at least twice a week and more frequently when abnormal fruit symptoms appear.",

      monitor: [
        "Fruit size.",
        "Fruit shape.",
        "Fruit colour.",
        "Cracking.",
        "Blossom-end abnormalities.",
        "Insect feeding injury.",
        "Uneven fruit development."
      ],

      fertilizer: [
        "Maintain balanced nutrition.",
        "Avoid excessive nitrogen.",
        "Use soil testing to guide nutrient corrections."
      ],

      irrigation: [
        "Maintain relatively uniform soil moisture.",
        "Avoid extreme wet-dry cycles."
      ],

      pestCare: [
        "Monitor fruit surfaces and surrounding leaves for pest activity."
      ],

      soilCare: [
        "Maintain drainage and suitable root-zone condition."
      ],

      weatherCare: [
        "Pay special attention during hot weather and after heavy rainfall."
      ],

      caution:
        "Fruit quality problems can have multiple causes including moisture fluctuation, nutrition, weather, pests and diseases. Diagnose the cause before treatment."
    }
  },

  {
    id: "tomato_fruit_development_monitoring_mr",
    crop: "tomato",
    stage: "fruit_development",
    state: "*",
    district: "*",
    question: "fruiting_monitoring",
    matchScore: 90,
    source: "Tomato + Fruit development + Fruit monitoring",
    language: "mr",

    sections: {
      whatToDo: [
        "विकसित होणाऱ्या फळांचे नियमितपणे निरीक्षण करा.",
        "फळांच्या विस्तारादरम्यान एकसमान आर्द्रता राखा.",
        "गंभीरपणे खराब झालेली फळे शक्य असेल तेथे काढून टाका.",
        "पुरेशी छत्री आरोग्य राखा.",
        "जलद फळ विकासादरम्यान अनावश्यक ताण टाळा."
      ],

      whenToDo:
        "फळांच्या विकासाची आठवड्यातून किमान दोनदा तपासणी करा आणि असामान्य फळांची लक्षणे दिसल्यास अधिक वारंवार तपासा.",

      monitor: [
        "फळांचा आकार.",
        "फळांचा आकार (आकृती).",
        "फळांचा रंग.",
        "तडे.",
        "फुलांच्या शेवटच्या भागातील विकृती.",
        "किड्यांची खाद्याची जखम.",
        "असमान फळ विकास."
      ],

      fertilizer: [
        "संतुलित पोषण राखा.",
        "अत्यधिक नत्र टाळा.",
        "पोषक द्रव्य सुधारणांसाठी मृदा चाचणी वापरा."
      ],

      irrigation: [
        "तुलनेने एकसमान मृदा आर्द्रता राखा.",
        "टोकाचे ओले-कोरडे चक्र टाळा."
      ],

      pestCare: [
        "कीड क्रियाकलापांसाठी फळांच्या पृष्ठभागाची आणि आसपासच्या पानांची तपासणी करा."
      ],

      soilCare: [
        "निचरा आणि योग्य मूळ क्षेत्र स्थिती राखा."
      ],

      weatherCare: [
        "उष्ण हवामानात आणि मुसळधार पावसानंतर विशेष लक्ष द्या."
      ],

      caution:
        "फळांच्या गुणवत्तेच्या समस्यांना आर्द्रतेतील चढउतार, पोषण, हवामान, कीड आणि रोग यासह अनेक कारणे असू शकतात. उपचारापूर्वी कारणाचे निदान करा."
    }
  },

  {
    id: "tomato_fruit_development_monitoring_hi",
    crop: "tomato",
    stage: "fruit_development",
    state: "*",
    district: "*",
    question: "fruiting_monitoring",
    matchScore: 90,
    source: "Tomato + Fruit development + Fruit monitoring",
    language: "hi",

    sections: {
      whatToDo: [
        "विकसित हो रहे फलों का नियमित अवलोकन करें।",
        "फलों के विस्तार के दौरान समान नमी बनाए रखें।",
        "बुरी तरह क्षतिग्रस्त फलों को व्यावहारिक रूप से हटा दें।",
        "पर्याप्त छत्र स्वास्थ्य बनाए रखें।",
        "तेजी से फल विकास के दौरान अनावश्यक तनाव से बचें।"
      ],

      whenToDo:
        "फल विकास का सप्ताह में कम से कम दो बार निरीक्षण करें और असामान्य फल लक्षण दिखने पर अधिक बार निरीक्षण करें।",

      monitor: [
        "फलों का आकार।",
        "फलों का आकार (आकृति)।",
        "फलों का रंग।",
        "दरारें।",
        "फूल के सिरे पर असामान्यताएँ।",
        "कीड़ों की भोजन क्षति।",
        "असमान फल विकास।"
      ],

      fertilizer: [
        "संतुलित पोषण बनाए रखें।",
        "अत्यधिक नाइट्रोजन से बचें।",
        "पोषक तत्व सुधारों के लिए मृदा परीक्षण का उपयोग करें।"
      ],

      irrigation: [
        "अपेक्षाकृत समान मृदा नमी बनाए रखें।",
        "अत्यधिक गीले-सूखे चक्र से बचें।"
      ],

      pestCare: [
        "कीट गतिविधि के लिए फल सतहों और आसपास की पत्तियों की निगरानी करें।"
      ],

      soilCare: [
        "जल निकासी और उपयुक्त जड़ क्षेत्र की स्थिति बनाए रखें।"
      ],

      weatherCare: [
        "गर्म मौसम और भारी वर्षा के बाद विशेष ध्यान दें।"
      ],

      caution:
        "फल गुणवत्ता की समस्याओं के कई कारण हो सकते हैं जिनमें नमी में उतार-चढ़ाव, पोषण, मौसम, कीट और रोग शामिल हैं। उपचार से पहले कारण का निदान करें।"
    }
  },


  /* =======================================================
     7. ONION — BULB DEVELOPMENT — IRRIGATION
  ======================================================= */

  {
    id: "onion_bulb_irrigation",
    crop: "onion",
    stage: "bulb_development",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 95,
    source: "Onion + Bulb development + Irrigation",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain relatively uniform soil moisture during bulb development.",
        "Check soil moisture before irrigation.",
        "Avoid severe moisture stress.",
        "Avoid prolonged waterlogging.",
        "Adjust irrigation according to soil type and rainfall."
      ],

      whenToDo:
        "Check soil moisture regularly and irrigate when the active root zone becomes inadequately moist.",

      monitor: [
        "Bulb development.",
        "Leaf condition.",
        "Soil moisture.",
        "Standing water.",
        "Uneven plant growth.",
        "Leaf tip condition."
      ],

      fertilizer: [
        "Maintain balanced nutrition.",
        "Avoid unnecessary late nitrogen application."
      ],

      irrigation: [
        "Maintain uniform moisture.",
        "Avoid prolonged waterlogging.",
        "Reduce unnecessary irrigation when soil moisture is already adequate."
      ],

      pestCare: [
        "Continue scouting for thrips and other pests."
      ],

      soilCare: [
        "Maintain good drainage.",
        "Avoid compaction around developing bulbs."
      ],

      weatherCare: [
        "Adjust irrigation after rainfall.",
        "Increase monitoring during prolonged dry weather."
      ],

      caution:
        "Irrigation frequency depends on soil, weather, crop density and irrigation method."
    }
  },

  {
    id: "onion_bulb_irrigation_mr",
    crop: "onion",
    stage: "bulb_development",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 95,
    source: "Onion + Bulb development + Irrigation",
    language: "mr",

    sections: {
      whatToDo: [
        "कंद विकासादरम्यान तुलनेने एकसमान मृदा आर्द्रता राखा.",
        "सिंचनापूर्वी मृदा आर्द्रता तपासा.",
        "तीव्र ओलावा ताण टाळा.",
        "दीर्घकाळ पाणी साचणे टाळा.",
        "मृदा प्रकार आणि पावसानुसार सिंचन समायोजित करा."
      ],

      whenToDo:
        "मृदा आर्द्रता नियमितपणे तपासा आणि सक्रिय मूळ क्षेत्र अपुरे ओलसर झाल्यावर सिंचन करा.",

      monitor: [
        "कंद विकास.",
        "पानांची स्थिती.",
        "मृदा आर्द्रता.",
        "साचलेले पाणी.",
        "असमान वनस्पती वाढ.",
        "पानांच्या टोकांची स्थिती."
      ],

      fertilizer: [
        "संतुलित पोषण राखा.",
        "अनावश्यक उशीरा नत्र वापर टाळा."
      ],

      irrigation: [
        "एकसमान आर्द्रता राखा.",
        "दीर्घकाळ पाणी साचणे टाळा.",
        "मृदा आर्द्रता आधीच पुरेशी असल्यास अनावश्यक सिंचन कमी करा."
      ],

      pestCare: [
        "थ्रिप्स आणि इतर किडींसाठी पाहणी सुरू ठेवा."
      ],

      soilCare: [
        "उत्तम निचरा राखा.",
        "विकसित होणाऱ्या कंदांभोवती संक्षेपण टाळा."
      ],

      weatherCare: [
        "पावसानंतर सिंचन समायोजित करा.",
        "दीर्घकाळ कोरड्या हवामानात निरीक्षण वाढवा."
      ],

      caution:
        "सिंचन वारंवारता मृदा, हवामान, पीक घनता आणि सिंचन पद्धतीवर अवलंबून असते."
    }
  },

  {
    id: "onion_bulb_irrigation_hi",
    crop: "onion",
    stage: "bulb_development",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 95,
    source: "Onion + Bulb development + Irrigation",
    language: "hi",

    sections: {
      whatToDo: [
        "बल्ब विकास के दौरान अपेक्षाकृत समान मृदा नमी बनाए रखें।",
        "सिंचाई से पहले मृदा नमी की जाँच करें।",
        "गंभीर नमी तनाव से बचें।",
        "लंबे समय तक जल जमाव से बचें।",
        "मृदा प्रकार और वर्षा के अनुसार सिंचाई समायोजित करें।"
      ],

      whenToDo:
        "मृदा नमी की नियमित जाँच करें और सक्रिय जड़ क्षेत्र अपर्याप्त रूप से नम होने पर सिंचाई करें।",

      monitor: [
        "बल्ब विकास।",
        "पत्तियों की स्थिति।",
        "मृदा नमी।",
        "जमा पानी।",
        "असमान पौधे की वृद्धि।",
        "पत्ती की नोक की स्थिति।"
      ],

      fertilizer: [
        "संतुलित पोषण बनाए रखें।",
        "अनावश्यक देर से नाइट्रोजन आवेदन से बचें।"
      ],

      irrigation: [
        "समान नमी बनाए रखें।",
        "लंबे समय तक जल जमाव से बचें।",
        "जब मृदा नमी पहले से पर्याप्त हो तो अनावश्यक सिंचाई कम करें।"
      ],

      pestCare: [
        "थ्रिप्स और अन्य कीटों के लिए निगरानी जारी रखें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।",
        "विकासशील बल्बों के आसपास संघनन से बचें।"
      ],

      weatherCare: [
        "वर्षा के बाद सिंचाई समायोजित करें।",
        "लंबे समय तक शुष्क मौसम के दौरान निगरानी बढ़ाएँ।"
      ],

      caution:
        "सिंचाई आवृत्ति मृदा, मौसम, फसल घनत्व और सिंचाई विधि पर निर्भर करती है।"
    }
  },


  /* =======================================================
     8. ONION — BULB DEVELOPMENT — FERTILIZER
  ======================================================= */

  {
    id: "onion_bulb_fertilizer",
    crop: "onion",
    stage: "bulb_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 95,
    source: "Onion + Bulb development + Nutrient management",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain balanced nutrition during bulb development.",
        "Avoid unnecessary late nitrogen.",
        "Use soil-test information where available.",
        "Maintain adequate moisture for nutrient uptake."
      ],

      whenToDo:
        "Apply scheduled nutrients according to the onion production system and avoid excessive late nitrogen near maturity.",

      monitor: [
        "Bulb size.",
        "Leaf colour.",
        "Leaf tip drying.",
        "Uneven growth.",
        "Soil moisture.",
        "Nutrient deficiency symptoms."
      ],

      fertilizer: [
        "ICAR agro-advisory material reports an onion recommendation of 100 kg N, 50 kg P and 80 kg K per hectare in a specified production context.",
        "The recommendation includes full phosphorus and potash with part of the nitrogen before transplanting.",
        "Remaining nitrogen is applied through scheduled top dressings rather than one late application.",
        "Sulphur management should be based on soil sulphur status and local recommendation.",
        "Fertilizer source quantities must be calculated from nutrient requirements."
      ],

      irrigation: [
        "Maintain uniform soil moisture.",
        "Avoid prolonged waterlogging."
      ],

      pestCare: [
        "Continue monitoring for thrips and other pests."
      ],

      soilCare: [
        "Maintain suitable soil structure for bulb enlargement.",
        "Maintain drainage."
      ],

      weatherCare: [
        "Adjust irrigation and field operations after heavy rainfall."
      ],

      caution:
        "The nutrient values are recommendation-specific and should be modified according to soil test, variety, season and local production practice."
    }
  },

  {
    id: "onion_bulb_fertilizer_mr",
    crop: "onion",
    stage: "bulb_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 95,
    source: "Onion + Bulb development + Nutrient management",
    language: "mr",

    sections: {
      whatToDo: [
        "कंद विकासादरम्यान संतुलित पोषण राखा.",
        "अनावश्यक उशीरा नत्र टाळा.",
        "उपलब्ध असेल तेथे मृदा चाचणी माहिती वापरा.",
        "पोषक द्रव्ये शोषण्यासाठी पुरेशी आर्द्रता राखा."
      ],

      whenToDo:
        "कांदा उत्पादन प्रणालीनुसार निश्चित पोषक द्रव्ये लावा आणि परिपक्वतेजवळ अत्यधिक उशीरा नत्र टाळा.",

      monitor: [
        "कंदाचा आकार.",
        "पानांचा रंग.",
        "पानांच्या टोकांचे कोरडे होणे.",
        "असमान वाढ.",
        "मृदा आर्द्रता.",
        "पोषक तत्वांच्या कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "ICAR कृषी-सल्लागार साहित्याने विशिष्ट उत्पादन संदर्भात 100 किलो N, 50 किलो P आणि 80 किलो K प्रति हेक्टर अशी कांदा शिफारस नोंदवली आहे.",
        "शिफारसमध्ये रोपणापूर्वी नत्राचा काही भागासह संपूर्ण फॉस्फरस आणि पोटॅश समाविष्ट आहे.",
        "उर्वरित नत्र एका उशीरा वापराऐवजी निश्चित टॉप ड्रेसिंगद्वारे लावला जातो.",
        "सल्फर व्यवस्थापन मृदा सल्फर स्थिती आणि स्थानिक शिफारसीवर आधारित असावे.",
        "खत स्रोतांची मात्रा पोषक आवश्यकतेनुसार मोजली पाहिजे."
      ],

      irrigation: [
        "एकसमान मृदा आर्द्रता राखा.",
        "दीर्घकाळ पाणी साचणे टाळा."
      ],

      pestCare: [
        "थ्रिप्स आणि इतर किडींचे निरीक्षण सुरू ठेवा."
      ],

      soilCare: [
        "कंद विस्तारासाठी योग्य मृदा रचना राखा.",
        "निचरा राखा."
      ],

      weatherCare: [
        "मुसळधार पावसानंतर सिंचन आणि शेतातील कार्ये समायोजित करा."
      ],

      caution:
        "पोषक मूल्ये शिफारस-विशिष्ट आहेत आणि मृदा चाचणी, वाण, हंगाम आणि स्थानिक उत्पादन पद्धतीनुसार सुधारित केली पाहिजेत."
    }
  },

  {
    id: "onion_bulb_fertilizer_hi",
    crop: "onion",
    stage: "bulb_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 95,
    source: "Onion + Bulb development + Nutrient management",
    language: "hi",

    sections: {
      whatToDo: [
        "बल्ब विकास के दौरान संतुलित पोषण बनाए रखें।",
        "अनावश्यक देर से नाइट्रोजन से बचें।",
        "उपलब्ध होने पर मृदा परीक्षण जानकारी का उपयोग करें।",
        "पोषक तत्वों के अवशोषण के लिए पर्याप्त नमी बनाए रखें।"
      ],

      whenToDo:
        "प्याज उत्पादन प्रणाली के अनुसार निर्धारित पोषक तत्व लागू करें और परिपक्वता के करीब अत्यधिक देर से नाइट्रोजन से बचें।",

      monitor: [
        "बल्ब का आकार।",
        "पत्तियों का रंग।",
        "पत्ती की नोक का सूखना।",
        "असमान वृद्धि।",
        "मृदा नमी।",
        "पोषक तत्वों की कमी के लक्षण।"
      ],

      fertilizer: [
        "आईसीएआर कृषि-सलाहकार सामग्री ने एक विशिष्ट उत्पादन संदर्भ में 100 किग्रा N, 50 किग्रा P और 80 किग्रा K प्रति हेक्टर की प्याज अनुशंसा की सूचना दी है।",
        "अनुशंसा में रोपाई से पहले नाइट्रोजन के एक भाग के साथ पूर्ण फास्फोरस और पोटाश शामिल है।",
        "शेष नाइट्रोजन एक देर से आवेदन के बजाय निर्धारित टॉप ड्रेसिंग के माध्यम से लगाया जाता है।",
        "सल्फर प्रबंधन मृदा सल्फर स्थिति और स्थानीय अनुशंसा पर आधारित होना चाहिए।",
        "उर्वरक स्रोत मात्रा की गणना पोषक तत्व आवश्यकताओं से की जानी चाहिए।"
      ],

      irrigation: [
        "समान मृदा नमी बनाए रखें।",
        "लंबे समय तक जल जमाव से बचें।"
      ],

      pestCare: [
        "थ्रिप्स और अन्य कीटों की निगरानी जारी रखें।"
      ],

      soilCare: [
        "बल्ब विस्तार के लिए उपयुक्त मृदा संरचना बनाए रखें।",
        "जल निकासी बनाए रखें।"
      ],

      weatherCare: [
        "भारी वर्षा के बाद सिंचाई और खेत संचालन को समायोजित करें।"
      ],

      caution:
        "पोषक मूल्य अनुशंसा-विशिष्ट हैं और मृदा परीक्षण, किस्म, मौसम और स्थानीय उत्पादन अभ्यास के अनुसार संशोधित किए जाने चाहिए।"
    }
  },


  /* =======================================================
     9. ONION — VEGETATIVE — PEST
  ======================================================= */

  {
    id: "onion_vegetative_pest",
    crop: "onion",
    stage: "vegetative_growth",
    state: "*",
    district: "*",
    question: "pest_monitoring",
    matchScore: 90,
    source: "Onion + Vegetative growth + Pest monitoring",
    language: "en",

    sections: {
      whatToDo: [
        "Inspect young leaves regularly.",
        "Check for thrips-like feeding injury and leaf distortion.",
        "Monitor new leaves and the growing point.",
        "Maintain field sanitation.",
        "Avoid unnecessary pesticide application."
      ],

      whenToDo:
        "Scout the crop at least twice a week and increase monitoring during dry weather or when pest activity increases.",

      monitor: [
        "Silvery streaks on leaves.",
        "Leaf curling.",
        "Leaf drying from tips.",
        "Small insects in leaf folds.",
        "Uneven plant growth."
      ],

      fertilizer: [
        "Maintain balanced nutrition.",
        "Avoid excessive nitrogen."
      ],

      irrigation: [
        "Maintain suitable soil moisture.",
        "Avoid waterlogging."
      ],

      pestCare: [
        "Identify the pest before treatment.",
        "Use integrated pest-management practices."
      ],

      soilCare: [
        "Maintain good drainage."
      ],

      weatherCare: [
        "Increase scouting during hot and dry conditions."
      ],

      caution:
        "Leaf damage can have several causes. Confirm the pest before selecting a control measure."
    }
  },

  {
    id: "onion_vegetative_pest_mr",
    crop: "onion",
    stage: "vegetative_growth",
    state: "*",
    district: "*",
    question: "pest_monitoring",
    matchScore: 90,
    source: "Onion + Vegetative growth + Pest monitoring",
    language: "mr",

    sections: {
      whatToDo: [
        "तरुण पानांची नियमितपणे तपासणी करा.",
        "थ्रिप्ससारख्या खाद्याच्या जखमा आणि पानांची विकृती तपासा.",
        "नवीन पाने आणि वाढीचा बिंदू तपासा.",
        "शेताची स्वच्छता राखा.",
        "अनावश्यक कीटकनाशक वापर टाळा."
      ],

      whenToDo:
        "पिकाची आठवड्यातून किमान दोनदा पाहणी करा आणि कोरड्या हवामानात किंवा कीड क्रियाकलाप वाढल्यास निरीक्षण वाढवा.",

      monitor: [
        "पानांवर चांदीच्या रेषा.",
        "पानांची वाकडी होणे.",
        "पानांचे टोकापासून कोरडे होणे.",
        "पानांच्या दुमड्यांमध्ये लहान किडी.",
        "असमान वनस्पती वाढ."
      ],

      fertilizer: [
        "संतुलित पोषण राखा.",
        "अत्यधिक नत्र टाळा."
      ],

      irrigation: [
        "योग्य मृदा आर्द्रता राखा.",
        "पाणी साचणे टाळा."
      ],

      pestCare: [
        "उपचारापूर्वी कीड ओळखा.",
        "एकात्मिक कीड व्यवस्थापन पद्धती वापरा."
      ],

      soilCare: [
        "उत्तम निचरा राखा."
      ],

      weatherCare: [
        "उष्ण आणि कोरड्या परिस्थितीत पाहणी वाढवा."
      ],

      caution:
        "पानांच्या नुकसानाची अनेक कारणे असू शकतात. नियंत्रण उपाय निवडण्यापूर्वी कीड पुष्टी करा."
    }
  },

  {
    id: "onion_vegetative_pest_hi",
    crop: "onion",
    stage: "vegetative_growth",
    state: "*",
    district: "*",
    question: "pest_monitoring",
    matchScore: 90,
    source: "Onion + Vegetative growth + Pest monitoring",
    language: "hi",

    sections: {
      whatToDo: [
        "युवा पत्तियों का नियमित निरीक्षण करें।",
        "थ्रिप्स जैसी भोजन क्षति और पत्ती विकृति की जाँच करें।",
        "नई पत्तियों और बढ़ते बिंदु की निगरानी करें।",
        "खेत की सफाई बनाए रखें।",
        "अनावश्यक कीटनाशक आवेदन से बचें।"
      ],

      whenToDo:
        "फसल का सप्ताह में कम से कम दो बार निरीक्षण करें और शुष्क मौसम में या कीट गतिविधि बढ़ने पर निगरानी बढ़ाएँ।",

      monitor: [
        "पत्तियों पर चांदी की धारियाँ।",
        "पत्तियों का मुड़ना।",
        "पत्तियों का सिरे से सूखना।",
        "पत्ती की सिलवटों में छोटे कीड़े।",
        "असमान पौधे की वृद्धि।"
      ],

      fertilizer: [
        "संतुलित पोषण बनाए रखें।",
        "अत्यधिक नाइट्रोजन से बचें।"
      ],

      irrigation: [
        "उपयुक्त मृदा नमी बनाए रखें।",
        "जल जमाव से बचें।"
      ],

      pestCare: [
        "उपचार से पहले कीट की पहचान करें।",
        "एकीकृत कीट प्रबंधन पद्धतियों का उपयोग करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।"
      ],

      weatherCare: [
        "गर्म और शुष्क परिस्थितियों में निगरानी बढ़ाएँ।"
      ],

      caution:
        "पत्ती की क्षति के कई कारण हो सकते हैं। नियंत्रण उपाय चुनने से पहले कीट की पुष्टि करें।"
    }
  },


  /* =======================================================
     10. WHEAT — GRAIN DEVELOPMENT — IRRIGATION
  ======================================================= */

  {
    id: "wheat_grain_irrigation",
    crop: "wheat",
    stage: "grain_development",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 95,
    source: "Wheat + Grain development + Irrigation",
    language: "en",

    sections: {
      whatToDo: [
        "Check soil moisture before irrigation.",
        "Protect the crop from moisture stress during grain filling.",
        "Avoid unnecessary irrigation where moisture is adequate.",
        "Consider rainfall and soil type.",
        "Maintain field drainage."
      ],

      whenToDo:
        "Irrigate according to soil moisture and the recommended irrigation schedule for the local wheat production system.",

      monitor: [
        "Soil moisture.",
        "Leaf condition.",
        "Grain filling.",
        "Crop lodging.",
        "Standing water."
      ],

      fertilizer: [
        "Avoid unnecessary late nitrogen.",
        "Follow the recommended nutrient schedule for the variety."
      ],

      irrigation: [
        "Protect grain filling from severe moisture stress.",
        "Avoid waterlogging."
      ],

      pestCare: [
        "Continue monitoring for insects and disease symptoms."
      ],

      soilCare: [
        "Maintain suitable moisture and drainage."
      ],

      weatherCare: [
        "Adjust irrigation according to rainfall and temperature."
      ],

      caution:
        "Actual irrigation timing depends on soil type, rainfall, variety and local production recommendation."
    }
  },

  {
    id: "wheat_grain_irrigation_mr",
    crop: "wheat",
    stage: "grain_development",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 95,
    source: "Wheat + Grain development + Irrigation",
    language: "mr",

    sections: {
      whatToDo: [
        "सिंचनापूर्वी मृदा आर्द्रता तपासा.",
        "धान्य भरण्याच्या काळात पिकाला ओलावा ताणापासून संरक्षण द्या.",
        "आर्द्रता पुरेशी असल्यास अनावश्यक सिंचन टाळा.",
        "पाऊस आणि मृदा प्रकार विचारात घ्या.",
        "शेतातील निचरा राखा."
      ],

      whenToDo:
        "मृदा आर्द्रता आणि स्थानिक गहू उत्पादन प्रणालीसाठी शिफारस केलेल्या सिंचन वेळापत्रकानुसार सिंचन करा.",

      monitor: [
        "मृदा आर्द्रता.",
        "पानांची स्थिती.",
        "धान्य भरणे.",
        "पीक कोसळणे.",
        "साचलेले पाणी."
      ],

      fertilizer: [
        "अनावश्यक उशीरा नत्र टाळा.",
        "वाणासाठी शिफारस केलेल्या पोषक वेळापत्रकाचे अनुसरण करा."
      ],

      irrigation: [
        "धान्य भरण्यास तीव्र ओलावा ताणापासून संरक्षण द्या.",
        "पाणी साचणे टाळा."
      ],

      pestCare: [
        "किडे आणि रोगांच्या लक्षणांचे निरीक्षण सुरू ठेवा."
      ],

      soilCare: [
        "योग्य आर्द्रता आणि निचरा राखा."
      ],

      weatherCare: [
        "पाऊस आणि तापमानानुसार सिंचन समायोजित करा."
      ],

      caution:
        "सिंचनाची वास्तविक वेळ मृदा प्रकार, पाऊस, वाण आणि स्थानिक उत्पादन शिफारसीवर अवलंबून असते."
    }
  },

  {
    id: "wheat_grain_irrigation_hi",
    crop: "wheat",
    stage: "grain_development",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 95,
    source: "Wheat + Grain development + Irrigation",
    language: "hi",

    sections: {
      whatToDo: [
        "सिंचाई से पहले मृदा नमी की जाँच करें।",
        "अनाज भरने के दौरान फसल को नमी तनाव से बचाएं।",
        "जहाँ नमी पर्याप्त हो वहाँ अनावश्यक सिंचाई से बचें।",
        "वर्षा और मृदा प्रकार पर विचार करें।",
        "खेत की जल निकासी बनाए रखें।"
      ],

      whenToDo:
        "मृदा नमी और स्थानीय गेहूं उत्पादन प्रणाली के लिए अनुशंसित सिंचाई कार्यक्रम के अनुसार सिंचाई करें।",

      monitor: [
        "मृदा नमी।",
        "पत्तियों की स्थिति।",
        "अनाज भरना।",
        "फसल का गिरना।",
        "जमा पानी।"
      ],

      fertilizer: [
        "अनावश्यक देर से नाइट्रोजन से बचें।",
        "किस्म के लिए अनुशंसित पोषक कार्यक्रम का पालन करें।"
      ],

      irrigation: [
        "अनाज भरने को गंभीर नमी तनाव से बचाएं।",
        "जल जमाव से बचें।"
      ],

      pestCare: [
        "कीड़ों और रोग के लक्षणों की निगरानी जारी रखें।"
      ],

      soilCare: [
        "उपयुक्त नमी और जल निकासी बनाए रखें।"
      ],

      weatherCare: [
        "वर्षा और तापमान के अनुसार सिंचाई समायोजित करें।"
      ],

      caution:
        "वास्तविक सिंचाई समय मृदा प्रकार, वर्षा, किस्म और स्थानीय उत्पादन अनुशंसा पर निर्भर करता है।"
    }
  },


  /* =======================================================
     11. WHEAT — GRAIN DEVELOPMENT — FERTILIZER
  ======================================================= */

  {
    id: "wheat_grain_fertilizer",
    crop: "wheat",
    stage: "grain_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 95,
    source: "Wheat + Grain development + Nutrient management",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain adequate nutrition during grain development.",
        "Avoid unnecessary late nitrogen.",
        "Consider variety, soil fertility and previous fertilizer application.",
        "Use soil testing where available."
      ],

      whenToDo:
        "Follow the recommended wheat nutrient schedule and avoid adding a complete extra fertilizer dose during grain development without evidence of crop requirement.",

      monitor: [
        "Leaf colour.",
        "Flag-leaf condition.",
        "Grain filling.",
        "Crop lodging.",
        "Soil moisture.",
        "Nutrient deficiency symptoms."
      ],

      fertilizer: [
        "For timely-sown irrigated wheat, Maharashtra ICAR advisory material reports approximately 100–120 kg N, 50–60 kg P and 50–60 kg K per hectare in a specified recommendation.",
        "The nutrient requirement should be divided according to crop stage rather than applied blindly as one late dose.",
        "For varieties and conditions outside the recommendation, use the appropriate state agricultural or university recommendation.",
        "Do not repeat the full annual NPK dose during grain development."
      ],

      irrigation: [
        "Maintain adequate soil moisture during grain filling."
      ],

      pestCare: [
        "Continue pest and disease monitoring."
      ],

      soilCare: [
        "Maintain soil moisture and drainage."
      ],

      weatherCare: [
        "Adjust irrigation according to rainfall and temperature."
      ],

      caution:
        "Wheat fertilizer dose varies with variety, sowing date, irrigation availability, soil fertility and region."
    }
  },

  {
    id: "wheat_grain_fertilizer_mr",
    crop: "wheat",
    stage: "grain_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 95,
    source: "Wheat + Grain development + Nutrient management",
    language: "mr",

    sections: {
      whatToDo: [
        "धान्य विकासादरम्यान पुरेसे पोषण राखा.",
        "अनावश्यक उशीरा नत्र टाळा.",
        "वाण, मृदा सुपीकता आणि मागील खत वापर विचारात घ्या.",
        "उपलब्ध असेल तेथे मृदा चाचणी वापरा."
      ],

      whenToDo:
        "शिफारस केलेल्या गहू पोषक वेळापत्रकाचे अनुसरण करा आणि पिकाची आवश्यकता नसल्याशिवाय धान्य विकासादरम्यान संपूर्ण अतिरिक्त खताची मात्रा घालणे टाळा.",

      monitor: [
        "पानांचा रंग.",
        "ध्वज-पानाची स्थिती.",
        "धान्य भरणे.",
        "पीक कोसळणे.",
        "मृदा आर्द्रता.",
        "पोषक तत्वांच्या कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "वेळेवर पेरलेल्या सिंचित गव्हासाठी, महाराष्ट्र ICAR सल्लागार साहित्याने विशिष्ट शिफारसमध्ये अंदाजे 100–120 किलो N, 50–60 किलो P आणि 50–60 किलो K प्रति हेक्टर नोंदवले आहे.",
        "पोषक आवश्यकता एका उशीरा मात्रा म्हणून आंधळेपणाने लावण्याऐवजी पीक अवस्थेनुसार विभागली पाहिजे.",
        "शिफारसीबाहेरील वाण आणि परिस्थितीसाठी, योग्य राज्य कृषी किंवा विद्यापीठ शिफारस वापरा.",
        "धान्य विकासादरम्यान संपूर्ण वार्षिक NPK मात्रा पुन्हा लावू नका."
      ],

      irrigation: [
        "धान्य भरण्याच्या काळात पुरेशी मृदा आर्द्रता राखा."
      ],

      pestCare: [
        "कीड आणि रोग निरीक्षण सुरू ठेवा."
      ],

      soilCare: [
        "मृदा आर्द्रता आणि निचरा राखा."
      ],

      weatherCare: [
        "पाऊस आणि तापमानानुसार सिंचन समायोजित करा."
      ],

      caution:
        "गव्हाची खत मात्रा वाण, पेरणीची तारीख, सिंचन उपलब्धता, मृदा सुपीकता आणि प्रदेशानुसार बदलते."
    }
  },

  {
    id: "wheat_grain_fertilizer_hi",
    crop: "wheat",
    stage: "grain_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 95,
    source: "Wheat + Grain development + Nutrient management",
    language: "hi",

    sections: {
      whatToDo: [
        "अनाज विकास के दौरान पर्याप्त पोषण बनाए रखें।",
        "अनावश्यक देर से नाइट्रोजन से बचें।",
        "किस्म, मृदा उर्वरता और पिछले उर्वरक आवेदन पर विचार करें।",
        "उपलब्ध होने पर मृदा परीक्षण का उपयोग करें।"
      ],

      whenToDo:
        "अनुशंसित गेहूं पोषक कार्यक्रम का पालन करें और फसल की आवश्यकता के प्रमाण के बिना अनाज विकास के दौरान पूर्ण अतिरिक्त उर्वरक मात्रा जोड़ने से बचें।",

      monitor: [
        "पत्तियों का रंग।",
        "ध्वज-पत्ती की स्थिति।",
        "अनाज भरना।",
        "फसल का गिरना।",
        "मृदा नमी।",
        "पोषक तत्वों की कमी के लक्षण।"
      ],

      fertilizer: [
        "समय पर बोई गई सिंचित गेहूं के लिए, महाराष्ट्र ICAR सलाहकार सामग्री ने एक विशिष्ट अनुशंसा में लगभग 100–120 किग्रा N, 50–60 किग्रा P और 50–60 किग्रा K प्रति हेक्टर की सूचना दी है।",
        "पोषक तत्व आवश्यकता को एक देर से मात्रा के रूप में आँख बंद करके लागू करने के बजाय फसल चरण के अनुसार विभाजित किया जाना चाहिए।",
        "अनुशंसा के बाहर की किस्मों और स्थितियों के लिए, उपयुक्त राज्य कृषि या विश्वविद्यालय अनुशंसा का उपयोग करें।",
        "अनाज विकास के दौरान पूर्ण वार्षिक NPK मात्रा को दोहराएं नहीं।"
      ],

      irrigation: [
        "अनाज भरने के दौरान पर्याप्त मृदा नमी बनाए रखें।"
      ],

      pestCare: [
        "कीट और रोग की निगरानी जारी रखें।"
      ],

      soilCare: [
        "मृदा नमी और जल निकासी बनाए रखें।"
      ],

      weatherCare: [
        "वर्षा और तापमान के अनुसार सिंचाई समायोजित करें।"
      ],

      caution:
        "गेहूं उर्वरक मात्रा किस्म, बुवाई तिथि, सिंचाई उपलब्धता, मृदा उर्वरता और क्षेत्र के अनुसार भिन्न होती है।"
    }
  },


  /* =======================================================
     12. WHEAT — HARVESTING — HARVEST PREPARATION
  ======================================================= */

  {
    id: "wheat_harvesting_preparation",
    crop: "wheat",
    stage: "harvesting",
    state: "*",
    district: "*",
    question: "harvest_preparation",
    matchScore: 90,
    source: "Wheat + Harvesting + Harvest preparation",
    language: "en",

    sections: {
      whatToDo: [
        "Check grain maturity before harvesting.",
        "Prepare harvesting and threshing equipment in advance.",
        "Harvest when the crop has reached appropriate maturity and grain moisture is suitable for the intended operation.",
        "Avoid unnecessary delay after maturity.",
        "Keep harvested grain protected from rain and excess moisture."
      ],

      whenToDo:
        "Begin harvest preparation when most of the crop shows maturity characteristics and local weather conditions are suitable for harvesting.",

      monitor: [
        "Grain maturity.",
        "Grain moisture.",
        "Lodging.",
        "Weather forecast.",
        "Presence of green patches.",
        "Risk of grain shattering."
      ],

      fertilizer: [
        "Avoid unnecessary fertilizer application at harvest stage."
      ],

      irrigation: [
        "Avoid unnecessary irrigation close to harvest.",
        "Consider weather and soil moisture before any final irrigation."
      ],

      pestCare: [
        "Inspect stored grain areas and harvesting equipment for cleanliness."
      ],

      soilCare: [
        "Avoid unnecessary field traffic when soil is excessively wet."
      ],

      weatherCare: [
        "Plan harvest around dry weather where possible.",
        "Protect cut crop from rain."
      ],

      caution:
        "Exact harvest timing depends on variety, crop maturity, weather and local harvesting practice."
    }
  },

  {
    id: "wheat_harvesting_preparation_mr",
    crop: "wheat",
    stage: "harvesting",
    state: "*",
    district: "*",
    question: "harvest_preparation",
    matchScore: 90,
    source: "Wheat + Harvesting + Harvest preparation",
    language: "mr",

    sections: {
      whatToDo: [
        "कापणीपूर्वी धान्याची परिपक्वता तपासा.",
        "कापणी आणि मळणी उपकरणे आधीच तयार करा.",
        "पीक योग्य परिपक्वता गाठल्यावर आणि धान्यातील आर्द्रता इच्छित कार्यासाठी योग्य असल्यावर कापणी करा.",
        "परिपक्वता झाल्यानंतर अनावश्यक विलंब टाळा.",
        "कापणी केलेले धान्य पावसापासून आणि अत्यधिक आर्द्रतेपासून संरक्षित ठेवा."
      ],

      whenToDo:
        "बहुतेक पीक परिपक्वता वैशिष्ट्ये दर्शविते आणि स्थानिक हवामान परिस्थिती कापणीसाठी योग्य असल्यास कापणी तयारी सुरू करा.",

      monitor: [
        "धान्य परिपक्वता.",
        "धान्य आर्द्रता.",
        "कोसळणे.",
        "हवामान अंदाज.",
        "हिरव्या ठिपक्यांची उपस्थिती.",
        "धान्य विखुरण्याचा धोका."
      ],

      fertilizer: [
        "कापणी अवस्थेत अनावश्यक खत वापर टाळा."
      ],

      irrigation: [
        "कापणीजवळ अनावश्यक सिंचन टाळा.",
        "कोणत्याही अंतिम सिंचनापूर्वी हवामान आणि मृदा आर्द्रता विचारात घ्या."
      ],

      pestCare: [
        "साठवलेल्या धान्य क्षेत्रांची आणि कापणी उपकरणांची स्वच्छता तपासा."
      ],

      soilCare: [
        "मृदा अत्यंत ओली असताना अनावश्यक शेतातील वाहतूक टाळा."
      ],

      weatherCare: [
        "शक्य असेल तेथे कोरड्या हवामानाभोवती कापणीची योजना करा.",
        "तोडलेले पीक पावसापासून वाचवा."
      ],

      caution:
        "कापणीची नेमकी वेळ वाण, पीक परिपक्वता, हवामान आणि स्थानिक कापणी पद्धतीवर अवलंबून असते."
    }
  },

  {
    id: "wheat_harvesting_preparation_hi",
    crop: "wheat",
    stage: "harvesting",
    state: "*",
    district: "*",
    question: "harvest_preparation",
    matchScore: 90,
    source: "Wheat + Harvesting + Harvest preparation",
    language: "hi",

    sections: {
      whatToDo: [
        "कटाई से पहले अनाज की परिपक्वता की जाँच करें।",
        "कटाई और थ्रेसिंग उपकरण पहले से तैयार करें।",
        "जब फसल उचित परिपक्वता तक पहुँच जाए और अनाज की नमी इच्छित कार्य के लिए उपयुक्त हो तो कटाई करें।",
        "परिपक्वता के बाद अनावश्यक देरी से बचें।",
        "कटे हुए अनाज को बारिश और अतिरिक्त नमी से सुरक्षित रखें।"
      ],

      whenToDo:
        "जब अधिकांश फसल परिपक्वता विशेषताएँ दिखाती है और स्थानीय मौसम की स्थिति कटाई के लिए उपयुक्त हो तो कटाई की तैयारी शुरू करें।",

      monitor: [
        "अनाज की परिपक्वता।",
        "अनाज की नमी।",
        "गिरना।",
        "मौसम का पूर्वानुमान।",
        "हरे धब्बों की उपस्थिति।",
        "अनाज के बिखरने का जोखिम।"
      ],

      fertilizer: [
        "कटाई अवस्था में अनावश्यक उर्वरक आवेदन से बचें।"
      ],

      irrigation: [
        "कटाई के करीब अनावश्यक सिंचाई से बचें।",
        "किसी भी अंतिम सिंचाई से पहले मौसम और मृदा नमी पर विचार करें।"
      ],

      pestCare: [
        "संग्रहीत अनाज क्षेत्रों और कटाई उपकरणों की सफाई का निरीक्षण करें।"
      ],

      soilCare: [
        "जब मृदा अत्यधिक गीली हो तो अनावश्यक खेत यातायात से बचें।"
      ],

      weatherCare: [
        "जहाँ संभव हो शुष्क मौसम के आसपास कटाई की योजना बनाएँ।",
        "कटी हुई फसल को बारिश से बचाएं।"
      ],

      caution:
        "सटीक कटाई समय किस्म, फसल परिपक्वता, मौसम और स्थानीय कटाई अभ्यास पर निर्भर करता है।"
    }
  },


  /* =======================================================
     13. COTTON — FLOWERING — FERTILIZER
  ======================================================= */

  {
    id: "cotton_flowering_fertilizer",
    crop: "cotton",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 95,
    source: "Cotton + Flowering + Nutrient management",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain balanced nutrition during flowering.",
        "Use the scheduled nitrogen split rather than applying the full dose again.",
        "Check crop vigor before additional fertilizer.",
        "Use soil-test information where available."
      ],

      whenToDo:
        "Apply the scheduled nitrogen portion according to the cotton production system and local fertilizer recommendation.",

      monitor: [
        "Plant vigor.",
        "Leaf colour.",
        "Square and flower development.",
        "Excessive vegetative growth.",
        "Boll formation.",
        "Nutrient deficiency symptoms."
      ],

      fertilizer: [
        "ICAR material reports 120:60:60 kg N:P:K per hectare for rainfed cotton in a specified recommendation.",
        "The reported schedule uses 40% N with complete P and K basally, followed by 30% N after about 30 days and the remaining 30% after about 60 days.",
        "For irrigated cotton, ICAR reports a separate 150:75:75 kg NPK/ha recommendation with a different nitrogen split.",
        "Do not use the rainfed recommendation for irrigated cotton automatically.",
        "Avoid excessive nitrogen."
      ],

      irrigation: [
        "Maintain suitable soil moisture during flowering.",
        "Avoid severe moisture stress and prolonged waterlogging."
      ],

      pestCare: [
        "Monitor squares, flowers and young bolls."
      ],

      soilCare: [
        "Maintain good drainage.",
        "Use soil testing where available."
      ],

      weatherCare: [
        "Adjust irrigation according to rainfall and temperature."
      ],

      caution:
        "Cotton fertilizer requirements differ between rainfed, irrigated, hybrid and varietal systems. Use the correct local recommendation."
    }
  },

  {
    id: "cotton_flowering_fertilizer_mr",
    crop: "cotton",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 95,
    source: "Cotton + Flowering + Nutrient management",
    language: "mr",

    sections: {
      whatToDo: [
        "फुलोऱ्याच्या काळात संतुलित पोषण राखा.",
        "संपूर्ण मात्रा पुन्हा लावण्याऐवजी निश्चित नत्र विभाजन वापरा.",
        "अतिरिक्त खतापूर्वी पिकाची जोम तपासा.",
        "उपलब्ध असेल तेथे मृदा चाचणी माहिती वापरा."
      ],

      whenToDo:
        "कापूस उत्पादन प्रणाली आणि स्थानिक खत शिफारसीनुसार निश्चित नत्र भाग लावा.",

      monitor: [
        "वनस्पतींचा जोम.",
        "पानांचा रंग.",
        "आखुड आणि फुलांचा विकास.",
        "अत्यधिक वाढीव वाढ.",
        "बोंड निर्मिती.",
        "पोषक तत्वांच्या कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "ICAR साहित्याने विशिष्ट शिफारसमध्ये जिरायती कापसासाठी 120:60:60 kg N:P:K प्रति हेक्टर नोंदवले आहे.",
        "नोंदवलेले वेळापत्रक 40% N संपूर्ण P आणि K सह तळाशी, त्यानंतर 30 दिवसांनी 30% N आणि उर्वरित 30% सुमारे 60 दिवसांनी वापरते.",
        "सिंचित कापसासाठी, ICAR वेगळ्या नत्र विभाजनासह 150:75:75 kg NPK/ha ची वेगळी शिफारस नोंदवते.",
        "जिरायती शिफारस सिंचित कापसासाठी आपोआप वापरू नका.",
        "अत्यधिक नत्र टाळा."
      ],

      irrigation: [
        "फुलोऱ्याच्या काळात योग्य मृदा आर्द्रता राखा.",
        "तीव्र ओलावा ताण आणि दीर्घकाळ पाणी साचणे टाळा."
      ],

      pestCare: [
        "आखुड, फुले आणि तरुण बोंडांचे निरीक्षण करा."
      ],

      soilCare: [
        "उत्तम निचरा राखा.",
        "उपलब्ध असेल तेथे मृदा चाचणी वापरा."
      ],

      weatherCare: [
        "पाऊस आणि तापमानानुसार सिंचन समायोजित करा."
      ],

      caution:
        "कापूस खताच्या आवश्यकता जिरायती, सिंचित, संकरित आणि वाणीय प्रणालींमध्ये भिन्न असतात. योग्य स्थानिक शिफारस वापरा."
    }
  },

  {
    id: "cotton_flowering_fertilizer_hi",
    crop: "cotton",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 95,
    source: "Cotton + Flowering + Nutrient management",
    language: "hi",

    sections: {
      whatToDo: [
        "फूल आने के दौरान संतुलित पोषण बनाए रखें।",
        "पूरी मात्रा को फिर से लगाने के बजाय निर्धारित नाइट्रोजन विभाजन का उपयोग करें।",
        "अतिरिक्त उर्वरक से पहले फसल की ताकत की जाँच करें।",
        "उपलब्ध होने पर मृदा परीक्षण जानकारी का उपयोग करें।"
      ],

      whenToDo:
        "कपास उत्पादन प्रणाली और स्थानीय उर्वरक अनुशंसा के अनुसार निर्धारित नाइट्रोजन भाग लागू करें।",

      monitor: [
        "पौधों की ताकत।",
        "पत्तियों का रंग।",
        "चौकोर और फूल विकास।",
        "अत्यधिक वानस्पतिक वृद्धि।",
        "बॉल गठन।",
        "पोषक तत्वों की कमी के लक्षण।"
      ],

      fertilizer: [
        "ICAR सामग्री ने एक विशिष्ट अनुशंसा में बिना सिंचाई वाली कपास के लिए 120:60:60 kg N:P:K प्रति हेक्टर की सूचना दी है।",
        "रिपोर्ट किए गए कार्यक्रम में 40% N पूर्ण P और K के साथ आधार पर, फिर लगभग 30 दिनों के बाद 30% N और शेष 30% लगभग 60 दिनों के बाद उपयोग किया जाता है।",
        "सिंचित कपास के लिए, ICAR एक अलग नाइट्रोजन विभाजन के साथ 150:75:75 kg NPK/ha की एक अलग अनुशंसा की सूचना देता है।",
        "सिंचित कपास के लिए बिना सिंचाई वाली अनुशंसा का स्वचालित रूप से उपयोग न करें।",
        "अत्यधिक नाइट्रोजन से बचें।"
      ],

      irrigation: [
        "फूल आने के दौरान उपयुक्त मृदा नमी बनाए रखें।",
        "गंभीर नमी तनाव और लंबे समय तक जल जमाव से बचें।"
      ],

      pestCare: [
        "चौकोर, फूल और युवा बॉल की निगरानी करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।",
        "उपलब्ध होने पर मृदा परीक्षण का उपयोग करें।"
      ],

      weatherCare: [
        "वर्षा और तापमान के अनुसार सिंचाई समायोजित करें।"
      ],

      caution:
        "कपास उर्वरक आवश्यकताएँ बिना सिंचाई, सिंचित, संकर और किस्म प्रणालियों के बीच भिन्न होती हैं। सही स्थानीय अनुशंसा का उपयोग करें।"
    }
  },


  /* =======================================================
     14. COTTON — FLOWERING — PEST
  ======================================================= */

  {
    id: "cotton_flowering_pest",
    crop: "cotton",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "pest_monitoring",
    matchScore: 95,
    source: "Cotton + Flowering + Pest monitoring",
    language: "en",

    sections: {
      whatToDo: [
        "Inspect squares, flowers and young bolls regularly.",
        "Check leaves for sucking-pest symptoms.",
        "Use field scouting before selecting a treatment.",
        "Maintain field sanitation.",
        "Use integrated pest-management practices."
      ],

      whenToDo:
        "Scout at least twice a week during flowering and increase monitoring when pest activity is observed.",

      monitor: [
        "Square damage.",
        "Flower damage.",
        "Young boll damage.",
        "Leaf curling.",
        "Visible insects.",
        "Unusual plant growth."
      ],

      fertilizer: [
        "Maintain balanced nutrition.",
        "Avoid excessive nitrogen."
      ],

      irrigation: [
        "Maintain suitable soil moisture."
      ],

      pestCare: [
        "Identify the pest before selecting a pesticide.",
        "Use monitoring and threshold-based decisions where locally recommended.",
        "Follow approved product labels."
      ],

      soilCare: [
        "Maintain drainage."
      ],

      weatherCare: [
        "Increase monitoring during favorable pest weather."
      ],

      caution:
        "Do not select a pesticide only from a general symptom. Confirm the pest and follow the approved label."
    }
  },

  {
    id: "cotton_flowering_pest_mr",
    crop: "cotton",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "pest_monitoring",
    matchScore: 95,
    source: "Cotton + Flowering + Pest monitoring",
    language: "mr",

    sections: {
      whatToDo: [
        "आखुड, फुले आणि तरुण बोंडांची नियमितपणे तपासणी करा.",
        "शोषक कीडांच्या लक्षणांसाठी पाने तपासा.",
        "उपचार निवडण्यापूर्वी शेतातील पाहणी वापरा.",
        "शेताची स्वच्छता राखा.",
        "एकात्मिक कीड व्यवस्थापन पद्धती वापरा."
      ],

      whenToDo:
        "फुलोऱ्याच्या काळात आठवड्यातून किमान दोनदा पाहणी करा आणि कीड क्रियाकलाप दिसल्यास निरीक्षण वाढवा.",

      monitor: [
        "आखुड नुकसान.",
        "फुलांचे नुकसान.",
        "तरुण बोंडांचे नुकसान.",
        "पानांची वाकडी होणे.",
        "दिसणार्या किडी.",
        "असामान्य वनस्पती वाढ."
      ],

      fertilizer: [
        "संतुलित पोषण राखा.",
        "अत्यधिक नत्र टाळा."
      ],

      irrigation: [
        "योग्य मृदा आर्द्रता राखा."
      ],

      pestCare: [
        "कीटकनाशक निवडण्यापूर्वी कीड ओळखा.",
        "स्थानिक पातळीवर शिफारस केल्यास निरीक्षण आणि थ्रेशोल्ड-आधारित निर्णय वापरा.",
        "मान्यताप्राप्त उत्पादन लेबलांचे अनुसरण करा."
      ],

      soilCare: [
        "निचरा राखा."
      ],

      weatherCare: [
        "कीडांसाठी अनुकूल हवामानात निरीक्षण वाढवा."
      ],

      caution:
        "फक्त सामान्य लक्षणावरून कीटकनाशक निवडू नका. कीड पुष्टी करा आणि मान्यताप्राप्त लेबलचे अनुसरण करा."
    }
  },

  {
    id: "cotton_flowering_pest_hi",
    crop: "cotton",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "pest_monitoring",
    matchScore: 95,
    source: "Cotton + Flowering + Pest monitoring",
    language: "hi",

    sections: {
      whatToDo: [
        "चौकोर, फूल और युवा बॉल का नियमित निरीक्षण करें।",
        "चूसने वाले कीटों के लक्षणों के लिए पत्तियों की जाँच करें।",
        "उपचार चुनने से पहले क्षेत्र निगरानी का उपयोग करें।",
        "खेत की सफाई बनाए रखें।",
        "एकीकृत कीट प्रबंधन पद्धतियों का उपयोग करें।"
      ],

      whenToDo:
        "फूल आने के दौरान सप्ताह में कम से कम दो बार निरीक्षण करें और कीट गतिविधि दिखने पर निगरानी बढ़ाएँ।",

      monitor: [
        "चौकोर क्षति।",
        "फूल क्षति।",
        "युवा बॉल क्षति।",
        "पत्तियों का मुड़ना।",
        "दिखाई देने वाले कीड़े।",
        "असामान्य पौधे की वृद्धि।"
      ],

      fertilizer: [
        "संतुलित पोषण बनाए रखें।",
        "अत्यधिक नाइट्रोजन से बचें।"
      ],

      irrigation: [
        "उपयुक्त मृदा नमी बनाए रखें।"
      ],

      pestCare: [
        "कीटनाशक चुनने से पहले कीट की पहचान करें।",
        "जहाँ स्थानीय रूप से अनुशंसित हो वहाँ निगरानी और थ्रेशोल्ड-आधारित निर्णयों का उपयोग करें।",
        "अनुमोदित उत्पाद लेबल का पालन करें।"
      ],

      soilCare: [
        "जल निकासी बनाए रखें।"
      ],

      weatherCare: [
        "कीट के अनुकूल मौसम के दौरान निगरानी बढ़ाएँ।"
      ],

      caution:
        "केवल एक सामान्य लक्षण से कीटनाशक का चयन न करें। कीट की पुष्टि करें और अनुमोदित लेबल का पालन करें।"
    }
  },


  /* =======================================================
     15. COTTON — VEGETATIVE — IRRIGATION
  ======================================================= */

  {
    id: "cotton_vegetative_irrigation",
    crop: "cotton",
    stage: "vegetative_growth",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 90,
    source: "Cotton + Vegetative growth + Irrigation",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain suitable root-zone moisture.",
        "Check soil moisture before irrigation.",
        "Avoid unnecessary irrigation after effective rainfall.",
        "Avoid prolonged waterlogging.",
        "Maintain field drainage."
      ],

      whenToDo:
        "Irrigate according to soil moisture, rainfall, soil type and whether the crop is rainfed or irrigated.",

      monitor: [
        "Leaf wilting.",
        "Soil moisture.",
        "Plant growth.",
        "Standing water.",
        "Uneven crop development."
      ],

      fertilizer: [
        "Follow the appropriate rainfed or irrigated cotton fertilizer schedule.",
        "Avoid excessive nitrogen."
      ],

      irrigation: [
        "Maintain adequate root-zone moisture.",
        "Avoid prolonged waterlogging."
      ],

      pestCare: [
        "Continue scouting for sucking pests and early pest symptoms."
      ],

      soilCare: [
        "Maintain drainage.",
        "Use moisture-conserving practices where appropriate."
      ],

      weatherCare: [
        "Adjust irrigation after rainfall and during dry spells."
      ],

      caution:
        "Cotton irrigation requirements vary greatly between rainfed and irrigated production systems."
    }
  },

  {
    id: "cotton_vegetative_irrigation_mr",
    crop: "cotton",
    stage: "vegetative_growth",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 90,
    source: "Cotton + Vegetative growth + Irrigation",
    language: "mr",

    sections: {
      whatToDo: [
        "योग्य मूळ क्षेत्र आर्द्रता राखा.",
        "सिंचनापूर्वी मृदा आर्द्रता तपासा.",
        "प्रभावी पावसानंतर अनावश्यक सिंचन टाळा.",
        "दीर्घकाळ पाणी साचणे टाळा.",
        "शेतातील निचरा राखा."
      ],

      whenToDo:
        "मृदा आर्द्रता, पाऊस, मृदा प्रकार आणि पीक जिरायती आहे की सिंचित यानुसार सिंचन करा.",

      monitor: [
        "पानांचे कोमेजणे.",
        "मृदा आर्द्रता.",
        "वनस्पती वाढ.",
        "साचलेले पाणी.",
        "असमान पीक विकास."
      ],

      fertilizer: [
        "योग्य जिरायती किंवा सिंचित कापूस खत वेळापत्रकाचे अनुसरण करा.",
        "अत्यधिक नत्र टाळा."
      ],

      irrigation: [
        "पुरेशी मूळ क्षेत्र आर्द्रता राखा.",
        "दीर्घकाळ पाणी साचणे टाळा."
      ],

      pestCare: [
        "शोषक किडी आणि लवकर कीड लक्षणांसाठी पाहणी सुरू ठेवा."
      ],

      soilCare: [
        "निचरा राखा.",
        "योग्य तेथे आर्द्रता-संरक्षण पद्धती वापरा."
      ],

      weatherCare: [
        "पावसानंतर आणि कोरड्या काळात सिंचन समायोजित करा."
      ],

      caution:
        "कापूस सिंचनाच्या आवश्यकता जिरायती आणि सिंचित उत्पादन प्रणालींमध्ये मोठ्या प्रमाणात बदलतात."
    }
  },

  {
    id: "cotton_vegetative_irrigation_hi",
    crop: "cotton",
    stage: "vegetative_growth",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 90,
    source: "Cotton + Vegetative growth + Irrigation",
    language: "hi",

    sections: {
      whatToDo: [
        "उपयुक्त जड़ क्षेत्र नमी बनाए रखें।",
        "सिंचाई से पहले मृदा नमी की जाँच करें।",
        "प्रभावी वर्षा के बाद अनावश्यक सिंचाई से बचें।",
        "लंबे समय तक जल जमाव से बचें।",
        "खेत की जल निकासी बनाए रखें।"
      ],

      whenToDo:
        "मृदा नमी, वर्षा, मृदा प्रकार और फसल बिना सिंचाई वाली है या सिंचित, के अनुसार सिंचाई करें।",

      monitor: [
        "पत्तियों का मुरझाना।",
        "मृदा नमी।",
        "पौधे की वृद्धि।",
        "जमा पानी।",
        "असमान फसल विकास।"
      ],

      fertilizer: [
        "उपयुक्त बिना सिंचाई या सिंचित कपास उर्वरक कार्यक्रम का पालन करें।",
        "अत्यधिक नाइट्रोजन से बचें।"
      ],

      irrigation: [
        "पर्याप्त जड़ क्षेत्र नमी बनाए रखें।",
        "लंबे समय तक जल जमाव से बचें।"
      ],

      pestCare: [
        "चूसने वाले कीटों और प्रारंभिक कीट लक्षणों के लिए निगरानी जारी रखें।"
      ],

      soilCare: [
        "जल निकासी बनाए रखें।",
        "जहाँ उपयुक्त हो नमी-संरक्षण पद्धतियों का उपयोग करें।"
      ],

      weatherCare: [
        "वर्षा के बाद और शुष्क अवधि के दौरान सिंचाई समायोजित करें।"
      ],

      caution:
        "कपास सिंचाई आवश्यकताएँ बिना सिंचाई और सिंचित उत्पादन प्रणालियों के बीच बहुत भिन्न होती हैं।"
    }
  },


  /* =======================================================
     16. RICE — VEGETATIVE — IRRIGATION
  ======================================================= */

  {
    id: "rice_vegetative_irrigation",
    crop: "rice",
    stage: "vegetative_growth",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 90,
    source: "Rice + Vegetative growth + Water management",
    language: "en",

    sections: {
      whatToDo: [
        "Manage water according to crop stage, soil and production system.",
        "Maintain field bunds and minimize avoidable water loss.",
        "Avoid unnecessary prolonged standing water where controlled irrigation is recommended.",
        "Drain excess water after heavy rainfall when required."
      ],

      whenToDo:
        "Manage irrigation according to crop stage, soil condition, rainfall and local rice production practice.",

      monitor: [
        "Field water level.",
        "Soil moisture.",
        "Plant growth.",
        "Weed pressure.",
        "Drainage after heavy rain."
      ],

      fertilizer: [
        "Follow the recommended nutrient schedule for the variety and production system.",
        "Avoid unnecessary nitrogen."
      ],

      irrigation: [
        "Maintain appropriate moisture.",
        "Avoid unnecessary continuous standing water where local practice recommends alternate water management."
      ],

      pestCare: [
        "Monitor leaves and crop canopy for pest and disease symptoms."
      ],

      soilCare: [
        "Maintain bunds and suitable soil condition."
      ],

      weatherCare: [
        "Drain excess water after heavy rainfall when required."
      ],

      caution:
        "Rice water management varies significantly with soil, variety, rainfall and production system."
    }
  },

  {
    id: "rice_vegetative_irrigation_mr",
    crop: "rice",
    stage: "vegetative_growth",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 90,
    source: "Rice + Vegetative growth + Water management",
    language: "mr",

    sections: {
      whatToDo: [
        "पीक अवस्था, मृदा आणि उत्पादन प्रणालीनुसार पाणी व्यवस्थापित करा.",
        "शेतातील बांध राखा आणि टाळता येण्याजोगा पाण्याचा अपव्यय कमी करा.",
        "नियंत्रित सिंचनाची शिफारस केल्यास अनावश्यक दीर्घकाळ साचलेले पाणी टाळा.",
        "आवश्यक असेल तेव्हा मुसळधार पावसानंतर जास्तीचे पाणी काढून टाका."
      ],

      whenToDo:
        "पीक अवस्था, मृदा स्थिती, पाऊस आणि स्थानिक तांदूळ उत्पादन पद्धतीनुसार सिंचन व्यवस्थापित करा.",

      monitor: [
        "शेतातील पाण्याची पातळी.",
        "मृदा आर्द्रता.",
        "वनस्पती वाढ.",
        "तणांचा दबाव.",
        "मुसळधार पावसानंतर निचरा."
      ],

      fertilizer: [
        "वाण आणि उत्पादन प्रणालीसाठी शिफारस केलेल्या पोषक वेळापत्रकाचे अनुसरण करा.",
        "अनावश्यक नत्र टाळा."
      ],

      irrigation: [
        "योग्य आर्द्रता राखा.",
        "स्थानिक पद्धत पर्यायी पाणी व्यवस्थापनाची शिफारस करत असेल तेथे अनावश्यक सतत साचलेले पाणी टाळा."
      ],

      pestCare: [
        "कीड आणि रोगाच्या लक्षणांसाठी पाने आणि पीक छत्रीचे निरीक्षण करा."
      ],

      soilCare: [
        "बांध आणि योग्य मृदा स्थिती राखा."
      ],

      weatherCare: [
        "आवश्यक असेल तेव्हा मुसळधार पावसानंतर जास्तीचे पाणी काढून टाका."
      ],

      caution:
        "तांदळाचे पाणी व्यवस्थापन मृदा, वाण, पाऊस आणि उत्पादन प्रणालीनुसार लक्षणीय बदलते."
    }
  },

  {
    id: "rice_vegetative_irrigation_hi",
    crop: "rice",
    stage: "vegetative_growth",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 90,
    source: "Rice + Vegetative growth + Water management",
    language: "hi",

    sections: {
      whatToDo: [
        "फसल चरण, मृदा और उत्पादन प्रणाली के अनुसार पानी का प्रबंधन करें।",
        "खेत के बांध बनाए रखें और टालने योग्य पानी की हानि को कम करें।",
        "जहाँ नियंत्रित सिंचाई की सिफारिश की जाती है वहाँ अनावश्यक लंबे समय तक जमा पानी से बचें।",
        "आवश्यक होने पर भारी वर्षा के बाद अतिरिक्त पानी निकाल दें।"
      ],

      whenToDo:
        "फसल चरण, मृदा स्थिति, वर्षा और स्थानीय धान उत्पादन अभ्यास के अनुसार सिंचाई का प्रबंधन करें।",

      monitor: [
        "खेत में पानी का स्तर।",
        "मृदा नमी।",
        "पौधे की वृद्धि।",
        "खरपतवार का दबाव।",
        "भारी वर्षा के बाद जल निकासी।"
      ],

      fertilizer: [
        "किस्म और उत्पादन प्रणाली के लिए अनुशंसित पोषक कार्यक्रम का पालन करें।",
        "अनावश्यक नाइट्रोजन से बचें।"
      ],

      irrigation: [
        "उपयुक्त नमी बनाए रखें।",
        "जहाँ स्थानीय अभ्यास वैकल्पिक जल प्रबंधन की सिफारिश करता है वहाँ अनावश्यक निरंतर जमा पानी से बचें।"
      ],

      pestCare: [
        "कीट और रोग के लक्षणों के लिए पत्तियों और फसल छत्र की निगरानी करें।"
      ],

      soilCare: [
        "बांध और उपयुक्त मृदा स्थिति बनाए रखें।"
      ],

      weatherCare: [
        "आवश्यक होने पर भारी वर्षा के बाद अतिरिक्त पानी निकाल दें।"
      ],

      caution:
        "धान का जल प्रबंधन मृदा, किस्म, वर्षा और उत्पादन प्रणाली के साथ महत्वपूर्ण रूप से भिन्न होता है।"
    }
  },


  /* =======================================================
     17. RICE — GRAIN DEVELOPMENT — FERTILIZER
  ======================================================= */

  {
    id: "rice_grain_fertilizer",
    crop: "rice",
    stage: "grain_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 90,
    source: "Rice + Grain development + Nutrient management",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain adequate nutrition during grain formation.",
        "Do not apply additional nitrogen automatically.",
        "Use soil-test information where available.",
        "Follow the recommended split fertilizer schedule for the rice production system."
      ],

      whenToDo:
        "Apply only the scheduled nutrient dose appropriate to the crop stage and local recommendation.",

      monitor: [
        "Leaf colour.",
        "Panicle development.",
        "Grain formation.",
        "Crop lodging.",
        "Excessive vegetative growth."
      ],

      fertilizer: [
        "Use the locally recommended NPK schedule for the rice variety and soil.",
        "Avoid excessive late nitrogen because it can promote unwanted vegetative growth and delay maturity.",
        "Do not repeat the full basal fertilizer dose during grain development."
      ],

      irrigation: [
        "Maintain appropriate moisture during grain formation.",
        "Avoid unnecessary water stress."
      ],

      pestCare: [
        "Monitor panicles, leaves and grains for pest or disease symptoms."
      ],

      soilCare: [
        "Maintain suitable soil and drainage condition."
      ],

      weatherCare: [
        "Adjust water management after heavy rain."
      ],

      caution:
        "Rice fertilizer requirement depends on soil fertility, variety, season and local nutrient recommendation."
    }
  },

  {
    id: "rice_grain_fertilizer_mr",
    crop: "rice",
    stage: "grain_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 90,
    source: "Rice + Grain development + Nutrient management",
    language: "mr",

    sections: {
      whatToDo: [
        "धान्य निर्मितीदरम्यान पुरेसे पोषण राखा.",
        "आपोआप अतिरिक्त नत्र लावू नका.",
        "उपलब्ध असेल तेथे मृदा चाचणी माहिती वापरा.",
        "तांदूळ उत्पादन प्रणालीसाठी शिफारस केलेल्या विभाजित खत वेळापत्रकाचे अनुसरण करा."
      ],

      whenToDo:
        "फक्त पीक अवस्था आणि स्थानिक शिफारसीसाठी योग्य निश्चित पोषक मात्रा लावा.",

      monitor: [
        "पानांचा रंग.",
        "पॅनिकल विकास.",
        "धान्य निर्मिती.",
        "पीक कोसळणे.",
        "अत्यधिक वाढीव वाढ."
      ],

      fertilizer: [
        "तांदूळ वाण आणि मृदेसाठी स्थानिक शिफारस केलेले NPK वेळापत्रक वापरा.",
        "अत्यधिक उशीरा नत्र टाळा कारण ते अनिष्ट वाढीव वाढीस प्रोत्साहन देऊ शकते आणि परिपक्वता विलंबित करू शकते.",
        "धान्य विकासादरम्यान संपूर्ण मूळ खत मात्रा पुन्हा लावू नका."
      ],

      irrigation: [
        "धान्य निर्मितीदरम्यान योग्य आर्द्रता राखा.",
        "अनावश्यक पाण्याचा ताण टाळा."
      ],

      pestCare: [
        "कीड किंवा रोगाच्या लक्षणांसाठी पॅनिकल्स, पाने आणि धान्यांचे निरीक्षण करा."
      ],

      soilCare: [
        "योग्य मृदा आणि निचरा स्थिती राखा."
      ],

      weatherCare: [
        "मुसळधार पावसानंतर पाणी व्यवस्थापन समायोजित करा."
      ],

      caution:
        "तांदळाची खत आवश्यकता मृदा सुपीकता, वाण, हंगाम आणि स्थानिक पोषक शिफारसीवर अवलंबून असते."
    }
  },

  {
    id: "rice_grain_fertilizer_hi",
    crop: "rice",
    stage: "grain_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 90,
    source: "Rice + Grain development + Nutrient management",
    language: "hi",

    sections: {
      whatToDo: [
        "अनाज निर्माण के दौरान पर्याप्त पोषण बनाए रखें।",
        "अतिरिक्त नाइट्रोजन स्वचालित रूप से न लगाएं।",
        "उपलब्ध होने पर मृदा परीक्षण जानकारी का उपयोग करें।",
        "धान उत्पादन प्रणाली के लिए अनुशंसित विभाजित उर्वरक कार्यक्रम का पालन करें।"
      ],

      whenToDo:
        "केवल फसल चरण और स्थानीय अनुशंसा के लिए उपयुक्त निर्धारित पोषक तत्व मात्रा लागू करें।",

      monitor: [
        "पत्तियों का रंग।",
        "पैनिकल विकास।",
        "अनाज निर्माण।",
        "फसल का गिरना।",
        "अत्यधिक वानस्पतिक वृद्धि।"
      ],

      fertilizer: [
        "धान की किस्म और मृदा के लिए स्थानीय रूप से अनुशंसित NPK कार्यक्रम का उपयोग करें।",
        "अत्यधिक देर से नाइट्रोजन से बचें क्योंकि यह अवांछित वानस्पतिक वृद्धि को बढ़ावा दे सकता है और परिपक्वता में देरी कर सकता है।",
        "अनाज विकास के दौरान पूर्ण आधार उर्वरक मात्रा को दोहराएं नहीं।"
      ],

      irrigation: [
        "अनाज निर्माण के दौरान उपयुक्त नमी बनाए रखें।",
        "अनावश्यक पानी के तनाव से बचें।"
      ],

      pestCare: [
        "कीट या रोग के लक्षणों के लिए पैनिकल्स, पत्तियों और अनाज की निगरानी करें।"
      ],

      soilCare: [
        "उपयुक्त मृदा और जल निकासी की स्थिति बनाए रखें।"
      ],

      weatherCare: [
        "भारी वर्षा के बाद जल प्रबंधन समायोजित करें।"
      ],

      caution:
        "धान उर्वरक आवश्यकता मृदा उर्वरता, किस्म, मौसम और स्थानीय पोषक अनुशंसा पर निर्भर करती है।"
    }
  },


  /* =======================================================
     18. SUGARCANE — VEGETATIVE — GENERAL
  ======================================================= */

  {
    id: "sugarcane_vegetative_general",
    crop: "sugarcane",
    stage: "vegetative_growth",
    state: "*",
    district: "*",
    question: "general_care",
    matchScore: 90,
    source: "Sugarcane + Vegetative growth + General care",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain adequate root-zone moisture.",
        "Keep weeds under control.",
        "Monitor tiller development and plant stand.",
        "Maintain field sanitation.",
        "Follow the recommended local nutrient schedule."
      ],

      whenToDo:
        "Inspect the crop regularly and adjust irrigation, weed management and nutrient operations according to crop condition.",

      monitor: [
        "Tiller development.",
        "Leaf colour.",
        "Plant stand.",
        "Weed pressure.",
        "Pest activity.",
        "Soil moisture."
      ],

      fertilizer: [
        "Use soil testing and locally recommended sugarcane nutrient schedules.",
        "Avoid repeated nitrogen application without confirming crop need.",
        "Split fertilizer according to the local sugarcane production schedule."
      ],

      irrigation: [
        "Maintain adequate root-zone moisture.",
        "Avoid prolonged waterlogging.",
        "Adjust irrigation after rainfall."
      ],

      pestCare: [
        "Monitor the crop regularly for early pest symptoms.",
        "Maintain field sanitation."
      ],

      soilCare: [
        "Maintain drainage and suitable soil condition.",
        "Use organic matter according to local recommendation."
      ],

      weatherCare: [
        "Adjust irrigation during hot weather and after rainfall."
      ],

      caution:
        "Sugarcane nutrient and irrigation requirements vary with planting method, variety, soil, climate and crop duration."
    }
  },

  {
    id: "sugarcane_vegetative_general_mr",
    crop: "sugarcane",
    stage: "vegetative_growth",
    state: "*",
    district: "*",
    question: "general_care",
    matchScore: 90,
    source: "Sugarcane + Vegetative growth + General care",
    language: "mr",

    sections: {
      whatToDo: [
        "पुरेशी मूळ क्षेत्र आर्द्रता राखा.",
        "तण नियंत्रणात ठेवा.",
        "रोपांची वाढ आणि वनस्पती स्थितीचे निरीक्षण करा.",
        "शेताची स्वच्छता राखा.",
        "शिफारस केलेल्या स्थानिक पोषक वेळापत्रकाचे अनुसरण करा."
      ],

      whenToDo:
        "पिकाची नियमितपणे तपासणी करा आणि पीक स्थितीनुसार सिंचन, तण व्यवस्थापन आणि पोषक कार्ये समायोजित करा.",

      monitor: [
        "रोपांची वाढ.",
        "पानांचा रंग.",
        "वनस्पती स्थिती.",
        "तणांचा दबाव.",
        "कीड क्रियाकलाप.",
        "मृदा आर्द्रता."
      ],

      fertilizer: [
        "मृदा चाचणी आणि स्थानिक शिफारस केलेली ऊस पोषक वेळापत्रके वापरा.",
        "पिकाची गरज पुष्टी न करता वारंवार नत्र वापर टाळा.",
        "स्थानिक ऊस उत्पादन वेळापत्रकानुसार खत विभाजित करा."
      ],

      irrigation: [
        "पुरेशी मूळ क्षेत्र आर्द्रता राखा.",
        "दीर्घकाळ पाणी साचणे टाळा.",
        "पावसानंतर सिंचन समायोजित करा."
      ],

      pestCare: [
        "लवकर कीड लक्षणांसाठी पिकाचे नियमितपणे निरीक्षण करा.",
        "शेताची स्वच्छता राखा."
      ],

      soilCare: [
        "निचरा आणि योग्य मृदा स्थिती राखा.",
        "स्थानिक शिफारसीनुसार सेंद्रिय पदार्थ वापरा."
      ],

      weatherCare: [
        "उष्ण हवामानात आणि पावसानंतर सिंचन समायोजित करा."
      ],

      caution:
        "ऊस पोषक आणि सिंचनाच्या आवश्यकता लागवड पद्धती, वाण, मृदा, हवामान आणि पीक कालावधीनुसार बदलतात."
    }
  },

  {
    id: "sugarcane_vegetative_general_hi",
    crop: "sugarcane",
    stage: "vegetative_growth",
    state: "*",
    district: "*",
    question: "general_care",
    matchScore: 90,
    source: "Sugarcane + Vegetative growth + General care",
    language: "hi",

    sections: {
      whatToDo: [
        "पर्याप्त जड़ क्षेत्र नमी बनाए रखें।",
        "खरपतवार को नियंत्रण में रखें।",
        "टिलर विकास और पौधे की स्थिति की निगरानी करें।",
        "खेत की सफाई बनाए रखें।",
        "अनुशंसित स्थानीय पोषक कार्यक्रम का पालन करें।"
      ],

      whenToDo:
        "फसल का नियमित निरीक्षण करें और फसल की स्थिति के अनुसार सिंचाई, खरपतवार प्रबंधन और पोषक संचालन को समायोजित करें।",

      monitor: [
        "टिलर विकास।",
        "पत्तियों का रंग।",
        "पौधे की स्थिति।",
        "खरपतवार का दबाव।",
        "कीट गतिविधि।",
        "मृदा नमी।"
      ],

      fertilizer: [
        "मृदा परीक्षण और स्थानीय रूप से अनुशंसित गन्ना पोषक कार्यक्रमों का उपयोग करें।",
        "फसल की आवश्यकता की पुष्टि किए बिना बार-बार नाइट्रोजन आवेदन से बचें।",
        "स्थानीय गन्ना उत्पादन कार्यक्रम के अनुसार उर्वरक विभाजित करें।"
      ],

      irrigation: [
        "पर्याप्त जड़ क्षेत्र नमी बनाए रखें।",
        "लंबे समय तक जल जमाव से बचें।",
        "वर्षा के बाद सिंचाई समायोजित करें।"
      ],

      pestCare: [
        "प्रारंभिक कीट लक्षणों के लिए फसल की नियमित निगरानी करें।",
        "खेत की सफाई बनाए रखें।"
      ],

      soilCare: [
        "जल निकासी और उपयुक्त मृदा स्थिति बनाए रखें।",
        "स्थानीय अनुशंसा के अनुसार कार्बनिक पदार्थ का उपयोग करें।"
      ],

      weatherCare: [
        "गर्म मौसम के दौरान और वर्षा के बाद सिंचाई समायोजित करें।"
      ],

      caution:
        "गन्ना पोषक और सिंचाई आवश्यकताएँ रोपण विधि, किस्म, मृदा, जलवायु और फसल अवधि के साथ भिन्न होती हैं।"
    }
  },


  /* =======================================================
     19. SUGARCANE — VEGETATIVE — IRRIGATION
  ======================================================= */

  {
    id: "sugarcane_vegetative_irrigation",
    crop: "sugarcane",
    stage: "vegetative_growth",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 90,
    source: "Sugarcane + Vegetative growth + Irrigation",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain adequate moisture in the active root zone.",
        "Use drip or efficient irrigation where suitable.",
        "Avoid severe moisture stress.",
        "Avoid prolonged waterlogging.",
        "Consider rainfall before irrigation."
      ],

      whenToDo:
        "Check soil moisture regularly and irrigate according to crop age, soil type, rainfall and local sugarcane recommendation.",

      monitor: [
        "Soil moisture.",
        "Leaf rolling or wilting.",
        "Tiller growth.",
        "Standing water.",
        "Uneven crop growth."
      ],

      fertilizer: [
        "Maintain the recommended split nutrient schedule.",
        "Do not apply fertilizer simply because irrigation is being applied."
      ],

      irrigation: [
        "Maintain relatively uniform moisture.",
        "Avoid excessive irrigation.",
        "Adjust irrigation after rainfall."
      ],

      pestCare: [
        "Continue routine pest scouting."
      ],

      soilCare: [
        "Maintain drainage.",
        "Prevent prolonged waterlogging."
      ],

      weatherCare: [
        "Increase irrigation attention during prolonged hot and dry weather."
      ],

      caution:
        "Sugarcane water requirement varies with crop age, soil, climate, planting method and irrigation system."
    }
  },

  {
    id: "sugarcane_vegetative_irrigation_mr",
    crop: "sugarcane",
    stage: "vegetative_growth",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 90,
    source: "Sugarcane + Vegetative growth + Irrigation",
    language: "mr",

    sections: {
      whatToDo: [
        "सक्रिय मूळ क्षेत्रात पुरेशी आर्द्रता राखा.",
        "योग्य तेथे ठिबक किंवा कार्यक्षम सिंचन वापरा.",
        "तीव्र ओलावा ताण टाळा.",
        "दीर्घकाळ पाणी साचणे टाळा.",
        "सिंचनापूर्वी पाऊस विचारात घ्या."
      ],

      whenToDo:
        "मृदा आर्द्रता नियमितपणे तपासा आणि पीक वय, मृदा प्रकार, पाऊस आणि स्थानिक ऊस शिफारसीनुसार सिंचन करा.",

      monitor: [
        "मृदा आर्द्रता.",
        "पानांची वाकडी होणे किंवा कोमेजणे.",
        "रोपांची वाढ.",
        "साचलेले पाणी.",
        "असमान पीक वाढ."
      ],

      fertilizer: [
        "शिफारस केलेले विभाजित पोषक वेळापत्रक राखा.",
        "फक्त सिंचन होत आहे म्हणून खत लावू नका."
      ],

      irrigation: [
        "तुलनेने एकसमान आर्द्रता राखा.",
        "अत्यधिक सिंचन टाळा.",
        "पावसानंतर सिंचन समायोजित करा."
      ],

      pestCare: [
        "नियमित कीड पाहणी सुरू ठेवा."
      ],

      soilCare: [
        "निचरा राखा.",
        "दीर्घकाळ पाणी साचणे प्रतिबंधित करा."
      ],

      weatherCare: [
        "दीर्घकाळ उष्ण आणि कोरड्या हवामानात सिंचनाकडे अधिक लक्ष द्या."
      ],

      caution:
        "ऊसाची पाण्याची आवश्यकता पीक वय, मृदा, हवामान, लागवड पद्धती आणि सिंचन प्रणालीनुसार बदलते."
    }
  },

  {
    id: "sugarcane_vegetative_irrigation_hi",
    crop: "sugarcane",
    stage: "vegetative_growth",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 90,
    source: "Sugarcane + Vegetative growth + Irrigation",
    language: "hi",

    sections: {
      whatToDo: [
        "सक्रिय जड़ क्षेत्र में पर्याप्त नमी बनाए रखें।",
        "जहाँ उपयुक्त हो ड्रिप या कुशल सिंचाई का उपयोग करें।",
        "गंभीर नमी तनाव से बचें।",
        "लंबे समय तक जल जमाव से बचें।",
        "सिंचाई से पहले वर्षा पर विचार करें।"
      ],

      whenToDo:
        "मृदा नमी की नियमित जाँच करें और फसल की आयु, मृदा प्रकार, वर्षा और स्थानीय गन्ना अनुशंसा के अनुसार सिंचाई करें।",

      monitor: [
        "मृदा नमी।",
        "पत्तियों का मुड़ना या मुरझाना।",
        "टिलर विकास।",
        "जमा पानी।",
        "असमान फसल वृद्धि।"
      ],

      fertilizer: [
        "अनुशंसित विभाजित पोषक कार्यक्रम बनाए रखें।",
        "केवल सिंचाई की जा रही है, इसलिए उर्वरक न लगाएं।"
      ],

      irrigation: [
        "अपेक्षाकृत समान नमी बनाए रखें।",
        "अत्यधिक सिंचाई से बचें।",
        "वर्षा के बाद सिंचाई समायोजित करें।"
      ],

      pestCare: [
        "नियमित कीट निगरानी जारी रखें।"
      ],

      soilCare: [
        "जल निकासी बनाए रखें।",
        "लंबे समय तक जल जमाव को रोकें।"
      ],

      weatherCare: [
        "लंबे समय तक गर्म और शुष्क मौसम के दौरान सिंचाई पर अधिक ध्यान दें।"
      ],

      caution:
        "गन्ने की पानी की आवश्यकता फसल की आयु, मृदा, जलवायु, रोपण विधि और सिंचाई प्रणाली के साथ भिन्न होती है।"
    }
  },


  /* =======================================================
     20. POMEGRANATE — FRUITING — IRRIGATION
  ======================================================= */

  {
    id: "pomegranate_fruiting_irrigation",
    crop: "pomegranate",
    stage: "fruiting",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 95,
    source: "Pomegranate + Fruiting + Irrigation",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain relatively uniform moisture in the active root zone.",
        "Avoid extreme wet-dry cycles.",
        "Avoid prolonged waterlogging.",
        "Adjust irrigation according to soil moisture and rainfall.",
        "Use efficient irrigation where available."
      ],

      whenToDo:
        "Check root-zone moisture regularly and irrigate according to orchard condition and local recommendation.",

      monitor: [
        "Fruit development.",
        "Fruit size.",
        "Leaf condition.",
        "Soil moisture.",
        "Fruit cracking.",
        "Waterlogging."
      ],

      fertilizer: [
        "Maintain balanced nutrition.",
        "Do not increase nitrogen without confirming crop requirement."
      ],

      irrigation: [
        "Maintain relatively uniform root-zone moisture.",
        "Avoid excessive irrigation.",
        "Avoid severe moisture stress."
      ],

      pestCare: [
        "Continue monitoring fruits, leaves and shoots."
      ],

      soilCare: [
        "Maintain good drainage."
      ],

      weatherCare: [
        "Adjust irrigation after rainfall.",
        "Increase attention during hot, dry conditions."
      ],

      caution:
        "Pomegranate irrigation requirements vary with tree age, soil, weather, orchard system and crop load."
    }
  },

  {
    id: "pomegranate_fruiting_irrigation_mr",
    crop: "pomegranate",
    stage: "fruiting",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 95,
    source: "Pomegranate + Fruiting + Irrigation",
    language: "mr",

    sections: {
      whatToDo: [
        "सक्रिय मूळ क्षेत्रात तुलनेने एकसमान आर्द्रता राखा.",
        "टोकाचे ओले-कोरडे चक्र टाळा.",
        "दीर्घकाळ पाणी साचणे टाळा.",
        "मृदा आर्द्रता आणि पावसानुसार सिंचन समायोजित करा.",
        "उपलब्ध असेल तेथे कार्यक्षम सिंचन वापरा."
      ],

      whenToDo:
        "मूळ क्षेत्र आर्द्रता नियमितपणे तपासा आणि बागेची स्थिती आणि स्थानिक शिफारसीनुसार सिंचन करा.",

      monitor: [
        "फळांचा विकास.",
        "फळांचा आकार.",
        "पानांची स्थिती.",
        "मृदा आर्द्रता.",
        "फळांची तडे.",
        "पाणी साचणे."
      ],

      fertilizer: [
        "संतुलित पोषण राखा.",
        "पिकाची आवश्यकता पुष्टी न करता नत्र वाढवू नका."
      ],

      irrigation: [
        "तुलनेने एकसमान मूळ क्षेत्र आर्द्रता राखा.",
        "अत्यधिक सिंचन टाळा.",
        "तीव्र ओलावा ताण टाळा."
      ],

      pestCare: [
        "फळे, पाने आणि कोंबांचे निरीक्षण सुरू ठेवा."
      ],

      soilCare: [
        "उत्तम निचरा राखा."
      ],

      weatherCare: [
        "पावसानंतर सिंचन समायोजित करा.",
        "उष्ण, कोरड्या परिस्थितीत अधिक लक्ष द्या."
      ],

      caution:
        "डाळिंबाच्या सिंचनाच्या आवश्यकता झाडाचे वय, मृदा, हवामान, बाग प्रणाली आणि पीक भारानुसार बदलतात."
    }
  },

  {
    id: "pomegranate_fruiting_irrigation_hi",
    crop: "pomegranate",
    stage: "fruiting",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 95,
    source: "Pomegranate + Fruiting + Irrigation",
    language: "hi",

    sections: {
      whatToDo: [
        "सक्रिय जड़ क्षेत्र में अपेक्षाकृत समान नमी बनाए रखें।",
        "अत्यधिक गीले-सूखे चक्र से बचें।",
        "लंबे समय तक जल जमाव से बचें।",
        "मृदा नमी और वर्षा के अनुसार सिंचाई समायोजित करें।",
        "उपलब्ध होने पर कुशल सिंचाई का उपयोग करें।"
      ],

      whenToDo:
        "जड़ क्षेत्र नमी की नियमित जाँच करें और बाग की स्थिति और स्थानीय अनुशंसा के अनुसार सिंचाई करें।",

      monitor: [
        "फलों का विकास।",
        "फलों का आकार।",
        "पत्तियों की स्थिति।",
        "मृदा नमी।",
        "फलों की दरारें।",
        "जल जमाव।"
      ],

      fertilizer: [
        "संतुलित पोषण बनाए रखें।",
        "फसल की आवश्यकता की पुष्टि किए बिना नाइट्रोजन न बढ़ाएं।"
      ],

      irrigation: [
        "अपेक्षाकृत समान जड़ क्षेत्र नमी बनाए रखें।",
        "अत्यधिक सिंचाई से बचें।",
        "गंभीर नमी तनाव से बचें।"
      ],

      pestCare: [
        "फलों, पत्तियों और टहनियों की निगरानी जारी रखें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।"
      ],

      weatherCare: [
        "वर्षा के बाद सिंचाई समायोजित करें।",
        "गर्म, शुष्क परिस्थितियों में अधिक ध्यान दें।"
      ],

      caution:
        "अनार की सिंचाई आवश्यकताएँ पेड़ की आयु, मृदा, मौसम, बाग प्रणाली और फसल भार के साथ भिन्न होती हैं।"
    }
  },


  /* =======================================================
     21. POMEGRANATE — FRUITING — FERTILIZER
  ======================================================= */

  {
    id: "pomegranate_fruiting_fertilizer",
    crop: "pomegranate",
    stage: "fruiting",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 95,
    source: "Pomegranate + Fruiting + Nutrient management",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain balanced nutrition during fruit development.",
        "Apply manure and fertilizer in the recommended tree basin area.",
        "Consider tree age before deciding the fertilizer dose.",
        "Maintain adequate moisture for nutrient uptake."
      ],

      whenToDo:
        "Apply nutrients according to tree age, bahar treatment schedule, soil condition and the local orchard recommendation.",

      monitor: [
        "Fruit development.",
        "Fruit size.",
        "Fruit colour.",
        "Leaf colour.",
        "Fruit cracking.",
        "Excessive vegetative growth.",
        "Nutrient deficiency symptoms."
      ],

      fertilizer: [
        "NHB material reports a Maharashtra recommendation for bearing pomegranate trees above five years of approximately 30–40 kg FYM, 625 g N, 250 g P and 250 g K per plant annually in a specified recommendation.",
        "The reported bearing-tree schedule divides nitrogen into portions rather than applying the entire nitrogen quantity at once.",
        "Manure and fertilizer should be placed in the recommended basin area rather than directly against the trunk.",
        "Adjust the recommendation according to tree age, soil test, orchard system and crop condition."
      ],

      irrigation: [
        "Maintain relatively uniform root-zone moisture.",
        "Avoid extreme wet-dry cycles."
      ],

      pestCare: [
        "Monitor fruits, leaves and shoots."
      ],

      soilCare: [
        "Maintain good drainage.",
        "Use organic manure according to orchard recommendation."
      ],

      weatherCare: [
        "Adjust irrigation after rainfall and during hot, dry periods."
      ],

      caution:
        "The cited fertilizer value is age-specific and recommendation-specific. Do not apply it blindly to young trees or every orchard."
    }
  },

  {
    id: "pomegranate_fruiting_fertilizer_mr",
    crop: "pomegranate",
    stage: "fruiting",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 95,
    source: "Pomegranate + Fruiting + Nutrient management",
    language: "mr",

    sections: {
      whatToDo: [
        "फळ विकासादरम्यान संतुलित पोषण राखा.",
        "शिफारस केलेल्या झाडाच्या बेसिन क्षेत्रात शेणखत आणि खत लावा.",
        "खत मात्रा ठरवण्यापूर्वी झाडाचे वय विचारात घ्या.",
        "पोषक द्रव्ये शोषण्यासाठी पुरेशी आर्द्रता राखा."
      ],

      whenToDo:
        "झाडाचे वय, बहार उपचार वेळापत्रक, मृदा स्थिती आणि स्थानिक बाग शिफारसीनुसार पोषक द्रव्ये लावा.",

      monitor: [
        "फळांचा विकास.",
        "फळांचा आकार.",
        "फळांचा रंग.",
        "पानांचा रंग.",
        "फळांची तडे.",
        "अत्यधिक वाढीव वाढ.",
        "पोषक तत्वांच्या कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "NHB साहित्याने महाराष्ट्रातील पाच वर्षांपेक्षा जास्त वयाच्या फळधारणा डाळिंबाच्या झाडांसाठी विशिष्ट शिफारसमध्ये दरवर्षी प्रति झाड अंदाजे 30–40 किलो शेणखत, 625 ग्रॅम N, 250 ग्रॅम P आणि 250 ग्रॅम K अशी शिफारस नोंदवली आहे.",
        "नोंदवलेले फळधारणा झाडाचे वेळापत्रक संपूर्ण नत्र मात्रा एकाच वेळी लावण्याऐवजी भागांमध्ये विभागते.",
        "शेणखत आणि खत थेट खोडाला लावण्याऐवजी शिफारस केलेल्या बेसिन क्षेत्रात ठेवावे.",
        "झाडाचे वय, मृदा चाचणी, बाग प्रणाली आणि पीक स्थितीनुसार शिफारस समायोजित करा."
      ],

      irrigation: [
        "तुलनेने एकसमान मूळ क्षेत्र आर्द्रता राखा.",
        "टोकाचे ओले-कोरडे चक्र टाळा."
      ],

      pestCare: [
        "फळे, पाने आणि कोंबांचे निरीक्षण करा."
      ],

      soilCare: [
        "उत्तम निचरा राखा.",
        "बाग शिफारसीनुसार सेंद्रिय शेणखत वापरा."
      ],

      weatherCare: [
        "पावसानंतर आणि उष्ण, कोरड्या कालावधीत सिंचन समायोजित करा."
      ],

      caution:
        "उद्धृत खत मूल्य वय-विशिष्ट आणि शिफारस-विशिष्ट आहे. ते तरुण झाडांना किंवा प्रत्येक बागेत आंधळेपणाने लावू नका."
    }
  },

  {
    id: "pomegranate_fruiting_fertilizer_hi",
    crop: "pomegranate",
    stage: "fruiting",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 95,
    source: "Pomegranate + Fruiting + Nutrient management",
    language: "hi",

    sections: {
      whatToDo: [
        "फल विकास के दौरान संतुलित पोषण बनाए रखें।",
        "अनुशंसित पेड़ बेसिन क्षेत्र में खाद और उर्वरक लगाएं।",
        "उर्वरक मात्रा तय करने से पहले पेड़ की आयु पर विचार करें।",
        "पोषक तत्वों के अवशोषण के लिए पर्याप्त नमी बनाए रखें।"
      ],

      whenToDo:
        "पेड़ की आयु, बहार उपचार कार्यक्रम, मृदा स्थिति और स्थानीय बाग अनुशंसा के अनुसार पोषक तत्व लागू करें।",

      monitor: [
        "फलों का विकास।",
        "फलों का आकार।",
        "फलों का रंग।",
        "पत्तियों का रंग।",
        "फलों की दरारें।",
        "अत्यधिक वानस्पतिक वृद्धि।",
        "पोषक तत्वों की कमी के लक्षण।"
      ],

      fertilizer: [
        "NHB सामग्री ने पाँच वर्ष से अधिक आयु के फल देने वाले अनार के पेड़ों के लिए महाराष्ट्र अनुशंसा की सूचना दी है, जिसमें एक विशिष्ट अनुशंसा में प्रति पेड़ सालाना लगभग 30–40 किग्रा FYM, 625 ग्राम N, 250 ग्राम P और 250 ग्राम K शामिल है।",
        "रिपोर्ट किए गए फल देने वाले पेड़ कार्यक्रम में संपूर्ण नाइट्रोजन मात्रा को एक साथ लागू करने के बजाय भागों में विभाजित किया जाता है।",
        "खाद और उर्वरक को सीधे तने के खिलाफ रखने के बजाय अनुशंसित बेसिन क्षेत्र में रखा जाना चाहिए।",
        "पेड़ की आयु, मृदा परीक्षण, बाग प्रणाली और फसल की स्थिति के अनुसार अनुशंसा को समायोजित करें।"
      ],

      irrigation: [
        "अपेक्षाकृत समान जड़ क्षेत्र नमी बनाए रखें।",
        "अत्यधिक गीले-सूखे चक्र से बचें।"
      ],

      pestCare: [
        "फलों, पत्तियों और टहनियों की निगरानी करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।",
        "बाग अनुशंसा के अनुसार जैविक खाद का उपयोग करें।"
      ],

      weatherCare: [
        "वर्षा के बाद और गर्म, शुष्क अवधि के दौरान सिंचाई समायोजित करें।"
      ],

      caution:
        "उद्धृत उर्वरक मूल्य आयु-विशिष्ट और अनुशंसा-विशिष्ट है। इसे युवा पेड़ों या हर बाग में आँख बंद करके न लगाएं।"
    }
  },


  /* =======================================================
     22. SOYBEAN — VEGETATIVE — PEST
  ======================================================= */

  {
    id: "soybean_vegetative_pest",
    crop: "soybean",
    stage: "vegetative_growth",
    state: "*",
    district: "*",
    question: "pest_monitoring",
    matchScore: 95,
    source: "Soybean + Vegetative growth + Pest monitoring",
    language: "en",

    sections: {
      whatToDo: [
        "Inspect leaves and growing points regularly.",
        "Look for chewing, sucking and defoliation symptoms.",
        "Maintain field sanitation.",
        "Remove crop debris where practical.",
        "Use integrated pest-management practices."
      ],

      whenToDo:
        "Scout regularly and increase monitoring when pest activity or favorable weather conditions are observed.",

      monitor: [
        "Leaf holes.",
        "Defoliation.",
        "Sucking damage.",
        "Leaf discoloration.",
        "Stem injury.",
        "Visible insects.",
        "Uneven plant growth."
      ],

      fertilizer: [
        "ICAR material reports soil-test-based fertilization for soybean.",
        "One ICAR Kharif advisory reports a general N:P2O5:K2O recommendation of 25:60:40 kg/ha with 20 kg/ha bentonite sulphur in a specified context.",
        "Avoid unnecessary nitrogen where nodulation and crop nutrition are adequate."
      ],

      irrigation: [
        "Maintain suitable soil moisture according to rainfall and soil condition.",
        "Avoid prolonged waterlogging."
      ],

      pestCare: [
        "Use integrated pest management.",
        "Use locally approved measures when treatment is justified.",
        "Follow the product label and waiting period."
      ],

      soilCare: [
        "Maintain good drainage.",
        "Use moisture-conserving field practices where appropriate."
      ],

      weatherCare: [
        "Increase scouting after weather conditions favorable for pest buildup."
      ],

      caution:
        "The fertilizer value is context-specific. Pest treatment should be based on correct pest identification and locally recommended thresholds."
    }
  },

  {
    id: "soybean_vegetative_pest_mr",
    crop: "soybean",
    stage: "vegetative_growth",
    state: "*",
    district: "*",
    question: "pest_monitoring",
    matchScore: 95,
    source: "Soybean + Vegetative growth + Pest monitoring",
    language: "mr",

    sections: {
      whatToDo: [
        "पाने आणि वाढीच्या बिंदूंची नियमितपणे तपासणी करा.",
        "चर्वण, शोषण आणि पानगळीची लक्षणे पहा.",
        "शेताची स्वच्छता राखा.",
        "शक्य असेल तेथे पीक कचरा काढून टाका.",
        "एकात्मिक कीड व्यवस्थापन पद्धती वापरा."
      ],

      whenToDo:
        "नियमितपणे पाहणी करा आणि कीड क्रियाकलाप किंवा अनुकूल हवामान परिस्थिती दिसल्यास निरीक्षण वाढवा.",

      monitor: [
        "पानांमधील छिद्रे.",
        "पानगळी.",
        "शोषण नुकसान.",
        "पानांचा रंग बदलणे.",
        "देठाची जखम.",
        "दिसणार्या किडी.",
        "असमान वनस्पती वाढ."
      ],

      fertilizer: [
        "ICAR साहित्याने सोयाबीनसाठी मृदा-चाचणी-आधारित खताची नोंद केली आहे.",
        "एका ICAR खरीप सल्लागाराने विशिष्ट संदर्भात 20 किलो/हेक्टर बेंटोनाइट सल्फरसह 25:60:40 किलो/हेक्टर N:P2O5:K2O ची सामान्य शिफारस नोंदवली आहे.",
        "गाठी निर्मिती आणि पीक पोषण पुरेसे असेल तेथे अनावश्यक नत्र टाळा."
      ],

      irrigation: [
        "पाऊस आणि मृदा स्थितीनुसार योग्य मृदा आर्द्रता राखा.",
        "दीर्घकाळ पाणी साचणे टाळा."
      ],

      pestCare: [
        "एकात्मिक कीड व्यवस्थापन वापरा.",
        "उपचार योग्य असेल तेव्हा स्थानिक मान्यताप्राप्त उपाय वापरा.",
        "उत्पादन लेबल आणि प्रतीक्षा कालावधीचे अनुसरण करा."
      ],

      soilCare: [
        "उत्तम निचरा राखा.",
        "योग्य तेथे आर्द्रता-संरक्षण शेतातील पद्धती वापरा."
      ],

      weatherCare: [
        "कीड वाढीसाठी अनुकूल हवामान परिस्थितीनंतर पाहणी वाढवा."
      ],

      caution:
        "खत मूल्य संदर्भ-विशिष्ट आहे. कीड उपचार योग्य कीड ओळख आणि स्थानिक शिफारस केलेल्या थ्रेशोल्डवर आधारित असावा."
    }
  },

  {
    id: "soybean_vegetative_pest_hi",
    crop: "soybean",
    stage: "vegetative_growth",
    state: "*",
    district: "*",
    question: "pest_monitoring",
    matchScore: 95,
    source: "Soybean + Vegetative growth + Pest monitoring",
    language: "hi",

    sections: {
      whatToDo: [
        "पत्तियों और बढ़ते बिंदुओं का नियमित निरीक्षण करें।",
        "चबाने, चूसने और पत्ती झड़ने के लक्षणों की तलाश करें।",
        "खेत की सफाई बनाए रखें।",
        "जहाँ व्यावहारिक हो फसल मलबा हटा दें।",
        "एकीकृत कीट प्रबंधन पद्धतियों का उपयोग करें।"
      ],

      whenToDo:
        "नियमित निरीक्षण करें और कीट गतिविधि या अनुकूल मौसम की स्थिति दिखने पर निगरानी बढ़ाएँ।",

      monitor: [
        "पत्तियों में छेद।",
        "पत्ती झड़ना।",
        "चूसने की क्षति।",
        "पत्तियों का रंग बदलना।",
        "तने की चोट।",
        "दिखाई देने वाले कीड़े।",
        "असमान पौधे की वृद्धि।"
      ],

      fertilizer: [
        "ICAR सामग्री सोयाबीन के लिए मृदा-परीक्षण-आधारित उर्वरक की सूचना देती है।",
        "एक ICAR खरीफ सलाहकार ने एक विशिष्ट संदर्भ में 20 किग्रा/हेक्टर बेंटोनाइट सल्फर के साथ 25:60:40 किग्रा/हेक्टर N:P2O5:K2O की एक सामान्य अनुशंसा की सूचना दी है।",
        "जहाँ गाँठ निर्माण और फसल पोषण पर्याप्त हो वहाँ अनावश्यक नाइट्रोजन से बचें।"
      ],

      irrigation: [
        "वर्षा और मृदा स्थिति के अनुसार उपयुक्त मृदा नमी बनाए रखें।",
        "लंबे समय तक जल जमाव से बचें।"
      ],

      pestCare: [
        "एकीकृत कीट प्रबंधन का उपयोग करें।",
        "जब उपचार उचित हो तो स्थानीय रूप से अनुमोदित उपायों का उपयोग करें।",
        "उत्पाद लेबल और प्रतीक्षा अवधि का पालन करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।",
        "जहाँ उपयुक्त हो नमी-संरक्षण खेत पद्धतियों का उपयोग करें।"
      ],

      weatherCare: [
        "कीट वृद्धि के लिए अनुकूल मौसम की स्थिति के बाद निगरानी बढ़ाएँ।"
      ],

      caution:
        "उर्वरक मूल्य संदर्भ-विशिष्ट है। कीट उपचार सही कीट पहचान और स्थानीय रूप से अनुशंसित थ्रेशोल्ड पर आधारित होना चाहिए।"
    }
  },


  /* =======================================================
     23. SOYBEAN — VEGETATIVE — IRRIGATION
  ======================================================= */

  {
    id: "soybean_vegetative_irrigation",
    crop: "soybean",
    stage: "vegetative_growth",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 90,
    source: "Soybean + Vegetative growth + Irrigation",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain suitable soil moisture.",
        "Avoid unnecessary irrigation when rainfall has supplied adequate moisture.",
        "Avoid prolonged waterlogging.",
        "Use moisture-conserving land configuration where appropriate."
      ],

      whenToDo:
        "Check soil moisture and rainfall before irrigation; provide water only when crop requirement and soil condition justify it.",

      monitor: [
        "Leaf wilting.",
        "Soil moisture.",
        "Plant growth.",
        "Standing water.",
        "Uneven crop development."
      ],

      fertilizer: [
        "Follow soil-test-based fertilizer recommendations.",
        "Avoid unnecessary nitrogen in a well-nodulated crop."
      ],

      irrigation: [
        "Avoid uneven irrigation.",
        "Prevent severe moisture stress.",
        "Prevent waterlogging."
      ],

      pestCare: [
        "Continue regular pest scouting."
      ],

      soilCare: [
        "Maintain good drainage.",
        "Use BBF or other moisture-conserving methods where locally suitable."
      ],

      weatherCare: [
        "Adjust irrigation according to rainfall and dry spells."
      ],

      caution:
        "Soybean water requirement depends on rainfall, soil type, crop stage and field drainage."
    }
  },

  {
    id: "soybean_vegetative_irrigation_mr",
    crop: "soybean",
    stage: "vegetative_growth",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 90,
    source: "Soybean + Vegetative growth + Irrigation",
    language: "mr",

    sections: {
      whatToDo: [
        "योग्य मृदा आर्द्रता राखा.",
        "पावसाने पुरेशी आर्द्रता पुरवली असेल तर अनावश्यक सिंचन टाळा.",
        "दीर्घकाळ पाणी साचणे टाळा.",
        "योग्य तेथे आर्द्रता-संरक्षण जमीन रचना वापरा."
      ],

      whenToDo:
        "सिंचनापूर्वी मृदा आर्द्रता आणि पाऊस तपासा; फक्त पिकाची गरज आणि मृदा स्थिती समर्थन देते तेव्हाच पाणी द्या.",

      monitor: [
        "पानांचे कोमेजणे.",
        "मृदा आर्द्रता.",
        "वनस्पती वाढ.",
        "साचलेले पाणी.",
        "असमान पीक विकास."
      ],

      fertilizer: [
        "मृदा-चाचणी-आधारित खत शिफारशींचे अनुसरण करा.",
        "चांगली गाठी निर्मिती असलेल्या पिकात अनावश्यक नत्र टाळा."
      ],

      irrigation: [
        "असमान सिंचन टाळा.",
        "तीव्र ओलावा ताण प्रतिबंधित करा.",
        "पाणी साचणे प्रतिबंधित करा."
      ],

      pestCare: [
        "नियमित कीड पाहणी सुरू ठेवा."
      ],

      soilCare: [
        "उत्तम निचरा राखा.",
        "स्थानिक पातळीवर योग्य असेल तेथे BBF किंवा इतर आर्द्रता-संरक्षण पद्धती वापरा."
      ],

      weatherCare: [
        "पाऊस आणि कोरड्या काळानुसार सिंचन समायोजित करा."
      ],

      caution:
        "सोयाबीनची पाण्याची गरज पाऊस, मृदा प्रकार, पीक अवस्था आणि शेतातील निचरा यावर अवलंबून असते."
    }
  },

  {
    id: "soybean_vegetative_irrigation_hi",
    crop: "soybean",
    stage: "vegetative_growth",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 90,
    source: "Soybean + Vegetative growth + Irrigation",
    language: "hi",

    sections: {
      whatToDo: [
        "उपयुक्त मृदा नमी बनाए रखें।",
        "जब वर्षा ने पर्याप्त नमी प्रदान की हो तो अनावश्यक सिंचाई से बचें।",
        "लंबे समय तक जल जमाव से बचें।",
        "जहाँ उपयुक्त हो नमी-संरक्षण भूमि विन्यास का उपयोग करें।"
      ],

      whenToDo:
        "सिंचाई से पहले मृदा नमी और वर्षा की जाँच करें; केवल तभी पानी दें जब फसल की आवश्यकता और मृदा की स्थिति उचित हो।",

      monitor: [
        "पत्तियों का मुरझाना।",
        "मृदा नमी।",
        "पौधे की वृद्धि।",
        "जमा पानी।",
        "असमान फसल विकास।"
      ],

      fertilizer: [
        "मृदा-परीक्षण-आधारित उर्वरक अनुशंसाओं का पालन करें।",
        "अच्छी गाँठ निर्माण वाली फसल में अनावश्यक नाइट्रोजन से बचें।"
      ],

      irrigation: [
        "असमान सिंचाई से बचें।",
        "गंभीर नमी तनाव को रोकें।",
        "जल जमाव को रोकें।"
      ],

      pestCare: [
        "नियमित कीट निगरानी जारी रखें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।",
        "जहाँ स्थानीय रूप से उपयुक्त हो BBF या अन्य नमी-संरक्षण विधियों का उपयोग करें।"
      ],

      weatherCare: [
        "वर्षा और शुष्क अवधि के अनुसार सिंचाई समायोजित करें।"
      ],

      caution:
        "सोयाबीन की पानी की आवश्यकता वर्षा, मृदा प्रकार, फसल चरण और खेत की जल निकासी पर निर्भर करती है।"
    }
  },


  /* =======================================================
     24. MAIZE — VEGETATIVE — FERTILIZER
  ======================================================= */

  {
    id: "maize_vegetative_fertilizer",
    crop: "maize",
    stage: "vegetative_growth",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 90,
    source: "Maize + Vegetative growth + Nutrient management",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain balanced nutrient availability.",
        "Use split nitrogen application where recommended.",
        "Use soil-test information to correct nutrient deficiencies.",
        "Avoid fertilizer application to severely dry soil.",
        "Maintain adequate moisture for nutrient uptake."
      ],

      whenToDo:
        "Apply scheduled nutrient doses according to the maize hybrid, soil fertility and crop stage.",

      monitor: [
        "Leaf colour.",
        "Plant vigor.",
        "Leaf yellowing.",
        "Uneven growth.",
        "Excessive vegetative growth.",
        "Nutrient deficiency symptoms."
      ],

      fertilizer: [
        "Follow the locally recommended maize NPK schedule.",
        "Use split nitrogen application when recommended.",
        "Calculate urea quantity from the required nitrogen dose.",
        "Avoid excessive nitrogen.",
        "Do not repeat the entire fertilizer program during vegetative growth if the scheduled dose has already been applied."
      ],

      irrigation: [
        "Maintain adequate moisture for nutrient uptake."
      ],

      pestCare: [
        "Continue crop scouting."
      ],

      soilCare: [
        "Maintain good drainage.",
        "Use soil testing where available."
      ],

      weatherCare: [
        "Adjust nutrient and irrigation operations after heavy rainfall."
      ],

      caution:
        "Exact maize fertilizer quantity depends on hybrid, soil test, season, irrigation and local recommendation."
    }
  },

  {
    id: "maize_vegetative_fertilizer_mr",
    crop: "maize",
    stage: "vegetative_growth",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 90,
    source: "Maize + Vegetative growth + Nutrient management",
    language: "mr",

    sections: {
      whatToDo: [
        "संतुलित पोषक उपलब्धता राखा.",
        "शिफारस केल्यास विभाजित नत्र वापर वापरा.",
        "पोषक तत्वांच्या कमतरता सुधारण्यासाठी मृदा चाचणी माहिती वापरा.",
        "अत्यंत कोरड्या मृदेवर खत वापर टाळा.",
        "पोषक द्रव्ये शोषण्यासाठी पुरेशी आर्द्रता राखा."
      ],

      whenToDo:
        "मका संकरित, मृदा सुपीकता आणि पीक अवस्थेनुसार निश्चित पोषक मात्रा लावा.",

      monitor: [
        "पानांचा रंग.",
        "वनस्पतींचा जोम.",
        "पाने पिवळी पडणे.",
        "असमान वाढ.",
        "अत्यधिक वाढीव वाढ.",
        "पोषक तत्वांच्या कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "स्थानिक शिफारस केलेल्या मका NPK वेळापत्रकाचे अनुसरण करा.",
        "शिफारस केल्यास विभाजित नत्र वापर वापरा.",
        "आवश्यक नत्र मात्रेवरून युरियाची मात्रा मोजा.",
        "अत्यधिक नत्र टाळा.",
        "निश्चित मात्रा आधीच लावली असेल तर वाढीव वाढीच्या काळात संपूर्ण खत कार्यक्रम पुन्हा लावू नका."
      ],

      irrigation: [
        "पोषक द्रव्ये शोषण्यासाठी पुरेशी आर्द्रता राखा."
      ],

      pestCare: [
        "पीक पाहणी सुरू ठेवा."
      ],

      soilCare: [
        "उत्तम निचरा राखा.",
        "उपलब्ध असेल तेथे मृदा चाचणी वापरा."
      ],

      weatherCare: [
        "मुसळधार पावसानंतर पोषक आणि सिंचन कार्ये समायोजित करा."
      ],

      caution:
        "मक्याची खताची नेमकी मात्रा संकरित, मृदा चाचणी, हंगाम, सिंचन आणि स्थानिक शिफारसीवर अवलंबून असते."
    }
  },

  {
    id: "maize_vegetative_fertilizer_hi",
    crop: "maize",
    stage: "vegetative_growth",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 90,
    source: "Maize + Vegetative growth + Nutrient management",
    language: "hi",

    sections: {
      whatToDo: [
        "संतुलित पोषक उपलब्धता बनाए रखें।",
        "सिफारिश करने पर विभाजित नाइट्रोजन आवेदन का उपयोग करें।",
        "पोषक तत्वों की कमी को ठीक करने के लिए मृदा परीक्षण जानकारी का उपयोग करें।",
        "अत्यंत सूखी मृदा पर उर्वरक आवेदन से बचें।",
        "पोषक तत्वों के अवशोषण के लिए पर्याप्त नमी बनाए रखें।"
      ],

      whenToDo:
        "मक्का संकर, मृदा उर्वरता और फसल चरण के अनुसार निर्धारित पोषक मात्रा लागू करें।",

      monitor: [
        "पत्तियों का रंग।",
        "पौधों की ताकत।",
        "पत्तियों का पीला पड़ना।",
        "असमान वृद्धि।",
        "अत्यधिक वानस्पतिक वृद्धि।",
        "पोषक तत्वों की कमी के लक्षण।"
      ],

      fertilizer: [
        "स्थानीय रूप से अनुशंसित मक्का NPK कार्यक्रम का पालन करें।",
        "सिफारिश करने पर विभाजित नाइट्रोजन आवेदन का उपयोग करें।",
        "आवश्यक नाइट्रोजन मात्रा से यूरिया मात्रा की गणना करें।",
        "अत्यधिक नाइट्रोजन से बचें।",
        "यदि निर्धारित मात्रा पहले से लागू की गई है तो वानस्पतिक वृद्धि के दौरान पूरे उर्वरक कार्यक्रम को दोहराएं नहीं।"
      ],

      irrigation: [
        "पोषक तत्वों के अवशोषण के लिए पर्याप्त नमी बनाए रखें।"
      ],

      pestCare: [
        "फसल निगरानी जारी रखें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।",
        "उपलब्ध होने पर मृदा परीक्षण का उपयोग करें।"
      ],

      weatherCare: [
        "भारी वर्षा के बाद पोषक और सिंचाई संचालन को समायोजित करें।"
      ],

      caution:
        "सटीक मक्का उर्वरक मात्रा संकर, मृदा परीक्षण, मौसम, सिंचाई और स्थानीय अनुशंसा पर निर्भर करती है।"
    }
  },


  /* =======================================================
     25. MAIZE — VEGETATIVE — IRRIGATION
  ======================================================= */

  {
    id: "maize_vegetative_irrigation",
    crop: "maize",
    stage: "vegetative_growth",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 90,
    source: "Maize + Vegetative growth + Irrigation",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain adequate moisture during active vegetative growth.",
        "Check soil moisture before irrigation.",
        "Avoid severe moisture stress.",
        "Avoid prolonged waterlogging.",
        "Adjust irrigation according to rainfall."
      ],

      whenToDo:
        "Check the active root zone regularly and irrigate when soil moisture becomes inadequate.",

      monitor: [
        "Leaf rolling.",
        "Soil moisture.",
        "Plant height.",
        "Plant vigor.",
        "Uneven growth.",
        "Standing water."
      ],

      fertilizer: [
        "Apply fertilizer according to the scheduled nutrient program.",
        "Avoid applying fertilizer to extremely dry soil without adequate moisture."
      ],

      irrigation: [
        "Maintain suitable root-zone moisture.",
        "Avoid water stress during important growth periods.",
        "Reduce unnecessary irrigation after rainfall."
      ],

      pestCare: [
        "Monitor leaves and growing points for insect activity."
      ],

      soilCare: [
        "Maintain good drainage."
      ],

      weatherCare: [
        "Increase irrigation attention during hot and dry weather."
      ],

      caution:
        "Maize irrigation requirement depends on soil, rainfall, temperature, crop density and production system."
    }
  },

  {
    id: "maize_vegetative_irrigation_mr",
    crop: "maize",
    stage: "vegetative_growth",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 90,
    source: "Maize + Vegetative growth + Irrigation",
    language: "mr",

    sections: {
      whatToDo: [
        "सक्रिय वाढीव वाढीच्या काळात पुरेशी आर्द्रता राखा.",
        "सिंचनापूर्वी मृदा आर्द्रता तपासा.",
        "तीव्र ओलावा ताण टाळा.",
        "दीर्घकाळ पाणी साचणे टाळा.",
        "पावसानुसार सिंचन समायोजित करा."
      ],

      whenToDo:
        "सक्रिय मूळ क्षेत्राची नियमितपणे तपासणी करा आणि मृदा आर्द्रता अपुरी झाल्यावर सिंचन करा.",

      monitor: [
        "पानांची वाकडी होणे.",
        "मृदा आर्द्रता.",
        "वनस्पतीची उंची.",
        "वनस्पतींचा जोम.",
        "असमान वाढ.",
        "साचलेले पाणी."
      ],

      fertilizer: [
        "निश्चित पोषक कार्यक्रमानुसार खत लावा.",
        "पुरेशी आर्द्रता नसताना अत्यंत कोरड्या मृदेवर खत लावणे टाळा."
      ],

      irrigation: [
        "योग्य मूळ क्षेत्र आर्द्रता राखा.",
        "महत्त्वाच्या वाढीच्या कालावधीत पाण्याचा ताण टाळा.",
        "पावसानंतर अनावश्यक सिंचन कमी करा."
      ],

      pestCare: [
        "कीड क्रियाकलापांसाठी पाने आणि वाढीचे बिंदू तपासा."
      ],

      soilCare: [
        "उत्तम निचरा राखा."
      ],

      weatherCare: [
        "उष्ण आणि कोरड्या हवामानात सिंचनाकडे अधिक लक्ष द्या."
      ],

      caution:
        "मक्याची सिंचन आवश्यकता मृदा, पाऊस, तापमान, पीक घनता आणि उत्पादन प्रणालीवर अवलंबून असते."
    }
  },

  {
    id: "maize_vegetative_irrigation_hi",
    crop: "maize",
    stage: "vegetative_growth",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 90,
    source: "Maize + Vegetative growth + Irrigation",
    language: "hi",

    sections: {
      whatToDo: [
        "सक्रिय वानस्पतिक वृद्धि के दौरान पर्याप्त नमी बनाए रखें।",
        "सिंचाई से पहले मृदा नमी की जाँच करें।",
        "गंभीर नमी तनाव से बचें।",
        "लंबे समय तक जल जमाव से बचें।",
        "वर्षा के अनुसार सिंचाई समायोजित करें।"
      ],

      whenToDo:
        "सक्रिय जड़ क्षेत्र की नियमित जाँच करें और जब मृदा नमी अपर्याप्त हो जाए तो सिंचाई करें।",

      monitor: [
        "पत्तियों का मुड़ना।",
        "मृदा नमी।",
        "पौधे की ऊँचाई।",
        "पौधों की ताकत।",
        "असमान वृद्धि।",
        "जमा पानी।"
      ],

      fertilizer: [
        "निर्धारित पोषक कार्यक्रम के अनुसार उर्वरक लगाएं।",
        "पर्याप्त नमी के बिना अत्यंत सूखी मृदा पर उर्वरक लगाने से बचें।"
      ],

      irrigation: [
        "उपयुक्त जड़ क्षेत्र नमी बनाए रखें।",
        "महत्वपूर्ण वृद्धि अवधि के दौरान पानी के तनाव से बचें।",
        "वर्षा के बाद अनावश्यक सिंचाई कम करें।"
      ],

      pestCare: [
        "कीट गतिविधि के लिए पत्तियों और बढ़ते बिंदुओं की निगरानी करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।"
      ],

      weatherCare: [
        "गर्म और शुष्क मौसम के दौरान सिंचाई पर अधिक ध्यान दें।"
      ],

      caution:
        "मक्का सिंचाई आवश्यकता मृदा, वर्षा, तापमान, फसल घनत्व और उत्पादन प्रणाली पर निर्भर करती है।"
    }
  },


  /* =======================================================
     26. CHICKPEA — FLOWERING — IRRIGATION
  ======================================================= */

  {
    id: "chickpea_flowering_irrigation",
    crop: "chickpea",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 95,
    source: "Chickpea + Flowering + Irrigation",
    language: "en",

    sections: {
      whatToDo: [
        "Avoid severe moisture stress during flowering.",
        "Check soil moisture before irrigation.",
        "Provide protective irrigation when locally recommended and water is available.",
        "Avoid unnecessary frequent irrigation.",
        "Maintain field drainage."
      ],

      whenToDo:
        "Check soil moisture before irrigation and consider rainfall, soil type and available water.",

      monitor: [
        "Flowering.",
        "Leaf wilting.",
        "Soil moisture.",
        "Waterlogging.",
        "Pod formation after flowering."
      ],

      fertilizer: [
        "Avoid unnecessary nitrogen because chickpea is a legume.",
        "Follow soil-test-based phosphorus and other nutrient recommendations."
      ],

      irrigation: [
        "Provide moisture when required during critical reproductive growth.",
        "Avoid prolonged waterlogging."
      ],

      pestCare: [
        "Monitor flowers and developing pods for insect activity."
      ],

      soilCare: [
        "Maintain good drainage."
      ],

      weatherCare: [
        "Adjust irrigation after rainfall."
      ],

      caution:
        "ICAR Maharashtra advisory material identifies flowering and pod filling as critical stages for chickpea irrigation where irrigation is available. Actual irrigation depends on soil and weather."
    }
  },

  {
    id: "chickpea_flowering_irrigation_mr",
    crop: "chickpea",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 95,
    source: "Chickpea + Flowering + Irrigation",
    language: "mr",

    sections: {
      whatToDo: [
        "फुलोऱ्याच्या काळात तीव्र ओलावा ताण टाळा.",
        "सिंचनापूर्वी मृदा आर्द्रता तपासा.",
        "स्थानिक पातळीवर शिफारस केल्यास आणि पाणी उपलब्ध असेल तेव्हा संरक्षणात्मक सिंचन द्या.",
        "अनावश्यक वारंवार सिंचन टाळा.",
        "शेतातील निचरा राखा."
      ],

      whenToDo:
        "सिंचनापूर्वी मृदा आर्द्रता तपासा आणि पाऊस, मृदा प्रकार आणि उपलब्ध पाणी विचारात घ्या.",

      monitor: [
        "फुलोरा.",
        "पानांचे कोमेजणे.",
        "मृदा आर्द्रता.",
        "पाणी साचणे.",
        "फुलोऱ्यानंतर शेंगा निर्मिती."
      ],

      fertilizer: [
        "हरभरा हे शेंगायुक्त पीक असल्याने अनावश्यक नत्र टाळा.",
        "मृदा-चाचणी-आधारित फॉस्फरस आणि इतर पोषक शिफारशींचे अनुसरण करा."
      ],

      irrigation: [
        "गंभीर प्रजनन वाढीदरम्यान आवश्यकतेनुसार आर्द्रता द्या.",
        "दीर्घकाळ पाणी साचणे टाळा."
      ],

      pestCare: [
        "कीड क्रियाकलापांसाठी फुले आणि विकसित होणार्या शेंगांचे निरीक्षण करा."
      ],

      soilCare: [
        "उत्तम निचरा राखा."
      ],

      weatherCare: [
        "पावसानंतर सिंचन समायोजित करा."
      ],

      caution:
        "ICAR महाराष्ट्र सल्लागार साहित्याने सिंचन उपलब्ध असल्यास हरभऱ्याच्या सिंचनासाठी फुलोरा आणि शेंगा भरणे हे गंभीर टप्पे ओळखले आहेत. वास्तविक सिंचन मृदा आणि हवामानावर अवलंबून असते."
    }
  },

  {
    id: "chickpea_flowering_irrigation_hi",
    crop: "chickpea",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 95,
    source: "Chickpea + Flowering + Irrigation",
    language: "hi",

    sections: {
      whatToDo: [
        "फूल आने के दौरान गंभीर नमी तनाव से बचें।",
        "सिंचाई से पहले मृदा नमी की जाँच करें।",
        "जब स्थानीय रूप से अनुशंसित हो और पानी उपलब्ध हो तो सुरक्षात्मक सिंचाई प्रदान करें।",
        "अनावश्यक बार-बार सिंचाई से बचें।",
        "खेत की जल निकासी बनाए रखें।"
      ],

      whenToDo:
        "सिंचाई से पहले मृदा नमी की जाँच करें और वर्षा, मृदा प्रकार और उपलब्ध पानी पर विचार करें।",

      monitor: [
        "फूल आना।",
        "पत्तियों का मुरझाना।",
        "मृदा नमी।",
        "जल जमाव।",
        "फूल आने के बाद फली निर्माण।"
      ],

      fertilizer: [
        "चना एक दलहनी फसल है, इसलिए अनावश्यक नाइट्रोजन से बचें।",
        "मृदा-परीक्षण-आधारित फास्फोरस और अन्य पोषक अनुशंसाओं का पालन करें।"
      ],

      irrigation: [
        "महत्वपूर्ण प्रजनन वृद्धि के दौरान आवश्यकता होने पर नमी प्रदान करें।",
        "लंबे समय तक जल जमाव से बचें।"
      ],

      pestCare: [
        "कीट गतिविधि के लिए फूलों और विकासशील फलियों की निगरानी करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।"
      ],

      weatherCare: [
        "वर्षा के बाद सिंचाई समायोजित करें।"
      ],

      caution:
        "ICAR महाराष्ट्र सलाहकार सामग्री ने सिंचाई उपलब्ध होने पर चने की सिंचाई के लिए फूल आना और फली भरना महत्वपूर्ण चरणों के रूप में पहचाना है। वास्तविक सिंचाई मृदा और मौसम पर निर्भर करती है।"
    }
  },


  /* =======================================================
     27. GROUNDNUT — FLOWERING — GENERAL
  ======================================================= */

  {
    id: "groundnut_flowering_general",
    crop: "groundnut",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "general_care",
    matchScore: 90,
    source: "Groundnut + Flowering + General care",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain suitable soil moisture during flowering and pegging.",
        "Keep weeds under control during the critical competition period.",
        "Monitor flowers and developing pegs.",
        "Maintain suitable soil condition for peg penetration.",
        "Avoid prolonged waterlogging."
      ],

      whenToDo:
        "Inspect the crop regularly and manage moisture and weeds according to crop stage.",

      monitor: [
        "Flowering.",
        "Peg formation.",
        "Weed pressure.",
        "Leaf colour.",
        "Pest activity.",
        "Soil moisture."
      ],

      fertilizer: [
        "Follow soil-test-based nutrient recommendations.",
        "Pay attention to calcium and sulphur where locally recommended."
      ],

      irrigation: [
        "Avoid severe moisture stress during flowering and pegging.",
        "Avoid prolonged waterlogging."
      ],

      pestCare: [
        "Scout leaves and flowers regularly.",
        "Identify pests before treatment."
      ],

      soilCare: [
        "Maintain suitable loose soil conditions for pegging.",
        "Avoid unnecessary compaction."
      ],

      weatherCare: [
        "Adjust irrigation after rainfall."
      ],

      caution:
        "Groundnut nutrient and irrigation requirements vary with soil, variety, rainfall and production system."
    }
  },

  {
    id: "groundnut_flowering_general_mr",
    crop: "groundnut",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "general_care",
    matchScore: 90,
    source: "Groundnut + Flowering + General care",
    language: "mr",

    sections: {
      whatToDo: [
        "फुलोरा आणि शेंगा धरण्याच्या काळात योग्य मृदा आर्द्रता राखा.",
        "गंभीर स्पर्धा कालावधीत तण नियंत्रणात ठेवा.",
        "फुले आणि विकसित होणार्या शेंगांचे निरीक्षण करा.",
        "शेंगा धरण्यासाठी योग्य मृदा स्थिती राखा.",
        "दीर्घकाळ पाणी साचणे टाळा."
      ],

      whenToDo:
        "पिकाची नियमितपणे तपासणी करा आणि पीक अवस्थेनुसार आर्द्रता आणि तण व्यवस्थापित करा.",

      monitor: [
        "फुलोरा.",
        "शेंगा निर्मिती.",
        "तणांचा दबाव.",
        "पानांचा रंग.",
        "कीड क्रियाकलाप.",
        "मृदा आर्द्रता."
      ],

      fertilizer: [
        "मृदा-चाचणी-आधारित पोषक शिफारशींचे अनुसरण करा.",
        "स्थानिक पातळीवर शिफारस केल्यास कॅल्शियम आणि सल्फरकडे लक्ष द्या."
      ],

      irrigation: [
        "फुलोरा आणि शेंगा धरण्याच्या काळात तीव्र ओलावा ताण टाळा.",
        "दीर्घकाळ पाणी साचणे टाळा."
      ],

      pestCare: [
        "पाने आणि फुलांची नियमितपणे पाहणी करा.",
        "उपचारापूर्वी किडी ओळखा."
      ],

      soilCare: [
        "शेंगा धरण्यासाठी योग्य सैल मृदा स्थिती राखा.",
        "अनावश्यक संक्षेपण टाळा."
      ],

      weatherCare: [
        "पावसानंतर सिंचन समायोजित करा."
      ],

      caution:
        "शेंगदाण्याच्या पोषक आणि सिंचनाच्या आवश्यकता मृदा, वाण, पाऊस आणि उत्पादन प्रणालीनुसार बदलतात."
    }
  },

  {
    id: "groundnut_flowering_general_hi",
    crop: "groundnut",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "general_care",
    matchScore: 90,
    source: "Groundnut + Flowering + General care",
    language: "hi",

    sections: {
      whatToDo: [
        "फूल आने और पेगिंग के दौरान उपयुक्त मृदा नमी बनाए रखें।",
        "महत्वपूर्ण प्रतिस्पर्धा अवधि के दौरान खरपतवार को नियंत्रण में रखें।",
        "फूलों और विकासशील पेगों की निगरानी करें।",
        "पेग प्रवेश के लिए उपयुक्त मृदा स्थिति बनाए रखें।",
        "लंबे समय तक जल जमाव से बचें।"
      ],

      whenToDo:
        "फसल का नियमित निरीक्षण करें और फसल चरण के अनुसार नमी और खरपतवार का प्रबंधन करें।",

      monitor: [
        "फूल आना।",
        "पेग गठन।",
        "खरपतवार का दबाव।",
        "पत्तियों का रंग।",
        "कीट गतिविधि।",
        "मृदा नमी।"
      ],

      fertilizer: [
        "मृदा-परीक्षण-आधारित पोषक अनुशंसाओं का पालन करें।",
        "जहाँ स्थानीय रूप से अनुशंसित हो कैल्शियम और सल्फर पर ध्यान दें।"
      ],

      irrigation: [
        "फूल आने और पेगिंग के दौरान गंभीर नमी तनाव से बचें।",
        "लंबे समय तक जल जमाव से बचें।"
      ],

      pestCare: [
        "पत्तियों और फूलों का नियमित निरीक्षण करें।",
        "उपचार से पहले कीटों की पहचान करें।"
      ],

      soilCare: [
        "पेगिंग के लिए उपयुक्त ढीली मृदा स्थिति बनाए रखें।",
        "अनावश्यक संघनन से बचें।"
      ],

      weatherCare: [
        "वर्षा के बाद सिंचाई समायोजित करें।"
      ],

      caution:
        "मूंगफली की पोषक और सिंचाई आवश्यकताएँ मृदा, किस्म, वर्षा और उत्पादन प्रणाली के साथ भिन्न होती हैं।"
    }
  },


  /* =======================================================
     28. CHILLI — FRUITING — PEST
  ======================================================= */

  {
    id: "chilli_fruiting_pest",
    crop: "chilli",
    stage: "fruiting",
    state: "*",
    district: "*",
    question: "pest_monitoring",
    matchScore: 95,
    source: "Chilli + Fruiting + Pest monitoring",
    language: "en",

    sections: {
      whatToDo: [
        "Inspect young leaves, shoots, flowers and fruits regularly.",
        "Look for sucking-pest injury and distorted new growth.",
        "Remove severely affected plant parts where practical.",
        "Maintain field sanitation.",
        "Use integrated pest-management practices."
      ],

      whenToDo:
        "Scout at least twice a week and increase monitoring when pest activity is observed.",

      monitor: [
        "Leaf curling.",
        "Silvery feeding injury.",
        "Aphid-like insects.",
        "Mite-related symptoms.",
        "Fruit damage.",
        "Flower drop.",
        "Distorted new growth."
      ],

      fertilizer: [
        "Maintain balanced nutrition.",
        "Avoid excessive nitrogen."
      ],

      irrigation: [
        "Maintain uniform soil moisture.",
        "Avoid waterlogging."
      ],

      pestCare: [
        "Identify the pest before selecting a control product.",
        "Use integrated pest management.",
        "Follow locally approved recommendations."
      ],

      soilCare: [
        "Maintain good drainage."
      ],

      weatherCare: [
        "Increase scouting during hot and dry weather."
      ],

      caution:
        "Confirm the pest before treatment. Do not select a pesticide only from a general visual symptom."
    }
  },

  {
    id: "chilli_fruiting_pest_mr",
    crop: "chilli",
    stage: "fruiting",
    state: "*",
    district: "*",
    question: "pest_monitoring",
    matchScore: 95,
    source: "Chilli + Fruiting + Pest monitoring",
    language: "mr",

    sections: {
      whatToDo: [
        "तरुण पाने, कोंब, फुले आणि फळांची नियमितपणे तपासणी करा.",
        "शोषक कीडांच्या जखमा आणि विकृत नवीन वाढ पहा.",
        "गंभीरपणे प्रभावित वनस्पती भाग शक्य असेल तेथे काढून टाका.",
        "शेताची स्वच्छता राखा.",
        "एकात्मिक कीड व्यवस्थापन पद्धती वापरा."
      ],

      whenToDo:
        "आठवड्यातून किमान दोनदा पाहणी करा आणि कीड क्रियाकलाप दिसल्यास निरीक्षण वाढवा.",

      monitor: [
        "पानांची वाकडी होणे.",
        "चांदीच्या खाद्याच्या जखमा.",
        "ऍफिडसारख्या किडी.",
        "माइट-संबंधित लक्षणे.",
        "फळांचे नुकसान.",
        "फुलांची गळती.",
        "विकृत नवीन वाढ."
      ],

      fertilizer: [
        "संतुलित पोषण राखा.",
        "अत्यधिक नत्र टाळा."
      ],

      irrigation: [
        "एकसमान मृदा आर्द्रता राखा.",
        "पाणी साचणे टाळा."
      ],

      pestCare: [
        "नियंत्रण उत्पादन निवडण्यापूर्वी कीड ओळखा.",
        "एकात्मिक कीड व्यवस्थापन वापरा.",
        "स्थानिक मान्यताप्राप्त शिफारशींचे अनुसरण करा."
      ],

      soilCare: [
        "उत्तम निचरा राखा."
      ],

      weatherCare: [
        "उष्ण आणि कोरड्या हवामानात पाहणी वाढवा."
      ],

      caution:
        "उपचारापूर्वी कीड पुष्टी करा. फक्त सामान्य दृश्य लक्षणावरून कीटकनाशक निवडू नका."
    }
  },

  {
    id: "chilli_fruiting_pest_hi",
    crop: "chilli",
    stage: "fruiting",
    state: "*",
    district: "*",
    question: "pest_monitoring",
    matchScore: 95,
    source: "Chilli + Fruiting + Pest monitoring",
    language: "hi",

    sections: {
      whatToDo: [
        "युवा पत्तियों, टहनियों, फूलों और फलों का नियमित निरीक्षण करें।",
        "चूसने वाले कीटों की चोट और विकृत नए विकास की तलाश करें।",
        "गंभीर रूप से प्रभावित पौधे के भागों को व्यावहारिक रूप से हटा दें।",
        "खेत की सफाई बनाए रखें।",
        "एकीकृत कीट प्रबंधन पद्धतियों का उपयोग करें।"
      ],

      whenToDo:
        "सप्ताह में कम से कम दो बार निरीक्षण करें और कीट गतिविधि दिखने पर निगरानी बढ़ाएँ।",

      monitor: [
        "पत्तियों का मुड़ना।",
        "चांदी जैसी भोजन चोट।",
        "एफिड जैसे कीड़े।",
        "माइट-संबंधित लक्षण।",
        "फलों की क्षति।",
        "फूलों का गिरना।",
        "विकृत नया विकास।"
      ],

      fertilizer: [
        "संतुलित पोषण बनाए रखें।",
        "अत्यधिक नाइट्रोजन से बचें।"
      ],

      irrigation: [
        "समान मृदा नमी बनाए रखें।",
        "जल जमाव से बचें।"
      ],

      pestCare: [
        "नियंत्रण उत्पाद चुनने से पहले कीट की पहचान करें।",
        "एकीकृत कीट प्रबंधन का उपयोग करें।",
        "स्थानीय रूप से अनुमोदित अनुशंसाओं का पालन करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।"
      ],

      weatherCare: [
        "गर्म और शुष्क मौसम के दौरान निगरानी बढ़ाएँ।"
      ],

      caution:
        "उपचार से पहले कीट की पुष्टि करें। केवल एक सामान्य दृश्य लक्षण से कीटनाशक का चयन न करें।"
    }
  },


  /* =======================================================
     29. CHICKPEA — FLOWERING — PEST
  ======================================================= */

  {
    id: "chickpea_flowering_pest",
    crop: "chickpea",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "pest_monitoring",
    matchScore: 90,
    source: "Chickpea + Flowering + Pest monitoring",
    language: "en",

    sections: {
      whatToDo: [
        "Inspect flowers, tender shoots and developing pods.",
        "Look for caterpillars, feeding injury and damaged flowers.",
        "Scout the crop before selecting any treatment.",
        "Remove heavily damaged material where practical.",
        "Maintain field sanitation."
      ],

      whenToDo:
        "Scout regularly during flowering and pod development, with increased monitoring when pest activity is observed.",

      monitor: [
        "Damaged flowers.",
        "Damaged pods.",
        "Leaf feeding.",
        "Caterpillar presence.",
        "Webbing or unusual feeding marks.",
        "Reduced pod formation."
      ],

      fertilizer: [
        "Avoid unnecessary nitrogen.",
        "Follow soil-test-based nutrient management."
      ],

      irrigation: [
        "Avoid severe moisture stress during flowering.",
        "Avoid excessive irrigation."
      ],

      pestCare: [
        "Identify the pest before treatment.",
        "Use integrated pest-management practices.",
        "Follow locally approved control recommendations."
      ],

      soilCare: [
        "Maintain good drainage."
      ],

      weatherCare: [
        "Increase scouting when weather favors pest activity."
      ],

      caution:
        "Visible insects do not automatically mean chemical treatment is required. Confirm the pest and follow locally recommended thresholds."
    }
  },

  {
    id: "chickpea_flowering_pest_mr",
    crop: "chickpea",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "pest_monitoring",
    matchScore: 90,
    source: "Chickpea + Flowering + Pest monitoring",
    language: "mr",

    sections: {
      whatToDo: [
        "फुले, कोवळे कोंब आणि विकसित होणार्या शेंगांची तपासणी करा.",
        "अळ्या, खाद्याच्या जखमा आणि खराब झालेली फुले पहा.",
        "कोणताही उपचार निवडण्यापूर्वी पिकाची पाहणी करा.",
        "गंभीरपणे खराब झालेली सामग्री शक्य असेल तेथे काढून टाका.",
        "शेताची स्वच्छता राखा."
      ],

      whenToDo:
        "फुलोरा आणि शेंगा विकासादरम्यान नियमितपणे पाहणी करा, कीड क्रियाकलाप दिसल्यास वाढीव निरीक्षण करा.",

      monitor: [
        "खराब झालेली फुले.",
        "खराब झालेल्या शेंगा.",
        "पानांचे खाद्य.",
        "अळ्यांची उपस्थिती.",
        "जाळे किंवा असामान्य खाद्याच्या खुणा.",
        "कमी शेंगा निर्मिती."
      ],

      fertilizer: [
        "अनावश्यक नत्र टाळा.",
        "मृदा-चाचणी-आधारित पोषक व्यवस्थापनाचे अनुसरण करा."
      ],

      irrigation: [
        "फुलोऱ्याच्या काळात तीव्र ओलावा ताण टाळा.",
        "अत्यधिक सिंचन टाळा."
      ],

      pestCare: [
        "उपचारापूर्वी कीड ओळखा.",
        "एकात्मिक कीड व्यवस्थापन पद्धती वापरा.",
        "स्थानिक मान्यताप्राप्त नियंत्रण शिफारशींचे अनुसरण करा."
      ],

      soilCare: [
        "उत्तम निचरा राखा."
      ],

      weatherCare: [
        "हवामान कीड क्रियाकलापांना अनुकूल असेल तेव्हा पाहणी वाढवा."
      ],

      caution:
        "दिसणार्या किडींचा अर्थ आपोआप रासायनिक उपचार आवश्यक आहे असा नाही. कीड पुष्टी करा आणि स्थानिक शिफारस केलेल्या थ्रेशोल्डचे अनुसरण करा."
    }
  },

  {
    id: "chickpea_flowering_pest_hi",
    crop: "chickpea",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "pest_monitoring",
    matchScore: 90,
    source: "Chickpea + Flowering + Pest monitoring",
    language: "hi",

    sections: {
      whatToDo: [
        "फूलों, कोमल टहनियों और विकासशील फलियों का निरीक्षण करें।",
        "कैटरपिलर, भोजन की चोट और क्षतिग्रस्त फूलों की तलाश करें।",
        "कोई भी उपचार चुनने से पहले फसल का निरीक्षण करें।",
        "बुरी तरह क्षतिग्रस्त सामग्री को व्यावहारिक रूप से हटा दें।",
        "खेत की सफाई बनाए रखें।"
      ],

      whenToDo:
        "फूल आने और फली विकास के दौरान नियमित निरीक्षण करें, कीट गतिविधि दिखने पर बढ़ी हुई निगरानी करें।",

      monitor: [
        "क्षतिग्रस्त फूल।",
        "क्षतिग्रस्त फलियाँ।",
        "पत्ती भोजन।",
        "कैटरपिलर की उपस्थिति।",
        "जाली या असामान्य भोजन के निशान।",
        "कम फली निर्माण।"
      ],

      fertilizer: [
        "अनावश्यक नाइट्रोजन से बचें।",
        "मृदा-परीक्षण-आधारित पोषक प्रबंधन का पालन करें।"
      ],

      irrigation: [
        "फूल आने के दौरान गंभीर नमी तनाव से बचें।",
        "अत्यधिक सिंचाई से बचें।"
      ],

      pestCare: [
        "उपचार से पहले कीट की पहचान करें।",
        "एकीकृत कीट प्रबंधन पद्धतियों का उपयोग करें।",
        "स्थानीय रूप से अनुमोदित नियंत्रण अनुशंसाओं का पालन करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।"
      ],

      weatherCare: [
        "जब मौसम कीट गतिविधि के अनुकूल हो तो निगरानी बढ़ाएँ।"
      ],

      caution:
        "दिखाई देने वाले कीड़ों का स्वचालित रूप से मतलब यह नहीं है कि रासायनिक उपचार की आवश्यकता है। कीट की पुष्टि करें और स्थानीय रूप से अनुशंसित थ्रेशोल्ड का पालन करें।"
    }
  },


  /* =======================================================
     30. GENERAL — ANY CROP — ANY STAGE — GENERAL CARE
  ======================================================= */

  {
    id: "general_crop_care",
    crop: "*",
    stage: "*",
    state: "*",
    district: "*",
    question: "general_care",
    matchScore: 40,
    source: "General crop-care rule",
    language: "en",

    sections: {
      whatToDo: [
        "Inspect the crop regularly according to its current growth stage.",
        "Maintain suitable soil moisture and field condition.",
        "Keep weeds under control.",
        "Monitor crop growth and plant health.",
        "Use fertilizer or plant-protection inputs only when the crop actually requires them.",
        "Maintain good field sanitation."
      ],

      whenToDo:
        "Inspect the field regularly and respond according to crop stage, soil condition, weather and visible crop changes.",

      monitor: [
        "Crop growth.",
        "Soil moisture.",
        "Leaf colour.",
        "Flowering or fruiting progress.",
        "Pest activity.",
        "Weed pressure.",
        "Unusual changes."
      ],

      fertilizer: [
        "Use soil-test information wherever available.",
        "Follow crop- and region-specific nutrient recommendations.",
        "Avoid applying fertilizer without confirming crop requirement."
      ],

      irrigation: [
        "Irrigate according to crop requirement, soil moisture and rainfall.",
        "Avoid severe moisture stress.",
        "Avoid prolonged waterlogging."
      ],

      pestCare: [
        "Identify pests before selecting a control measure.",
        "Prefer integrated pest-management practices.",
        "Use locally approved products only when treatment is justified."
      ],

      soilCare: [
        "Maintain soil structure and drainage.",
        "Avoid unnecessary compaction."
      ],

      weatherCare: [
        "Adjust irrigation and field operations according to weather conditions.",
        "Increase monitoring after heavy rainfall, prolonged dry weather or extreme temperatures."
      ],

      caution:
        "For exact fertilizer, irrigation or plant-protection recommendations, follow the crop-, variety-, soil- and region-specific agricultural recommendation."
    }
  },

  {
    id: "general_crop_care_mr",
    crop: "*",
    stage: "*",
    state: "*",
    district: "*",
    question: "general_care",
    matchScore: 40,
    source: "General crop-care rule",
    language: "mr",

    sections: {
      whatToDo: [
        "पिकाच्या सध्याच्या वाढीच्या अवस्थेनुसार नियमितपणे तपासणी करा.",
        "योग्य मृदा आर्द्रता आणि शेतातील स्थिती राखा.",
        "तण नियंत्रणात ठेवा.",
        "पीक वाढ आणि वनस्पती आरोग्याचे निरीक्षण करा.",
        "पिकाला प्रत्यक्षात आवश्यकता असेल तेव्हाच खत किंवा वनस्पती-संरक्षण सामग्री वापरा.",
        "उत्तम शेतातील स्वच्छता राखा."
      ],

      whenToDo:
        "शेताची नियमितपणे तपासणी करा आणि पीक अवस्था, मृदा स्थिती, हवामान आणि दिसणार्या पीक बदलांनुसार प्रतिसाद द्या.",

      monitor: [
        "पीक वाढ.",
        "मृदा आर्द्रता.",
        "पानांचा रंग.",
        "फुलोरा किंवा फळधारणेची प्रगती.",
        "कीड क्रियाकलाप.",
        "तणांचा दबाव.",
        "असामान्य बदल."
      ],

      fertilizer: [
        "उपलब्ध असेल तेथे मृदा चाचणी माहिती वापरा.",
        "पीक- आणि प्रदेश-विशिष्ट पोषक शिफारशींचे अनुसरण करा.",
        "पिकाची आवश्यकता पुष्टी न करता खत लावणे टाळा."
      ],

      irrigation: [
        "पीक आवश्यकता, मृदा आर्द्रता आणि पावसानुसार सिंचन करा.",
        "तीव्र ओलावा ताण टाळा.",
        "दीर्घकाळ पाणी साचणे टाळा."
      ],

      pestCare: [
        "नियंत्रण उपाय निवडण्यापूर्वी किडी ओळखा.",
        "एकात्मिक कीड व्यवस्थापन पद्धतींना प्राधान्य द्या.",
        "उपचार योग्य असेल तेव्हाच स्थानिक मान्यताप्राप्त उत्पादने वापरा."
      ],

      soilCare: [
        "मृदा रचना आणि निचरा राखा.",
        "अनावश्यक संक्षेपण टाळा."
      ],

      weatherCare: [
        "हवामान परिस्थितीनुसार सिंचन आणि शेतातील कार्ये समायोजित करा.",
        "मुसळधार पाऊस, दीर्घकाळ कोरडे हवामान किंवा टोकाचे तापमानानंतर निरीक्षण वाढवा."
      ],

      caution:
        "अचूक खत, सिंचन किंवा वनस्पती-संरक्षण शिफारसींसाठी, पीक-, वाण-, मृदा- आणि प्रदेश-विशिष्ट कृषी शिफारसीचे अनुसरण करा."
    }
  },

  {
    id: "general_crop_care_hi",
    crop: "*",
    stage: "*",
    state: "*",
    district: "*",
    question: "general_care",
    matchScore: 40,
    source: "General crop-care rule",
    language: "hi",

    sections: {
      whatToDo: [
        "फसल की वर्तमान वृद्धि अवस्था के अनुसार नियमित निरीक्षण करें।",
        "उपयुक्त मृदा नमी और खेत की स्थिति बनाए रखें।",
        "खरपतवार को नियंत्रण में रखें।",
        "फसल वृद्धि और पौधे के स्वास्थ्य की निगरानी करें।",
        "उर्वरक या पौधे-सुरक्षा इनपुट का उपयोग केवल तभी करें जब फसल को वास्तव में उनकी आवश्यकता हो।",
        "अच्छी खेत सफाई बनाए रखें।"
      ],

      whenToDo:
        "खेत का नियमित निरीक्षण करें और फसल चरण, मृदा स्थिति, मौसम और दिखाई देने वाले फसल परिवर्तनों के अनुसार प्रतिक्रिया दें।",

      monitor: [
        "फसल वृद्धि।",
        "मृदा नमी।",
        "पत्तियों का रंग।",
        "फूल आने या फलने की प्रगति।",
        "कीट गतिविधि।",
        "खरपतवार का दबाव।",
        "असामान्य परिवर्तन।"
      ],

      fertilizer: [
        "उपलब्ध होने पर मृदा परीक्षण जानकारी का उपयोग करें।",
        "फसल- और क्षेत्र-विशिष्ट पोषक अनुशंसाओं का पालन करें।",
        "फसल की आवश्यकता की पुष्टि किए बिना उर्वरक लगाने से बचें।"
      ],

      irrigation: [
        "फसल की आवश्यकता, मृदा नमी और वर्षा के अनुसार सिंचाई करें।",
        "गंभीर नमी तनाव से बचें।",
        "लंबे समय तक जल जमाव से बचें।"
      ],

      pestCare: [
        "नियंत्रण उपाय चुनने से पहले कीटों की पहचान करें।",
        "एकीकृत कीट प्रबंधन पद्धतियों को प्राथमिकता दें।",
        "जब उपचार उचित हो तभी स्थानीय रूप से अनुमोदित उत्पादों का उपयोग करें।"
      ],

      soilCare: [
        "मृदा संरचना और जल निकासी बनाए रखें।",
        "अनावश्यक संघनन से बचें।"
      ],

      weatherCare: [
        "मौसम की स्थिति के अनुसार सिंचाई और खेत संचालन को समायोजित करें।",
        "भारी वर्षा, लंबे समय तक शुष्क मौसम या अत्यधिक तापमान के बाद निगरानी बढ़ाएँ।"
      ],

      caution:
        "सटीक उर्वरक, सिंचाई या पौधे-सुरक्षा अनुशंसाओं के लिए, फसल-, किस्म-, मृदा- और क्षेत्र-विशिष्ट कृषि अनुशंसा का पालन करें।"
    }
  }

];


/* =========================================================
   OPTIONAL TEST COMBINATIONS
   Use these to test your UI.
========================================================= */

export const advisoryTestCombinations = [

  {
    crop: "tomato",
    stage: "flowering",
    state: "maharashtra",
    district: "solapur",
    question: "pest_monitoring"
  },

  {
    crop: "tomato",
    stage: "flowering",
    state: "maharashtra",
    district: "pune",
    question: "irrigation"
  },

  {
    crop: "tomato",
    stage: "flowering",
    state: "maharashtra",
    district: "nashik",
    question: "fertilizer"
  },

  {
    crop: "tomato",
    stage: "fruiting",
    state: "maharashtra",
    district: "solapur",
    question: "fertilizer"
  },

  {
    crop: "tomato",
    stage: "fruit_development",
    state: "maharashtra",
    district: "pune",
    question: "fruiting_monitoring"
  },

  {
    crop: "onion",
    stage: "bulb_development",
    state: "maharashtra",
    district: "nashik",
    question: "irrigation"
  },

  {
    crop: "onion",
    stage: "bulb_development",
    state: "maharashtra",
    district: "pune",
    question: "fertilizer"
  },

  {
    crop: "onion",
    stage: "vegetative_growth",
    state: "maharashtra",
    district: "nashik",
    question: "pest_monitoring"
  },

  {
    crop: "wheat",
    stage: "grain_development",
    state: "maharashtra",
    district: "solapur",
    question: "irrigation"
  },

  {
    crop: "wheat",
    stage: "grain_development",
    state: "maharashtra",
    district: "solapur",
    question: "fertilizer"
  },

  {
    crop: "wheat",
    stage: "harvesting",
    state: "maharashtra",
    district: "pune",
    question: "harvest_preparation"
  },

  {
    crop: "cotton",
    stage: "flowering",
    state: "maharashtra",
    district: "nagpur",
    question: "pest_monitoring"
  },

  {
    crop: "cotton",
    stage: "flowering",
    state: "maharashtra",
    district: "solapur",
    question: "fertilizer"
  },

  {
    crop: "cotton",
    stage: "vegetative_growth",
    state: "maharashtra",
    district: "akola",
    question: "irrigation"
  },

  {
    crop: "rice",
    stage: "vegetative_growth",
    state: "maharashtra",
    district: "kolhapur",
    question: "irrigation"
  },

  {
    crop: "rice",
    stage: "grain_development",
    state: "maharashtra",
    district: "kolhapur",
    question: "fertilizer"
  },

  {
    crop: "sugarcane",
    stage: "vegetative_growth",
    state: "maharashtra",
    district: "solapur",
    question: "general_care"
  },

  {
    crop: "sugarcane",
    stage: "vegetative_growth",
    state: "maharashtra",
    district: "pune",
    question: "irrigation"
  },

  {
    crop: "pomegranate",
    stage: "fruiting",
    state: "maharashtra",
    district: "solapur",
    question: "irrigation"
  },

  {
    crop: "pomegranate",
    stage: "fruiting",
    state: "maharashtra",
    district: "solapur",
    question: "fertilizer"
  },

  {
    crop: "soybean",
    stage: "vegetative_growth",
    state: "maharashtra",
    district: "akola",
    question: "pest_monitoring"
  },

  {
    crop: "soybean",
    stage: "vegetative_growth",
    state: "maharashtra",
    district: "akola",
    question: "irrigation"
  },

  {
    crop: "maize",
    stage: "vegetative_growth",
    state: "maharashtra",
    district: "nagpur",
    question: "irrigation"
  },

  {
    crop: "maize",
    stage: "vegetative_growth",
    state: "maharashtra",
    district: "nagpur",
    question: "fertilizer"
  },

  {
    crop: "chickpea",
    stage: "flowering",
    state: "maharashtra",
    district: "ahmednagar",
    question: "irrigation"
  },

  {
    crop: "chickpea",
    stage: "flowering",
    state: "maharashtra",
    district: "ahmednagar",
    question: "pest_monitoring"
  },

  {
    crop: "groundnut",
    stage: "flowering",
    state: "maharashtra",
    district: "satara",
    question: "general_care"
  },

  {
    crop: "chilli",
    stage: "fruiting",
    state: "maharashtra",
    district: "nashik",
    question: "pest_monitoring"
  },

  {
    crop: "tomato",
    stage: "fruiting",
    state: "maharashtra",
    district: "pune",
    question: "pest_monitoring"
  },

  {
    crop: "tomato",
    stage: "fruiting",
    state: "maharashtra",
    district: "solapur",
    question: "general_care"
  }

];