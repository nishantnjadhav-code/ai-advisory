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
        "फळांच्या वाढीच्या काळात संतुलित पोषण राखा.",
        "शिफारस केलेल्या झाडाच्या बुंध्याभोवतीच्या क्षेत्रात शेणखत आणि रासायनिक खत द्या.",
        "खताची मात्रा ठरवताना झाडाचे वय विचारात घ्या.",
        "पोषक द्रव्यांच्या शोषणासाठी पुरेशी मातीची आर्द्रता राखा."
      ],

      whenToDo:
        "झाडाचे वय, बहार उपचाराचे वेळापत्रक, मातीची स्थिती आणि स्थानिक बागायत शिफारसीनुसार पोषक द्रव्ये द्या.",

      monitor: [
        "फळांची वाढ.",
        "फळांचा आकार.",
        "फळांचा रंग.",
        "पानांचा रंग.",
        "फळांना तडे जाणे.",
        "अति शाकीय वाढ.",
        "पोषक तत्त्वांच्या कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "NHB साहित्यामध्ये महाराष्ट्रातील पाच वर्षांपेक्षा जास्त वयाच्या फळधारणा करणाऱ्या डाळिंबाच्या झाडांसाठी एका विशिष्ट शिफारसीनुसार दरवर्षी प्रति झाड अंदाजे 30–40 किलो शेणखत, 625 ग्रॅम N, 250 ग्रॅम P आणि 250 ग्रॅम K नमूद केले आहे.",
        "नोंदवलेल्या फळधारणा करणाऱ्या झाडांच्या वेळापत्रकात संपूर्ण नत्राची मात्रा एकाच वेळी देण्याऐवजी ती टप्प्यांमध्ये विभागली जाते.",
        "शेणखत आणि रासायनिक खत थेट बुंध्याला लागून न देता शिफारस केलेल्या क्षेत्रात द्यावे.",
        "झाडाचे वय, माती परीक्षण, बागेची पद्धत आणि पिकाची स्थिती यानुसार शिफारस समायोजित करा."
      ],

      irrigation: [
        "मुळांच्या क्षेत्रात तुलनेने एकसमान आर्द्रता राखा.",
        "अति ओले-कोरडे चक्र टाळा."
      ],

      pestCare: [
        "फळे, पाने आणि कोंबांचे निरीक्षण करा."
      ],

      soilCare: [
        "चांगला निचरा राखा.",
        "बागेच्या शिफारसीनुसार सेंद्रिय शेणखत वापरा."
      ],

      weatherCare: [
        "पावसानंतर तसेच उष्ण आणि कोरड्या कालावधीत सिंचन समायोजित करा."
      ],

      caution:
        "उद्धृत खताची मात्रा ही झाडाचे वय आणि विशिष्ट शिफारसीवर आधारित आहे. ती लहान झाडांना किंवा प्रत्येक बागेत आंधळेपणाने लागू करू नका."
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
        "फलों के विकास के दौरान संतुलित पोषण बनाए रखें।",
        "अनुशंसित पेड़ के बेसिन क्षेत्र में खाद और उर्वरक डालें।",
        "उर्वरक की मात्रा तय करते समय पेड़ की आयु को ध्यान में रखें।",
        "पोषक तत्वों के अवशोषण के लिए पर्याप्त मिट्टी की नमी बनाए रखें।"
      ],

      whenToDo:
        "पेड़ की आयु, बहार उपचार कार्यक्रम, मिट्टी की स्थिति और स्थानीय बागवानी अनुशंसा के अनुसार पोषक तत्व दें।",

      monitor: [
        "फलों का विकास।",
        "फलों का आकार।",
        "फलों का रंग।",
        "पत्तियों का रंग।",
        "फलों में दरारें।",
        "अत्यधिक वानस्पतिक वृद्धि।",
        "पोषक तत्वों की कमी के लक्षण।"
      ],

      fertilizer: [
        "NHB सामग्री में महाराष्ट्र के पाँच वर्ष से अधिक आयु वाले फल देने वाले अनार के पेड़ों के लिए एक विशिष्ट अनुशंसा के अनुसार प्रति पेड़ प्रति वर्ष लगभग 30–40 किग्रा FYM, 625 ग्राम N, 250 ग्राम P और 250 ग्राम K की मात्रा बताई गई है।",
        "रिपोर्ट किए गए फल देने वाले पेड़ के कार्यक्रम में पूरी नाइट्रोजन मात्रा एक साथ देने के बजाय उसे अलग-अलग भागों में दिया जाता है।",
        "खाद और उर्वरक को सीधे तने के पास रखने के बजाय अनुशंसित बेसिन क्षेत्र में देना चाहिए।",
        "पेड़ की आयु, मिट्टी परीक्षण, बाग प्रणाली और फसल की स्थिति के अनुसार अनुशंसा को समायोजित करें।"
      ],

      irrigation: [
        "जड़ क्षेत्र में अपेक्षाकृत समान नमी बनाए रखें।",
        "अत्यधिक गीले-सूखे चक्र से बचें।"
      ],

      pestCare: [
        "फलों, पत्तियों और टहनियों की निगरानी करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।",
        "बाग की अनुशंसा के अनुसार जैविक खाद का उपयोग करें।"
      ],

      weatherCare: [
        "वर्षा के बाद तथा गर्म और शुष्क अवधि के दौरान सिंचाई समायोजित करें।"
      ],

      caution:
        "उद्धृत उर्वरक मात्रा पेड़ की आयु और विशिष्ट अनुशंसा पर आधारित है। इसे युवा पेड़ों या हर बाग में आँख बंद करके लागू न करें।"
    }
  },
    /* =======================================================
     31. ONION — BULB DEVELOPMENT — FERTILIZER
  ======================================================= */

  {
    id: "onion_bulb_development_fertilizer",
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
        "Use soil-test information before increasing fertilizer.",
        "Avoid excessive nitrogen during bulb formation.",
        "Apply nutrients according to the recommended crop schedule."
      ],

      whenToDo:
        "Apply nutrients according to crop stage, soil condition and local onion production recommendation.",

      monitor: [
        "Bulb size.",
        "Leaf colour.",
        "Bulb development.",
        "Excessive leaf growth.",
        "Nutrient deficiency symptoms."
      ],

      fertilizer: [
        "Use balanced nutrient management during bulb development.",
        "Avoid excessive nitrogen because it can delay bulb maturity.",
        "Adjust fertilizer according to soil test and crop condition."
      ],

      irrigation: [
        "Maintain suitable soil moisture during bulb development.",
        "Avoid prolonged waterlogging."
      ],

      pestCare: [
        "Monitor leaves and bulbs for pest activity."
      ],

      soilCare: [
        "Maintain good drainage.",
        "Keep the bulb zone free from prolonged standing water."
      ],

      weatherCare: [
        "Adjust irrigation after rainfall and during hot weather."
      ],

      caution:
        "Exact fertilizer requirement depends on soil fertility, variety, crop condition and previous fertilizer application."
    }
  },

  {
    id: "onion_bulb_development_fertilizer_mr",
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
        "गड्डा वाढीच्या काळात संतुलित पोषण राखा.",
        "खत वाढवण्यापूर्वी मृदा चाचणी माहिती वापरा.",
        "गड्डा तयार होताना अत्यधिक नत्र टाळा.",
        "पिकाच्या शिफारस केलेल्या वेळापत्रकानुसार पोषक द्रव्ये द्या."
      ],

      whenToDo:
        "पीक अवस्था, मृदा स्थिती आणि स्थानिक कांदा उत्पादन शिफारसीनुसार पोषक द्रव्ये द्या.",

      monitor: [
        "गड्ड्याचा आकार.",
        "पानांचा रंग.",
        "गड्ड्यांची वाढ.",
        "अत्यधिक पानांची वाढ.",
        "पोषक द्रव्यांच्या कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "गड्डा वाढीच्या काळात संतुलित पोषक व्यवस्थापन करा.",
        "अत्यधिक नत्र टाळा कारण त्यामुळे गड्ड्यांची पक्वता उशिरा होऊ शकते.",
        "मृदा चाचणी आणि पिकाच्या स्थितीनुसार खत व्यवस्थापन समायोजित करा."
      ],

      irrigation: [
        "गड्डा वाढीच्या काळात योग्य मृदा आर्द्रता राखा.",
        "दीर्घकाळ पाणी साचणे टाळा."
      ],

      pestCare: [
        "पाने आणि गड्ड्यांवर किडींचे निरीक्षण करा."
      ],

      soilCare: [
        "उत्तम निचरा राखा.",
        "गड्ड्यांच्या क्षेत्रात दीर्घकाळ पाणी साचू देऊ नका."
      ],

      weatherCare: [
        "पावसानंतर आणि उष्ण हवामानात सिंचन समायोजित करा."
      ],

      caution:
        "खताची नेमकी गरज मृदा सुपीकता, वाण, पिकाची स्थिती आणि मागील खत वापरावर अवलंबून असते."
    }
  },

  {
    id: "onion_bulb_development_fertilizer_hi",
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
        "उर्वरक बढ़ाने से पहले मृदा परीक्षण जानकारी का उपयोग करें।",
        "बल्ब बनने के दौरान अत्यधिक नाइट्रोजन से बचें।",
        "अनुशंसित फसल कार्यक्रम के अनुसार पोषक तत्व दें।"
      ],

      whenToDo:
        "फसल अवस्था, मृदा स्थिति और स्थानीय प्याज उत्पादन अनुशंसा के अनुसार पोषक तत्व लागू करें।",

      monitor: [
        "बल्ब का आकार।",
        "पत्तियों का रंग।",
        "बल्ब विकास।",
        "अत्यधिक पत्तियों की वृद्धि।",
        "पोषक तत्वों की कमी के लक्षण।"
      ],

      fertilizer: [
        "बल्ब विकास के दौरान संतुलित पोषक प्रबंधन रखें।",
        "अत्यधिक नाइट्रोजन से बचें क्योंकि इससे बल्ब की परिपक्वता में देरी हो सकती है।",
        "मृदा परीक्षण और फसल की स्थिति के अनुसार उर्वरक प्रबंधन समायोजित करें।"
      ],

      irrigation: [
        "बल्ब विकास के दौरान उचित मृदा नमी बनाए रखें।",
        "लंबे समय तक जल जमाव से बचें।"
      ],

      pestCare: [
        "पत्तियों और बल्बों में कीट गतिविधि की निगरानी करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।",
        "बल्ब क्षेत्र में लंबे समय तक पानी जमा न होने दें।"
      ],

      weatherCare: [
        "वर्षा के बाद और गर्म मौसम में सिंचाई समायोजित करें।"
      ],

      caution:
        "सटीक उर्वरक आवश्यकता मृदा उर्वरता, किस्म, फसल की स्थिति और पिछले उर्वरक प्रयोग पर निर्भर करती है।"
    }
  },


  /* =======================================================
     32. WHEAT — GRAIN DEVELOPMENT — IRRIGATION
  ======================================================= */

  {
    id: "wheat_grain_development_irrigation",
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
        "Maintain adequate soil moisture during grain development.",
        "Check soil moisture before irrigation.",
        "Avoid severe moisture stress during grain filling.",
        "Avoid unnecessary irrigation after effective rainfall."
      ],

      whenToDo:
        "Irrigate according to soil moisture, rainfall, soil type and crop condition.",

      monitor: [
        "Soil moisture.",
        "Grain filling.",
        "Leaf condition.",
        "Crop lodging.",
        "Standing water."
      ],

      fertilizer: [
        "Avoid unnecessary late fertilizer application.",
        "Use soil-test information for nutrient decisions."
      ],

      irrigation: [
        "Maintain suitable root-zone moisture.",
        "Avoid excessive irrigation during grain development."
      ],

      pestCare: [
        "Monitor crop canopy and developing grains."
      ],

      soilCare: [
        "Maintain good drainage."
      ],

      weatherCare: [
        "Adjust irrigation according to rainfall and temperature."
      ],

      caution:
        "Irrigation frequency depends on soil type, rainfall, temperature and crop condition."
    }
  },

  {
    id: "wheat_grain_development_irrigation_mr",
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
        "दाणे वाढीच्या काळात पुरेशी मृदा आर्द्रता राखा.",
        "सिंचनापूर्वी मृदा आर्द्रता तपासा.",
        "दाणे भरण्याच्या काळात तीव्र ओलावा ताण टाळा.",
        "प्रभावी पावसानंतर अनावश्यक सिंचन टाळा."
      ],

      whenToDo:
        "मृदा आर्द्रता, पाऊस, मृदा प्रकार आणि पिकाच्या स्थितीनुसार सिंचन करा.",

      monitor: [
        "मृदा आर्द्रता.",
        "दाणे भरण्याची स्थिती.",
        "पानांची स्थिती.",
        "पीक लोळण्याची स्थिती.",
        "साचलेले पाणी."
      ],

      fertilizer: [
        "अनावश्यक उशिरा खत देणे टाळा.",
        "पोषक व्यवस्थापनासाठी मृदा चाचणी माहिती वापरा."
      ],

      irrigation: [
        "योग्य मूळ क्षेत्र आर्द्रता राखा.",
        "दाणे वाढीच्या काळात अत्यधिक सिंचन टाळा."
      ],

      pestCare: [
        "पिकाच्या पर्णसंभाराचे आणि विकसित होणाऱ्या दाण्यांचे निरीक्षण करा."
      ],

      soilCare: [
        "उत्तम निचरा राखा."
      ],

      weatherCare: [
        "पाऊस आणि तापमानानुसार सिंचन समायोजित करा."
      ],

      caution:
        "सिंचनाची वारंवारता मृदा प्रकार, पाऊस, तापमान आणि पिकाच्या स्थितीवर अवलंबून असते."
    }
  },

  {
    id: "wheat_grain_development_irrigation_hi",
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
        "दाना विकास के दौरान पर्याप्त मृदा नमी बनाए रखें।",
        "सिंचाई से पहले मृदा नमी की जाँच करें।",
        "दाना भरने के दौरान गंभीर नमी तनाव से बचें।",
        "प्रभावी वर्षा के बाद अनावश्यक सिंचाई से बचें।"
      ],

      whenToDo:
        "मृदा नमी, वर्षा, मृदा प्रकार और फसल की स्थिति के अनुसार सिंचाई करें।",

      monitor: [
        "मृदा नमी।",
        "दाना भरना।",
        "पत्तियों की स्थिति।",
        "फसल का गिरना।",
        "जमा पानी।"
      ],

      fertilizer: [
        "अनावश्यक देर से उर्वरक प्रयोग से बचें।",
        "पोषक तत्व संबंधी निर्णयों के लिए मृदा परीक्षण जानकारी का उपयोग करें।"
      ],

      irrigation: [
        "उचित जड़ क्षेत्र नमी बनाए रखें।",
        "दाना विकास के दौरान अत्यधिक सिंचाई से बचें।"
      ],

      pestCare: [
        "फसल की छतरी और विकसित हो रहे दानों की निगरानी करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।"
      ],

      weatherCare: [
        "वर्षा और तापमान के अनुसार सिंचाई समायोजित करें।"
      ],

      caution:
        "सिंचाई की आवृत्ति मृदा प्रकार, वर्षा, तापमान और फसल की स्थिति पर निर्भर करती है।"
    }
  },


  /* =======================================================
     33. COTTON — VEGETATIVE — PEST MONITORING
  ======================================================= */

  {
    id: "cotton_vegetative_pest_monitoring",
    crop: "cotton",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "pest_monitoring",
    matchScore: 95,
    source: "Cotton + Vegetative growth + Pest monitoring",
    language: "en",

    sections: {
      whatToDo: [
        "Inspect young leaves and tender shoots regularly.",
        "Check the underside of leaves for insects and eggs.",
        "Observe new growth for feeding injury.",
        "Maintain field sanitation."
      ],

      whenToDo:
        "Monitor the crop regularly during vegetative growth and increase scouting when pest activity is observed.",

      monitor: [
        "Leaf curling.",
        "Leaf discoloration.",
        "Insects on young shoots.",
        "Eggs or larvae.",
        "Feeding injury."
      ],

      fertilizer: [
        "Maintain balanced nutrition.",
        "Avoid excessive nitrogen."
      ],

      irrigation: [
        "Maintain suitable soil moisture.",
        "Avoid prolonged waterlogging."
      ],

      pestCare: [
        "Identify the pest before selecting a control measure.",
        "Prefer integrated pest management."
      ],

      soilCare: [
        "Maintain good drainage."
      ],

      weatherCare: [
        "Increase scouting after weather conditions favorable for pest buildup."
      ],

      caution:
        "Confirm pest identity before applying crop-protection treatment."
    }
  },

  {
    id: "cotton_vegetative_pest_monitoring_mr",
    crop: "cotton",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "pest_monitoring",
    matchScore: 95,
    source: "Cotton + Vegetative growth + Pest monitoring",
    language: "mr",

    sections: {
      whatToDo: [
        "कोवळी पाने आणि कोवळ्या कोंबांची नियमित तपासणी करा.",
        "पानांच्या खालील बाजूस किडी आणि अंडी तपासा.",
        "नवीन वाढीवर खाद्याच्या जखमा तपासा.",
        "शेताची स्वच्छता राखा."
      ],

      whenToDo:
        "शाकीय वाढीच्या काळात नियमित निरीक्षण करा आणि कीड क्रियाकलाप दिसल्यास पाहणी वाढवा.",

      monitor: [
        "पानांची वाकडी होणे.",
        "पानांचा रंग बदलणे.",
        "कोवळ्या कोंबांवर किडी.",
        "अंडी किंवा अळ्या.",
        "खाद्याच्या जखमा."
      ],

      fertilizer: [
        "संतुलित पोषण राखा.",
        "अत्यधिक नत्र टाळा."
      ],

      irrigation: [
        "योग्य मृदा आर्द्रता राखा.",
        "दीर्घकाळ पाणी साचणे टाळा."
      ],

      pestCare: [
        "नियंत्रण उपाय निवडण्यापूर्वी कीड ओळखा.",
        "एकात्मिक कीड व्यवस्थापनाला प्राधान्य द्या."
      ],

      soilCare: [
        "उत्तम निचरा राखा."
      ],

      weatherCare: [
        "कीड वाढीस अनुकूल हवामानानंतर पाहणी वाढवा."
      ],

      caution:
        "पीक संरक्षण उपचार करण्यापूर्वी किडीची ओळख निश्चित करा."
    }
  },

  {
    id: "cotton_vegetative_pest_monitoring_hi",
    crop: "cotton",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "pest_monitoring",
    matchScore: 95,
    source: "Cotton + Vegetative growth + Pest monitoring",
    language: "hi",

    sections: {
      whatToDo: [
        "युवा पत्तियों और कोमल टहनियों का नियमित निरीक्षण करें।",
        "पत्तियों की निचली सतह पर कीड़े और अंडों की जाँच करें।",
        "नई वृद्धि पर भोजन के निशान देखें।",
        "खेत की सफाई बनाए रखें।"
      ],

      whenToDo:
        "वानस्पतिक वृद्धि के दौरान नियमित निगरानी करें और कीट गतिविधि दिखाई देने पर निरीक्षण बढ़ाएँ।",

      monitor: [
        "पत्तियों का मुड़ना।",
        "पत्तियों का रंग बदलना।",
        "कोमल टहनियों पर कीड़े।",
        "अंडे या लार्वा।",
        "भोजन की क्षति।"
      ],

      fertilizer: [
        "संतुलित पोषण बनाए रखें।",
        "अत्यधिक नाइट्रोजन से बचें।"
      ],

      irrigation: [
        "उचित मृदा नमी बनाए रखें।",
        "लंबे समय तक जल जमाव से बचें।"
      ],

      pestCare: [
        "नियंत्रण उपाय चुनने से पहले कीट की पहचान करें।",
        "एकीकृत कीट प्रबंधन को प्राथमिकता दें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।"
      ],

      weatherCare: [
        "कीट वृद्धि के अनुकूल मौसम के बाद निगरानी बढ़ाएँ।"
      ],

      caution:
        "फसल सुरक्षा उपचार लागू करने से पहले कीट की पहचान की पुष्टि करें।"
    }
  },


  /* =======================================================
     34. RICE — VEGETATIVE — WEED CONTROL
  ======================================================= */

  {
    id: "rice_vegetative_weed_control",
    crop: "rice",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "weed_control",
    matchScore: 95,
    source: "Rice + Vegetative growth + Weed management",
    language: "en",

    sections: {
      whatToDo: [
        "Inspect the field regularly for weeds.",
        "Remove or control weeds before they compete strongly with the crop.",
        "Maintain suitable field water management.",
        "Use the locally recommended weed-management method."
      ],

      whenToDo:
        "Monitor weeds during vegetative growth and control them at the recommended crop stage.",

      monitor: [
        "Weed density.",
        "Dominant weed types.",
        "Competition around rice plants.",
        "Uneven crop growth."
      ],

      fertilizer: [
        "Avoid increasing fertilizer only because weeds are present.",
        "Maintain balanced crop nutrition."
      ],

      irrigation: [
        "Manage field water according to the rice production system."
      ],

      pestCare: [
        "Continue routine pest monitoring."
      ],

      soilCare: [
        "Maintain suitable soil and water conditions."
      ],

      weatherCare: [
        "Adjust field operations after heavy rainfall."
      ],

      caution:
        "Use only locally recommended weed-control practices and products."
    }
  },

  {
    id: "rice_vegetative_weed_control_mr",
    crop: "rice",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "weed_control",
    matchScore: 95,
    source: "Rice + Vegetative growth + Weed management",
    language: "mr",

    sections: {
      whatToDo: [
        "शेतात तणांची नियमित पाहणी करा.",
        "तणे पिकाशी जास्त स्पर्धा करण्यापूर्वी त्यांचे नियंत्रण करा.",
        "शेतातील पाण्याचे योग्य व्यवस्थापन करा.",
        "स्थानिक शिफारस केलेली तण व्यवस्थापन पद्धत वापरा."
      ],

      whenToDo:
        "शाकीय वाढीच्या काळात तणांचे निरीक्षण करा आणि शिफारस केलेल्या पिकाच्या अवस्थेत त्यांचे नियंत्रण करा.",

      monitor: [
        "तणांची संख्या.",
        "प्रमुख तणांचे प्रकार.",
        "भाताच्या रोपांभोवतीची स्पर्धा.",
        "असमान पिकाची वाढ."
      ],

      fertilizer: [
        "तणे आहेत म्हणून अतिरिक्त खत देऊ नका.",
        "पिकाचे संतुलित पोषण राखा."
      ],

      irrigation: [
        "भात उत्पादन पद्धतीनुसार शेतातील पाण्याचे व्यवस्थापन करा."
      ],

      pestCare: [
        "नियमित कीड निरीक्षण सुरू ठेवा."
      ],

      soilCare: [
        "योग्य मृदा आणि पाणी स्थिती राखा."
      ],

      weatherCare: [
        "मुसळधार पावसानंतर शेतातील कामे समायोजित करा."
      ],

      caution:
        "फक्त स्थानिक शिफारस केलेल्या तण नियंत्रण पद्धती आणि उत्पादनांचा वापर करा."
    }
  },

  {
    id: "rice_vegetative_weed_control_hi",
    crop: "rice",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "weed_control",
    matchScore: 95,
    source: "Rice + Vegetative growth + Weed management",
    language: "hi",

    sections: {
      whatToDo: [
        "खेत में खरपतवार की नियमित जाँच करें।",
        "खरपतवार फसल के साथ अधिक प्रतिस्पर्धा करने से पहले उन्हें नियंत्रित करें।",
        "खेत में उचित जल प्रबंधन बनाए रखें।",
        "स्थानीय रूप से अनुशंसित खरपतवार प्रबंधन विधि का उपयोग करें।"
      ],

      whenToDo:
        "वानस्पतिक वृद्धि के दौरान खरपतवारों की निगरानी करें और अनुशंसित फसल अवस्था पर उनका नियंत्रण करें।",

      monitor: [
        "खरपतवार घनत्व।",
        "प्रमुख खरपतवार प्रकार।",
        "धान के पौधों के आसपास प्रतिस्पर्धा।",
        "असमान फसल वृद्धि।"
      ],

      fertilizer: [
        "खरपतवार मौजूद होने के कारण अतिरिक्त उर्वरक न दें।",
        "फसल का संतुलित पोषण बनाए रखें।"
      ],

      irrigation: [
        "धान उत्पादन प्रणाली के अनुसार खेत के पानी का प्रबंधन करें।"
      ],

      pestCare: [
        "नियमित कीट निगरानी जारी रखें।"
      ],

      soilCare: [
        "उचित मृदा और जल स्थिति बनाए रखें।"
      ],

      weatherCare: [
        "भारी वर्षा के बाद खेत के कार्यों को समायोजित करें।"
      ],

      caution:
        "केवल स्थानीय रूप से अनुशंसित खरपतवार नियंत्रण विधियों और उत्पादों का उपयोग करें।"
    }
  },


  /* =======================================================
     35. SOYBEAN — VEGETATIVE — LEAF HEALTH
  ======================================================= */

  {
    id: "soybean_vegetative_leaf_health",
    crop: "soybean",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "leaf_health",
    matchScore: 95,
    source: "Soybean + Vegetative growth + Leaf health",
    language: "en",

    sections: {
      whatToDo: [
        "Inspect leaves regularly for colour and shape changes.",
        "Check for spots, holes and unusual feeding marks.",
        "Compare affected plants with healthy plants.",
        "Maintain balanced crop nutrition."
      ],

      whenToDo:
        "Inspect leaves regularly during vegetative growth, especially after weather changes.",

      monitor: [
        "Leaf colour.",
        "Leaf spots.",
        "Leaf curling.",
        "Holes or feeding injury.",
        "Uneven plant growth."
      ],

      fertilizer: [
        "Use soil testing to guide nutrient correction.",
        "Avoid unnecessary fertilizer application."
      ],

      irrigation: [
        "Maintain suitable soil moisture."
      ],

      pestCare: [
        "Check leaves for insects and feeding damage."
      ],

      soilCare: [
        "Maintain good drainage."
      ],

      weatherCare: [
        "Increase observation after prolonged wet or hot conditions."
      ],

      caution:
        "Leaf symptoms can have multiple causes; confirm the cause before treatment."
    }
  },

  {
    id: "soybean_vegetative_leaf_health_mr",
    crop: "soybean",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "leaf_health",
    matchScore: 95,
    source: "Soybean + Vegetative growth + Leaf health",
    language: "mr",

    sections: {
      whatToDo: [
        "पानांच्या रंगात आणि आकारात होणारे बदल नियमित तपासा.",
        "डाग, छिद्रे आणि असामान्य खाद्याच्या खुणा तपासा.",
        "प्रभावित झाडांची निरोगी झाडांशी तुलना करा.",
        "पिकाचे संतुलित पोषण राखा."
      ],

      whenToDo:
        "शाकीय वाढीच्या काळात नियमितपणे पानांची तपासणी करा, विशेषतः हवामान बदलानंतर.",

      monitor: [
        "पानांचा रंग.",
        "पानांवरील डाग.",
        "पानांची वाकडी होणे.",
        "छिद्रे किंवा खाद्याचे नुकसान.",
        "असमान पिकाची वाढ."
      ],

      fertilizer: [
        "पोषक द्रव्य व्यवस्थापनासाठी मृदा चाचणी वापरा.",
        "अनावश्यक खत वापर टाळा."
      ],

      irrigation: [
        "योग्य मृदा आर्द्रता राखा."
      ],

      pestCare: [
        "पानांवर किडी आणि खाद्याचे नुकसान तपासा."
      ],

      soilCare: [
        "उत्तम निचरा राखा."
      ],

      weatherCare: [
        "दीर्घकाळ ओले किंवा उष्ण हवामानानंतर निरीक्षण वाढवा."
      ],

      caution:
        "पानांच्या लक्षणांची अनेक कारणे असू शकतात; उपचारापूर्वी कारण निश्चित करा."
    }
  },

  {
    id: "soybean_vegetative_leaf_health_hi",
    crop: "soybean",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "leaf_health",
    matchScore: 95,
    source: "Soybean + Vegetative growth + Leaf health",
    language: "hi",

    sections: {
      whatToDo: [
        "पत्तियों के रंग और आकार में होने वाले बदलावों की नियमित जाँच करें।",
        "धब्बे, छेद और असामान्य भोजन के निशान देखें।",
        "प्रभावित पौधों की स्वस्थ पौधों से तुलना करें।",
        "फसल का संतुलित पोषण बनाए रखें।"
      ],

      whenToDo:
        "वानस्पतिक वृद्धि के दौरान नियमित रूप से पत्तियों की जाँच करें, विशेषकर मौसम परिवर्तन के बाद।",

      monitor: [
        "पत्तियों का रंग।",
        "पत्तियों पर धब्बे।",
        "पत्तियों का मुड़ना।",
        "छेद या भोजन की क्षति।",
        "असमान फसल वृद्धि।"
      ],

      fertilizer: [
        "पोषक तत्व सुधार के लिए मृदा परीक्षण का उपयोग करें।",
        "अनावश्यक उर्वरक प्रयोग से बचें।"
      ],

      irrigation: [
        "उचित मृदा नमी बनाए रखें।"
      ],

      pestCare: [
        "पत्तियों पर कीड़े और भोजन की क्षति की जाँच करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।"
      ],

      weatherCare: [
        "लंबे समय तक गीले या गर्म मौसम के बाद निगरानी बढ़ाएँ।"
      ],

      caution:
        "पत्ती के लक्षणों के कई कारण हो सकते हैं; उपचार से पहले कारण की पुष्टि करें।"
    }
  },


  /* =======================================================
     36. MAIZE — FLOWERING — IRRIGATION_FREQUENCY
  ======================================================= */

  {
    id: "maize_flowering_irrigation_frequency",
    crop: "maize",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "irrigation_frequency",
    matchScore: 95,
    source: "Maize + Flowering + Irrigation frequency",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain adequate moisture during flowering.",
        "Check soil moisture before deciding irrigation frequency.",
        "Avoid severe moisture stress during reproductive growth.",
        "Avoid unnecessary irrigation after rainfall."
      ],

      whenToDo:
        "Water according to soil moisture, rainfall, soil type and crop condition rather than a fixed schedule.",

      monitor: [
        "Soil moisture.",
        "Leaf rolling.",
        "Tassel and silk condition.",
        "Uneven plant growth.",
        "Standing water."
      ],

      fertilizer: [
        "Maintain balanced nutrition.",
        "Avoid unnecessary nitrogen application."
      ],

      irrigation: [
        "Maintain relatively uniform root-zone moisture.",
        "Avoid extreme wet-dry fluctuations."
      ],

      pestCare: [
        "Monitor tassels, leaves and developing ears."
      ],

      soilCare: [
        "Maintain good drainage."
      ],

      weatherCare: [
        "Adjust irrigation during hot weather and after rainfall."
      ],

      caution:
        "Exact irrigation frequency depends on soil, weather, rainfall and irrigation system."
    }
  },

  {
    id: "maize_flowering_irrigation_frequency_mr",
    crop: "maize",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "irrigation_frequency",
    matchScore: 95,
    source: "Maize + Flowering + Irrigation frequency",
    language: "mr",

    sections: {
      whatToDo: [
        "फुलोऱ्याच्या काळात पुरेशी आर्द्रता राखा.",
        "सिंचनाची वारंवारता ठरवण्यापूर्वी मृदा आर्द्रता तपासा.",
        "प्रजनन वाढीच्या काळात तीव्र ओलावा ताण टाळा.",
        "पावसानंतर अनावश्यक सिंचन टाळा."
      ],

      whenToDo:
        "निश्चित वेळापत्रकाऐवजी मृदा आर्द्रता, पाऊस, मृदा प्रकार आणि पिकाच्या स्थितीनुसार पाणी द्या.",

      monitor: [
        "मृदा आर्द्रता.",
        "पानांचे गुंडाळणे.",
        "तुरा आणि रेशमी भागाची स्थिती.",
        "असमान पिकाची वाढ.",
        "साचलेले पाणी."
      ],

      fertilizer: [
        "संतुलित पोषण राखा.",
        "अनावश्यक नत्र वापर टाळा."
      ],

      irrigation: [
        "तुलनेने एकसमान मूळ क्षेत्र आर्द्रता राखा.",
        "अत्यधिक ओले-कोरडे चढउतार टाळा."
      ],

      pestCare: [
        "तुरा, पाने आणि विकसित होणाऱ्या कणसांचे निरीक्षण करा."
      ],

      soilCare: [
        "उत्तम निचरा राखा."
      ],

      weatherCare: [
        "उष्ण हवामानात आणि पावसानंतर सिंचन समायोजित करा."
      ],

      caution:
        "सिंचनाची नेमकी वारंवारता मृदा, हवामान, पाऊस आणि सिंचन प्रणालीवर अवलंबून असते."
    }
  },

  {
    id: "maize_flowering_irrigation_frequency_hi",
    crop: "maize",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "irrigation_frequency",
    matchScore: 95,
    source: "Maize + Flowering + Irrigation frequency",
    language: "hi",

    sections: {
      whatToDo: [
        "फूल आने के दौरान पर्याप्त नमी बनाए रखें।",
        "सिंचाई की आवृत्ति तय करने से पहले मृदा नमी की जाँच करें।",
        "प्रजनन वृद्धि के दौरान गंभीर नमी तनाव से बचें।",
        "वर्षा के बाद अनावश्यक सिंचाई से बचें।"
      ],

      whenToDo:
        "निश्चित कार्यक्रम के बजाय मृदा नमी, वर्षा, मृदा प्रकार और फसल की स्थिति के अनुसार पानी दें।",

      monitor: [
        "मृदा नमी।",
        "पत्तियों का मुड़ना।",
        "टैसल और सिल्क की स्थिति।",
        "असमान फसल वृद्धि।",
        "जमा पानी।"
      ],

      fertilizer: [
        "संतुलित पोषण बनाए रखें।",
        "अनावश्यक नाइट्रोजन प्रयोग से बचें।"
      ],

      irrigation: [
        "अपेक्षाकृत समान जड़ क्षेत्र नमी बनाए रखें।",
        "अत्यधिक गीले-सूखे उतार-चढ़ाव से बचें।"
      ],

      pestCare: [
        "टैसल, पत्तियों और विकसित हो रहे भुट्टों की निगरानी करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।"
      ],

      weatherCare: [
        "गर्म मौसम और वर्षा के बाद सिंचाई समायोजित करें।"
      ],

      caution:
        "सिंचाई की सटीक आवृत्ति मृदा, मौसम, वर्षा और सिंचाई प्रणाली पर निर्भर करती है।"
    }
  },


  /* =======================================================
     37. CHICKPEA — POD / GRAIN FORMATION — IRRIGATION
  ======================================================= */

  {
    id: "chickpea_pod_grain_formation_irrigation",
    crop: "chickpea",
    stage: "pod_grain_formation",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 95,
    source: "Chickpea + Pod formation + Irrigation",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain suitable soil moisture during pod formation.",
        "Avoid severe moisture stress.",
        "Check soil moisture before irrigation.",
        "Avoid prolonged waterlogging."
      ],

      whenToDo:
        "Irrigate according to soil moisture, rainfall and crop condition.",

      monitor: [
        "Pod development.",
        "Leaf wilting.",
        "Soil moisture.",
        "Uneven crop growth.",
        "Waterlogging."
      ],

      fertilizer: [
        "Avoid unnecessary late fertilizer application.",
        "Use soil-test information where available."
      ],

      irrigation: [
        "Maintain suitable root-zone moisture.",
        "Avoid excessive irrigation."
      ],

      pestCare: [
        "Monitor pods and leaves for pest activity."
      ],

      soilCare: [
        "Maintain good drainage."
      ],

      weatherCare: [
        "Adjust irrigation after rainfall."
      ],

      caution:
        "Irrigation decisions should consider soil type, rainfall and crop condition."
    }
  },

  {
    id: "chickpea_pod_grain_formation_irrigation_mr",
    crop: "chickpea",
    stage: "pod_grain_formation",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 95,
    source: "Chickpea + Pod formation + Irrigation",
    language: "mr",

    sections: {
      whatToDo: [
        "शेंगा तयार होण्याच्या काळात योग्य मृदा आर्द्रता राखा.",
        "तीव्र ओलावा ताण टाळा.",
        "सिंचनापूर्वी मृदा आर्द्रता तपासा.",
        "दीर्घकाळ पाणी साचणे टाळा."
      ],

      whenToDo:
        "मृदा आर्द्रता, पाऊस आणि पिकाच्या स्थितीनुसार सिंचन करा.",

      monitor: [
        "शेंगांची वाढ.",
        "पानांचे कोमेजणे.",
        "मृदा आर्द्रता.",
        "असमान पिकाची वाढ.",
        "पाणी साचणे."
      ],

      fertilizer: [
        "अनावश्यक उशिरा खत देणे टाळा.",
        "उपलब्ध असल्यास मृदा चाचणी माहिती वापरा."
      ],

      irrigation: [
        "योग्य मूळ क्षेत्र आर्द्रता राखा.",
        "अत्यधिक सिंचन टाळा."
      ],

      pestCare: [
        "शेंगा आणि पानांवरील किडींचे निरीक्षण करा."
      ],

      soilCare: [
        "उत्तम निचरा राखा."
      ],

      weatherCare: [
        "पावसानंतर सिंचन समायोजित करा."
      ],

      caution:
        "सिंचनाचा निर्णय मृदा प्रकार, पाऊस आणि पिकाच्या स्थितीचा विचार करून घ्या."
    }
  },

  {
    id: "chickpea_pod_grain_formation_irrigation_hi",
    crop: "chickpea",
    stage: "pod_grain_formation",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 95,
    source: "Chickpea + Pod formation + Irrigation",
    language: "hi",

    sections: {
      whatToDo: [
        "फली बनने के दौरान उचित मृदा नमी बनाए रखें।",
        "गंभीर नमी तनाव से बचें।",
        "सिंचाई से पहले मृदा नमी की जाँच करें।",
        "लंबे समय तक जल जमाव से बचें।"
      ],

      whenToDo:
        "मृदा नमी, वर्षा और फसल की स्थिति के अनुसार सिंचाई करें।",

      monitor: [
        "फली विकास।",
        "पत्तियों का मुरझाना।",
        "मृदा नमी।",
        "असमान फसल वृद्धि।",
        "जल जमाव।"
      ],

      fertilizer: [
        "अनावश्यक देर से उर्वरक प्रयोग से बचें।",
        "उपलब्ध होने पर मृदा परीक्षण जानकारी का उपयोग करें।"
      ],

      irrigation: [
        "उचित जड़ क्षेत्र नमी बनाए रखें।",
        "अत्यधिक सिंचाई से बचें।"
      ],

      pestCare: [
        "फलियों और पत्तियों पर कीट गतिविधि की निगरानी करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।"
      ],

      weatherCare: [
        "वर्षा के बाद सिंचाई समायोजित करें।"
      ],

      caution:
        "सिंचाई का निर्णय मृदा प्रकार, वर्षा और फसल की स्थिति को ध्यान में रखकर करें।"
    }
  },


  /* =======================================================
     38. GRAPE — FRUIT DEVELOPMENT — FRUIT QUALITY
  ======================================================= */

  {
    id: "grape_fruit_development_fruit_quality",
    crop: "grape",
    stage: "fruit_development",
    state: "*",
    district: "*",
    question: "fruit_quality",
    matchScore: 95,
    source: "Grape + Fruit development + Fruit quality",
    language: "en",

    sections: {
      whatToDo: [
        "Monitor developing grape bunches regularly.",
        "Maintain balanced moisture and nutrition.",
        "Remove damaged or diseased material where practical.",
        "Maintain good canopy management."
      ],

      whenToDo:
        "Monitor fruit quality throughout fruit development and increase observation when abnormal symptoms appear.",

      monitor: [
        "Berry size.",
        "Berry colour.",
        "Bunch condition.",
        "Fruit cracking.",
        "Disease symptoms.",
        "Uneven development."
      ],

      fertilizer: [
        "Maintain balanced nutrient management.",
        "Avoid excessive nitrogen during fruit development."
      ],

      irrigation: [
        "Maintain suitable moisture.",
        "Avoid extreme wet-dry fluctuations."
      ],

      pestCare: [
        "Inspect bunches and leaves for pests and diseases."
      ],

      soilCare: [
        "Maintain drainage and healthy root-zone conditions."
      ],

      weatherCare: [
        "Increase monitoring after rainfall and during hot weather."
      ],

      caution:
        "Fruit quality depends on crop load, nutrition, irrigation, weather and pest or disease pressure."
    }
  },

  {
    id: "grape_fruit_development_fruit_quality_mr",
    crop: "grape",
    stage: "fruit_development",
    state: "*",
    district: "*",
    question: "fruit_quality",
    matchScore: 95,
    source: "Grape + Fruit development + Fruit quality",
    language: "mr",

    sections: {
      whatToDo: [
        "विकसित होणाऱ्या द्राक्ष घडांचे नियमित निरीक्षण करा.",
        "संतुलित आर्द्रता आणि पोषण राखा.",
        "खराब किंवा रोगग्रस्त भाग शक्य असेल तेथे काढून टाका.",
        "योग्य पर्णसंभार व्यवस्थापन करा."
      ],

      whenToDo:
        "फळांच्या वाढीदरम्यान फळांच्या गुणवत्तेचे निरीक्षण करा आणि असामान्य लक्षणे दिसल्यास पाहणी वाढवा.",

      monitor: [
        "द्राक्षांचा आकार.",
        "द्राक्षांचा रंग.",
        "घडांची स्थिती.",
        "फळांना तडे जाणे.",
        "रोगांची लक्षणे.",
        "असमान वाढ."
      ],

      fertilizer: [
        "संतुलित पोषक व्यवस्थापन राखा.",
        "फळांच्या वाढीदरम्यान अत्यधिक नत्र टाळा."
      ],

      irrigation: [
        "योग्य आर्द्रता राखा.",
        "अत्यधिक ओले-कोरडे चढउतार टाळा."
      ],

      pestCare: [
        "घड आणि पानांवर कीड व रोगांचे निरीक्षण करा."
      ],

      soilCare: [
        "निचरा आणि निरोगी मूळ क्षेत्राची स्थिती राखा."
      ],

      weatherCare: [
        "पावसानंतर आणि उष्ण हवामानात निरीक्षण वाढवा."
      ],

      caution:
        "फळांची गुणवत्ता पीक भार, पोषण, सिंचन, हवामान आणि कीड किंवा रोगांच्या प्रादुर्भावावर अवलंबून असते."
    }
  },

  {
    id: "grape_fruit_development_fruit_quality_hi",
    crop: "grape",
    stage: "fruit_development",
    state: "*",
    district: "*",
    question: "fruit_quality",
    matchScore: 95,
    source: "Grape + Fruit development + Fruit quality",
    language: "hi",

    sections: {
      whatToDo: [
        "विकसित हो रहे अंगूर के गुच्छों की नियमित निगरानी करें।",
        "संतुलित नमी और पोषण बनाए रखें।",
        "क्षतिग्रस्त या रोगग्रस्त भागों को व्यावहारिक रूप से हटा दें।",
        "उचित छतरी प्रबंधन बनाए रखें।"
      ],

      whenToDo:
        "फल विकास के दौरान फल गुणवत्ता की निगरानी करें और असामान्य लक्षण दिखाई देने पर निरीक्षण बढ़ाएँ।",

      monitor: [
        "अंगूर का आकार।",
        "अंगूर का रंग।",
        "गुच्छों की स्थिति।",
        "फलों में दरारें।",
        "रोग के लक्षण।",
        "असमान विकास।"
      ],

      fertilizer: [
        "संतुलित पोषक प्रबंधन बनाए रखें।",
        "फल विकास के दौरान अत्यधिक नाइट्रोजन से बचें।"
      ],

      irrigation: [
        "उचित नमी बनाए रखें।",
        "अत्यधिक गीले-सूखे उतार-चढ़ाव से बचें।"
      ],

      pestCare: [
        "गुच्छों और पत्तियों पर कीट एवं रोगों की निगरानी करें।"
      ],

      soilCare: [
        "जल निकासी और स्वस्थ जड़ क्षेत्र की स्थिति बनाए रखें।"
      ],

      weatherCare: [
        "वर्षा के बाद और गर्म मौसम में निगरानी बढ़ाएँ।"
      ],

      caution:
        "फल गुणवत्ता फसल भार, पोषण, सिंचाई, मौसम और कीट या रोग दबाव पर निर्भर करती है।"
    }
  },


  /* =======================================================
     39. BANANA — FRUIT DEVELOPMENT — IRRIGATION
  ======================================================= */

  {
    id: "banana_fruit_development_irrigation",
    crop: "banana",
    stage: "fruit_development",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 95,
    source: "Banana + Fruit development + Irrigation",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain adequate moisture during fruit development.",
        "Check soil moisture regularly.",
        "Avoid prolonged drying of the active root zone.",
        "Avoid waterlogging."
      ],

      whenToDo:
        "Irrigate according to soil moisture, weather, soil type and crop condition.",

      monitor: [
        "Fruit bunch development.",
        "Leaf condition.",
        "Soil moisture.",
        "Uneven fruit development.",
        "Standing water."
      ],

      fertilizer: [
        "Maintain balanced nutrition.",
        "Use soil-test information where available."
      ],

      irrigation: [
        "Maintain relatively uniform root-zone moisture.",
        "Use efficient irrigation where available."
      ],

      pestCare: [
        "Monitor leaves, pseudostem and fruit bunches."
      ],

      soilCare: [
        "Maintain good drainage."
      ],

      weatherCare: [
        "Increase attention during hot and dry periods."
      ],

      caution:
        "Irrigation requirement varies with soil type, weather, plant size and irrigation system."
    }
  },

  {
    id: "banana_fruit_development_irrigation_mr",
    crop: "banana",
    stage: "fruit_development",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 95,
    source: "Banana + Fruit development + Irrigation",
    language: "mr",

    sections: {
      whatToDo: [
        "फळांच्या वाढीदरम्यान पुरेशी आर्द्रता राखा.",
        "मृदा आर्द्रता नियमित तपासा.",
        "सक्रिय मूळ क्षेत्र दीर्घकाळ कोरडे होऊ देऊ नका.",
        "पाणी साचणे टाळा."
      ],

      whenToDo:
        "मृदा आर्द्रता, हवामान, मृदा प्रकार आणि पिकाच्या स्थितीनुसार सिंचन करा.",

      monitor: [
        "फळांच्या घडाची वाढ.",
        "पानांची स्थिती.",
        "मृदा आर्द्रता.",
        "असमान फळांची वाढ.",
        "साचलेले पाणी."
      ],

      fertilizer: [
        "संतुलित पोषण राखा.",
        "उपलब्ध असल्यास मृदा चाचणी माहिती वापरा."
      ],

      irrigation: [
        "तुलनेने एकसमान मूळ क्षेत्र आर्द्रता राखा.",
        "उपलब्ध असल्यास कार्यक्षम सिंचन पद्धत वापरा."
      ],

      pestCare: [
        "पाने, खोडाचा भाग आणि फळांच्या घडांचे निरीक्षण करा."
      ],

      soilCare: [
        "उत्तम निचरा राखा."
      ],

      weatherCare: [
        "उष्ण आणि कोरड्या कालावधीत अधिक लक्ष द्या."
      ],

      caution:
        "सिंचनाची गरज मृदा प्रकार, हवामान, झाडाचा आकार आणि सिंचन प्रणालीवर अवलंबून असते."
    }
  },

  {
    id: "banana_fruit_development_irrigation_hi",
    crop: "banana",
    stage: "fruit_development",
    state: "*",
    district: "*",
    question: "irrigation",
    matchScore: 95,
    source: "Banana + Fruit development + Irrigation",
    language: "hi",

    sections: {
      whatToDo: [
        "फल विकास के दौरान पर्याप्त नमी बनाए रखें।",
        "मृदा नमी की नियमित जाँच करें।",
        "सक्रिय जड़ क्षेत्र को लंबे समय तक सूखने न दें।",
        "जल जमाव से बचें।"
      ],

      whenToDo:
        "मृदा नमी, मौसम, मृदा प्रकार और फसल की स्थिति के अनुसार सिंचाई करें।",

      monitor: [
        "फलों के गुच्छे का विकास।",
        "पत्तियों की स्थिति।",
        "मृदा नमी।",
        "असमान फल विकास।",
        "जमा पानी।"
      ],

      fertilizer: [
        "संतुलित पोषण बनाए रखें।",
        "उपलब्ध होने पर मृदा परीक्षण जानकारी का उपयोग करें।"
      ],

      irrigation: [
        "अपेक्षाकृत समान जड़ क्षेत्र नमी बनाए रखें।",
        "उपलब्ध होने पर कुशल सिंचाई विधि का उपयोग करें।"
      ],

      pestCare: [
        "पत्तियों, तने के भाग और फलों के गुच्छों की निगरानी करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।"
      ],

      weatherCare: [
        "गर्म और शुष्क अवधि के दौरान अधिक ध्यान दें।"
      ],

      caution:
        "सिंचाई की आवश्यकता मृदा प्रकार, मौसम, पौधे के आकार और सिंचाई प्रणाली पर निर्भर करती है।"
    }
  },


  /* =======================================================
     40. POTATO — TUBER DEVELOPMENT — SOIL CONDITION
  ======================================================= */

  {
    id: "potato_tuber_development_soil_condition",
    crop: "potato",
    stage: "tuber_development",
    state: "*",
    district: "*",
    question: "soil_condition",
    matchScore: 95,
    source: "Potato + Tuber development + Soil management",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain loose and well-drained soil around the developing tubers.",
        "Avoid prolonged waterlogging.",
        "Maintain suitable soil moisture.",
        "Avoid unnecessary soil disturbance near developing tubers."
      ],

      whenToDo:
        "Check soil condition regularly during tuber development and after heavy rainfall.",

      monitor: [
        "Soil moisture.",
        "Drainage.",
        "Tuber development.",
        "Soil compaction.",
        "Waterlogging."
      ],

      fertilizer: [
        "Use soil-test information to guide nutrient management.",
        "Avoid unnecessary fertilizer application."
      ],

      irrigation: [
        "Maintain suitable soil moisture.",
        "Avoid excessive irrigation."
      ],

      pestCare: [
        "Monitor leaves and tuber zone for pest activity."
      ],

      soilCare: [
        "Maintain good drainage.",
        "Avoid severe compaction."
      ],

      weatherCare: [
        "Check drainage after heavy rainfall."
      ],

      caution:
        "Soil management should be adjusted according to soil type, rainfall and crop condition."
    }
  },

  {
    id: "potato_tuber_development_soil_condition_mr",
    crop: "potato",
    stage: "tuber_development",
    state: "*",
    district: "*",
    question: "soil_condition",
    matchScore: 95,
    source: "Potato + Tuber development + Soil management",
    language: "mr",

    sections: {
      whatToDo: [
        "विकसित होणाऱ्या कंदांभोवती भुसभुशीत आणि चांगला निचरा असलेली माती राखा.",
        "दीर्घकाळ पाणी साचणे टाळा.",
        "योग्य मृदा आर्द्रता राखा.",
        "विकसित कंदांजवळ अनावश्यक मातीची हालचाल टाळा."
      ],

      whenToDo:
        "कंद वाढीच्या काळात आणि मुसळधार पावसानंतर मातीची स्थिती नियमित तपासा.",

      monitor: [
        "मृदा आर्द्रता.",
        "निचरा.",
        "कंदांची वाढ.",
        "मातीची घट्टपणा स्थिती.",
        "पाणी साचणे."
      ],

      fertilizer: [
        "पोषक व्यवस्थापनासाठी मृदा चाचणी माहिती वापरा.",
        "अनावश्यक खत वापर टाळा."
      ],

      irrigation: [
        "योग्य मृदा आर्द्रता राखा.",
        "अत्यधिक सिंचन टाळा."
      ],

      pestCare: [
        "पाने आणि कंदांच्या क्षेत्रातील किडींचे निरीक्षण करा."
      ],

      soilCare: [
        "उत्तम निचरा राखा.",
        "मातीचा जास्त घट्टपणा टाळा."
      ],

      weatherCare: [
        "मुसळधार पावसानंतर निचरा तपासा."
      ],

      caution:
        "माती व्यवस्थापन मृदा प्रकार, पाऊस आणि पिकाच्या स्थितीनुसार समायोजित करा."
    }
  },

  {
    id: "potato_tuber_development_soil_condition_hi",
    crop: "potato",
    stage: "tuber_development",
    state: "*",
    district: "*",
    question: "soil_condition",
    matchScore: 95,
    source: "Potato + Tuber development + Soil management",
    language: "hi",

    sections: {
      whatToDo: [
        "विकसित हो रहे कंदों के आसपास ढीली और अच्छी जल निकासी वाली मृदा बनाए रखें।",
        "लंबे समय तक जल जमाव से बचें।",
        "उचित मृदा नमी बनाए रखें।",
        "विकसित कंदों के पास अनावश्यक मिट्टी की छेड़छाड़ से बचें।"
      ],

      whenToDo:
        "कंद विकास के दौरान और भारी वर्षा के बाद मृदा की स्थिति की नियमित जाँच करें।",

      monitor: [
        "मृदा नमी।",
        "जल निकासी।",
        "कंद विकास।",
        "मृदा का दबाव।",
        "जल जमाव।"
      ],

      fertilizer: [
        "पोषक प्रबंधन के लिए मृदा परीक्षण जानकारी का उपयोग करें।",
        "अनावश्यक उर्वरक प्रयोग से बचें।"
      ],

      irrigation: [
        "उचित मृदा नमी बनाए रखें।",
        "अत्यधिक सिंचाई से बचें।"
      ],

      pestCare: [
        "पत्तियों और कंद क्षेत्र में कीट गतिविधि की निगरानी करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।",
        "अत्यधिक मृदा संपीड़न से बचें।"
      ],

      weatherCare: [
        "भारी वर्षा के बाद जल निकासी की जाँच करें।"
      ],

      caution:
        "मृदा प्रबंधन को मृदा प्रकार, वर्षा और फसल की स्थिति के अनुसार समायोजित करें।"
    }
  },


  /* =======================================================
     41. CHILLI — FRUITING — PEST PREVENTION
  ======================================================= */

  {
    id: "chilli_fruiting_pest_prevention",
    crop: "chilli",
    stage: "fruiting",
    state: "*",
    district: "*",
    question: "pest_prevention",
    matchScore: 95,
    source: "Chilli + Fruiting + Pest prevention",
    language: "en",

    sections: {
      whatToDo: [
        "Inspect fruits, leaves and tender shoots regularly.",
        "Remove severely damaged plant material where practical.",
        "Maintain field sanitation.",
        "Use integrated pest-management practices.",
        "Avoid unnecessary pesticide application."
      ],

      whenToDo:
        "Monitor regularly during fruiting and increase scouting when pest activity increases.",

      monitor: [
        "Fruit damage.",
        "Leaf curling.",
        "Insects on tender growth.",
        "Discoloration.",
        "Fruit drop."
      ],

      fertilizer: [
        "Maintain balanced nutrition.",
        "Avoid excessive nitrogen."
      ],

      irrigation: [
        "Maintain uniform soil moisture."
      ],

      pestCare: [
        "Identify the pest before selecting a treatment.",
        "Use locally approved pest-management recommendations."
      ],

      soilCare: [
        "Maintain good drainage."
      ],

      weatherCare: [
        "Increase monitoring after weather changes that favor pest buildup."
      ],

      caution:
        "Preventive pest management should be based on crop observation and locally recommended practices."
    }
  },

  {
    id: "chilli_fruiting_pest_prevention_mr",
    crop: "chilli",
    stage: "fruiting",
    state: "*",
    district: "*",
    question: "pest_prevention",
    matchScore: 95,
    source: "Chilli + Fruiting + Pest prevention",
    language: "mr",

    sections: {
      whatToDo: [
        "फळे, पाने आणि कोवळ्या कोंबांची नियमित तपासणी करा.",
        "गंभीरपणे नुकसान झालेले भाग शक्य असेल तेथे काढून टाका.",
        "शेताची स्वच्छता राखा.",
        "एकात्मिक कीड व्यवस्थापन पद्धती वापरा.",
        "अनावश्यक कीटकनाशक वापर टाळा."
      ],

      whenToDo:
        "फळधारणेच्या काळात नियमित पाहणी करा आणि कीड क्रियाकलाप वाढल्यास निरीक्षण वाढवा.",

      monitor: [
        "फळांचे नुकसान.",
        "पानांची वाकडी होणे.",
        "कोवळ्या वाढीवर किडी.",
        "रंग बदलणे.",
        "फळांची गळती."
      ],

      fertilizer: [
        "संतुलित पोषण राखा.",
        "अत्यधिक नत्र टाळा."
      ],

      irrigation: [
        "एकसमान मृदा आर्द्रता राखा."
      ],

      pestCare: [
        "उपचार निवडण्यापूर्वी कीड ओळखा.",
        "स्थानिक मान्यताप्राप्त कीड व्यवस्थापन शिफारसी वापरा."
      ],

      soilCare: [
        "उत्तम निचरा राखा."
      ],

      weatherCare: [
        "कीड वाढीस अनुकूल हवामान बदलानंतर निरीक्षण वाढवा."
      ],

      caution:
        "प्रतिबंधात्मक कीड व्यवस्थापन पिकाच्या निरीक्षणावर आणि स्थानिक शिफारसींवर आधारित असावे."
    }
  },

  {
    id: "chilli_fruiting_pest_prevention_hi",
    crop: "chilli",
    stage: "fruiting",
    state: "*",
    district: "*",
    question: "pest_prevention",
    matchScore: 95,
    source: "Chilli + Fruiting + Pest prevention",
    language: "hi",

    sections: {
      whatToDo: [
        "फलों, पत्तियों और कोमल टहनियों का नियमित निरीक्षण करें।",
        "गंभीर रूप से क्षतिग्रस्त भागों को व्यावहारिक रूप से हटा दें।",
        "खेत की सफाई बनाए रखें।",
        "एकीकृत कीट प्रबंधन पद्धतियों का उपयोग करें।",
        "अनावश्यक कीटनाशक प्रयोग से बचें।"
      ],

      whenToDo:
        "फलने के दौरान नियमित निगरानी करें और कीट गतिविधि बढ़ने पर निरीक्षण बढ़ाएँ।",

      monitor: [
        "फलों की क्षति।",
        "पत्तियों का मुड़ना।",
        "कोमल वृद्धि पर कीड़े।",
        "रंग बदलना।",
        "फलों का गिरना।"
      ],

      fertilizer: [
        "संतुलित पोषण बनाए रखें।",
        "अत्यधिक नाइट्रोजन से बचें।"
      ],

      irrigation: [
        "समान मृदा नमी बनाए रखें।"
      ],

      pestCare: [
        "उपचार चुनने से पहले कीट की पहचान करें।",
        "स्थानीय रूप से अनुमोदित कीट प्रबंधन अनुशंसाओं का उपयोग करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।"
      ],

      weatherCare: [
        "कीट वृद्धि के अनुकूल मौसम परिवर्तन के बाद निगरानी बढ़ाएँ।"
      ],

      caution:
        "निवारक कीट प्रबंधन फसल निरीक्षण और स्थानीय अनुशंसाओं पर आधारित होना चाहिए।"
    }
  },


  /* =======================================================
     42. MANGO — FRUIT SET — FRUIT DROP
  ======================================================= */

  {
    id: "mango_fruit_set_fruit_drop",
    crop: "mango",
    stage: "fruit_set",
    state: "*",
    district: "*",
    question: "fruit_drop",
    matchScore: 95,
    source: "Mango + Fruit set + Fruit drop",
    language: "en",

    sections: {
      whatToDo: [
        "Observe newly set fruits regularly.",
        "Maintain suitable soil moisture.",
        "Avoid sudden moisture stress.",
        "Remove severely affected material where practical."
      ],

      whenToDo:
        "Monitor fruit drop during fruit set and increase observation when weather or crop stress occurs.",

      monitor: [
        "Number of dropped fruits.",
        "Fruit size.",
        "Leaf condition.",
        "Moisture stress.",
        "Pest or disease symptoms."
      ],

      fertilizer: [
        "Maintain balanced nutrition.",
        "Avoid unnecessary fertilizer application."
      ],

      irrigation: [
        "Maintain suitable root-zone moisture.",
        "Avoid extreme wet-dry fluctuations."
      ],

      pestCare: [
        "Check flowers and young fruits for pest activity."
      ],

      soilCare: [
        "Maintain good drainage."
      ],

      weatherCare: [
        "Observe fruit drop after strong winds, heat or rainfall."
      ],

      caution:
        "Fruit drop can have multiple causes; identify the likely cause before applying treatment."
    }
  },

  {
    id: "mango_fruit_set_fruit_drop_mr",
    crop: "mango",
    stage: "fruit_set",
    state: "*",
    district: "*",
    question: "fruit_drop",
    matchScore: 95,
    source: "Mango + Fruit set + Fruit drop",
    language: "mr",

    sections: {
      whatToDo: [
        "नुकत्याच लागलेल्या फळांचे नियमित निरीक्षण करा.",
        "योग्य मृदा आर्द्रता राखा.",
        "अचानक ओलावा ताण टाळा.",
        "गंभीरपणे प्रभावित भाग शक्य असेल तेथे काढून टाका."
      ],

      whenToDo:
        "फळधारणेच्या काळात फळगळतीचे निरीक्षण करा आणि हवामान किंवा पिकावर ताण असल्यास पाहणी वाढवा.",

      monitor: [
        "गळलेल्या फळांची संख्या.",
        "फळांचा आकार.",
        "पानांची स्थिती.",
        "ओलावा ताण.",
        "कीड किंवा रोगांची लक्षणे."
      ],

      fertilizer: [
        "संतुलित पोषण राखा.",
        "अनावश्यक खत वापर टाळा."
      ],

      irrigation: [
        "योग्य मूळ क्षेत्र आर्द्रता राखा.",
        "अत्यधिक ओले-कोरडे चढउतार टाळा."
      ],

      pestCare: [
        "फुले आणि लहान फळांवरील किडींची तपासणी करा."
      ],

      soilCare: [
        "उत्तम निचरा राखा."
      ],

      weatherCare: [
        "जोरदार वारा, उष्णता किंवा पावसानंतर फळगळतीचे निरीक्षण करा."
      ],

      caution:
        "फळगळतीची अनेक कारणे असू शकतात; उपचारापूर्वी संभाव्य कारण निश्चित करा."
    }
  },

  {
    id: "mango_fruit_set_fruit_drop_hi",
    crop: "mango",
    stage: "fruit_set",
    state: "*",
    district: "*",
    question: "fruit_drop",
    matchScore: 95,
    source: "Mango + Fruit set + Fruit drop",
    language: "hi",

    sections: {
      whatToDo: [
        "नए लगे हुए फलों का नियमित निरीक्षण करें।",
        "उचित मृदा नमी बनाए रखें।",
        "अचानक नमी तनाव से बचें।",
        "गंभीर रूप से प्रभावित भागों को व्यावहारिक रूप से हटा दें।"
      ],

      whenToDo:
        "फल लगने के दौरान फल गिरने की निगरानी करें और मौसम या फसल तनाव होने पर निरीक्षण बढ़ाएँ।",

      monitor: [
        "गिरे हुए फलों की संख्या।",
        "फलों का आकार।",
        "पत्तियों की स्थिति।",
        "नमी तनाव।",
        "कीट या रोग के लक्षण।"
      ],

      fertilizer: [
        "संतुलित पोषण बनाए रखें।",
        "अनावश्यक उर्वरक प्रयोग से बचें।"
      ],

      irrigation: [
        "उचित जड़ क्षेत्र नमी बनाए रखें।",
        "अत्यधिक गीले-सूखे उतार-चढ़ाव से बचें।"
      ],

      pestCare: [
        "फूलों और छोटे फलों पर कीट गतिविधि की जाँच करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।"
      ],

      weatherCare: [
        "तेज हवा, गर्मी या वर्षा के बाद फल गिरने की निगरानी करें।"
      ],

      caution:
        "फल गिरने के कई कारण हो सकते हैं; उपचार से पहले संभावित कारण की पहचान करें।"
    }
  },


  /* =======================================================
     43. TURMERIC — TUBER DEVELOPMENT — FERTILIZER
  ======================================================= */

  {
    id: "turmeric_tuber_development_fertilizer",
    crop: "turmeric",
    stage: "tuber_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 95,
    source: "Turmeric + Tuber development + Nutrient management",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain balanced nutrition during rhizome development.",
        "Use soil-test information where available.",
        "Avoid unnecessary fertilizer application.",
        "Maintain adequate moisture for nutrient uptake."
      ],

      whenToDo:
        "Apply nutrients according to crop stage, soil condition and local turmeric recommendation.",

      monitor: [
        "Rhizome development.",
        "Leaf colour.",
        "Plant vigor.",
        "Nutrient deficiency symptoms.",
        "Excessive vegetative growth."
      ],

      fertilizer: [
        "Use balanced nutrient management.",
        "Adjust fertilizer according to soil test and crop condition.",
        "Avoid excessive nitrogen during rhizome development."
      ],

      irrigation: [
        "Maintain suitable soil moisture.",
        "Avoid waterlogging."
      ],

      pestCare: [
        "Monitor leaves and rhizome zone."
      ],

      soilCare: [
        "Maintain good drainage and suitable soil condition."
      ],

      weatherCare: [
        "Adjust irrigation after heavy rainfall."
      ],

      caution:
        "Fertilizer requirement varies with soil fertility, variety and crop condition."
    }
  },

  {
    id: "turmeric_tuber_development_fertilizer_mr",
    crop: "turmeric",
    stage: "tuber_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 95,
    source: "Turmeric + Tuber development + Nutrient management",
    language: "mr",

    sections: {
      whatToDo: [
        "गड्डा वाढीच्या काळात संतुलित पोषण राखा.",
        "उपलब्ध असल्यास मृदा चाचणी माहिती वापरा.",
        "अनावश्यक खत वापर टाळा.",
        "पोषक द्रव्यांच्या शोषणासाठी पुरेशी आर्द्रता राखा."
      ],

      whenToDo:
        "पीक अवस्था, मृदा स्थिती आणि स्थानिक हळद शिफारसीनुसार पोषक द्रव्ये द्या.",

      monitor: [
        "गड्ड्यांची वाढ.",
        "पानांचा रंग.",
        "पिकाचा जोम.",
        "पोषक द्रव्यांच्या कमतरतेची लक्षणे.",
        "अत्यधिक शाकीय वाढ."
      ],

      fertilizer: [
        "संतुलित पोषक व्यवस्थापन करा.",
        "मृदा चाचणी आणि पिकाच्या स्थितीनुसार खत व्यवस्थापन समायोजित करा.",
        "गड्डा वाढीच्या काळात अत्यधिक नत्र टाळा."
      ],

      irrigation: [
        "योग्य मृदा आर्द्रता राखा.",
        "पाणी साचणे टाळा."
      ],

      pestCare: [
        "पाने आणि गड्ड्यांच्या क्षेत्राचे निरीक्षण करा."
      ],

      soilCare: [
        "उत्तम निचरा आणि योग्य मृदा स्थिती राखा."
      ],

      weatherCare: [
        "मुसळधार पावसानंतर सिंचन समायोजित करा."
      ],

      caution:
        "खताची गरज मृदा सुपीकता, वाण आणि पिकाच्या स्थितीनुसार बदलते."
    }
  },

  {
    id: "turmeric_tuber_development_fertilizer_hi",
    crop: "turmeric",
    stage: "tuber_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 95,
    source: "Turmeric + Tuber development + Nutrient management",
    language: "hi",

    sections: {
      whatToDo: [
        "कंद विकास के दौरान संतुलित पोषण बनाए रखें।",
        "उपलब्ध होने पर मृदा परीक्षण जानकारी का उपयोग करें।",
        "अनावश्यक उर्वरक प्रयोग से बचें।",
        "पोषक तत्वों के अवशोषण के लिए पर्याप्त नमी बनाए रखें।"
      ],

      whenToDo:
        "फसल अवस्था, मृदा स्थिति और स्थानीय हल्दी अनुशंसा के अनुसार पोषक तत्व लागू करें।",

      monitor: [
        "कंद विकास।",
        "पत्तियों का रंग।",
        "फसल की ताकत।",
        "पोषक तत्वों की कमी के लक्षण।",
        "अत्यधिक वानस्पतिक वृद्धि।"
      ],

      fertilizer: [
        "संतुलित पोषक प्रबंधन रखें।",
        "मृदा परीक्षण और फसल की स्थिति के अनुसार उर्वरक प्रबंधन समायोजित करें।",
        "कंद विकास के दौरान अत्यधिक नाइट्रोजन से बचें।"
      ],

      irrigation: [
        "उचित मृदा नमी बनाए रखें।",
        "जल जमाव से बचें।"
      ],

      pestCare: [
        "पत्तियों और कंद क्षेत्र की निगरानी करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी और उचित मृदा स्थिति बनाए रखें।"
      ],

      weatherCare: [
        "भारी वर्षा के बाद सिंचाई समायोजित करें।"
      ],

      caution:
        "उर्वरक की आवश्यकता मृदा उर्वरता, किस्म और फसल की स्थिति के अनुसार बदलती है।"
    }
  },


  /* =======================================================
     44. GARLIC — BULB DEVELOPMENT — IRRIGATION_FREQUENCY
  ======================================================= */

  {
    id: "garlic_bulb_development_irrigation_frequency",
    crop: "garlic",
    stage: "bulb_development",
    state: "*",
    district: "*",
    question: "irrigation_frequency",
    matchScore: 95,
    source: "Garlic + Bulb development + Irrigation frequency",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain suitable moisture during bulb development.",
        "Check soil moisture before irrigation.",
        "Avoid severe drying.",
        "Avoid prolonged waterlogging."
      ],

      whenToDo:
        "Irrigate according to soil moisture, rainfall, soil type and crop condition.",

      monitor: [
        "Soil moisture.",
        "Bulb size.",
        "Leaf colour.",
        "Leaf drying.",
        "Standing water."
      ],

      fertilizer: [
        "Maintain balanced nutrition.",
        "Avoid unnecessary late nitrogen application."
      ],

      irrigation: [
        "Maintain relatively uniform moisture.",
        "Reduce irrigation when soil remains adequately moist after rainfall."
      ],

      pestCare: [
        "Monitor leaves and bulbs for pest symptoms."
      ],

      soilCare: [
        "Maintain good drainage."
      ],

      weatherCare: [
        "Adjust irrigation after rainfall and during hot weather."
      ],

      caution:
        "Irrigation frequency depends on soil, weather, rainfall and irrigation method."
    }
  },

  {
    id: "garlic_bulb_development_irrigation_frequency_mr",
    crop: "garlic",
    stage: "bulb_development",
    state: "*",
    district: "*",
    question: "irrigation_frequency",
    matchScore: 95,
    source: "Garlic + Bulb development + Irrigation frequency",
    language: "mr",

    sections: {
      whatToDo: [
        "गड्डा वाढीच्या काळात योग्य आर्द्रता राखा.",
        "सिंचनापूर्वी मृदा आर्द्रता तपासा.",
        "तीव्र कोरडेपणा टाळा.",
        "दीर्घकाळ पाणी साचणे टाळा."
      ],

      whenToDo:
        "मृदा आर्द्रता, पाऊस, मृदा प्रकार आणि पिकाच्या स्थितीनुसार सिंचन करा.",

      monitor: [
        "मृदा आर्द्रता.",
        "गड्ड्याचा आकार.",
        "पानांचा रंग.",
        "पाने वाळणे.",
        "साचलेले पाणी."
      ],

      fertilizer: [
        "संतुलित पोषण राखा.",
        "अनावश्यक उशिरा नत्र वापर टाळा."
      ],

      irrigation: [
        "तुलनेने एकसमान आर्द्रता राखा.",
        "पावसानंतर माती पुरेशी ओलसर असल्यास सिंचन कमी करा."
      ],

      pestCare: [
        "पाने आणि गड्ड्यांवर किडींची लक्षणे तपासा."
      ],

      soilCare: [
        "उत्तम निचरा राखा."
      ],

      weatherCare: [
        "पावसानंतर आणि उष्ण हवामानात सिंचन समायोजित करा."
      ],

      caution:
        "सिंचनाची वारंवारता मृदा, हवामान, पाऊस आणि सिंचन पद्धतीवर अवलंबून असते."
    }
  },

  {
    id: "garlic_bulb_development_irrigation_frequency_hi",
    crop: "garlic",
    stage: "bulb_development",
    state: "*",
    district: "*",
    question: "irrigation_frequency",
    matchScore: 95,
    source: "Garlic + Bulb development + Irrigation frequency",
    language: "hi",

    sections: {
      whatToDo: [
        "बल्ब विकास के दौरान उचित नमी बनाए रखें।",
        "सिंचाई से पहले मृदा नमी की जाँच करें।",
        "गंभीर सूखने से बचें।",
        "लंबे समय तक जल जमाव से बचें।"
      ],

      whenToDo:
        "मृदा नमी, वर्षा, मृदा प्रकार और फसल की स्थिति के अनुसार सिंचाई करें।",

      monitor: [
        "मृदा नमी।",
        "बल्ब का आकार।",
        "पत्तियों का रंग।",
        "पत्तियों का सूखना।",
        "जमा पानी।"
      ],

      fertilizer: [
        "संतुलित पोषण बनाए रखें।",
        "अनावश्यक देर से नाइट्रोजन प्रयोग से बचें।"
      ],

      irrigation: [
        "अपेक्षाकृत समान नमी बनाए रखें।",
        "वर्षा के बाद मृदा पर्याप्त नम होने पर सिंचाई कम करें।"
      ],

      pestCare: [
        "पत्तियों और बल्बों पर कीट के लक्षण देखें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।"
      ],

      weatherCare: [
        "वर्षा के बाद और गर्म मौसम में सिंचाई समायोजित करें।"
      ],

      caution:
        "सिंचाई की आवृत्ति मृदा, मौसम, वर्षा और सिंचाई विधि पर निर्भर करती है।"
    }
  },


  /* =======================================================
     45. CUCUMBER — FRUITING — FRUIT QUALITY
  ======================================================= */

  {
    id: "cucumber_fruiting_fruit_quality",
    crop: "cucumber",
    stage: "fruiting",
    state: "*",
    district: "*",
    question: "fruit_quality",
    matchScore: 95,
    source: "Cucumber + Fruiting + Fruit quality",
    language: "en",

    sections: {
      whatToDo: [
        "Harvest fruits at the recommended maturity stage.",
        "Maintain uniform soil moisture during fruit development.",
        "Remove severely damaged fruits where practical.",
        "Maintain good canopy health."
      ],

      whenToDo:
        "Check fruit quality regularly during fruiting and harvesting periods.",

      monitor: [
        "Fruit size.",
        "Fruit shape.",
        "Fruit colour.",
        "Surface damage.",
        "Abnormal growth.",
        "Fruit development."
      ],

      fertilizer: [
        "Maintain balanced nutrition.",
        "Avoid excessive nitrogen."
      ],

      irrigation: [
        "Maintain uniform soil moisture.",
        "Avoid severe drying followed by excessive irrigation."
      ],

      pestCare: [
        "Monitor fruits and leaves for pest damage."
      ],

      soilCare: [
        "Maintain good drainage."
      ],

      weatherCare: [
        "Adjust irrigation during hot weather and after rainfall."
      ],

      caution:
        "Fruit quality is affected by irrigation, nutrition, temperature, pests and crop load."
    }
  },

  {
    id: "cucumber_fruiting_fruit_quality_mr",
    crop: "cucumber",
    stage: "fruiting",
    state: "*",
    district: "*",
    question: "fruit_quality",
    matchScore: 95,
    source: "Cucumber + Fruiting + Fruit quality",
    language: "mr",

    sections: {
      whatToDo: [
        "शिफारस केलेल्या पक्व अवस्थेत फळांची काढणी करा.",
        "फळांच्या वाढीदरम्यान एकसमान मृदा आर्द्रता राखा.",
        "गंभीरपणे खराब झालेली फळे शक्य असेल तेथे काढून टाका.",
        "पिकाचा निरोगी पर्णसंभार राखा."
      ],

      whenToDo:
        "फळधारणा आणि काढणीच्या काळात फळांच्या गुणवत्तेची नियमित तपासणी करा.",

      monitor: [
        "फळांचा आकार.",
        "फळांचा आकारमान/आकार.",
        "फळांचा रंग.",
        "पृष्ठभागावरील नुकसान.",
        "असामान्य वाढ.",
        "फळांचा विकास."
      ],

      fertilizer: [
        "संतुलित पोषण राखा.",
        "अत्यधिक नत्र टाळा."
      ],

      irrigation: [
        "एकसमान मृदा आर्द्रता राखा.",
        "तीव्र कोरडेपणानंतर अत्यधिक सिंचन टाळा."
      ],

      pestCare: [
        "फळे आणि पानांवरील किडींचे नुकसान तपासा."
      ],

      soilCare: [
        "उत्तम निचरा राखा."
      ],

      weatherCare: [
        "उष्ण हवामानात आणि पावसानंतर सिंचन समायोजित करा."
      ],

      caution:
        "फळांची गुणवत्ता सिंचन, पोषण, तापमान, कीड आणि पीक भारावर अवलंबून असते."
    }
  },

  {
    id: "cucumber_fruiting_fruit_quality_hi",
    crop: "cucumber",
    stage: "fruiting",
    state: "*",
    district: "*",
    question: "fruit_quality",
    matchScore: 95,
    source: "Cucumber + Fruiting + Fruit quality",
    language: "hi",

    sections: {
      whatToDo: [
        "अनुशंसित परिपक्वता अवस्था पर फलों की कटाई करें।",
        "फल विकास के दौरान समान मृदा नमी बनाए रखें।",
        "गंभीर रूप से क्षतिग्रस्त फलों को व्यावहारिक रूप से हटा दें।",
        "फसल की स्वस्थ पत्तियों को बनाए रखें।"
      ],

      whenToDo:
        "फलने और कटाई के दौरान फल गुणवत्ता की नियमित जाँच करें।",

      monitor: [
        "फलों का आकार।",
        "फलों का आकार/आकृति।",
        "फलों का रंग।",
        "सतह की क्षति।",
        "असामान्य वृद्धि।",
        "फल विकास।"
      ],

      fertilizer: [
        "संतुलित पोषण बनाए रखें।",
        "अत्यधिक नाइट्रोजन से बचें।"
      ],

      irrigation: [
        "समान मृदा नमी बनाए रखें।",
        "गंभीर सूखने के बाद अत्यधिक सिंचाई से बचें।"
      ],

      pestCare: [
        "फलों और पत्तियों पर कीट क्षति की निगरानी करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।"
      ],

      weatherCare: [
        "गर्म मौसम और वर्षा के बाद सिंचाई समायोजित करें।"
      ],

      caution:
        "फल गुणवत्ता सिंचाई, पोषण, तापमान, कीट और फसल भार से प्रभावित होती है।"
    }
  },


  /* =======================================================
     46. GUAVA — FRUIT DEVELOPMENT — FRUITING MONITORING
  ======================================================= */

  {
    id: "guava_fruit_development_fruiting_monitoring",
    crop: "guava",
    stage: "fruit_development",
    state: "*",
    district: "*",
    question: "fruiting_monitoring",
    matchScore: 95,
    source: "Guava + Fruit development + Fruiting monitoring",
    language: "en",

    sections: {
      whatToDo: [
        "Inspect developing guava fruits regularly.",
        "Check fruits for insect damage and abnormal marks.",
        "Maintain suitable moisture during fruit development.",
        "Remove severely damaged fruits where practical."
      ],

      whenToDo:
        "Monitor developing fruits regularly and increase observation when fruit damage appears.",

      monitor: [
        "Fruit size.",
        "Fruit colour.",
        "Fruit surface damage.",
        "Fruit drop.",
        "Pest symptoms."
      ],

      fertilizer: [
        "Maintain balanced nutrition.",
        "Use soil-test information where available."
      ],

      irrigation: [
        "Maintain suitable moisture.",
        "Avoid severe moisture fluctuations."
      ],

      pestCare: [
        "Inspect fruits and leaves for pest activity."
      ],

      soilCare: [
        "Maintain good drainage."
      ],

      weatherCare: [
        "Increase monitoring after rainfall and during hot weather."
      ],

      caution:
        "Fruit damage should be diagnosed before selecting any treatment."
    }
  },

  {
    id: "guava_fruit_development_fruiting_monitoring_mr",
    crop: "guava",
    stage: "fruit_development",
    state: "*",
    district: "*",
    question: "fruiting_monitoring",
    matchScore: 95,
    source: "Guava + Fruit development + Fruiting monitoring",
    language: "mr",

    sections: {
      whatToDo: [
        "विकसित होणाऱ्या पेरूच्या फळांची नियमित तपासणी करा.",
        "फळांवरील किडींचे नुकसान आणि असामान्य खुणा तपासा.",
        "फळांच्या वाढीदरम्यान योग्य आर्द्रता राखा.",
        "गंभीरपणे खराब झालेली फळे शक्य असेल तेथे काढून टाका."
      ],

      whenToDo:
        "विकसित होणाऱ्या फळांचे नियमित निरीक्षण करा आणि फळांचे नुकसान दिसल्यास पाहणी वाढवा.",

      monitor: [
        "फळांचा आकार.",
        "फळांचा रंग.",
        "फळांच्या पृष्ठभागावरील नुकसान.",
        "फळांची गळती.",
        "किडींची लक्षणे."
      ],

      fertilizer: [
        "संतुलित पोषण राखा.",
        "उपलब्ध असल्यास मृदा चाचणी माहिती वापरा."
      ],

      irrigation: [
        "योग्य आर्द्रता राखा.",
        "तीव्र ओलावा चढउतार टाळा."
      ],

      pestCare: [
        "फळे आणि पानांवरील किडींचे निरीक्षण करा."
      ],

      soilCare: [
        "उत्तम निचरा राखा."
      ],

      weatherCare: [
        "पावसानंतर आणि उष्ण हवामानात निरीक्षण वाढवा."
      ],

      caution:
        "उपचार निवडण्यापूर्वी फळांच्या नुकसानीचे कारण निश्चित करा."
    }
  },

  {
    id: "guava_fruit_development_fruiting_monitoring_hi",
    crop: "guava",
    stage: "fruit_development",
    state: "*",
    district: "*",
    question: "fruiting_monitoring",
    matchScore: 95,
    source: "Guava + Fruit development + Fruiting monitoring",
    language: "hi",

    sections: {
      whatToDo: [
        "विकसित हो रहे अमरूद के फलों की नियमित जाँच करें।",
        "फलों पर कीट क्षति और असामान्य निशानों की जाँच करें।",
        "फल विकास के दौरान उचित नमी बनाए रखें।",
        "गंभीर रूप से क्षतिग्रस्त फलों को व्यावहारिक रूप से हटा दें।"
      ],

      whenToDo:
        "विकसित हो रहे फलों की नियमित निगरानी करें और फल क्षति दिखाई देने पर निरीक्षण बढ़ाएँ।",

      monitor: [
        "फलों का आकार।",
        "फलों का रंग।",
        "फलों की सतह की क्षति।",
        "फलों का गिरना।",
        "कीट के लक्षण।"
      ],

      fertilizer: [
        "संतुलित पोषण बनाए रखें।",
        "उपलब्ध होने पर मृदा परीक्षण जानकारी का उपयोग करें।"
      ],

      irrigation: [
        "उचित नमी बनाए रखें।",
        "गंभीर नमी उतार-चढ़ाव से बचें।"
      ],

      pestCare: [
        "फलों और पत्तियों पर कीट गतिविधि की निगरानी करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।"
      ],

      weatherCare: [
        "वर्षा के बाद और गर्म मौसम में निगरानी बढ़ाएँ।"
      ],

      caution:
        "उपचार चुनने से पहले फल क्षति के कारण की पहचान करें।"
    }
  },


  /* =======================================================
     47. PAPAYA — FRUIT DEVELOPMENT — FERTILIZER
  ======================================================= */

  {
    id: "papaya_fruit_development_fertilizer",
    crop: "papaya",
    stage: "fruit_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 95,
    source: "Papaya + Fruit development + Nutrient management",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain balanced nutrition during fruit development.",
        "Use soil-test information where available.",
        "Avoid excessive nitrogen.",
        "Maintain adequate moisture for nutrient uptake."
      ],

      whenToDo:
        "Apply nutrients according to plant age, crop load, soil condition and local recommendation.",

      monitor: [
        "Fruit size.",
        "Leaf colour.",
        "Fruit development.",
        "Plant vigor.",
        "Nutrient deficiency symptoms."
      ],

      fertilizer: [
        "Use balanced nutrient management.",
        "Adjust fertilizer according to soil test and crop condition.",
        "Avoid unnecessary repeated fertilizer application."
      ],

      irrigation: [
        "Maintain suitable soil moisture.",
        "Avoid waterlogging."
      ],

      pestCare: [
        "Monitor leaves and fruits for pest symptoms."
      ],

      soilCare: [
        "Maintain good drainage."
      ],

      weatherCare: [
        "Adjust irrigation after rainfall and during hot weather."
      ],

      caution:
        "Fertilizer requirements vary with plant age, soil fertility, crop load and production system."
    }
  },

  {
    id: "papaya_fruit_development_fertilizer_mr",
    crop: "papaya",
    stage: "fruit_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 95,
    source: "Papaya + Fruit development + Nutrient management",
    language: "mr",

    sections: {
      whatToDo: [
        "फळांच्या वाढीदरम्यान संतुलित पोषण राखा.",
        "उपलब्ध असल्यास मृदा चाचणी माहिती वापरा.",
        "अत्यधिक नत्र टाळा.",
        "पोषक द्रव्यांच्या शोषणासाठी पुरेशी आर्द्रता राखा."
      ],

      whenToDo:
        "झाडाचे वय, पीक भार, मृदा स्थिती आणि स्थानिक शिफारसीनुसार पोषक द्रव्ये द्या.",

      monitor: [
        "फळांचा आकार.",
        "पानांचा रंग.",
        "फळांचा विकास.",
        "पिकाचा जोम.",
        "पोषक द्रव्यांच्या कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "संतुलित पोषक व्यवस्थापन करा.",
        "मृदा चाचणी आणि पिकाच्या स्थितीनुसार खत व्यवस्थापन समायोजित करा.",
        "अनावश्यक वारंवार खत देणे टाळा."
      ],

      irrigation: [
        "योग्य मृदा आर्द्रता राखा.",
        "पाणी साचणे टाळा."
      ],

      pestCare: [
        "पाने आणि फळांवरील किडींची लक्षणे तपासा."
      ],

      soilCare: [
        "उत्तम निचरा राखा."
      ],

      weatherCare: [
        "पावसानंतर आणि उष्ण हवामानात सिंचन समायोजित करा."
      ],

      caution:
        "खताची गरज झाडाचे वय, मृदा सुपीकता, पीक भार आणि उत्पादन पद्धतीनुसार बदलते."
    }
  },

  {
    id: "papaya_fruit_development_fertilizer_hi",
    crop: "papaya",
    stage: "fruit_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 95,
    source: "Papaya + Fruit development + Nutrient management",
    language: "hi",

    sections: {
      whatToDo: [
        "फल विकास के दौरान संतुलित पोषण बनाए रखें।",
        "उपलब्ध होने पर मृदा परीक्षण जानकारी का उपयोग करें।",
        "अत्यधिक नाइट्रोजन से बचें।",
        "पोषक तत्वों के अवशोषण के लिए पर्याप्त नमी बनाए रखें।"
      ],

      whenToDo:
        "पौधे की आयु, फसल भार, मृदा स्थिति और स्थानीय अनुशंसा के अनुसार पोषक तत्व लागू करें।",

      monitor: [
        "फलों का आकार।",
        "पत्तियों का रंग।",
        "फल विकास।",
        "फसल की ताकत।",
        "पोषक तत्वों की कमी के लक्षण।"
      ],

      fertilizer: [
        "संतुलित पोषक प्रबंधन रखें।",
        "मृदा परीक्षण और फसल की स्थिति के अनुसार उर्वरक प्रबंधन समायोजित करें।",
        "अनावश्यक बार-बार उर्वरक प्रयोग से बचें।"
      ],

      irrigation: [
        "उचित मृदा नमी बनाए रखें।",
        "जल जमाव से बचें।"
      ],

      pestCare: [
        "पत्तियों और फलों पर कीट के लक्षणों की निगरानी करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।"
      ],

      weatherCare: [
        "वर्षा के बाद और गर्म मौसम में सिंचाई समायोजित करें।"
      ],

      caution:
        "उर्वरक की आवश्यकता पौधे की आयु, मृदा उर्वरता, फसल भार और उत्पादन प्रणाली के अनुसार बदलती है।"
    }
  },


  /* =======================================================
     48. GROUNDNUT — POD / GRAIN FORMATION — SOIL CONDITION
  ======================================================= */

  {
    id: "groundnut_pod_grain_formation_soil_condition",
    crop: "groundnut",
    stage: "pod_grain_formation",
    state: "*",
    district: "*",
    question: "soil_condition",
    matchScore: 95,
    source: "Groundnut + Pod formation + Soil management",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain loose and well-drained soil during pod development.",
        "Avoid prolonged waterlogging.",
        "Maintain suitable soil moisture.",
        "Avoid unnecessary disturbance around developing pods."
      ],

      whenToDo:
        "Check soil condition regularly during pod formation and after heavy rainfall.",

      monitor: [
        "Soil moisture.",
        "Drainage.",
        "Pod development.",
        "Soil compaction.",
        "Waterlogging."
      ],

      fertilizer: [
        "Use soil-test information for nutrient decisions.",
        "Avoid unnecessary fertilizer application."
      ],

      irrigation: [
        "Maintain suitable soil moisture.",
        "Avoid excessive irrigation."
      ],

      pestCare: [
        "Monitor leaves and developing pods."
      ],

      soilCare: [
        "Maintain good drainage.",
        "Avoid severe soil compaction."
      ],

      weatherCare: [
        "Check drainage after heavy rainfall."
      ],

      caution:
        "Soil condition should be managed according to soil type, rainfall and crop condition."
    }
  },

  {
    id: "groundnut_pod_grain_formation_soil_condition_mr",
    crop: "groundnut",
    stage: "pod_grain_formation",
    state: "*",
    district: "*",
    question: "soil_condition",
    matchScore: 95,
    source: "Groundnut + Pod formation + Soil management",
    language: "mr",

    sections: {
      whatToDo: [
        "शेंगा तयार होताना भुसभुशीत आणि चांगला निचरा असलेली माती राखा.",
        "दीर्घकाळ पाणी साचणे टाळा.",
        "योग्य मृदा आर्द्रता राखा.",
        "विकसित होणाऱ्या शेंगांभोवती अनावश्यक मातीची हालचाल टाळा."
      ],

      whenToDo:
        "शेंगा तयार होण्याच्या काळात आणि मुसळधार पावसानंतर मातीची स्थिती नियमित तपासा.",

      monitor: [
        "मृदा आर्द्रता.",
        "निचरा.",
        "शेंगांची वाढ.",
        "मातीचा घट्टपणा.",
        "पाणी साचणे."
      ],

      fertilizer: [
        "पोषक व्यवस्थापनासाठी मृदा चाचणी माहिती वापरा.",
        "अनावश्यक खत वापर टाळा."
      ],

      irrigation: [
        "योग्य मृदा आर्द्रता राखा.",
        "अत्यधिक सिंचन टाळा."
      ],

      pestCare: [
        "पाने आणि विकसित होणाऱ्या शेंगांचे निरीक्षण करा."
      ],

      soilCare: [
        "उत्तम निचरा राखा.",
        "मातीचा जास्त घट्टपणा टाळा."
      ],

      weatherCare: [
        "मुसळधार पावसानंतर निचरा तपासा."
      ],

      caution:
        "मातीची स्थिती मृदा प्रकार, पाऊस आणि पिकाच्या स्थितीनुसार व्यवस्थापित करा."
    }
  },

  {
    id: "groundnut_pod_grain_formation_soil_condition_hi",
    crop: "groundnut",
    stage: "pod_grain_formation",
    state: "*",
    district: "*",
    question: "soil_condition",
    matchScore: 95,
    source: "Groundnut + Pod formation + Soil management",
    language: "hi",

    sections: {
      whatToDo: [
        "फली विकास के दौरान ढीली और अच्छी जल निकासी वाली मृदा बनाए रखें।",
        "लंबे समय तक जल जमाव से बचें।",
        "उचित मृदा नमी बनाए रखें।",
        "विकसित हो रही फलियों के आसपास अनावश्यक मिट्टी की छेड़छाड़ से बचें।"
      ],

      whenToDo:
        "फली बनने के दौरान और भारी वर्षा के बाद मृदा की स्थिति की नियमित जाँच करें।",

      monitor: [
        "मृदा नमी।",
        "जल निकासी।",
        "फली विकास।",
        "मृदा का दबाव।",
        "जल जमाव।"
      ],

      fertilizer: [
        "पोषक तत्व संबंधी निर्णयों के लिए मृदा परीक्षण जानकारी का उपयोग करें।",
        "अनावश्यक उर्वरक प्रयोग से बचें।"
      ],

      irrigation: [
        "उचित मृदा नमी बनाए रखें।",
        "अत्यधिक सिंचाई से बचें।"
      ],

      pestCare: [
        "पत्तियों और विकसित हो रही फलियों की निगरानी करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।",
        "अत्यधिक मृदा संपीड़न से बचें।"
      ],

      weatherCare: [
        "भारी वर्षा के बाद जल निकासी की जाँच करें।"
      ],

      caution:
        "मृदा की स्थिति को मृदा प्रकार, वर्षा और फसल की स्थिति के अनुसार प्रबंधित करें।"
    }
  },


  /* =======================================================
     49. SUGARCANE — VEGETATIVE — IRRIGATION_FREQUENCY
  ======================================================= */

  {
    id: "sugarcane_vegetative_irrigation_frequency",
    crop: "sugarcane",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "irrigation_frequency",
    matchScore: 95,
    source: "Sugarcane + Vegetative growth + Irrigation frequency",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain adequate moisture during active vegetative growth.",
        "Check soil moisture before irrigation.",
        "Avoid severe moisture stress.",
        "Avoid prolonged waterlogging."
      ],

      whenToDo:
        "Irrigate according to soil moisture, weather, soil type and crop growth.",

      monitor: [
        "Soil moisture.",
        "Leaf condition.",
        "Plant growth.",
        "Standing water.",
        "Uneven crop growth."
      ],

      fertilizer: [
        "Maintain balanced nutrition.",
        "Apply nutrients according to the recommended crop schedule."
      ],

      irrigation: [
        "Maintain suitable root-zone moisture.",
        "Use efficient irrigation where available."
      ],

      pestCare: [
        "Monitor leaves and growing shoots."
      ],

      soilCare: [
        "Maintain good drainage."
      ],

      weatherCare: [
        "Adjust irrigation during hot weather and after rainfall."
      ],

      caution:
        "Irrigation frequency depends on soil type, weather, crop age and irrigation system."
    }
  },

  {
    id: "sugarcane_vegetative_irrigation_frequency_mr",
    crop: "sugarcane",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "irrigation_frequency",
    matchScore: 95,
    source: "Sugarcane + Vegetative growth + Irrigation frequency",
    language: "mr",

    sections: {
      whatToDo: [
        "सक्रिय शाकीय वाढीच्या काळात पुरेशी आर्द्रता राखा.",
        "सिंचनापूर्वी मृदा आर्द्रता तपासा.",
        "तीव्र ओलावा ताण टाळा.",
        "दीर्घकाळ पाणी साचणे टाळा."
      ],

      whenToDo:
        "मृदा आर्द्रता, हवामान, मृदा प्रकार आणि पिकाच्या वाढीनुसार सिंचन करा.",

      monitor: [
        "मृदा आर्द्रता.",
        "पानांची स्थिती.",
        "पिकाची वाढ.",
        "साचलेले पाणी.",
        "असमान पिकाची वाढ."
      ],

      fertilizer: [
        "संतुलित पोषण राखा.",
        "शिफारस केलेल्या पीक वेळापत्रकानुसार पोषक द्रव्ये द्या."
      ],

      irrigation: [
        "योग्य मूळ क्षेत्र आर्द्रता राखा.",
        "उपलब्ध असल्यास कार्यक्षम सिंचन पद्धत वापरा."
      ],

      pestCare: [
        "पाने आणि वाढणाऱ्या कोंबांचे निरीक्षण करा."
      ],

      soilCare: [
        "उत्तम निचरा राखा."
      ],

      weatherCare: [
        "उष्ण हवामानात आणि पावसानंतर सिंचन समायोजित करा."
      ],

      caution:
        "सिंचनाची वारंवारता मृदा प्रकार, हवामान, पिकाचे वय आणि सिंचन प्रणालीवर अवलंबून असते."
    }
  },

  {
    id: "sugarcane_vegetative_irrigation_frequency_hi",
    crop: "sugarcane",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "irrigation_frequency",
    matchScore: 95,
    source: "Sugarcane + Vegetative growth + Irrigation frequency",
    language: "hi",

    sections: {
      whatToDo: [
        "सक्रिय वानस्पतिक वृद्धि के दौरान पर्याप्त नमी बनाए रखें।",
        "सिंचाई से पहले मृदा नमी की जाँच करें।",
        "गंभीर नमी तनाव से बचें।",
        "लंबे समय तक जल जमाव से बचें।"
      ],

      whenToDo:
        "मृदा नमी, मौसम, मृदा प्रकार और फसल वृद्धि के अनुसार सिंचाई करें।",

      monitor: [
        "मृदा नमी।",
        "पत्तियों की स्थिति।",
        "फसल वृद्धि।",
        "जमा पानी।",
        "असमान फसल वृद्धि।"
      ],

      fertilizer: [
        "संतुलित पोषण बनाए रखें।",
        "अनुशंसित फसल कार्यक्रम के अनुसार पोषक तत्व लागू करें।"
      ],

      irrigation: [
        "उचित जड़ क्षेत्र नमी बनाए रखें।",
        "उपलब्ध होने पर कुशल सिंचाई विधि का उपयोग करें।"
      ],

      pestCare: [
        "पत्तियों और बढ़ती टहनियों की निगरानी करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।"
      ],

      weatherCare: [
        "गर्म मौसम और वर्षा के बाद सिंचाई समायोजित करें।"
      ],

      caution:
        "सिंचाई की आवृत्ति मृदा प्रकार, मौसम, फसल की आयु और सिंचाई प्रणाली पर निर्भर करती है।"
    }
  },


  /* =======================================================
     50. CAULIFLOWER — CURD / VEGETATIVE DEVELOPMENT — PEST MONITORING
  ======================================================= */

  {
    id: "cauliflower_vegetative_pest_monitoring",
    crop: "cauliflower",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "pest_monitoring",
    matchScore: 95,
    source: "Cauliflower + Vegetative growth + Pest monitoring",
    language: "en",

    sections: {
      whatToDo: [
        "Inspect leaves regularly for insects and feeding injury.",
        "Check the underside of leaves for eggs and small insects.",
        "Remove severely damaged plant material where practical.",
        "Maintain field sanitation."
      ],

      whenToDo:
        "Monitor regularly during vegetative growth and increase scouting when pest activity increases.",

      monitor: [
        "Leaf holes.",
        "Leaf curling.",
        "Insects on young leaves.",
        "Egg masses.",
        "Leaf discoloration."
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
        "Identify pests before selecting control measures.",
        "Prefer integrated pest management."
      ],

      soilCare: [
        "Maintain good drainage."
      ],

      weatherCare: [
        "Increase scouting after weather conditions favorable for pest buildup."
      ],

      caution:
        "Confirm the pest before applying any crop-protection product."
    }
  },

  {
    id: "cauliflower_vegetative_pest_monitoring_mr",
    crop: "cauliflower",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "pest_monitoring",
    matchScore: 95,
    source: "Cauliflower + Vegetative growth + Pest monitoring",
    language: "mr",

    sections: {
      whatToDo: [
        "पानांवर किडी आणि खाद्याच्या जखमांसाठी नियमित तपासणी करा.",
        "पानांच्या खालील बाजूस अंडी आणि लहान किडी तपासा.",
        "गंभीरपणे नुकसान झालेले भाग शक्य असेल तेथे काढून टाका.",
        "शेताची स्वच्छता राखा."
      ],

      whenToDo:
        "शाकीय वाढीच्या काळात नियमित निरीक्षण करा आणि कीड क्रियाकलाप वाढल्यास पाहणी वाढवा.",

      monitor: [
        "पानांवरील छिद्रे.",
        "पानांची वाकडी होणे.",
        "कोवळ्या पानांवर किडी.",
        "अंड्यांचे समूह.",
        "पानांचा रंग बदलणे."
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
        "नियंत्रण उपाय निवडण्यापूर्वी कीड ओळखा.",
        "एकात्मिक कीड व्यवस्थापनाला प्राधान्य द्या."
      ],

      soilCare: [
        "उत्तम निचरा राखा."
      ],

      weatherCare: [
        "कीड वाढीस अनुकूल हवामानानंतर पाहणी वाढवा."
      ],

      caution:
        "कोणतेही पीक संरक्षण उत्पादन वापरण्यापूर्वी किडीची ओळख निश्चित करा."
    }
  },

  {
    id: "cauliflower_vegetative_pest_monitoring_hi",
    crop: "cauliflower",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "pest_monitoring",
    matchScore: 95,
    source: "Cauliflower + Vegetative growth + Pest monitoring",
    language: "hi",

    sections: {
      whatToDo: [
        "पत्तियों पर कीड़े और भोजन की क्षति के लिए नियमित निरीक्षण करें।",
        "पत्तियों की निचली सतह पर अंडों और छोटे कीड़ों की जाँच करें।",
        "गंभीर रूप से क्षतिग्रस्त भागों को व्यावहारिक रूप से हटा दें।",
        "खेत की सफाई बनाए रखें।"
      ],

      whenToDo:
        "वानस्पतिक वृद्धि के दौरान नियमित निगरानी करें और कीट गतिविधि बढ़ने पर निरीक्षण बढ़ाएँ।",

      monitor: [
        "पत्तियों में छेद।",
        "पत्तियों का मुड़ना।",
        "युवा पत्तियों पर कीड़े।",
        "अंडों के समूह।",
        "पत्तियों का रंग बदलना।"
      ],

      fertilizer: [
        "संतुलित पोषण बनाए रखें।",
        "अत्यधिक नाइट्रोजन से बचें।"
      ],

      irrigation: [
        "उचित मृदा नमी बनाए रखें।",
        "जल जमाव से बचें।"
      ],

      pestCare: [
        "नियंत्रण उपाय चुनने से पहले कीट की पहचान करें।",
        "एकीकृत कीट प्रबंधन को प्राथमिकता दें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।"
      ],

      weatherCare: [
        "कीट वृद्धि के अनुकूल मौसम के बाद निगरानी बढ़ाएँ।"
      ],

      caution:
        "किसी भी फसल सुरक्षा उत्पाद का उपयोग करने से पहले कीट की पहचान की पुष्टि करें।"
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
     51. TOMATO — FLOWERING — FERTILIZER
  ======================================================= */

  {
    id: "tomato_flowering_fertilizer",
    crop: "tomato",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Tomato + Flowering + Integrated nutrient management",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain balanced nitrogen, phosphorus and potassium nutrition during flowering.",
        "Do not increase nitrogen excessively because excessive vegetative growth can interfere with flowering and fruit development.",
        "Use soil-test results to determine the actual nutrient requirement.",
        "Prefer split nutrient application rather than applying the entire requirement at once.",
        "Where soil organic matter is low, integrate well-decomposed FYM or compost with the nutrient program."
      ],

      whenToDo:
        "Apply nutrients according to crop stage, soil-test results, variety, irrigation system and local recommendation. During flowering, prioritize balanced nutrition rather than excessive nitrogen.",

      monitor: [
        "Flower formation.",
        "Flower drop.",
        "Leaf colour.",
        "Vegetative growth.",
        "Early fruit set.",
        "Symptoms of nutrient deficiency."
      ],

      fertilizer: [
        "Nitrogen supports leaf and plant growth, but excessive nitrogen can produce excessive vegetative growth.",
        "Phosphorus supports root development and reproductive growth.",
        "Potassium is important for water regulation, fruit development and overall plant strength.",
        "Use potassium and nitrogen according to soil-test and crop recommendation rather than applying extra fertilizer whenever flowering appears weak.",
        "If deficiency is suspected, confirm it through soil testing or qualified crop diagnosis before applying micronutrients.",
        "Calcium and boron should not be applied routinely without a diagnosed requirement or local recommendation."
      ],

      irrigation: [
        "Maintain uniform soil moisture during flowering.",
        "Avoid severe drying followed by heavy irrigation."
      ],

      pestCare: [
        "Monitor flowers and tender shoots for insect activity."
      ],

      soilCare: [
        "Maintain good drainage and adequate organic matter."
      ],

      weatherCare: [
        "Adjust irrigation and nutrient application after heavy rainfall."
      ],

      caution:
        "Exact fertilizer dose must be based on soil test, crop variety, yield target and local recommendation. Avoid blanket NPK dosing."
    }
  },

  {
    id: "tomato_flowering_fertilizer_mr",
    crop: "tomato",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Tomato + Flowering + Integrated nutrient management",
    language: "mr",

    sections: {
      whatToDo: [
        "फुलोऱ्याच्या काळात नत्र, स्फुरद आणि पालाश यांचे संतुलित पोषण राखा.",
        "अत्यधिक नत्र देऊ नका, कारण त्यामुळे पानांची व शाकीय वाढ जास्त होऊन फुलोरा आणि फळधारणेवर परिणाम होऊ शकतो.",
        "प्रत्यक्ष खताची गरज ठरवण्यासाठी मृदा चाचणीचा आधार घ्या.",
        "संपूर्ण खत एकाच वेळी देण्याऐवजी शिफारशीनुसार विभागून देणे अधिक योग्य असू शकते.",
        "मातीतील सेंद्रिय कर्ब कमी असल्यास चांगले कुजलेले शेणखत किंवा कंपोस्ट एकात्मिक पोषण व्यवस्थापनात वापरा."
      ],

      whenToDo:
        "पीक अवस्था, मृदा चाचणी, वाण, सिंचन पद्धत आणि स्थानिक शिफारसीनुसार खत व्यवस्थापन करा. फुलोऱ्याच्या काळात अत्यधिक नत्राऐवजी संतुलित पोषणाला प्राधान्य द्या.",

      monitor: [
        "फुलांची निर्मिती.",
        "फुलगळ.",
        "पानांचा रंग.",
        "शाकीय वाढ.",
        "सुरुवातीची फळधारणा.",
        "पोषक द्रव्यांच्या कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "नत्र पानांची आणि झाडाची वाढ वाढवते; परंतु जास्त नत्रामुळे शाकीय वाढ अतिप्रमाणात होऊ शकते.",
        "स्फुरद मुळांची वाढ आणि प्रजनन वाढीस मदत करते.",
        "पालाश पाण्याचे नियमन, फळांची वाढ आणि झाडाची मजबुती यासाठी महत्त्वाचे आहे.",
        "नत्र व पालाश मृदा चाचणी आणि पीक शिफारसीनुसार द्या; फुलोरा कमी दिसला म्हणून अतिरिक्त खत देऊ नका.",
        "सूक्ष्म अन्नद्रव्यांची कमतरता असल्यास मृदा चाचणी किंवा तज्ज्ञ निदानानंतरच दुरुस्ती करा.",
        "कॅल्शियम आणि बोरॉनची गरज निश्चित नसताना नियमितपणे देऊ नका."
      ],

      irrigation: [
        "फुलोऱ्याच्या काळात एकसमान मृदा आर्द्रता राखा.",
        "तीव्र कोरडेपणानंतर अचानक जास्त सिंचन टाळा."
      ],

      pestCare: [
        "फुले आणि कोवळ्या कोंबांवर किडींचे निरीक्षण करा."
      ],

      soilCare: [
        "चांगला निचरा आणि पुरेसे सेंद्रिय द्रव्य राखा."
      ],

      weatherCare: [
        "मुसळधार पावसानंतर सिंचन आणि खत व्यवस्थापन समायोजित करा."
      ],

      caution:
        "खताचा अचूक डोस मृदा चाचणी, वाण, अपेक्षित उत्पादन आणि स्थानिक शिफारसीनुसार ठरवावा. सर्व शेतांसाठी एकच NPK डोस वापरू नका."
    }
  },

  {
    id: "tomato_flowering_fertilizer_hi",
    crop: "tomato",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Tomato + Flowering + Integrated nutrient management",
    language: "hi",

    sections: {
      whatToDo: [
        "फूल आने के दौरान नाइट्रोजन, फास्फोरस और पोटैशियम का संतुलित पोषण बनाए रखें।",
        "अत्यधिक नाइट्रोजन न दें, क्योंकि इससे अत्यधिक वानस्पतिक वृद्धि होकर फूल और फल विकास प्रभावित हो सकते हैं।",
        "वास्तविक पोषक आवश्यकता निर्धारित करने के लिए मृदा परीक्षण का उपयोग करें।",
        "पूरी मात्रा एक साथ देने के बजाय अनुशंसा के अनुसार पोषक तत्वों को विभाजित करके देना उचित हो सकता है।",
        "यदि मृदा में जैविक पदार्थ कम है तो अच्छी तरह सड़ी FYM या कम्पोस्ट को पोषण प्रबंधन में शामिल करें।"
      ],

      whenToDo:
        "फसल अवस्था, मृदा परीक्षण, किस्म, सिंचाई प्रणाली और स्थानीय अनुशंसा के अनुसार उर्वरक प्रबंधन करें। फूल आने के दौरान अत्यधिक नाइट्रोजन के बजाय संतुलित पोषण को प्राथमिकता दें।",

      monitor: [
        "फूलों का निर्माण।",
        "फूल झड़ना।",
        "पत्तियों का रंग।",
        "वानस्पतिक वृद्धि।",
        "प्रारंभिक फल लगना।",
        "पोषक तत्वों की कमी के लक्षण।"
      ],

      fertilizer: [
        "नाइट्रोजन पत्तियों और पौधे की वृद्धि में मदद करता है, लेकिन अधिक नाइट्रोजन अत्यधिक वानस्पतिक वृद्धि कर सकता है।",
        "फास्फोरस जड़ विकास और प्रजनन वृद्धि में महत्वपूर्ण है।",
        "पोटैशियम जल नियमन, फल विकास और पौधे की मजबूती में महत्वपूर्ण है।",
        "नाइट्रोजन और पोटैशियम मृदा परीक्षण तथा फसल अनुशंसा के अनुसार दें; केवल कमजोर फूल आने के कारण अतिरिक्त उर्वरक न दें।",
        "सूक्ष्म पोषक तत्वों की कमी का सुधार मृदा परीक्षण या योग्य निदान के बाद करें।",
        "कैल्शियम और बोरॉन को बिना आवश्यकता की पुष्टि के नियमित रूप से न दें।"
      ],

      irrigation: [
        "फूल आने के दौरान समान मृदा नमी बनाए रखें।",
        "अत्यधिक सूखने के बाद अचानक भारी सिंचाई से बचें।"
      ],

      pestCare: [
        "फूलों और कोमल टहनियों पर कीट गतिविधि की निगरानी करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी और पर्याप्त जैविक पदार्थ बनाए रखें।"
      ],

      weatherCare: [
        "भारी वर्षा के बाद सिंचाई और उर्वरक प्रबंधन समायोजित करें।"
      ],

      caution:
        "उर्वरक की सटीक मात्रा मृदा परीक्षण, किस्म, लक्ष्य उत्पादन और स्थानीय अनुशंसा के आधार पर तय करें। सभी खेतों के लिए एक ही NPK मात्रा न अपनाएँ।"
    }
  },


  /* =======================================================
     52. TOMATO — FRUIT DEVELOPMENT — POTASSIUM
  ======================================================= */

  {
    id: "tomato_fruit_development_potassium",
    crop: "tomato",
    stage: "fruit_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Tomato + Fruit development + Potassium management",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain balanced nutrition during fruit development.",
        "Pay particular attention to potassium supply when soil-test or crop diagnosis indicates a requirement.",
        "Do not replace a complete nutrient program with potassium alone.",
        "Use split applications through the recommended fertigation or soil-application schedule."
      ],

      whenToDo:
        "Manage potassium and other nutrients during fruit development according to soil test, crop load, irrigation method and local recommendation.",

      monitor: [
        "Fruit size.",
        "Fruit colour development.",
        "Leaf colour.",
        "Fruit uniformity.",
        "Nutrient deficiency symptoms."
      ],

      fertilizer: [
        "Potassium contributes to water regulation, carbohydrate movement and fruit development.",
        "Do not assume every tomato field requires extra potassium; confirm soil status and crop requirement.",
        "Nitrogen should remain balanced because excessive nitrogen can encourage vegetative growth.",
        "Maintain adequate phosphorus based on soil-test recommendation.",
        "If micronutrient deficiency is suspected, diagnose before applying corrective fertilizer.",
        "Fertigation should use fully soluble, compatible fertilizers and the recommended concentration for the irrigation system."
      ],

      irrigation: [
        "Maintain consistent root-zone moisture.",
        "Avoid severe wet-dry cycles during fruit development."
      ],

      pestCare: [
        "Monitor fruit and foliage for pests and disease symptoms."
      ],

      soilCare: [
        "Maintain drainage and root-zone aeration."
      ],

      weatherCare: [
        "Adjust fertigation and irrigation after rainfall."
      ],

      caution:
        "Potassium dose should not be prescribed universally. Use soil-test and locally validated crop recommendations."
    }
  },

  {
    id: "tomato_fruit_development_potassium_mr",
    crop: "tomato",
    stage: "fruit_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Tomato + Fruit development + Potassium management",
    language: "mr",

    sections: {
      whatToDo: [
        "फळांच्या वाढीदरम्यान संतुलित पोषण राखा.",
        "मृदा चाचणी किंवा पीक निदानानुसार गरज असल्यास पालाशाच्या पुरवठ्याकडे विशेष लक्ष द्या.",
        "संपूर्ण पोषण कार्यक्रमाच्या जागी फक्त पालाशाचा वापर करू नका.",
        "शिफारस केलेल्या ठिबक खत व्यवस्थापन किंवा मातीतील वापराच्या वेळापत्रकानुसार खत विभागून द्या."
      ],

      whenToDo:
        "मृदा चाचणी, पीक भार, सिंचन पद्धत आणि स्थानिक शिफारसीनुसार फळांच्या वाढीदरम्यान पालाश व इतर पोषक द्रव्यांचे व्यवस्थापन करा.",

      monitor: [
        "फळांचा आकार.",
        "फळांचा रंग विकसित होणे.",
        "पानांचा रंग.",
        "फळांची एकसमानता.",
        "पोषक द्रव्यांच्या कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "पालाश पाण्याचे नियमन, कर्बोदकांचे वहन आणि फळांच्या विकासासाठी महत्त्वाचे आहे.",
        "प्रत्येक टोमॅटो शेताला अतिरिक्त पालाश आवश्यक आहे असे गृहीत धरू नका; मातीची स्थिती आणि पिकाची गरज तपासा.",
        "अत्यधिक नत्रामुळे शाकीय वाढ वाढू शकते, त्यामुळे नत्राचे संतुलन राखा.",
        "स्फुरद मृदा चाचणीच्या शिफारसीनुसार पुरेसे ठेवा.",
        "सूक्ष्म अन्नद्रव्यांची कमतरता असल्यास दुरुस्तीपूर्वी निदान करा.",
        "ठिबक खत व्यवस्थापनात पूर्णपणे विद्राव्य आणि परस्पर सुसंगत खते वापरा आणि सिंचन प्रणालीसाठी शिफारस केलेली एकाग्रता पाळा."
      ],

      irrigation: [
        "मुळांच्या क्षेत्रात एकसमान आर्द्रता राखा.",
        "फळांच्या वाढीदरम्यान अत्यधिक ओले-कोरडे चढउतार टाळा."
      ],

      pestCare: [
        "फळे आणि पानांवर कीड व रोगांची लक्षणे तपासा."
      ],

      soilCare: [
        "निचरा आणि मुळांच्या क्षेत्रात योग्य हवा खेळती राहणे सुनिश्चित करा."
      ],

      weatherCare: [
        "पावसानंतर ठिबक खत व्यवस्थापन आणि सिंचन समायोजित करा."
      ],

      caution:
        "पालाशाचा डोस सर्व शेतांसाठी समान ठेवू नये. मृदा चाचणी आणि स्थानिक प्रमाणित शिफारसींचा आधार घ्या."
    }
  },

  {
    id: "tomato_fruit_development_potassium_hi",
    crop: "tomato",
    stage: "fruit_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Tomato + Fruit development + Potassium management",
    language: "hi",

    sections: {
      whatToDo: [
        "फल विकास के दौरान संतुलित पोषण बनाए रखें।",
        "मृदा परीक्षण या फसल निदान में आवश्यकता दिखने पर पोटैशियम आपूर्ति पर विशेष ध्यान दें।",
        "पूरे पोषण कार्यक्रम की जगह केवल पोटैशियम का उपयोग न करें।",
        "अनुशंसित फर्टिगेशन या मृदा प्रयोग कार्यक्रम के अनुसार पोषक तत्वों को विभाजित करके दें।"
      ],

      whenToDo:
        "मृदा परीक्षण, फसल भार, सिंचाई विधि और स्थानीय अनुशंसा के अनुसार फल विकास के दौरान पोटैशियम और अन्य पोषक तत्वों का प्रबंधन करें।",

      monitor: [
        "फलों का आकार।",
        "फलों का रंग विकास।",
        "पत्तियों का रंग।",
        "फलों की समानता।",
        "पोषक तत्वों की कमी के लक्षण।"
      ],

      fertilizer: [
        "पोटैशियम जल नियमन, कार्बोहाइड्रेट परिवहन और फल विकास में महत्वपूर्ण है।",
        "यह न मानें कि हर टमाटर खेत में अतिरिक्त पोटैशियम जरूरी है; मृदा स्थिति और फसल आवश्यकता की पुष्टि करें।",
        "अत्यधिक नाइट्रोजन वानस्पतिक वृद्धि बढ़ा सकता है, इसलिए नाइट्रोजन संतुलित रखें।",
        "फास्फोरस को मृदा परीक्षण की अनुशंसा के अनुसार पर्याप्त रखें।",
        "सूक्ष्म पोषक तत्वों की कमी होने पर सुधार से पहले निदान करें।",
        "फर्टिगेशन में पूरी तरह घुलनशील और संगत उर्वरक ही उपयोग करें तथा सिंचाई प्रणाली के लिए अनुशंसित सांद्रता रखें।"
      ],

      irrigation: [
        "जड़ क्षेत्र में समान नमी बनाए रखें।",
        "फल विकास के दौरान अत्यधिक गीले-सूखे उतार-चढ़ाव से बचें।"
      ],

      pestCare: [
        "फलों और पत्तियों पर कीट तथा रोग के लक्षणों की निगरानी करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी और जड़ क्षेत्र में उचित वायु संचार बनाए रखें।"
      ],

      weatherCare: [
        "वर्षा के बाद फर्टिगेशन और सिंचाई समायोजित करें।"
      ],

      caution:
        "पोटैशियम की मात्रा सभी खेतों के लिए समान नहीं होनी चाहिए। मृदा परीक्षण और स्थानीय प्रमाणित अनुशंसाओं का उपयोग करें।"
    }
  },


  /* =======================================================
     53. ONION — EARLY VEGETATIVE — NITROGEN
  ======================================================= */

  {
    id: "onion_early_vegetative_nitrogen",
    crop: "onion",
    stage: "early_vegetative",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Onion + Early vegetative + Nitrogen management",
    language: "en",

    sections: {
      whatToDo: [
        "Support early leaf and root establishment with balanced nutrition.",
        "Use nitrogen only according to soil-test and crop recommendation.",
        "Prefer split nitrogen application when recommended rather than a single heavy application.",
        "Maintain adequate sulfur nutrition where soil or crop diagnosis indicates a requirement.",
        "Use well-decomposed organic manure as part of integrated nutrient management."
      ],

      whenToDo:
        "Apply nitrogen during active early growth according to soil-test results, crop duration and local onion recommendation.",

      monitor: [
        "Leaf colour.",
        "Leaf number.",
        "Plant establishment.",
        "Bulb initiation later in the season.",
        "Excessive leaf growth."
      ],

      fertilizer: [
        "Nitrogen supports early vegetative growth and leaf development.",
        "Excess nitrogen can promote excessive foliage and may delay maturity.",
        "Sulfur is important in onion nutrition and should be managed according to soil and crop requirement.",
        "Phosphorus should be supplied based on soil-test status and recommended basal application.",
        "Potassium should be maintained according to soil-test recommendation rather than added blindly.",
        "Avoid repeated high-dose urea applications without checking crop and soil status."
      ],

      irrigation: [
        "Maintain suitable moisture for nutrient uptake."
      ],

      pestCare: [
        "Monitor young leaves for thrips and other pests."
      ],

      soilCare: [
        "Maintain good drainage and soil structure."
      ],

      weatherCare: [
        "Avoid nutrient loss from heavy rainfall by adjusting application timing."
      ],

      caution:
        "Do not use a fixed urea dose without considering soil nitrogen status, crop duration and local fertilizer recommendation."
    }
  },

  {
    id: "onion_early_vegetative_nitrogen_mr",
    crop: "onion",
    stage: "early_vegetative",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Onion + Early vegetative + Nitrogen management",
    language: "mr",

    sections: {
      whatToDo: [
        "सुरुवातीच्या पानांची आणि मुळांची वाढ संतुलित पोषणाने समर्थित करा.",
        "नत्राचा वापर मृदा चाचणी आणि पीक शिफारसीनुसार करा.",
        "शिफारस असल्यास एकाच वेळी जास्त नत्र देण्याऐवजी विभागून द्या.",
        "मृदा किंवा पिकाच्या निदानानुसार गरज असल्यास गंधकाचे योग्य व्यवस्थापन करा.",
        "एकात्मिक पोषण व्यवस्थापनाचा भाग म्हणून चांगले कुजलेले सेंद्रिय खत वापरा."
      ],

      whenToDo:
        "सुरुवातीच्या सक्रिय वाढीच्या काळात मृदा चाचणी, पिकाचा कालावधी आणि स्थानिक कांदा शिफारसीनुसार नत्र द्या.",

      monitor: [
        "पानांचा रंग.",
        "पानांची संख्या.",
        "रोपांची स्थिरता.",
        "नंतरची गड्डा निर्मिती.",
        "अत्यधिक पानांची वाढ."
      ],

      fertilizer: [
        "नत्र सुरुवातीच्या शाकीय वाढीस आणि पानांच्या विकासास मदत करते.",
        "अत्यधिक नत्रामुळे पानांची वाढ जास्त होऊन पक्वता उशिरा होऊ शकते.",
        "कांद्याच्या पोषणात गंधक महत्त्वाचे असून त्याचे व्यवस्थापन मृदा व पिकाच्या गरजेनुसार करा.",
        "स्फुरद मृदा चाचणी आणि शिफारस केलेल्या बेसल वापरानुसार द्या.",
        "पालाश मृदा चाचणीच्या शिफारसीनुसार द्या; अंदाजाने देऊ नका.",
        "मृदा आणि पिकाची स्थिती तपासल्याशिवाय वारंवार जास्त प्रमाणात युरिया देऊ नका."
      ],

      irrigation: [
        "पोषक द्रव्यांच्या शोषणासाठी योग्य आर्द्रता राखा."
      ],

      pestCare: [
        "कोवळ्या पानांवर फुलकिडे आणि इतर किडींचे निरीक्षण करा."
      ],

      soilCare: [
        "उत्तम निचरा आणि मातीची रचना राखा."
      ],

      weatherCare: [
        "मुसळधार पावसामुळे पोषक द्रव्यांची हानी होऊ नये म्हणून खत देण्याची वेळ समायोजित करा."
      ],

      caution:
        "मृदेतील नत्राची स्थिती, पिकाचा कालावधी आणि स्थानिक खत शिफारसी विचारात न घेता ठराविक युरिया डोस वापरू नका."
    }
  },

  {
    id: "onion_early_vegetative_nitrogen_hi",
    crop: "onion",
    stage: "early_vegetative",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Onion + Early vegetative + Nitrogen management",
    language: "hi",

    sections: {
      whatToDo: [
        "प्रारंभिक पत्तियों और जड़ों की स्थापना को संतुलित पोषण से समर्थन दें।",
        "नाइट्रोजन का उपयोग मृदा परीक्षण और फसल अनुशंसा के अनुसार करें।",
        "जहाँ अनुशंसित हो वहाँ एक बार में भारी मात्रा देने के बजाय नाइट्रोजन को विभाजित करके दें।",
        "मृदा या फसल निदान में आवश्यकता होने पर सल्फर का उचित प्रबंधन करें।",
        "एकीकृत पोषक प्रबंधन के भाग के रूप में अच्छी तरह सड़ी जैविक खाद का उपयोग करें।"
      ],

      whenToDo:
        "प्रारंभिक सक्रिय वृद्धि के दौरान मृदा परीक्षण, फसल अवधि और स्थानीय प्याज अनुशंसा के अनुसार नाइट्रोजन दें।",

      monitor: [
        "पत्तियों का रंग।",
        "पत्तियों की संख्या।",
        "पौध स्थापना।",
        "बाद में बल्ब बनना।",
        "अत्यधिक पत्तियों की वृद्धि।"
      ],

      fertilizer: [
        "नाइट्रोजन प्रारंभिक वानस्पतिक वृद्धि और पत्तियों के विकास में मदद करता है।",
        "अत्यधिक नाइट्रोजन से पत्तियों की अत्यधिक वृद्धि और देर से परिपक्वता हो सकती है।",
        "प्याज के पोषण में सल्फर महत्वपूर्ण है और इसे मृदा तथा फसल आवश्यकता के अनुसार प्रबंधित करें।",
        "फास्फोरस को मृदा परीक्षण और अनुशंसित बेसल प्रयोग के अनुसार दें।",
        "पोटैशियम को मृदा परीक्षण की अनुशंसा के अनुसार रखें; अनुमान से न दें।",
        "मृदा और फसल की स्थिति जाँचे बिना बार-बार अधिक मात्रा में यूरिया न दें।"
      ],

      irrigation: [
        "पोषक तत्वों के अवशोषण के लिए उचित नमी बनाए रखें।"
      ],

      pestCare: [
        "युवा पत्तियों पर थ्रिप्स और अन्य कीटों की निगरानी करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी और मृदा संरचना बनाए रखें।"
      ],

      weatherCare: [
        "भारी वर्षा से पोषक तत्वों के नुकसान को कम करने के लिए उर्वरक आवेदन का समय समायोजित करें।"
      ],

      caution:
        "मृदा नाइट्रोजन स्थिति, फसल अवधि और स्थानीय उर्वरक अनुशंसा को ध्यान में रखे बिना निश्चित यूरिया मात्रा का उपयोग न करें।"
    }
  },


  /* =======================================================
     54. WHEAT — VEGETATIVE — NITROGEN SPLIT
  ======================================================= */

  {
    id: "wheat_vegetative_nitrogen_split",
    crop: "wheat",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Wheat + Vegetative growth + Split nitrogen",
    language: "en",

    sections: {
      whatToDo: [
        "Use soil-test-based nutrient management.",
        "Apply nitrogen in splits according to crop stage and local recommendation.",
        "Avoid applying the complete nitrogen requirement at sowing unless specifically recommended.",
        "Maintain adequate phosphorus and potassium according to soil status.",
        "Include organic sources where suitable and available."
      ],

      whenToDo:
        "Schedule nitrogen applications according to wheat growth stage, irrigation availability, soil type and local recommendation.",

      monitor: [
        "Leaf colour.",
        "Tillering.",
        "Plant population.",
        "Crop vigour.",
        "Lodging risk."
      ],

      fertilizer: [
        "Nitrogen supports tiller formation and canopy development.",
        "Split nitrogen application can improve nutrient-use efficiency compared with indiscriminate single heavy applications.",
        "Phosphorus is important for root development and should generally be managed according to soil-test status.",
        "Potassium should be applied where soil testing or local recommendation indicates a requirement.",
        "Sulfur or zinc should be corrected when deficiency is confirmed or where local soil tests indicate a high risk.",
        "Avoid excess nitrogen because it can increase lodging and inefficient vegetative growth."
      ],

      irrigation: [
        "Coordinate fertilizer application with suitable soil moisture."
      ],

      pestCare: [
        "Monitor crop canopy for pests and diseases."
      ],

      soilCare: [
        "Maintain good soil structure and organic matter."
      ],

      weatherCare: [
        "Avoid fertilizer application immediately before heavy rainfall."
      ],

      caution:
        "Exact N-P-K quantities depend on soil test, wheat variety, yield target, irrigation and regional recommendation."
    }
  },

  {
    id: "wheat_vegetative_nitrogen_split_mr",
    crop: "wheat",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Wheat + Vegetative growth + Split nitrogen",
    language: "mr",

    sections: {
      whatToDo: [
        "मृदा चाचणीवर आधारित पोषण व्यवस्थापन करा.",
        "पीक अवस्था आणि स्थानिक शिफारसीनुसार नत्र विभागून द्या.",
        "विशेष शिफारस नसताना संपूर्ण नत्राची मात्रा पेरणीवेळी एकदाच देणे टाळा.",
        "मृदेतील स्थितीनुसार स्फुरद आणि पालाशाचे योग्य व्यवस्थापन करा.",
        "योग्य असल्यास उपलब्ध सेंद्रिय स्रोतांचा समावेश करा."
      ],

      whenToDo:
        "गव्हाच्या वाढीची अवस्था, सिंचनाची उपलब्धता, मृदा प्रकार आणि स्थानिक शिफारसीनुसार नत्र देण्याचे वेळापत्रक ठरवा.",

      monitor: [
        "पानांचा रंग.",
        "फुटव्यांची संख्या.",
        "झाडांची संख्या.",
        "पिकाचा जोम.",
        "पीक लोळण्याचा धोका."
      ],

      fertilizer: [
        "नत्र फुटवे तयार होणे आणि पर्णसंभाराच्या वाढीस मदत करते.",
        "अंदाजाने एकदाच मोठ्या प्रमाणात नत्र देण्यापेक्षा शिफारस असल्यास विभागून देणे पोषक वापर कार्यक्षमता सुधारण्यास मदत करू शकते.",
        "स्फुरद मुळांच्या वाढीसाठी महत्त्वाचे असून मृदा चाचणीच्या स्थितीनुसार व्यवस्थापन करा.",
        "मृदा चाचणी किंवा स्थानिक शिफारसीनुसार गरज असल्यास पालाश द्या.",
        "कमतरता निश्चित झाल्यास किंवा स्थानिक मृदा चाचणीत धोका असल्यास गंधक किंवा जस्ताचे व्यवस्थापन करा.",
        "अत्यधिक नत्रामुळे पीक लोळण्याचा धोका आणि अनावश्यक शाकीय वाढ वाढू शकते."
      ],

      irrigation: [
        "खत देण्याची वेळ योग्य मृदा आर्द्रतेशी समन्वयित करा."
      ],

      pestCare: [
        "पिकाच्या पर्णसंभारावर कीड आणि रोगांचे निरीक्षण करा."
      ],

      soilCare: [
        "मातीची रचना आणि सेंद्रिय द्रव्य राखा."
      ],

      weatherCare: [
        "मुसळधार पावसाच्या अगोदर खत देणे टाळा."
      ],

      caution:
        "नत्र-स्फुरद-पालाशाची अचूक मात्रा मृदा चाचणी, गव्हाचा वाण, उत्पादन लक्ष्य, सिंचन आणि स्थानिक शिफारसीवर अवलंबून असते."
    }
  },

  {
    id: "wheat_vegetative_nitrogen_split_hi",
    crop: "wheat",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Wheat + Vegetative growth + Split nitrogen",
    language: "hi",

    sections: {
      whatToDo: [
        "मृदा परीक्षण आधारित पोषक प्रबंधन अपनाएँ।",
        "फसल अवस्था और स्थानीय अनुशंसा के अनुसार नाइट्रोजन को विभाजित करके दें।",
        "विशेष अनुशंसा न होने पर पूरी नाइट्रोजन मात्रा बुवाई के समय एक साथ देने से बचें।",
        "मृदा स्थिति के अनुसार फास्फोरस और पोटैशियम का प्रबंधन करें।",
        "जहाँ उपयुक्त और उपलब्ध हो वहाँ जैविक स्रोतों को शामिल करें।"
      ],

      whenToDo:
        "गेहूँ की वृद्धि अवस्था, सिंचाई उपलब्धता, मृदा प्रकार और स्थानीय अनुशंसा के अनुसार नाइट्रोजन देने का समय तय करें।",

      monitor: [
        "पत्तियों का रंग।",
        "कल्ले।",
        "पौधों की संख्या।",
        "फसल की ताकत।",
        "फसल गिरने का जोखिम।"
      ],

      fertilizer: [
        "नाइट्रोजन कल्ले बनने और पत्तियों की वृद्धि में मदद करता है।",
        "अनुशंसा होने पर नाइट्रोजन को विभाजित करके देना पोषक उपयोग दक्षता सुधार सकता है।",
        "फास्फोरस जड़ विकास के लिए महत्वपूर्ण है और मृदा परीक्षण के अनुसार प्रबंधित करें।",
        "मृदा परीक्षण या स्थानीय अनुशंसा में आवश्यकता होने पर पोटैशियम दें।",
        "कमी की पुष्टि होने या स्थानीय मृदा परीक्षण में जोखिम होने पर सल्फर या जिंक का प्रबंधन करें।",
        "अत्यधिक नाइट्रोजन से फसल गिरने का जोखिम और अनावश्यक वानस्पतिक वृद्धि बढ़ सकती है।"
      ],

      irrigation: [
        "उर्वरक प्रयोग का समय उचित मृदा नमी के साथ समन्वित करें।"
      ],

      pestCare: [
        "फसल की पत्तियों में कीट और रोग की निगरानी करें।"
      ],

      soilCare: [
        "मृदा संरचना और जैविक पदार्थ बनाए रखें।"
      ],

      weatherCare: [
        "भारी वर्षा से ठीक पहले उर्वरक प्रयोग से बचें।"
      ],

      caution:
        "N-P-K की सटीक मात्रा मृदा परीक्षण, गेहूँ की किस्म, उत्पादन लक्ष्य, सिंचाई और स्थानीय अनुशंसा पर निर्भर करती है।"
    }
  },


  /* =======================================================
     55. COTTON — SQUARE / BUD DEVELOPMENT — FERTILIZER
  ======================================================= */

  {
    id: "cotton_bud_development_fertilizer",
    crop: "cotton",
    stage: "bud_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Cotton + Bud development + Balanced nutrition",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain balanced nutrition during square and bud development.",
        "Avoid excessive nitrogen that can promote excessive vegetative growth.",
        "Use soil-test-based phosphorus and potassium management.",
        "Consider sulfur and micronutrients only when soil or crop diagnosis indicates a requirement.",
        "Use split fertilizer application according to the crop and local recommendation."
      ],

      whenToDo:
        "Apply nutrients according to cotton growth stage, soil test, irrigation system and local recommendation.",

      monitor: [
        "Square formation.",
        "Bud retention.",
        "Leaf colour.",
        "Vegetative growth.",
        "Premature shedding.",
        "Deficiency symptoms."
      ],

      fertilizer: [
        "Nitrogen is required for growth but excessive nitrogen can produce excessive foliage and delay reproductive balance.",
        "Phosphorus supports root development and reproductive processes.",
        "Potassium contributes to water regulation, plant strength and reproductive development.",
        "Sulfur should be supplied when soil testing or local recommendation indicates deficiency risk.",
        "Zinc and boron should not be applied routinely without a confirmed requirement.",
        "Avoid repeated high-dose urea applications without checking crop condition."
      ],

      irrigation: [
        "Maintain suitable soil moisture during reproductive transition."
      ],

      pestCare: [
        "Monitor squares and young buds for sucking pests and other insects."
      ],

      soilCare: [
        "Maintain drainage and soil organic matter."
      ],

      weatherCare: [
        "Adjust nutrient and irrigation management after heavy rainfall."
      ],

      caution:
        "Cotton fertilizer rates are region- and soil-specific; use locally validated recommendations rather than a universal dose."
    }
  },

  {
    id: "cotton_bud_development_fertilizer_mr",
    crop: "cotton",
    stage: "bud_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Cotton + Bud development + Balanced nutrition",
    language: "mr",

    sections: {
      whatToDo: [
        "बोंड/कळी विकासाच्या काळात संतुलित पोषण राखा.",
        "अत्यधिक नत्रामुळे शाकीय वाढ जास्त होऊ शकते, त्यामुळे ते टाळा.",
        "स्फुरद आणि पालाशाचे व्यवस्थापन मृदा चाचणीवर आधारित करा.",
        "मृदा किंवा पीक निदानात गरज असल्यासच गंधक आणि सूक्ष्म अन्नद्रव्यांचा वापर करा.",
        "पीक आणि स्थानिक शिफारसीनुसार खत विभागून द्या."
      ],

      whenToDo:
        "कापसाची वाढीची अवस्था, मृदा चाचणी, सिंचन पद्धत आणि स्थानिक शिफारसीनुसार पोषक व्यवस्थापन करा.",

      monitor: [
        "कळ्यांची निर्मिती.",
        "कळ्यांची टिकवण.",
        "पानांचा रंग.",
        "शाकीय वाढ.",
        "अकाली गळ.",
        "कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "नत्र वाढीसाठी आवश्यक आहे; परंतु अत्यधिक नत्रामुळे पर्णसंभार वाढून प्रजनन वाढीचे संतुलन बिघडू शकते.",
        "स्फुरद मुळांची वाढ आणि प्रजनन प्रक्रियेस मदत करते.",
        "पालाश पाण्याचे नियमन, झाडाची मजबुती आणि प्रजनन वाढीस मदत करते.",
        "मृदा चाचणी किंवा स्थानिक शिफारसीनुसार गंधकाची कमतरता असल्यास त्याचे व्यवस्थापन करा.",
        "गरज निश्चित नसताना जस्त किंवा बोरॉन नियमितपणे देऊ नका.",
        "पिकाची स्थिती तपासल्याशिवाय वारंवार मोठ्या प्रमाणात युरिया देणे टाळा."
      ],

      irrigation: [
        "प्रजनन अवस्थेकडे संक्रमण होताना योग्य मृदा आर्द्रता राखा."
      ],

      pestCare: [
        "कळ्या आणि कोवळ्या बोंडांवर रसशोषक किडींचे निरीक्षण करा."
      ],

      soilCare: [
        "निचरा आणि मातीतील सेंद्रिय द्रव्य राखा."
      ],

      weatherCare: [
        "मुसळधार पावसानंतर खत आणि सिंचन व्यवस्थापन समायोजित करा."
      ],

      caution:
        "कापसाच्या खत मात्रा प्रदेश आणि मृदेनुसार बदलतात; सर्वत्र एकच डोस न वापरता स्थानिक प्रमाणित शिफारसी वापरा."
    }
  },

  {
    id: "cotton_bud_development_fertilizer_hi",
    crop: "cotton",
    stage: "bud_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Cotton + Bud development + Balanced nutrition",
    language: "hi",

    sections: {
      whatToDo: [
        "स्क्वायर और कली विकास के दौरान संतुलित पोषण बनाए रखें।",
        "अत्यधिक नाइट्रोजन से बचें क्योंकि इससे अत्यधिक वानस्पतिक वृद्धि हो सकती है।",
        "फास्फोरस और पोटैशियम का प्रबंधन मृदा परीक्षण के आधार पर करें।",
        "मृदा या फसल निदान में आवश्यकता होने पर ही सल्फर और सूक्ष्म पोषक तत्व दें।",
        "फसल और स्थानीय अनुशंसा के अनुसार उर्वरक को विभाजित करके दें।"
      ],

      whenToDo:
        "कपास की वृद्धि अवस्था, मृदा परीक्षण, सिंचाई प्रणाली और स्थानीय अनुशंसा के अनुसार पोषक प्रबंधन करें।",

      monitor: [
        "स्क्वायर बनना।",
        "कलियों का टिकना।",
        "पत्तियों का रंग।",
        "वानस्पतिक वृद्धि।",
        "समय से पहले झड़ना।",
        "कमी के लक्षण।"
      ],

      fertilizer: [
        "नाइट्रोजन वृद्धि के लिए आवश्यक है, लेकिन अत्यधिक नाइट्रोजन से अधिक पत्तियाँ बन सकती हैं और प्रजनन संतुलन प्रभावित हो सकता है।",
        "फास्फोरस जड़ विकास और प्रजनन प्रक्रियाओं में मदद करता है।",
        "पोटैशियम जल नियमन, पौधे की मजबूती और प्रजनन विकास में योगदान देता है।",
        "मृदा परीक्षण या स्थानीय अनुशंसा में आवश्यकता होने पर सल्फर का प्रबंधन करें।",
        "आवश्यकता की पुष्टि के बिना जिंक या बोरॉन नियमित रूप से न दें।",
        "फसल की स्थिति जाँचे बिना बार-बार भारी मात्रा में यूरिया न दें।"
      ],

      irrigation: [
        "प्रजनन अवस्था में प्रवेश के दौरान उचित मृदा नमी बनाए रखें।"
      ],

      pestCare: [
        "स्क्वायर और युवा कलियों पर रस चूसने वाले कीटों की निगरानी करें।"
      ],

      soilCare: [
        "जल निकासी और मृदा जैविक पदार्थ बनाए रखें।"
      ],

      weatherCare: [
        "भारी वर्षा के बाद उर्वरक और सिंचाई प्रबंधन समायोजित करें।"
      ],

      caution:
        "कपास की उर्वरक मात्रा क्षेत्र और मृदा के अनुसार बदलती है; सार्वभौमिक मात्रा के बजाय स्थानीय प्रमाणित अनुशंसा अपनाएँ।"
    }
  },


  /* =======================================================
     56. RICE — TRANSPLANTING — STARTER NUTRITION
  ======================================================= */

  {
    id: "rice_transplanting_fertilizer",
    crop: "rice",
    stage: "transplanting",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Rice + Transplanting + Basal nutrient management",
    language: "en",

    sections: {
      whatToDo: [
        "Use soil-test-based fertilizer recommendations before transplanting.",
        "Apply recommended basal phosphorus and potassium according to soil status.",
        "Apply nitrogen according to the local split schedule rather than using the entire nitrogen requirement at once.",
        "Incorporate suitable organic manure or compost where recommended.",
        "Avoid fertilizer application immediately before heavy runoff events."
      ],

      whenToDo:
        "Apply basal nutrients at or before transplanting according to soil test and locally recommended rice nutrient schedule.",

      monitor: [
        "Seedling establishment.",
        "Leaf colour.",
        "Root establishment.",
        "Early tillering.",
        "Nutrient deficiency symptoms."
      ],

      fertilizer: [
        "Phosphorus is important for early root establishment and should generally be managed through basal application when recommended.",
        "Nitrogen supports tillering and canopy development and is commonly managed in splits according to the production system.",
        "Potassium should be applied according to soil status and local recommendation.",
        "Zinc deficiency can occur in some rice soils; apply zinc only when deficiency is confirmed or local recommendation indicates a need.",
        "Avoid excessive nitrogen because it can increase lodging, pest and disease risk and reduce nutrient-use efficiency."
      ],

      irrigation: [
        "Maintain water management appropriate for the rice establishment system.",
        "Avoid unnecessary prolonged standing water where the production system does not require it."
      ],

      pestCare: [
        "Monitor seedlings and young plants for pest and disease symptoms."
      ],

      soilCare: [
        "Maintain suitable puddling and soil condition according to the rice production system."
      ],

      weatherCare: [
        "Adjust fertilizer timing after heavy rainfall."
      ],

      caution:
        "Rice fertilizer dose varies with soil, variety, season, water regime and local recommendation."
    }
  },

  {
    id: "rice_transplanting_fertilizer_mr",
    crop: "rice",
    stage: "transplanting",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Rice + Transplanting + Basal nutrient management",
    language: "mr",

    sections: {
      whatToDo: [
        "लागवडीपूर्वी मृदा चाचणीवर आधारित खत शिफारसीचा आधार घ्या.",
        "मृदेतील स्थितीनुसार शिफारस केलेले स्फुरद आणि पालाश बेसल खत म्हणून द्या.",
        "संपूर्ण नत्र एकाच वेळी न देता स्थानिक शिफारसीनुसार विभागून द्या.",
        "शिफारस असल्यास योग्य सेंद्रिय खत किंवा कंपोस्ट मातीमध्ये मिसळा.",
        "मुसळधार पावसामुळे खत वाहून जाण्याची शक्यता असल्यास त्याआधी खत देणे टाळा."
      ],

      whenToDo:
        "लागवडीच्या वेळी किंवा त्यापूर्वी मृदा चाचणी आणि स्थानिक भात खत व्यवस्थापन वेळापत्रकानुसार बेसल पोषक द्रव्ये द्या.",

      monitor: [
        "रोपांची स्थिरता.",
        "पानांचा रंग.",
        "मुळांची वाढ.",
        "सुरुवातीचे फुटवे.",
        "पोषक द्रव्यांच्या कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "स्फुरद सुरुवातीच्या मुळांच्या वाढीसाठी महत्त्वाचे असून शिफारस असल्यास बेसल वापर करणे योग्य असते.",
        "नत्र फुटवे आणि पर्णसंभाराच्या वाढीस मदत करते आणि उत्पादन पद्धतीनुसार विभागून दिले जाते.",
        "पालाश मृदेतील स्थिती आणि स्थानिक शिफारसीनुसार द्या.",
        "काही भात जमिनीत जस्ताची कमतरता होऊ शकते; कमतरता निश्चित झाल्यास किंवा स्थानिक शिफारसीनुसारच जस्त द्या.",
        "अत्यधिक नत्रामुळे पीक लोळणे, कीड-रोगाचा धोका आणि पोषक वापरातील अकार्यक्षमता वाढू शकते."
      ],

      irrigation: [
        "भाताच्या लागवड पद्धतीनुसार योग्य पाणी व्यवस्थापन करा.",
        "ज्या उत्पादन पद्धतीत आवश्यक नाही तेथे अनावश्यक दीर्घकाळ पाणी साचवू नका."
      ],

      pestCare: [
        "रोपे आणि कोवळ्या पिकावर कीड व रोगांची लक्षणे तपासा."
      ],

      soilCare: [
        "भाताच्या उत्पादन पद्धतीनुसार योग्य चिखलणी आणि मातीची स्थिती राखा."
      ],

      weatherCare: [
        "मुसळधार पावसानंतर खत देण्याची वेळ समायोजित करा."
      ],

      caution:
        "भातातील खत मात्रा मृदा, वाण, हंगाम, पाण्याची स्थिती आणि स्थानिक शिफारसीनुसार बदलते."
    }
  },

  {
    id: "rice_transplanting_fertilizer_hi",
    crop: "rice",
    stage: "transplanting",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Rice + Transplanting + Basal nutrient management",
    language: "hi",

    sections: {
      whatToDo: [
        "रोपाई से पहले मृदा परीक्षण आधारित उर्वरक अनुशंसा का उपयोग करें।",
        "मृदा स्थिति के अनुसार अनुशंसित फास्फोरस और पोटैशियम को बेसल खाद के रूप में दें।",
        "पूरी नाइट्रोजन मात्रा एक साथ देने के बजाय स्थानीय अनुशंसा के अनुसार विभाजित करके दें।",
        "जहाँ अनुशंसित हो वहाँ उपयुक्त जैविक खाद या कम्पोस्ट मिलाएँ।",
        "भारी वर्षा से खाद बहने की संभावना हो तो उसके ठीक पहले उर्वरक न दें।"
      ],

      whenToDo:
        "रोपाई के समय या उससे पहले मृदा परीक्षण और स्थानीय धान पोषक प्रबंधन कार्यक्रम के अनुसार बेसल पोषक तत्व दें।",

      monitor: [
        "पौध स्थापना।",
        "पत्तियों का रंग।",
        "जड़ स्थापना।",
        "प्रारंभिक कल्ले।",
        "पोषक तत्वों की कमी के लक्षण।"
      ],

      fertilizer: [
        "फास्फोरस प्रारंभिक जड़ स्थापना के लिए महत्वपूर्ण है और अनुशंसा होने पर बेसल रूप में दिया जाता है।",
        "नाइट्रोजन कल्ले और छतरी विकास में मदद करता है तथा उत्पादन प्रणाली के अनुसार विभाजित किया जाता है।",
        "पोटैशियम को मृदा स्थिति और स्थानीय अनुशंसा के अनुसार दें।",
        "कुछ धान की मिट्टियों में जिंक की कमी हो सकती है; कमी की पुष्टि या स्थानीय अनुशंसा होने पर ही जिंक दें।",
        "अत्यधिक नाइट्रोजन से फसल गिरने, कीट-रोग जोखिम और पोषक उपयोग की अक्षमता बढ़ सकती है।"
      ],

      irrigation: [
        "धान की रोपाई प्रणाली के अनुसार उचित जल प्रबंधन रखें।",
        "जहाँ आवश्यक न हो वहाँ अनावश्यक लंबे समय तक पानी जमा न रखें।"
      ],

      pestCare: [
        "रोपों और युवा फसल में कीट तथा रोग के लक्षणों की निगरानी करें।"
      ],

      soilCare: [
        "धान उत्पादन प्रणाली के अनुसार उचित पडलिंग और मृदा स्थिति बनाए रखें।"
      ],

      weatherCare: [
        "भारी वर्षा के बाद उर्वरक आवेदन का समय समायोजित करें।"
      ],

      caution:
        "धान की उर्वरक मात्रा मृदा, किस्म, मौसम, जल व्यवस्था और स्थानीय अनुशंसा के अनुसार बदलती है।"
    }
  },


  /* =======================================================
     57. SOYBEAN — VEGETATIVE — PHOSPHORUS / SULFUR
  ======================================================= */

  {
    id: "soybean_vegetative_fertilizer",
    crop: "soybean",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Soybean + Vegetative growth + P and S management",
    language: "en",

    sections: {
      whatToDo: [
        "Use soil-test-based phosphorus, potassium and sulfur management.",
        "Avoid excessive nitrogen because soybean is a legume and unnecessary nitrogen can disturb efficient biological nitrogen fixation.",
        "Maintain adequate phosphorus where soil testing indicates a requirement.",
        "Manage sulfur according to soil test and local soybean recommendation.",
        "Use suitable inoculation practices where recommended for the production system."
      ],

      whenToDo:
        "Manage nutrients primarily according to soil-test status, crop history, inoculation practice and local soybean recommendation.",

      monitor: [
        "Leaf colour.",
        "Root nodules.",
        "Plant vigour.",
        "Early flowering.",
        "Nutrient deficiency symptoms."
      ],

      fertilizer: [
        "Phosphorus is important for root development and biological processes in soybean.",
        "Sulfur contributes to protein formation and should be managed where soil tests indicate deficiency risk.",
        "Avoid blanket nitrogen application unless specifically recommended by local agronomic guidance.",
        "Potassium should be supplied according to soil-test requirement.",
        "Micronutrients such as zinc or boron should be applied only when deficiency or soil-test need is established.",
        "Organic matter management through FYM, compost and residue recycling supports integrated nutrient management."
      ],

      irrigation: [
        "Maintain suitable soil moisture but avoid waterlogging."
      ],

      pestCare: [
        "Continue regular pest monitoring."
      ],

      soilCare: [
        "Maintain good soil structure and biological activity."
      ],

      weatherCare: [
        "Avoid fertilizer loss through runoff after intense rainfall."
      ],

      caution:
        "Soybean nutrient management should account for biological nitrogen fixation, soil fertility and inoculation history; avoid routine high nitrogen use."
    }
  },

  {
    id: "soybean_vegetative_fertilizer_mr",
    crop: "soybean",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Soybean + Vegetative growth + P and S management",
    language: "mr",

    sections: {
      whatToDo: [
        "मृदा चाचणीवर आधारित स्फुरद, पालाश आणि गंधकाचे व्यवस्थापन करा.",
        "सोयाबीन कडधान्य पीक असल्याने अनावश्यक नत्र देणे टाळा; त्यामुळे जैविक नत्र स्थिरीकरणाच्या कार्यक्षमतेवर परिणाम होऊ शकतो.",
        "मृदा चाचणीत गरज असल्यास पुरेसे स्फुरद द्या.",
        "मृदा चाचणी आणि स्थानिक सोयाबीन शिफारसीनुसार गंधकाचे व्यवस्थापन करा.",
        "उत्पादन पद्धतीनुसार शिफारस असल्यास योग्य रायझोबियम/बीजप्रक्रिया व्यवस्थापनाचा वापर करा."
      ],

      whenToDo:
        "मृदा चाचणी, मागील पीक, बीजप्रक्रिया आणि स्थानिक सोयाबीन शिफारसीनुसार पोषक व्यवस्थापन करा.",

      monitor: [
        "पानांचा रंग.",
        "मुळांवरील गाठी.",
        "पिकाचा जोम.",
        "सुरुवातीचा फुलोरा.",
        "पोषक द्रव्यांच्या कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "स्फुरद मुळांची वाढ आणि सोयाबीनमधील जैविक प्रक्रियांसाठी महत्त्वाचे आहे.",
        "गंधक प्रथिन निर्मितीस मदत करते आणि कमतरतेचा धोका असल्यास त्याचे व्यवस्थापन करा.",
        "स्थानिक शिफारस नसताना सरसकट नत्र देऊ नका.",
        "पालाश मृदा चाचणीच्या गरजेनुसार द्या.",
        "जस्त किंवा बोरॉनसारखी सूक्ष्म अन्नद्रव्ये कमतरता किंवा मृदा चाचणीवर आधारित गरज निश्चित झाल्यावरच द्या.",
        "शेणखत, कंपोस्ट आणि पिकांचे अवशेष व्यवस्थापन यामुळे एकात्मिक पोषणाला मदत होते."
      ],

      irrigation: [
        "योग्य मृदा आर्द्रता राखा; पाणी साचणे टाळा."
      ],

      pestCare: [
        "नियमित कीड निरीक्षण सुरू ठेवा."
      ],

      soilCare: [
        "मातीची रचना आणि जैविक क्रियाशीलता राखा."
      ],

      weatherCare: [
        "मुसळधार पावसानंतर खत वाहून जाणे टाळण्यासाठी व्यवस्थापन समायोजित करा."
      ],

      caution:
        "सोयाबीनच्या पोषण व्यवस्थापनात जैविक नत्र स्थिरीकरण, मृदा सुपीकता आणि बीजप्रक्रिया विचारात घ्या; नियमितपणे जास्त नत्र देऊ नका."
    }
  },

  {
    id: "soybean_vegetative_fertilizer_hi",
    crop: "soybean",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Soybean + Vegetative growth + P and S management",
    language: "hi",

    sections: {
      whatToDo: [
        "मृदा परीक्षण आधारित फास्फोरस, पोटैशियम और सल्फर प्रबंधन करें।",
        "सोयाबीन दलहनी फसल है, इसलिए अनावश्यक नाइट्रोजन से बचें; इससे जैविक नाइट्रोजन स्थिरीकरण की दक्षता प्रभावित हो सकती है।",
        "मृदा परीक्षण में आवश्यकता होने पर पर्याप्त फास्फोरस दें।",
        "मृदा परीक्षण और स्थानीय सोयाबीन अनुशंसा के अनुसार सल्फर प्रबंधन करें।",
        "उत्पादन प्रणाली में अनुशंसा होने पर उचित राइजोबियम/बीज उपचार का उपयोग करें।"
      ],

      whenToDo:
        "मृदा परीक्षण, पिछली फसल, बीज उपचार और स्थानीय सोयाबीन अनुशंसा के अनुसार पोषक प्रबंधन करें।",

      monitor: [
        "पत्तियों का रंग।",
        "जड़ों पर गांठें।",
        "फसल की ताकत।",
        "प्रारंभिक फूल आना।",
        "पोषक तत्वों की कमी के लक्षण।"
      ],

      fertilizer: [
        "फास्फोरस जड़ विकास और सोयाबीन की जैविक प्रक्रियाओं के लिए महत्वपूर्ण है।",
        "सल्फर प्रोटीन निर्माण में योगदान देता है और कमी के जोखिम होने पर इसका प्रबंधन करें।",
        "स्थानीय अनुशंसा के बिना सामान्य रूप से नाइट्रोजन न दें।",
        "पोटैशियम को मृदा परीक्षण में आवश्यकता के अनुसार दें।",
        "जिंक या बोरॉन जैसे सूक्ष्म पोषक तत्वों का प्रयोग केवल कमी या मृदा परीक्षण आधारित आवश्यकता होने पर करें।",
        "FYM, कम्पोस्ट और फसल अवशेष प्रबंधन एकीकृत पोषण में मदद करते हैं।"
      ],

      irrigation: [
        "उचित मृदा नमी बनाए रखें और जल जमाव से बचें।"
      ],

      pestCare: [
        "नियमित कीट निगरानी जारी रखें।"
      ],

      soilCare: [
        "मृदा संरचना और जैविक गतिविधि बनाए रखें।"
      ],

      weatherCare: [
        "भारी वर्षा के बाद उर्वरक के बहने से बचने के लिए प्रबंधन समायोजित करें।"
      ],

      caution:
        "सोयाबीन पोषण में जैविक नाइट्रोजन स्थिरीकरण, मृदा उर्वरता और बीज उपचार को ध्यान में रखें; नियमित रूप से अधिक नाइट्रोजन न दें।"
    }
  },


  /* =======================================================
     58. MAIZE — VEGETATIVE — NITROGEN
  ======================================================= */

  {
    id: "maize_vegetative_nitrogen",
    crop: "maize",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Maize + Vegetative growth + Nitrogen management",
    language: "en",

    sections: {
      whatToDo: [
        "Use soil-test-based nutrient management.",
        "Provide nitrogen according to the maize growth stage and local split-application recommendation.",
        "Maintain phosphorus and potassium according to soil-test status.",
        "Avoid applying all nitrogen at once where split application is recommended.",
        "Integrate organic matter sources where suitable."
      ],

      whenToDo:
        "Apply nitrogen during active maize growth according to crop stage, soil moisture, irrigation and local recommendation.",

      monitor: [
        "Leaf colour.",
        "Plant height.",
        "Leaf number.",
        "Root development.",
        "Uniformity of growth."
      ],

      fertilizer: [
        "Nitrogen is a major driver of maize vegetative growth and yield formation.",
        "Split nitrogen application can reduce losses and improve nutrient-use efficiency when recommended.",
        "Phosphorus supports root development and early crop establishment.",
        "Potassium supports water regulation and plant strength and should be managed according to soil status.",
        "Zinc deficiency can occur in some soils; apply zinc only when deficiency or soil-test need is established.",
        "Avoid excessive nitrogen because it can increase lodging and create nutrient imbalance."
      ],

      irrigation: [
        "Maintain suitable moisture for active nutrient uptake."
      ],

      pestCare: [
        "Monitor leaves and growing points for pest activity."
      ],

      soilCare: [
        "Maintain soil organic matter and drainage."
      ],

      weatherCare: [
        "Avoid applying nitrogen immediately before heavy rainfall."
      ],

      caution:
        "Exact maize N-P-K rates vary by soil, hybrid, season, yield target and regional recommendation."
    }
  },

  {
    id: "maize_vegetative_nitrogen_mr",
    crop: "maize",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Maize + Vegetative growth + Nitrogen management",
    language: "mr",

    sections: {
      whatToDo: [
        "मृदा चाचणीवर आधारित पोषण व्यवस्थापन करा.",
        "मक्याच्या वाढीची अवस्था आणि स्थानिक विभागलेल्या खत वापराच्या शिफारसीनुसार नत्र द्या.",
        "मृदा चाचणीच्या स्थितीनुसार स्फुरद आणि पालाशाचे व्यवस्थापन करा.",
        "विभागून देण्याची शिफारस असल्यास संपूर्ण नत्र एकाच वेळी देऊ नका.",
        "योग्य असल्यास सेंद्रिय द्रव्यांचे स्रोत पोषण व्यवस्थापनात समाविष्ट करा."
      ],

      whenToDo:
        "सक्रिय मक्याच्या वाढीच्या काळात पीक अवस्था, मृदा आर्द्रता, सिंचन आणि स्थानिक शिफारसीनुसार नत्र द्या.",

      monitor: [
        "पानांचा रंग.",
        "झाडांची उंची.",
        "पानांची संख्या.",
        "मुळांची वाढ.",
        "वाढीची एकसमानता."
      ],

      fertilizer: [
        "नत्र हे मक्याच्या शाकीय वाढीसाठी आणि उत्पादन निर्मितीसाठी महत्त्वाचे आहे.",
        "शिफारस असल्यास विभागून नत्र देणे खताची हानी कमी करून पोषक वापर कार्यक्षमता वाढवू शकते.",
        "स्फुरद मुळांच्या वाढीस आणि सुरुवातीच्या पिकाच्या स्थिरतेस मदत करते.",
        "पालाश पाण्याचे नियमन आणि झाडाची मजबुती यासाठी महत्त्वाचे असून मृदा स्थितीनुसार द्या.",
        "काही मृदांमध्ये जस्ताची कमतरता होऊ शकते; कमतरता किंवा मृदा चाचणीतील गरज असल्यासच जस्त द्या.",
        "अत्यधिक नत्रामुळे पीक लोळण्याचा धोका आणि पोषक असंतुलन वाढू शकते."
      ],

      irrigation: [
        "सक्रिय पोषक शोषणासाठी योग्य आर्द्रता राखा."
      ],

      pestCare: [
        "पाने आणि वाढीच्या केंद्रावर किडींचे निरीक्षण करा."
      ],

      soilCare: [
        "मातीतील सेंद्रिय द्रव्य आणि निचरा राखा."
      ],

      weatherCare: [
        "मुसळधार पावसाच्या अगोदर नत्र देणे टाळा."
      ],

      caution:
        "मक्याची N-P-K मात्रा मृदा, संकरित वाण, हंगाम, उत्पादन लक्ष्य आणि स्थानिक शिफारसीनुसार बदलते."
    }
  },

  {
    id: "maize_vegetative_nitrogen_hi",
    crop: "maize",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Maize + Vegetative growth + Nitrogen management",
    language: "hi",

    sections: {
      whatToDo: [
        "मृदा परीक्षण आधारित पोषक प्रबंधन अपनाएँ।",
        "मक्का की वृद्धि अवस्था और स्थानीय विभाजित उर्वरक अनुशंसा के अनुसार नाइट्रोजन दें।",
        "मृदा परीक्षण के अनुसार फास्फोरस और पोटैशियम का प्रबंधन करें।",
        "जहाँ विभाजित प्रयोग की अनुशंसा हो वहाँ पूरी नाइट्रोजन मात्रा एक साथ न दें।",
        "जहाँ उपयुक्त हो वहाँ जैविक पदार्थ के स्रोत शामिल करें।"
      ],

      whenToDo:
        "सक्रिय मक्का वृद्धि के दौरान फसल अवस्था, मृदा नमी, सिंचाई और स्थानीय अनुशंसा के अनुसार नाइट्रोजन दें।",

      monitor: [
        "पत्तियों का रंग।",
        "पौधे की ऊँचाई।",
        "पत्तियों की संख्या।",
        "जड़ विकास।",
        "वृद्धि की समानता।"
      ],

      fertilizer: [
        "नाइट्रोजन मक्का की वानस्पतिक वृद्धि और उत्पादन निर्माण के लिए प्रमुख पोषक तत्व है।",
        "अनुशंसा होने पर विभाजित नाइट्रोजन प्रयोग से पोषक हानि कम और उपयोग दक्षता बेहतर हो सकती है।",
        "फास्फोरस जड़ विकास और प्रारंभिक फसल स्थापना में मदद करता है।",
        "पोटैशियम जल नियमन और पौधे की मजबूती में मदद करता है तथा मृदा स्थिति के अनुसार दिया जाना चाहिए।",
        "कुछ मिट्टियों में जिंक की कमी हो सकती है; कमी या मृदा परीक्षण आधारित आवश्यकता होने पर ही जिंक दें।",
        "अत्यधिक नाइट्रोजन से फसल गिरने और पोषक असंतुलन का जोखिम बढ़ सकता है।"
      ],

      irrigation: [
        "सक्रिय पोषक अवशोषण के लिए उचित नमी बनाए रखें।"
      ],

      pestCare: [
        "पत्तियों और बढ़ते केंद्र पर कीट गतिविधि की निगरानी करें।"
      ],

      soilCare: [
        "मृदा जैविक पदार्थ और जल निकासी बनाए रखें।"
      ],

      weatherCare: [
        "भारी वर्षा से ठीक पहले नाइट्रोजन प्रयोग से बचें।"
      ],

      caution:
        "मक्का की N-P-K मात्रा मृदा, हाइब्रिड, मौसम, उत्पादन लक्ष्य और स्थानीय अनुशंसा के अनुसार बदलती है।"
    }
  },


  /* =======================================================
     59. CHICKPEA — VEGETATIVE — PHOSPHORUS
  ======================================================= */

  {
    id: "chickpea_vegetative_fertilizer",
    crop: "chickpea",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Chickpea + Vegetative growth + P and micronutrient management",
    language: "en",

    sections: {
      whatToDo: [
        "Use soil-test-based phosphorus and potassium management.",
        "Avoid routine high nitrogen application because chickpea is a legume.",
        "Ensure appropriate phosphorus availability for root development and reproductive potential.",
        "Consider sulfur and zinc only where soil test or local recommendation indicates a requirement.",
        "Maintain organic matter through FYM, compost or residue management where suitable."
      ],

      whenToDo:
        "Manage nutrients according to soil fertility, previous crop, seed treatment, crop stage and local chickpea recommendation.",

      monitor: [
        "Plant vigour.",
        "Leaf colour.",
        "Root nodules.",
        "Branching.",
        "Early flowering.",
        "Deficiency symptoms."
      ],

      fertilizer: [
        "Phosphorus is important for root development and reproductive growth in chickpea.",
        "Excess nitrogen is generally unnecessary in a well-nodulated chickpea crop.",
        "Sulfur can be important for pulse nutrition where soil supply is inadequate.",
        "Zinc should be applied only when deficiency or local soil-test recommendation supports it.",
        "Use phosphorus and other nutrients according to soil-test recommendations rather than blanket dosing.",
        "Organic inputs can complement mineral fertilizers as part of integrated nutrient management."
      ],

      irrigation: [
        "Maintain suitable moisture without prolonged waterlogging."
      ],

      pestCare: [
        "Monitor foliage and developing buds for pests."
      ],

      soilCare: [
        "Maintain good drainage and soil biological activity."
      ],

      weatherCare: [
        "Avoid nutrient loss through runoff during heavy rainfall."
      ],

      caution:
        "Chickpea nutrient management should consider nodulation, soil fertility and local pulse recommendations; avoid unnecessary nitrogen."
    }
  },

  {
    id: "chickpea_vegetative_fertilizer_mr",
    crop: "chickpea",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Chickpea + Vegetative growth + P and micronutrient management",
    language: "mr",

    sections: {
      whatToDo: [
        "मृदा चाचणीवर आधारित स्फुरद आणि पालाशाचे व्यवस्थापन करा.",
        "हरभरा कडधान्य पीक असल्याने नियमितपणे जास्त नत्र देणे टाळा.",
        "मुळांची वाढ आणि पुढील प्रजनन क्षमतेसाठी योग्य स्फुरद उपलब्धता राखा.",
        "मृदा चाचणी किंवा स्थानिक शिफारसीनुसार गरज असल्यास गंधक आणि जस्ताचे व्यवस्थापन करा.",
        "योग्य असल्यास शेणखत, कंपोस्ट किंवा पिकांचे अवशेष वापरून सेंद्रिय द्रव्य राखा."
      ],

      whenToDo:
        "मृदा सुपीकता, मागील पीक, बीजप्रक्रिया, पीक अवस्था आणि स्थानिक हरभरा शिफारसीनुसार पोषण व्यवस्थापन करा.",

      monitor: [
        "पिकाचा जोम.",
        "पानांचा रंग.",
        "मुळांवरील गाठी.",
        "फांद्यांची वाढ.",
        "सुरुवातीचा फुलोरा.",
        "कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "स्फुरद हरभऱ्यात मुळांची वाढ आणि प्रजनन वाढीसाठी महत्त्वाचे आहे.",
        "चांगल्या गाठी तयार झालेल्या हरभरा पिकात अतिरिक्त नत्राची गरज सामान्यतः कमी असते.",
        "मातीतील उपलब्धता कमी असल्यास गंधक कडधान्यांच्या पोषणासाठी महत्त्वाचे ठरू शकते.",
        "जस्ताची गरज कमतरता किंवा स्थानिक मृदा चाचणीच्या शिफारसीवर आधारित ठरवा.",
        "सरसकट खत मात्रा देण्याऐवजी मृदा चाचणीच्या आधारावर स्फुरद आणि इतर पोषक द्रव्ये द्या.",
        "एकात्मिक पोषण व्यवस्थापनात सेंद्रिय स्रोत खनिज खतांना पूरक ठरू शकतात."
      ],

      irrigation: [
        "योग्य आर्द्रता राखा आणि दीर्घकाळ पाणी साचणे टाळा."
      ],

      pestCare: [
        "पाने आणि विकसित होणाऱ्या कळ्यांवर किडींचे निरीक्षण करा."
      ],

      soilCare: [
        "उत्तम निचरा आणि मातीतील जैविक क्रियाशीलता राखा."
      ],

      weatherCare: [
        "मुसळधार पावसात खत वाहून जाणे टाळण्यासाठी व्यवस्थापन समायोजित करा."
      ],

      caution:
        "हरभऱ्याच्या पोषणात मुळांवरील गाठी, मृदा सुपीकता आणि स्थानिक कडधान्य शिफारसी विचारात घ्या; अनावश्यक नत्र देऊ नका."
    }
  },

  {
    id: "chickpea_vegetative_fertilizer_hi",
    crop: "chickpea",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Chickpea + Vegetative growth + P and micronutrient management",
    language: "hi",

    sections: {
      whatToDo: [
        "मृदा परीक्षण आधारित फास्फोरस और पोटैशियम प्रबंधन करें।",
        "चना दलहनी फसल है, इसलिए नियमित रूप से अधिक नाइट्रोजन देने से बचें।",
        "जड़ विकास और आगे के प्रजनन विकास के लिए पर्याप्त फास्फोरस उपलब्ध रखें।",
        "मृदा परीक्षण या स्थानीय अनुशंसा में आवश्यकता होने पर सल्फर और जिंक का प्रबंधन करें।",
        "जहाँ उपयुक्त हो वहाँ FYM, कम्पोस्ट या फसल अवशेषों के माध्यम से जैविक पदार्थ बनाए रखें।"
      ],

      whenToDo:
        "मृदा उर्वरता, पिछली फसल, बीज उपचार, फसल अवस्था और स्थानीय चना अनुशंसा के अनुसार पोषक प्रबंधन करें।",

      monitor: [
        "फसल की ताकत।",
        "पत्तियों का रंग।",
        "जड़ों पर गांठें।",
        "शाखाओं का विकास।",
        "प्रारंभिक फूल आना।",
        "कमी के लक्षण।"
      ],

      fertilizer: [
        "फास्फोरस चने में जड़ विकास और प्रजनन वृद्धि के लिए महत्वपूर्ण है।",
        "अच्छी तरह गांठों वाले चना खेत में अतिरिक्त नाइट्रोजन की आवश्यकता सामान्यतः कम होती है।",
        "मृदा में उपलब्धता कम होने पर सल्फर दलहनी फसलों के पोषण के लिए महत्वपूर्ण हो सकता है।",
        "जिंक का प्रयोग कमी या स्थानीय मृदा परीक्षण आधारित अनुशंसा पर करें।",
        "सार्वभौमिक मात्रा के बजाय मृदा परीक्षण के आधार पर फास्फोरस और अन्य पोषक तत्व दें।",
        "एकीकृत पोषण प्रबंधन में जैविक स्रोत खनिज उर्वरकों के पूरक हो सकते हैं।"
      ],

      irrigation: [
        "उचित नमी बनाए रखें और लंबे समय तक जल जमाव से बचें।"
      ],

      pestCare: [
        "पत्तियों और विकसित होती कलियों पर कीटों की निगरानी करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी और मृदा जैविक गतिविधि बनाए रखें।"
      ],

      weatherCare: [
        "भारी वर्षा में उर्वरक के बहने से बचने के लिए प्रबंधन समायोजित करें।"
      ],

      caution:
        "चना पोषण में जड़ गांठ, मृदा उर्वरता और स्थानीय दलहन अनुशंसा को ध्यान में रखें; अनावश्यक नाइट्रोजन न दें।"
    }
  },


  /* =======================================================
     60. POMEGRANATE — FRUIT DEVELOPMENT — FERTILIZER
  ======================================================= */

  {
    id: "pomegranate_fruit_development_fertilizer",
    crop: "pomegranate",
    stage: "fruit_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Pomegranate + Fruit development + Integrated nutrient management",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain balanced nutrient supply during fruit development.",
        "Base fertilizer decisions on soil and leaf analysis where available.",
        "Avoid excessive nitrogen because excessive vegetative growth can reduce reproductive balance.",
        "Maintain adequate potassium where soil or crop diagnosis indicates a requirement.",
        "Integrate organic manure or compost into long-term soil fertility management."
      ],

      whenToDo:
        "Apply nutrients according to orchard age, crop load, soil and leaf test results, irrigation system and local pomegranate recommendation.",

      monitor: [
        "Fruit size.",
        "Fruit colour.",
        "Leaf colour.",
        "Fruit cracking.",
        "Fruit drop.",
        "Tree vigour."
      ],

      fertilizer: [
        "Nitrogen supports canopy growth but should be balanced with reproductive requirements.",
        "Potassium is important for water regulation, fruit development and fruit quality and should be supplied according to soil and crop need.",
        "Phosphorus supports root and reproductive functions and should be managed according to soil-test status.",
        "Calcium, magnesium, sulfur and micronutrients should be corrected only when deficiency or soil/leaf analysis indicates a need.",
        "Use split fertigation where appropriate and follow the recommended concentration and compatibility of fertilizers.",
        "Avoid mixing incompatible fertilizer materials in the same fertigation tank."
      ],

      irrigation: [
        "Maintain consistent root-zone moisture.",
        "Avoid severe moisture fluctuations."
      ],

      pestCare: [
        "Monitor fruits, leaves and shoots for pests and diseases."
      ],

      soilCare: [
        "Maintain drainage and organic matter."
      ],

      weatherCare: [
        "Adjust fertigation and irrigation after rainfall."
      ],

      caution:
        "Orchard fertilizer doses depend strongly on tree age, crop load, soil and leaf analysis and local recommendations."
    }
  },

  {
    id: "pomegranate_fruit_development_fertilizer_mr",
    crop: "pomegranate",
    stage: "fruit_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Pomegranate + Fruit development + Integrated nutrient management",
    language: "mr",

    sections: {
      whatToDo: [
        "फळांच्या वाढीदरम्यान संतुलित पोषण राखा.",
        "शक्य असल्यास मृदा आणि पानांच्या तपासणीवर आधारित खत व्यवस्थापन करा.",
        "अत्यधिक नत्रामुळे शाकीय वाढ वाढू शकते, त्यामुळे प्रजनन वाढीशी संतुलन राखा.",
        "मृदा किंवा पिकाच्या निदानानुसार गरज असल्यास पालाशाचा पुरवठा योग्य ठेवा.",
        "दीर्घकालीन मृदा सुपीकतेसाठी सेंद्रिय खत किंवा कंपोस्टचा समावेश करा."
      ],

      whenToDo:
        "बागेचे वय, पीक भार, मृदा व पानांची चाचणी, सिंचन पद्धत आणि स्थानिक डाळिंब शिफारसीनुसार पोषक द्रव्ये द्या.",

      monitor: [
        "फळांचा आकार.",
        "फळांचा रंग.",
        "पानांचा रंग.",
        "फळांना तडे जाणे.",
        "फळगळ.",
        "झाडाचा जोम."
      ],

      fertilizer: [
        "नत्र पर्णसंभाराच्या वाढीस मदत करते; परंतु प्रजनन गरजांशी त्याचे संतुलन राखणे आवश्यक आहे.",
        "पालाश पाण्याचे नियमन, फळांची वाढ आणि गुणवत्तेसाठी महत्त्वाचे असून मृदा व पिकाच्या गरजेनुसार द्या.",
        "स्फुरद मुळांची आणि प्रजनन प्रक्रियेस मदत करते; मृदा चाचणीच्या स्थितीनुसार व्यवस्थापन करा.",
        "कॅल्शियम, मॅग्नेशियम, गंधक आणि सूक्ष्म अन्नद्रव्यांची कमतरता असल्यास मृदा किंवा पानांच्या विश्लेषणावर आधारित दुरुस्ती करा.",
        "योग्य असल्यास ठिबक खत व्यवस्थापन विभागून करा आणि खतांची शिफारस केलेली एकाग्रता व सुसंगतता पाळा.",
        "असुसंगत खते एकाच ठिबक टाकीत मिसळू नका."
      ],

      irrigation: [
        "मुळांच्या क्षेत्रात एकसमान आर्द्रता राखा.",
        "अत्यधिक ओले-कोरडे चढउतार टाळा."
      ],

      pestCare: [
        "फळे, पाने आणि कोंबांवर कीड व रोगांचे निरीक्षण करा."
      ],

      soilCare: [
        "निचरा आणि सेंद्रिय द्रव्य राखा."
      ],

      weatherCare: [
        "पावसानंतर ठिबक खत व्यवस्थापन आणि सिंचन समायोजित करा."
      ],

      caution:
        "बागेतील खत मात्रा झाडाचे वय, पीक भार, मृदा व पानांची चाचणी आणि स्थानिक शिफारसीवर मोठ्या प्रमाणात अवलंबून असते."
    }
  },

  {
    id: "pomegranate_fruit_development_fertilizer_hi",
    crop: "pomegranate",
    stage: "fruit_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Pomegranate + Fruit development + Integrated nutrient management",
    language: "hi",

    sections: {
      whatToDo: [
        "फल विकास के दौरान संतुलित पोषण बनाए रखें।",
        "जहाँ उपलब्ध हो वहाँ मृदा और पत्ती परीक्षण के आधार पर उर्वरक प्रबंधन करें।",
        "अत्यधिक नाइट्रोजन से अत्यधिक वानस्पतिक वृद्धि हो सकती है, इसलिए प्रजनन वृद्धि के साथ संतुलन रखें।",
        "मृदा या फसल निदान में आवश्यकता होने पर पोटैशियम की उचित आपूर्ति रखें।",
        "दीर्घकालीन मृदा उर्वरता के लिए जैविक खाद या कम्पोस्ट को शामिल करें।"
      ],

      whenToDo:
        "बाग की आयु, फसल भार, मृदा एवं पत्ती परीक्षण, सिंचाई प्रणाली और स्थानीय अनार अनुशंसा के अनुसार पोषक तत्व दें।",

      monitor: [
        "फलों का आकार।",
        "फलों का रंग।",
        "पत्तियों का रंग।",
        "फलों में दरार।",
        "फल गिरना।",
        "पेड़ की ताकत।"
      ],

      fertilizer: [
        "नाइट्रोजन छतरी वृद्धि में मदद करता है, लेकिन इसे प्रजनन आवश्यकता के साथ संतुलित रखें।",
        "पोटैशियम जल नियमन, फल विकास और गुणवत्ता के लिए महत्वपूर्ण है और मृदा तथा फसल आवश्यकता के अनुसार दिया जाना चाहिए।",
        "फास्फोरस जड़ और प्रजनन कार्यों में मदद करता है तथा मृदा परीक्षण के अनुसार प्रबंधित करें।",
        "कैल्शियम, मैग्नीशियम, सल्फर और सूक्ष्म पोषक तत्वों का सुधार केवल कमी या मृदा/पत्ती परीक्षण में आवश्यकता होने पर करें।",
        "जहाँ उपयुक्त हो वहाँ फर्टिगेशन को विभाजित करके करें और अनुशंसित सांद्रता तथा उर्वरक संगतता का पालन करें।",
        "असंगत उर्वरकों को एक ही फर्टिगेशन टैंक में न मिलाएँ।"
      ],

      irrigation: [
        "जड़ क्षेत्र में समान नमी बनाए रखें।",
        "अत्यधिक गीले-सूखे उतार-चढ़ाव से बचें।"
      ],

      pestCare: [
        "फलों, पत्तियों और टहनियों पर कीट तथा रोग की निगरानी करें।"
      ],

      soilCare: [
        "जल निकासी और जैविक पदार्थ बनाए रखें।"
      ],

      weatherCare: [
        "वर्षा के बाद फर्टिगेशन और सिंचाई समायोजित करें।"
      ],

      caution:
        "बाग की उर्वरक मात्रा पेड़ की आयु, फसल भार, मृदा एवं पत्ती परीक्षण और स्थानीय अनुशंसा पर बहुत अधिक निर्भर करती है।"
    }
  },


  /* =======================================================
     61. SUGARCANE — EARLY VEGETATIVE — NUTRIENT MANAGEMENT
  ======================================================= */

  {
    id: "sugarcane_early_vegetative_fertilizer",
    crop: "sugarcane",
    stage: "early_vegetative",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Sugarcane + Early vegetative + Nutrient management",
    language: "en",

    sections: {
      whatToDo: [
        "Use soil-test-based nutrient management.",
        "Provide nitrogen according to crop age and local sugarcane recommendation.",
        "Maintain adequate phosphorus and potassium according to soil status.",
        "Use organic manure or compost where suitable.",
        "Prefer split nutrient application where recommended for the production system."
      ],

      whenToDo:
        "Apply nutrients according to crop establishment, soil test, irrigation method and local sugarcane nutrient schedule.",

      monitor: [
        "Tillering.",
        "Leaf colour.",
        "Plant population.",
        "Cane growth.",
        "Nutrient deficiency symptoms."
      ],

      fertilizer: [
        "Nitrogen supports tillering and vegetative growth but excess nitrogen can create weak, overly vegetative growth.",
        "Phosphorus supports root establishment and early growth.",
        "Potassium is important for water regulation and crop strength and should be based on soil requirement.",
        "Sulfur and micronutrients should be applied only where deficiency or local recommendation indicates a need.",
        "Organic manure contributes to soil organic matter and integrated nutrient management."
      ],

      irrigation: [
        "Maintain adequate moisture for active growth."
      ],

      pestCare: [
        "Monitor young shoots and leaves."
      ],

      soilCare: [
        "Maintain drainage and soil structure."
      ],

      weatherCare: [
        "Avoid nutrient application immediately before heavy rainfall."
      ],

      caution:
        "Sugarcane fertilizer requirements vary with crop duration, soil type, planting method and regional recommendation."
    }
  },

  {
    id: "sugarcane_early_vegetative_fertilizer_mr",
    crop: "sugarcane",
    stage: "early_vegetative",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Sugarcane + Early vegetative + Nutrient management",
    language: "mr",

    sections: {
      whatToDo: [
        "मृदा चाचणीवर आधारित पोषण व्यवस्थापन करा.",
        "पिकाचे वय आणि स्थानिक ऊस शिफारसीनुसार नत्र द्या.",
        "मृदेतील स्थितीनुसार स्फुरद आणि पालाशाचे योग्य व्यवस्थापन करा.",
        "योग्य असल्यास सेंद्रिय खत किंवा कंपोस्ट वापरा.",
        "उत्पादन पद्धतीनुसार शिफारस असल्यास पोषक द्रव्ये विभागून द्या."
      ],

      whenToDo:
        "पीक स्थिरता, मृदा चाचणी, सिंचन पद्धत आणि स्थानिक ऊस खत व्यवस्थापन वेळापत्रकानुसार पोषक द्रव्ये द्या.",

      monitor: [
        "फुटव्यांची संख्या.",
        "पानांचा रंग.",
        "झाडांची संख्या.",
        "उसाची वाढ.",
        "पोषक कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "नत्र फुटवे आणि शाकीय वाढीस मदत करते; परंतु जास्त नत्रामुळे अनावश्यक शाकीय वाढ आणि कमजोर वाढ होऊ शकते.",
        "स्फुरद मुळांची स्थिरता आणि सुरुवातीच्या वाढीस मदत करते.",
        "पालाश पाण्याचे नियमन आणि पिकाची मजबुती यासाठी महत्त्वाचे असून मृदा गरजेनुसार द्या.",
        "गंधक आणि सूक्ष्म अन्नद्रव्ये कमतरता किंवा स्थानिक शिफारसीनुसारच द्या.",
        "सेंद्रिय खत मातीतील सेंद्रिय द्रव्य वाढवून एकात्मिक पोषण व्यवस्थापनास मदत करते."
      ],

      irrigation: [
        "सक्रिय वाढीसाठी पुरेशी आर्द्रता राखा."
      ],

      pestCare: [
        "कोवळ्या कोंबांचे आणि पानांचे निरीक्षण करा."
      ],

      soilCare: [
        "निचरा आणि मातीची रचना राखा."
      ],

      weatherCare: [
        "मुसळधार पावसाच्या अगोदर खत देणे टाळा."
      ],

      caution:
        "उसाची खत गरज पिकाचा कालावधी, मृदा प्रकार, लागवड पद्धत आणि प्रादेशिक शिफारसीनुसार बदलते."
    }
  },

  {
    id: "sugarcane_early_vegetative_fertilizer_hi",
    crop: "sugarcane",
    stage: "early_vegetative",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Sugarcane + Early vegetative + Nutrient management",
    language: "hi",

    sections: {
      whatToDo: [
        "मृदा परीक्षण आधारित पोषक प्रबंधन अपनाएँ।",
        "फसल की आयु और स्थानीय गन्ना अनुशंसा के अनुसार नाइट्रोजन दें।",
        "मृदा स्थिति के अनुसार फास्फोरस और पोटैशियम का प्रबंधन करें।",
        "जहाँ उपयुक्त हो वहाँ जैविक खाद या कम्पोस्ट का उपयोग करें।",
        "उत्पादन प्रणाली में अनुशंसा होने पर पोषक तत्वों को विभाजित करके दें।"
      ],

      whenToDo:
        "फसल स्थापना, मृदा परीक्षण, सिंचाई प्रणाली और स्थानीय गन्ना पोषक कार्यक्रम के अनुसार पोषक तत्व दें।",

      monitor: [
        "कल्ले।",
        "पत्तियों का रंग।",
        "पौधों की संख्या।",
        "गन्ने की वृद्धि।",
        "पोषक तत्वों की कमी के लक्षण।"
      ],

      fertilizer: [
        "नाइट्रोजन कल्ले और वानस्पतिक वृद्धि में मदद करता है, लेकिन अधिक नाइट्रोजन से अनावश्यक वानस्पतिक वृद्धि हो सकती है।",
        "फास्फोरस जड़ स्थापना और प्रारंभिक वृद्धि में मदद करता है।",
        "पोटैशियम जल नियमन और फसल की मजबूती में महत्वपूर्ण है तथा मृदा आवश्यकता के अनुसार देना चाहिए।",
        "सल्फर और सूक्ष्म पोषक तत्व केवल कमी या स्थानीय अनुशंसा होने पर दें।",
        "जैविक खाद मृदा जैविक पदार्थ बढ़ाकर एकीकृत पोषण प्रबंधन में मदद करती है।"
      ],

      irrigation: [
        "सक्रिय वृद्धि के लिए पर्याप्त नमी बनाए रखें।"
      ],

      pestCare: [
        "युवा टहनियों और पत्तियों की निगरानी करें।"
      ],

      soilCare: [
        "जल निकासी और मृदा संरचना बनाए रखें।"
      ],

      weatherCare: [
        "भारी वर्षा से ठीक पहले उर्वरक प्रयोग से बचें।"
      ],

      caution:
        "गन्ने की उर्वरक आवश्यकता फसल अवधि, मृदा प्रकार, रोपण विधि और क्षेत्रीय अनुशंसा के अनुसार बदलती है।"
    }
  },


  /* =======================================================
     62. GROUNDNUT — VEGETATIVE — CALCIUM / GYPSUM
  ======================================================= */

  {
    id: "groundnut_vegetative_fertilizer",
    crop: "groundnut",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Groundnut + Vegetative growth + Balanced nutrient management",
    language: "en",

    sections: {
      whatToDo: [
        "Use soil-test-based nutrient management.",
        "Maintain adequate calcium and sulfur where soil diagnosis or local groundnut recommendation indicates a requirement.",
        "Do not apply gypsum automatically to every field without considering soil and crop need.",
        "Maintain balanced phosphorus and potassium nutrition.",
        "Use organic matter inputs where suitable."
      ],

      whenToDo:
        "Manage nutrients according to soil test, crop stage, soil type and local groundnut recommendation.",

      monitor: [
        "Leaf colour.",
        "Plant vigour.",
        "Root development.",
        "Flowering transition.",
        "Nutrient deficiency symptoms."
      ],

      fertilizer: [
        "Groundnut has a significant calcium requirement during pod formation; calcium management should therefore be planned before the critical pod-filling period when recommended locally.",
        "Gypsum supplies calcium and sulfur, but its use and rate should follow soil-test or local crop recommendations.",
        "Phosphorus supports root development and nodulation.",
        "Potassium supports water regulation and plant strength and should be managed according to soil status.",
        "Avoid excessive nitrogen because groundnut is a legume and unnecessary nitrogen can interfere with efficient biological nitrogen fixation.",
        "Do not confuse gypsum with a nitrogen fertilizer; gypsum primarily supplies calcium and sulfur."
      ],

      irrigation: [
        "Maintain suitable moisture without prolonged waterlogging."
      ],

      pestCare: [
        "Monitor foliage for insect and disease symptoms."
      ],

      soilCare: [
        "Maintain good soil structure and drainage."
      ],

      weatherCare: [
        "Adjust nutrient application after heavy rainfall."
      ],

      caution:
        "Gypsum requirement is soil- and region-specific; do not prescribe a universal gypsum dose without local recommendation."
    }
  },

  {
    id: "groundnut_vegetative_fertilizer_mr",
    crop: "groundnut",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Groundnut + Vegetative growth + Balanced nutrient management",
    language: "mr",

    sections: {
      whatToDo: [
        "मृदा चाचणीवर आधारित पोषण व्यवस्थापन करा.",
        "मृदा निदान किंवा स्थानिक भुईमूग शिफारसीनुसार गरज असल्यास कॅल्शियम आणि गंधकाचे योग्य व्यवस्थापन करा.",
        "मृदा आणि पिकाची गरज न तपासता प्रत्येक शेतात जिप्सम वापरू नका.",
        "स्फुरद आणि पालाशाचे संतुलित पोषण राखा.",
        "योग्य असल्यास सेंद्रिय द्रव्यांचे स्रोत वापरा."
      ],

      whenToDo:
        "मृदा चाचणी, पीक अवस्था, मृदा प्रकार आणि स्थानिक भुईमूग शिफारसीनुसार पोषण व्यवस्थापन करा.",

      monitor: [
        "पानांचा रंग.",
        "पिकाचा जोम.",
        "मुळांची वाढ.",
        "फुलोऱ्याकडे संक्रमण.",
        "पोषक द्रव्यांच्या कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "भुईमुगाला शेंगा तयार होताना कॅल्शियमची महत्त्वाची गरज असते; त्यामुळे स्थानिक शिफारस असल्यास शेंगा भरण्याच्या महत्त्वाच्या अवस्थेपूर्वी कॅल्शियम व्यवस्थापनाचे नियोजन करा.",
        "जिप्सममधून कॅल्शियम आणि गंधक मिळते; त्याचा वापर आणि मात्रा मृदा चाचणी किंवा स्थानिक शिफारसीनुसार ठरवा.",
        "स्फुरद मुळांची वाढ आणि गाठी तयार होण्यास मदत करते.",
        "पालाश पाण्याचे नियमन आणि पिकाची मजबुती यासाठी महत्त्वाचे असून मृदा स्थितीनुसार द्या.",
        "भुईमूग कडधान्य पीक असल्याने अनावश्यक नत्र देणे टाळा.",
        "जिप्सम हे नत्र खत नाही; त्यातून मुख्यतः कॅल्शियम आणि गंधक मिळते."
      ],

      irrigation: [
        "योग्य आर्द्रता राखा आणि दीर्घकाळ पाणी साचणे टाळा."
      ],

      pestCare: [
        "पानांवर कीड आणि रोगांची लक्षणे तपासा."
      ],

      soilCare: [
        "मातीची रचना आणि निचरा राखा."
      ],

      weatherCare: [
        "मुसळधार पावसानंतर खत व्यवस्थापन समायोजित करा."
      ],

      caution:
        "जिप्समची गरज मृदा आणि प्रदेशानुसार बदलते; स्थानिक शिफारशीशिवाय सर्वांसाठी एकच जिप्सम मात्रा देऊ नका."
    }
  },

  {
    id: "groundnut_vegetative_fertilizer_hi",
    crop: "groundnut",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Groundnut + Vegetative growth + Balanced nutrient management",
    language: "hi",

    sections: {
      whatToDo: [
        "मृदा परीक्षण आधारित पोषक प्रबंधन अपनाएँ।",
        "मृदा निदान या स्थानीय मूंगफली अनुशंसा में आवश्यकता होने पर कैल्शियम और सल्फर का प्रबंधन करें।",
        "मृदा और फसल की आवश्यकता देखे बिना हर खेत में जिप्सम न डालें।",
        "फास्फोरस और पोटैशियम का संतुलित पोषण बनाए रखें।",
        "जहाँ उपयुक्त हो वहाँ जैविक पदार्थ के स्रोत उपयोग करें।"
      ],

      whenToDo:
        "मृदा परीक्षण, फसल अवस्था, मृदा प्रकार और स्थानीय मूंगफली अनुशंसा के अनुसार पोषक प्रबंधन करें।",

      monitor: [
        "पत्तियों का रंग।",
        "फसल की ताकत।",
        "जड़ विकास।",
        "फूल आने की ओर संक्रमण।",
        "पोषक तत्वों की कमी के लक्षण।"
      ],

      fertilizer: [
        "मूंगफली को फली बनने के दौरान कैल्शियम की महत्वपूर्ण आवश्यकता होती है; इसलिए स्थानीय अनुशंसा होने पर फली भरने की महत्वपूर्ण अवस्था से पहले कैल्शियम प्रबंधन की योजना बनाएँ।",
        "जिप्सम कैल्शियम और सल्फर देता है, लेकिन इसकी मात्रा और उपयोग मृदा परीक्षण या स्थानीय अनुशंसा के अनुसार होना चाहिए।",
        "फास्फोरस जड़ विकास और गांठ बनने में मदद करता है।",
        "पोटैशियम जल नियमन और पौधे की मजबूती में मदद करता है तथा मृदा स्थिति के अनुसार देना चाहिए।",
        "मूंगफली दलहनी फसल है, इसलिए अनावश्यक नाइट्रोजन से बचें।",
        "जिप्सम नाइट्रोजन उर्वरक नहीं है; यह मुख्यतः कैल्शियम और सल्फर देता है।"
      ],

      irrigation: [
        "उचित नमी बनाए रखें और लंबे समय तक जल जमाव से बचें।"
      ],

      pestCare: [
        "पत्तियों पर कीट और रोग के लक्षणों की निगरानी करें।"
      ],

      soilCare: [
        "मृदा संरचना और जल निकासी बनाए रखें।"
      ],

      weatherCare: [
        "भारी वर्षा के बाद उर्वरक प्रबंधन समायोजित करें।"
      ],

      caution:
        "जिप्सम की आवश्यकता मृदा और क्षेत्र के अनुसार बदलती है; स्थानीय अनुशंसा के बिना सभी के लिए एक ही मात्रा न दें।"
    }
  },


  /* =======================================================
     63. POTATO — TUBER DEVELOPMENT — POTASSIUM
  ======================================================= */

  {
    id: "potato_tuber_development_fertilizer",
    crop: "potato",
    stage: "tuber_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Potato + Tuber development + Potassium management",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain balanced nutrition during tuber development.",
        "Manage potassium according to soil test and crop requirement.",
        "Avoid excessive nitrogen during tuber bulking.",
        "Maintain phosphorus according to soil-test recommendation.",
        "Use organic matter management to support long-term soil health."
      ],

      whenToDo:
        "Manage nutrients during tuber development according to soil test, crop duration, irrigation and local potato recommendation.",

      monitor: [
        "Tuber size.",
        "Leaf colour.",
        "Canopy condition.",
        "Tuber uniformity.",
        "Nutrient deficiency symptoms."
      ],

      fertilizer: [
        "Potassium supports water regulation, carbohydrate movement and tuber development.",
        "Excess nitrogen during tuber bulking can maintain excessive foliage and delay maturity.",
        "Phosphorus supports root development and should follow soil-test recommendations.",
        "Magnesium, sulfur and micronutrients should be corrected only when deficiency is confirmed or locally recommended.",
        "Avoid applying high fertilizer concentrations through fertigation that may increase salt concentration around roots.",
        "Use compatible soluble fertilizers when fertigation is practiced."
      ],

      irrigation: [
        "Maintain consistent moisture during tuber bulking.",
        "Avoid severe drying and sudden heavy irrigation."
      ],

      pestCare: [
        "Monitor foliage and tuber zone."
      ],

      soilCare: [
        "Maintain good drainage and avoid severe compaction."
      ],

      weatherCare: [
        "Adjust irrigation and fertigation after rainfall."
      ],

      caution:
        "Potato fertilizer programs vary with variety, soil, crop duration and market-quality target."
    }
  },

  {
    id: "potato_tuber_development_fertilizer_mr",
    crop: "potato",
    stage: "tuber_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Potato + Tuber development + Potassium management",
    language: "mr",

    sections: {
      whatToDo: [
        "कंद वाढीच्या काळात संतुलित पोषण राखा.",
        "मृदा चाचणी आणि पिकाच्या गरजेनुसार पालाशाचे व्यवस्थापन करा.",
        "कंद फुगण्याच्या काळात अत्यधिक नत्र टाळा.",
        "स्फुरद मृदा चाचणीच्या शिफारसीनुसार द्या.",
        "दीर्घकालीन मृदा आरोग्यासाठी सेंद्रिय द्रव्य व्यवस्थापन करा."
      ],

      whenToDo:
        "कंद वाढीच्या काळात मृदा चाचणी, पीक कालावधी, सिंचन आणि स्थानिक बटाटा शिफारसीनुसार पोषक व्यवस्थापन करा.",

      monitor: [
        "कंदांचा आकार.",
        "पानांचा रंग.",
        "पर्णसंभाराची स्थिती.",
        "कंदांची एकसमानता.",
        "पोषक कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "पालाश पाण्याचे नियमन, कर्बोदकांचे वहन आणि कंदांच्या वाढीस मदत करते.",
        "कंद फुगण्याच्या काळात जास्त नत्रामुळे पानांची वाढ सुरू राहून पक्वता उशिरा होऊ शकते.",
        "स्फुरद मुळांच्या वाढीस मदत करते आणि मृदा चाचणीच्या शिफारसीनुसार द्या.",
        "मॅग्नेशियम, गंधक आणि सूक्ष्म अन्नद्रव्ये कमतरता निश्चित झाल्यावर किंवा स्थानिक शिफारसीनुसारच द्या.",
        "ठिबकद्वारे जास्त एकाग्रतेने खत देऊन मुळांभोवती क्षारता वाढवू नका.",
        "ठिबक खत व्यवस्थापनात सुसंगत आणि पूर्णपणे विद्राव्य खते वापरा."
      ],

      irrigation: [
        "कंद फुगण्याच्या काळात एकसमान आर्द्रता राखा.",
        "तीव्र कोरडेपणानंतर अचानक जास्त सिंचन टाळा."
      ],

      pestCare: [
        "पर्णसंभार आणि कंदांच्या क्षेत्राचे निरीक्षण करा."
      ],

      soilCare: [
        "उत्तम निचरा राखा आणि मातीचा जास्त घट्टपणा टाळा."
      ],

      weatherCare: [
        "पावसानंतर सिंचन आणि ठिबक खत व्यवस्थापन समायोजित करा."
      ],

      caution:
        "बटाट्याचा खत कार्यक्रम वाण, मृदा, पीक कालावधी आणि अपेक्षित बाजार गुणवत्ता यानुसार बदलतो."
    }
  },

  {
    id: "potato_tuber_development_fertilizer_hi",
    crop: "potato",
    stage: "tuber_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Potato + Tuber development + Potassium management",
    language: "hi",

    sections: {
      whatToDo: [
        "कंद विकास के दौरान संतुलित पोषण बनाए रखें।",
        "मृदा परीक्षण और फसल आवश्यकता के अनुसार पोटैशियम का प्रबंधन करें।",
        "कंद भरने के दौरान अत्यधिक नाइट्रोजन से बचें।",
        "फास्फोरस को मृदा परीक्षण अनुशंसा के अनुसार दें।",
        "दीर्घकालीन मृदा स्वास्थ्य के लिए जैविक पदार्थ प्रबंधन करें।"
      ],

      whenToDo:
        "कंद विकास के दौरान मृदा परीक्षण, फसल अवधि, सिंचाई और स्थानीय आलू अनुशंसा के अनुसार पोषक प्रबंधन करें।",

      monitor: [
        "कंद का आकार।",
        "पत्तियों का रंग।",
        "छतरी की स्थिति।",
        "कंद की समानता।",
        "पोषक तत्वों की कमी के लक्षण।"
      ],

      fertilizer: [
        "पोटैशियम जल नियमन, कार्बोहाइड्रेट परिवहन और कंद विकास में मदद करता है।",
        "कंद भरने के दौरान अधिक नाइट्रोजन से पत्तियों की वृद्धि जारी रह सकती है और परिपक्वता में देरी हो सकती है।",
        "फास्फोरस जड़ विकास में मदद करता है और मृदा परीक्षण अनुशंसा के अनुसार दें।",
        "मैग्नीशियम, सल्फर और सूक्ष्म पोषक तत्व केवल कमी की पुष्टि या स्थानीय अनुशंसा होने पर दें।",
        "फर्टिगेशन में बहुत अधिक सांद्रता से जड़ों के आसपास लवणता बढ़ाने से बचें।",
        "फर्टिगेशन में संगत और पूरी तरह घुलनशील उर्वरक उपयोग करें।"
      ],

      irrigation: [
        "कंद भरने के दौरान समान नमी बनाए रखें।",
        "गंभीर सूखने के बाद अचानक भारी सिंचाई से बचें।"
      ],

      pestCare: [
        "पत्तियों और कंद क्षेत्र की निगरानी करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें और अत्यधिक मृदा संपीड़न से बचें।"
      ],

      weatherCare: [
        "वर्षा के बाद सिंचाई और फर्टिगेशन समायोजित करें।"
      ],

      caution:
        "आलू का उर्वरक कार्यक्रम किस्म, मृदा, फसल अवधि और लक्षित बाजार गुणवत्ता के अनुसार बदलता है।"
    }
  },


  /* =======================================================
     64. CHILLI — FLOWERING — FERTILIZER
  ======================================================= */

  {
    id: "chilli_flowering_fertilizer",
    crop: "chilli",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Chilli + Flowering + Balanced nutrient management",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain balanced nutrition during flowering and early fruit set.",
        "Avoid excessive nitrogen that promotes foliage at the expense of reproductive balance.",
        "Provide potassium according to soil-test and crop requirement.",
        "Maintain phosphorus according to soil-test status.",
        "Use split fertigation where recommended."
      ],

      whenToDo:
        "Apply nutrients according to soil test, crop load, irrigation method and local chilli recommendation.",

      monitor: [
        "Flower production.",
        "Flower drop.",
        "Fruit set.",
        "Leaf colour.",
        "Excessive vegetative growth.",
        "Deficiency symptoms."
      ],

      fertilizer: [
        "Nitrogen supports plant growth but excessive nitrogen can increase foliage and affect flowering balance.",
        "Phosphorus supports roots and reproductive development.",
        "Potassium contributes to water regulation, fruit development and plant strength.",
        "Calcium and boron should be corrected only where deficiency is confirmed or local recommendation indicates a need.",
        "Avoid repeated high-concentration foliar or fertigation applications without diagnosis.",
        "Maintain adequate organic matter as part of integrated nutrient management."
      ],

      irrigation: [
        "Maintain uniform soil moisture during flowering."
      ],

      pestCare: [
        "Monitor flowers and tender shoots for thrips, mites and other pests."
      ],

      soilCare: [
        "Maintain drainage and root-zone aeration."
      ],

      weatherCare: [
        "Adjust irrigation and fertigation after rainfall."
      ],

      caution:
        "Use locally validated fertilizer recommendations; do not use a fixed NPK dose for every chilli field."
    }
  },

  {
    id: "chilli_flowering_fertilizer_mr",
    crop: "chilli",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Chilli + Flowering + Balanced nutrient management",
    language: "mr",

    sections: {
      whatToDo: [
        "फुलोरा आणि सुरुवातीच्या फळधारणेच्या काळात संतुलित पोषण राखा.",
        "अत्यधिक नत्रामुळे पानांची वाढ वाढू शकते, त्यामुळे प्रजनन वाढीचे संतुलन राखा.",
        "मृदा चाचणी आणि पिकाच्या गरजेनुसार पालाश द्या.",
        "मृदा चाचणीच्या स्थितीनुसार स्फुरदाचे व्यवस्थापन करा.",
        "शिफारस असल्यास ठिबकद्वारे खत विभागून द्या."
      ],

      whenToDo:
        "मृदा चाचणी, पीक भार, सिंचन पद्धत आणि स्थानिक मिरची शिफारसीनुसार खत व्यवस्थापन करा.",

      monitor: [
        "फुलांची निर्मिती.",
        "फुलगळ.",
        "फळधारणा.",
        "पानांचा रंग.",
        "अत्यधिक शाकीय वाढ.",
        "कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "नत्र पिकाच्या वाढीस मदत करते; परंतु अत्यधिक नत्रामुळे पर्णसंभार वाढून फुलोऱ्याचे संतुलन बिघडू शकते.",
        "स्फुरद मुळे आणि प्रजनन वाढीस मदत करते.",
        "पालाश पाण्याचे नियमन, फळांची वाढ आणि झाडाची मजबुती यासाठी महत्त्वाचे आहे.",
        "कॅल्शियम आणि बोरॉनची कमतरता निश्चित झाल्यास किंवा स्थानिक शिफारस असल्यासच दुरुस्ती करा.",
        "निदानाशिवाय वारंवार जास्त एकाग्रतेची पर्णीय किंवा ठिबक खत फवारणी टाळा.",
        "एकात्मिक पोषण व्यवस्थापनाचा भाग म्हणून पुरेसे सेंद्रिय द्रव्य राखा."
      ],

      irrigation: [
        "फुलोऱ्याच्या काळात एकसमान मृदा आर्द्रता राखा."
      ],

      pestCare: [
        "फुलांवर आणि कोवळ्या कोंबांवर फुलकिडे, कोळी आणि इतर किडींचे निरीक्षण करा."
      ],

      soilCare: [
        "निचरा आणि मुळांच्या क्षेत्रातील हवा खेळती राहणे सुनिश्चित करा."
      ],

      weatherCare: [
        "पावसानंतर सिंचन आणि ठिबक खत व्यवस्थापन समायोजित करा."
      ],

      caution:
        "स्थानिक प्रमाणित खत शिफारसी वापरा; प्रत्येक मिरची शेतासाठी एकच NPK मात्रा वापरू नका."
    }
  },

  {
    id: "chilli_flowering_fertilizer_hi",
    crop: "chilli",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Chilli + Flowering + Balanced nutrient management",
    language: "hi",

    sections: {
      whatToDo: [
        "फूल आने और प्रारंभिक फल लगने के दौरान संतुलित पोषण बनाए रखें।",
        "अत्यधिक नाइट्रोजन से पत्तियों की वृद्धि बढ़ सकती है, इसलिए प्रजनन वृद्धि के साथ संतुलन रखें।",
        "मृदा परीक्षण और फसल आवश्यकता के अनुसार पोटैशियम दें।",
        "मृदा परीक्षण के अनुसार फास्फोरस का प्रबंधन करें।",
        "जहाँ अनुशंसित हो वहाँ फर्टिगेशन को विभाजित करके दें।"
      ],

      whenToDo:
        "मृदा परीक्षण, फसल भार, सिंचाई विधि और स्थानीय मिर्च अनुशंसा के अनुसार उर्वरक प्रबंधन करें।",

      monitor: [
        "फूलों का निर्माण।",
        "फूल झड़ना।",
        "फल लगना।",
        "पत्तियों का रंग।",
        "अत्यधिक वानस्पतिक वृद्धि।",
        "कमी के लक्षण।"
      ],

      fertilizer: [
        "नाइट्रोजन पौधे की वृद्धि में मदद करता है, लेकिन अत्यधिक नाइट्रोजन से पत्तियों की वृद्धि बढ़ सकती है और फूल आने का संतुलन प्रभावित हो सकता है।",
        "फास्फोरस जड़ों और प्रजनन वृद्धि में मदद करता है।",
        "पोटैशियम जल नियमन, फल विकास और पौधे की मजबूती में महत्वपूर्ण है।",
        "कैल्शियम और बोरॉन का सुधार केवल कमी की पुष्टि या स्थानीय अनुशंसा होने पर करें।",
        "निदान के बिना बार-बार उच्च सांद्रता वाली पत्ती या फर्टिगेशन उर्वरक न दें।",
        "एकीकृत पोषण प्रबंधन के भाग के रूप में पर्याप्त जैविक पदार्थ बनाए रखें।"
      ],

      irrigation: [
        "फूल आने के दौरान समान मृदा नमी बनाए रखें।"
      ],

      pestCare: [
        "फूलों और कोमल टहनियों पर थ्रिप्स, माइट्स और अन्य कीटों की निगरानी करें।"
      ],

      soilCare: [
        "जल निकासी और जड़ क्षेत्र में उचित वायु संचार बनाए रखें।"
      ],

      weatherCare: [
        "वर्षा के बाद सिंचाई और फर्टिगेशन समायोजित करें।"
      ],

      caution:
        "स्थानीय प्रमाणित उर्वरक अनुशंसाओं का उपयोग करें; सभी मिर्च खेतों के लिए एक ही NPK मात्रा न अपनाएँ।"
    }
  },


  /* =======================================================
     65. COTTON — FLOWERING — POTASSIUM / NITROGEN BALANCE
  ======================================================= */

  {
    id: "cotton_flowering_fertilizer_balance",
    crop: "cotton",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Cotton + Flowering + N-K balance",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain balanced nitrogen and potassium nutrition during flowering.",
        "Avoid excessive nitrogen because it can increase vegetative growth and affect boll retention.",
        "Supply potassium according to soil-test and crop requirement.",
        "Use split nutrient application where locally recommended.",
        "Correct sulfur and micronutrient deficiencies only after diagnosis."
      ],

      whenToDo:
        "Manage nutrients during flowering according to soil test, crop load, irrigation and local cotton recommendation.",

      monitor: [
        "Flowering intensity.",
        "Flower retention.",
        "Leaf colour.",
        "Vegetative growth.",
        "Boll development.",
        "Deficiency symptoms."
      ],

      fertilizer: [
        "Nitrogen supports growth and reproductive development but excess can create excessive foliage.",
        "Potassium supports water regulation, nutrient transport and reproductive strength.",
        "Phosphorus should be maintained according to soil-test recommendation.",
        "Sulfur can be important in deficient soils and should be managed based on soil testing or local recommendation.",
        "Do not apply boron or zinc routinely without a confirmed requirement.",
        "Avoid heavy fertilizer applications immediately before irrigation or rainfall that can cause nutrient movement or loss."
      ],

      irrigation: [
        "Maintain adequate moisture during flowering and boll initiation."
      ],

      pestCare: [
        "Continue monitoring flowers and bolls for sucking pests and boll-related pests."
      ],

      soilCare: [
        "Maintain good drainage."
      ],

      weatherCare: [
        "Adjust irrigation and fertilizer timing after rainfall."
      ],

      caution:
        "Cotton fertilizer requirements are location-specific and should be based on soil test and local crop recommendations."
    }
  },

  {
    id: "cotton_flowering_fertilizer_balance_mr",
    crop: "cotton",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Cotton + Flowering + N-K balance",
    language: "mr",

    sections: {
      whatToDo: [
        "फुलोऱ्याच्या काळात नत्र आणि पालाशाचे संतुलित पोषण राखा.",
        "अत्यधिक नत्रामुळे शाकीय वाढ वाढून बोंडांची टिकवण प्रभावित होऊ शकते.",
        "मृदा चाचणी आणि पिकाच्या गरजेनुसार पालाश द्या.",
        "स्थानिक शिफारसीनुसार पोषक द्रव्ये विभागून द्या.",
        "गंधक आणि सूक्ष्म अन्नद्रव्यांची कमतरता निदानानंतरच दुरुस्त करा."
      ],

      whenToDo:
        "मृदा चाचणी, पीक भार, सिंचन आणि स्थानिक कापूस शिफारसीनुसार फुलोऱ्याच्या काळात पोषक व्यवस्थापन करा.",

      monitor: [
        "फुलोऱ्याची तीव्रता.",
        "फुलांची टिकवण.",
        "पानांचा रंग.",
        "शाकीय वाढ.",
        "बोंडांची वाढ.",
        "कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "नत्र पिकाची वाढ आणि प्रजनन वाढीस मदत करते; परंतु जास्त नत्रामुळे पर्णसंभार अतिप्रमाणात वाढू शकतो.",
        "पालाश पाण्याचे नियमन, पोषक द्रव्यांचे वहन आणि प्रजनन वाढीस मदत करते.",
        "स्फुरद मृदा चाचणीच्या शिफारसीनुसार पुरेसे ठेवा.",
        "गंधकाची कमतरता असल्यास मृदा चाचणी किंवा स्थानिक शिफारसीनुसार व्यवस्थापन करा.",
        "गरज निश्चित नसताना बोरॉन किंवा जस्त नियमितपणे देऊ नका.",
        "सिंचन किंवा पावसाच्या अगोदर मोठ्या प्रमाणात खत देणे टाळा."
      ],

      irrigation: [
        "फुलोरा आणि बोंड निर्मितीच्या काळात पुरेशी आर्द्रता राखा."
      ],

      pestCare: [
        "फुले आणि बोंडांवर रसशोषक किडी व बोंडांशी संबंधित किडींचे निरीक्षण सुरू ठेवा."
      ],

      soilCare: [
        "उत्तम निचरा राखा."
      ],

      weatherCare: [
        "पावसानंतर सिंचन आणि खत देण्याची वेळ समायोजित करा."
      ],

      caution:
        "कापसाची खत गरज स्थानिक स्वरूपाची आहे आणि मृदा चाचणी व स्थानिक पीक शिफारसीवर आधारित असावी."
    }
  },

  {
    id: "cotton_flowering_fertilizer_balance_hi",
    crop: "cotton",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Cotton + Flowering + N-K balance",
    language: "hi",

    sections: {
      whatToDo: [
        "फूल आने के दौरान नाइट्रोजन और पोटैशियम का संतुलित पोषण बनाए रखें।",
        "अत्यधिक नाइट्रोजन से वानस्पतिक वृद्धि बढ़ सकती है और बॉल/बोंड टिकाव प्रभावित हो सकता है।",
        "मृदा परीक्षण और फसल आवश्यकता के अनुसार पोटैशियम दें।",
        "स्थानीय अनुशंसा के अनुसार पोषक तत्वों को विभाजित करके दें।",
        "सल्फर और सूक्ष्म पोषक तत्वों की कमी का सुधार निदान के बाद करें।"
      ],

      whenToDo:
        "मृदा परीक्षण, फसल भार, सिंचाई और स्थानीय कपास अनुशंसा के अनुसार फूल आने के दौरान पोषक प्रबंधन करें।",

      monitor: [
        "फूल आने की तीव्रता।",
        "फूलों का टिकाव।",
        "पत्तियों का रंग।",
        "वानस्पतिक वृद्धि।",
        "बोंड विकास।",
        "कमी के लक्षण।"
      ],

      fertilizer: [
        "नाइट्रोजन फसल वृद्धि और प्रजनन विकास में मदद करता है, लेकिन अधिक नाइट्रोजन से अत्यधिक पत्तियाँ बन सकती हैं।",
        "पोटैशियम जल नियमन, पोषक परिवहन और प्रजनन मजबूती में मदद करता है।",
        "फास्फोरस को मृदा परीक्षण अनुशंसा के अनुसार पर्याप्त रखें।",
        "सल्फर की कमी होने पर मृदा परीक्षण या स्थानीय अनुशंसा के अनुसार प्रबंधन करें।",
        "आवश्यकता की पुष्टि के बिना बोरॉन या जिंक नियमित रूप से न दें।",
        "सिंचाई या वर्षा से ठीक पहले भारी उर्वरक प्रयोग से बचें।"
      ],

      irrigation: [
        "फूल और बोंड बनने के दौरान पर्याप्त नमी बनाए रखें।"
      ],

      pestCare: [
        "फूलों और बोंडों पर रस चूसने वाले कीट तथा बोंड संबंधित कीटों की निगरानी जारी रखें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।"
      ],

      weatherCare: [
        "वर्षा के बाद सिंचाई और उर्वरक प्रयोग का समय समायोजित करें।"
      ],

      caution:
        "कपास की उर्वरक आवश्यकता स्थानीय होती है और मृदा परीक्षण तथा स्थानीय फसल अनुशंसा पर आधारित होनी चाहिए।"
    }
  },


  /* =======================================================
     66. BANANA — FRUIT DEVELOPMENT — POTASSIUM
  ======================================================= */

  {
    id: "banana_fruit_development_fertilizer",
    crop: "banana",
    stage: "fruit_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Banana + Fruit development + K management",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain balanced nutrient supply during fruit development.",
        "Pay attention to potassium nutrition where soil or crop diagnosis indicates a requirement.",
        "Avoid excessive nitrogen that can promote vegetative growth at the expense of fruit development.",
        "Use split fertigation where appropriate.",
        "Maintain organic matter through integrated nutrient management."
      ],

      whenToDo:
        "Manage nutrients according to plant age, crop load, soil test, irrigation system and local banana recommendation.",

      monitor: [
        "Bunch development.",
        "Fruit size.",
        "Leaf colour.",
        "Leaf area.",
        "Nutrient deficiency symptoms."
      ],

      fertilizer: [
        "Potassium is important for water regulation, carbohydrate transport and fruit development.",
        "Nitrogen supports canopy growth but excessive nitrogen should be avoided during fruit development.",
        "Phosphorus should be supplied according to soil-test status.",
        "Magnesium and micronutrients should be corrected only where deficiency is confirmed.",
        "Use soluble fertilizers compatible with fertigation and avoid high salt concentration near roots.",
        "Do not apply fertilizer blindly after heavy rainfall; reassess soil moisture and nutrient-loss risk."
      ],

      irrigation: [
        "Maintain consistent root-zone moisture."
      ],

      pestCare: [
        "Monitor leaves, pseudostem and bunches."
      ],

      soilCare: [
        "Maintain good drainage and organic matter."
      ],

      weatherCare: [
        "Adjust fertigation after rainfall."
      ],

      caution:
        "Banana nutrient requirements vary with cultivar, plant age, yield target, soil and irrigation system."
    }
  },

  {
    id: "banana_fruit_development_fertilizer_mr",
    crop: "banana",
    stage: "fruit_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Banana + Fruit development + K management",
    language: "mr",

    sections: {
      whatToDo: [
        "फळांच्या वाढीदरम्यान संतुलित पोषण राखा.",
        "मृदा किंवा पीक निदानानुसार गरज असल्यास पालाशाच्या पोषणाकडे विशेष लक्ष द्या.",
        "अत्यधिक नत्रामुळे शाकीय वाढ वाढू शकते, त्यामुळे फळांच्या वाढीच्या काळात ते टाळा.",
        "योग्य असल्यास ठिबकद्वारे खत विभागून द्या.",
        "एकात्मिक पोषण व्यवस्थापनातून सेंद्रिय द्रव्य राखा."
      ],

      whenToDo:
        "झाडाचे वय, पीक भार, मृदा चाचणी, सिंचन पद्धत आणि स्थानिक केळी शिफारसीनुसार पोषक व्यवस्थापन करा.",

      monitor: [
        "घडाची वाढ.",
        "फळांचा आकार.",
        "पानांचा रंग.",
        "पर्णक्षेत्र.",
        "पोषक द्रव्यांच्या कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "पालाश पाण्याचे नियमन, कर्बोदकांचे वहन आणि फळांच्या वाढीसाठी महत्त्वाचे आहे.",
        "नत्र पर्णसंभाराच्या वाढीस मदत करते; परंतु फळांच्या वाढीदरम्यान अत्यधिक नत्र टाळा.",
        "स्फुरद मृदा चाचणीच्या स्थितीनुसार द्या.",
        "मॅग्नेशियम आणि सूक्ष्म अन्नद्रव्यांची कमतरता निश्चित झाल्यासच दुरुस्ती करा.",
        "ठिबक खत व्यवस्थापनासाठी विद्राव्य व सुसंगत खते वापरा आणि मुळांभोवती जास्त क्षारता निर्माण होणार नाही याची काळजी घ्या.",
        "मुसळधार पावसानंतर परिस्थिती तपासल्याशिवाय अंदाजाने खत देऊ नका."
      ],

      irrigation: [
        "मुळांच्या क्षेत्रात एकसमान आर्द्रता राखा."
      ],

      pestCare: [
        "पाने, खोडाचा भाग आणि घडांचे निरीक्षण करा."
      ],

      soilCare: [
        "उत्तम निचरा आणि सेंद्रिय द्रव्य राखा."
      ],

      weatherCare: [
        "पावसानंतर ठिबक खत व्यवस्थापन समायोजित करा."
      ],

      caution:
        "केळीची पोषण गरज वाण, झाडाचे वय, उत्पादन लक्ष्य, मृदा आणि सिंचन प्रणालीवर अवलंबून असते."
    }
  },

  {
    id: "banana_fruit_development_fertilizer_hi",
    crop: "banana",
    stage: "fruit_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Banana + Fruit development + K management",
    language: "hi",

    sections: {
      whatToDo: [
        "फल विकास के दौरान संतुलित पोषण बनाए रखें।",
        "मृदा या फसल निदान में आवश्यकता होने पर पोटैशियम पोषण पर विशेष ध्यान दें।",
        "अत्यधिक नाइट्रोजन से वानस्पतिक वृद्धि बढ़ सकती है, इसलिए फल विकास के दौरान इससे बचें।",
        "जहाँ उपयुक्त हो वहाँ फर्टिगेशन को विभाजित करके दें।",
        "एकीकृत पोषण प्रबंधन के माध्यम से जैविक पदार्थ बनाए रखें।"
      ],

      whenToDo:
        "पौधे की आयु, फसल भार, मृदा परीक्षण, सिंचाई प्रणाली और स्थानीय केला अनुशंसा के अनुसार पोषक प्रबंधन करें।",

      monitor: [
        "गुच्छे का विकास।",
        "फलों का आकार।",
        "पत्तियों का रंग।",
        "पर्ण क्षेत्र।",
        "पोषक तत्वों की कमी के लक्षण।"
      ],

      fertilizer: [
        "पोटैशियम जल नियमन, कार्बोहाइड्रेट परिवहन और फल विकास के लिए महत्वपूर्ण है।",
        "नाइट्रोजन पत्तियों की वृद्धि में मदद करता है, लेकिन फल विकास के दौरान अत्यधिक नाइट्रोजन से बचें।",
        "फास्फोरस को मृदा परीक्षण स्थिति के अनुसार दें।",
        "मैग्नीशियम और सूक्ष्म पोषक तत्वों का सुधार केवल कमी की पुष्टि होने पर करें।",
        "फर्टिगेशन के लिए घुलनशील और संगत उर्वरक उपयोग करें तथा जड़ों के आसपास अधिक लवणता से बचें।",
        "भारी वर्षा के बाद स्थिति जाँचे बिना अनुमान से उर्वरक न दें।"
      ],

      irrigation: [
        "जड़ क्षेत्र में समान नमी बनाए रखें।"
      ],

      pestCare: [
        "पत्तियों, तने के भाग और गुच्छों की निगरानी करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी और जैविक पदार्थ बनाए रखें।"
      ],

      weatherCare: [
        "वर्षा के बाद फर्टिगेशन समायोजित करें।"
      ],

      caution:
        "केले की पोषक आवश्यकता किस्म, पौधे की आयु, उत्पादन लक्ष्य, मृदा और सिंचाई प्रणाली पर निर्भर करती है।"
    }
  },


  /* =======================================================
     67. GRAPE — FRUIT DEVELOPMENT — CALCIUM / POTASSIUM
  ======================================================= */

  {
    id: "grape_fruit_development_fertilizer",
    crop: "grape",
    stage: "fruit_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Grape + Fruit development + Balanced nutrition",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain balanced nutrition according to soil and leaf analysis.",
        "Manage potassium according to crop stage and diagnosed requirement.",
        "Avoid excessive nitrogen during fruit development.",
        "Use calcium and magnesium only according to diagnosed crop or soil need.",
        "Use fertigation carefully with compatible soluble fertilizers."
      ],

      whenToDo:
        "Manage nutrients according to vineyard age, crop load, soil and leaf analysis, irrigation system and local grape recommendation.",

      monitor: [
        "Berry size.",
        "Bunch development.",
        "Leaf colour.",
        "Berry cracking.",
        "Uneven ripening.",
        "Nutrient deficiency symptoms."
      ],

      fertilizer: [
        "Potassium contributes to water regulation, carbohydrate transport and fruit development.",
        "Nitrogen should be balanced because excess nitrogen can promote excessive vegetative growth and affect fruit quality.",
        "Calcium plays structural roles in plant tissues but should not be applied routinely without diagnosed need.",
        "Magnesium is important for chlorophyll formation and should be corrected when deficiency is confirmed.",
        "Micronutrients should be managed according to soil/leaf analysis and local recommendation.",
        "Avoid incompatible fertilizer mixtures in fertigation tanks and follow manufacturer compatibility guidance."
      ],

      irrigation: [
        "Maintain appropriate root-zone moisture and avoid severe fluctuations."
      ],

      pestCare: [
        "Monitor bunches and leaves for pests and diseases."
      ],

      soilCare: [
        "Maintain drainage and soil organic matter."
      ],

      weatherCare: [
        "Adjust fertigation after rainfall and during heat events."
      ],

      caution:
        "Grape nutrition is highly management-specific; fertilizer doses should be based on vineyard conditions and local recommendations."
    }
  },

  {
    id: "grape_fruit_development_fertilizer_mr",
    crop: "grape",
    stage: "fruit_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Grape + Fruit development + Balanced nutrition",
    language: "mr",

    sections: {
      whatToDo: [
        "मृदा आणि पानांच्या तपासणीवर आधारित संतुलित पोषण राखा.",
        "पीक अवस्था आणि निदान केलेल्या गरजेनुसार पालाशाचे व्यवस्थापन करा.",
        "फळांच्या वाढीदरम्यान अत्यधिक नत्र टाळा.",
        "निदान केलेल्या गरजेनुसारच कॅल्शियम आणि मॅग्नेशियमचा वापर करा.",
        "ठिबक खत व्यवस्थापनात सुसंगत विद्राव्य खते काळजीपूर्वक वापरा."
      ],

      whenToDo:
        "द्राक्षबागेचे वय, पीक भार, मृदा व पानांची तपासणी, सिंचन पद्धत आणि स्थानिक द्राक्ष शिफारसीनुसार पोषक व्यवस्थापन करा.",

      monitor: [
        "द्राक्षांचा आकार.",
        "घडांची वाढ.",
        "पानांचा रंग.",
        "फळांना तडे जाणे.",
        "असमान पक्वता.",
        "पोषक कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "पालाश पाण्याचे नियमन, कर्बोदकांचे वहन आणि फळांच्या विकासास मदत करते.",
        "अत्यधिक नत्रामुळे शाकीय वाढ वाढून फळांची गुणवत्ता प्रभावित होऊ शकते, त्यामुळे संतुलन राखा.",
        "कॅल्शियम वनस्पतीच्या ऊतींच्या संरचनेत महत्त्वाचे आहे; परंतु निदानाशिवाय नियमित वापर करू नका.",
        "मॅग्नेशियम हरितद्रव्य निर्मितीसाठी महत्त्वाचे असून कमतरता निश्चित झाल्यास दुरुस्ती करा.",
        "सूक्ष्म अन्नद्रव्यांचे व्यवस्थापन मृदा/पानांची तपासणी आणि स्थानिक शिफारसीनुसार करा.",
        "ठिबक खत टाकीत असुसंगत खते मिसळू नका आणि खत उत्पादकाच्या सुसंगतता मार्गदर्शकांचे पालन करा."
      ],

      irrigation: [
        "मुळांच्या क्षेत्रात योग्य आर्द्रता राखा आणि तीव्र चढउतार टाळा."
      ],

      pestCare: [
        "घड आणि पानांवर कीड व रोगांचे निरीक्षण करा."
      ],

      soilCare: [
        "निचरा आणि मातीतील सेंद्रिय द्रव्य राखा."
      ],

      weatherCare: [
        "पावसानंतर आणि उष्ण हवामानात ठिबक खत व्यवस्थापन समायोजित करा."
      ],

      caution:
        "द्राक्षांचे पोषण व्यवस्थापन अत्यंत परिस्थितीनुसार बदलते; खत मात्रा बागेची स्थिती आणि स्थानिक शिफारसीवर आधारित असावी."
    }
  },

  {
    id: "grape_fruit_development_fertilizer_hi",
    crop: "grape",
    stage: "fruit_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Grape + Fruit development + Balanced nutrition",
    language: "hi",

    sections: {
      whatToDo: [
        "मृदा और पत्ती परीक्षण के आधार पर संतुलित पोषण बनाए रखें।",
        "फसल अवस्था और निदान की गई आवश्यकता के अनुसार पोटैशियम का प्रबंधन करें।",
        "फल विकास के दौरान अत्यधिक नाइट्रोजन से बचें।",
        "निदान की गई आवश्यकता के अनुसार ही कैल्शियम और मैग्नीशियम दें।",
        "फर्टिगेशन में संगत घुलनशील उर्वरकों का सावधानीपूर्वक उपयोग करें।"
      ],

      whenToDo:
        "द्राक्ष बाग की आयु, फसल भार, मृदा एवं पत्ती परीक्षण, सिंचाई प्रणाली और स्थानीय अंगूर अनुशंसा के अनुसार पोषक प्रबंधन करें।",

      monitor: [
        "अंगूर का आकार।",
        "गुच्छे का विकास।",
        "पत्तियों का रंग।",
        "फलों में दरार।",
        "असमान पकना।",
        "पोषक तत्वों की कमी के लक्षण।"
      ],

      fertilizer: [
        "पोटैशियम जल नियमन, कार्बोहाइड्रेट परिवहन और फल विकास में योगदान देता है।",
        "अत्यधिक नाइट्रोजन से वानस्पतिक वृद्धि बढ़ सकती है और फल गुणवत्ता प्रभावित हो सकती है।",
        "कैल्शियम पौध ऊतकों की संरचना में महत्वपूर्ण है, लेकिन निदान के बिना नियमित प्रयोग न करें।",
        "मैग्नीशियम क्लोरोफिल निर्माण के लिए महत्वपूर्ण है और कमी की पुष्टि होने पर सुधार करें।",
        "सूक्ष्म पोषक तत्वों का प्रबंधन मृदा/पत्ती परीक्षण और स्थानीय अनुशंसा के अनुसार करें।",
        "फर्टिगेशन टैंक में असंगत उर्वरकों को न मिलाएँ और निर्माता की संगतता सलाह का पालन करें।"
      ],

      irrigation: [
        "जड़ क्षेत्र में उचित नमी बनाए रखें और गंभीर उतार-चढ़ाव से बचें।"
      ],

      pestCare: [
        "गुच्छों और पत्तियों पर कीट तथा रोग की निगरानी करें।"
      ],

      soilCare: [
        "जल निकासी और मृदा जैविक पदार्थ बनाए रखें।"
      ],

      weatherCare: [
        "वर्षा के बाद और गर्म मौसम में फर्टिगेशन समायोजित करें।"
      ],

      caution:
        "अंगूर का पोषण प्रबंधन अत्यधिक परिस्थिति-विशिष्ट है; उर्वरक मात्रा बाग की स्थिति और स्थानीय अनुशंसा पर आधारित होनी चाहिए।"
    }
  },


  /* =======================================================
     68. TURMERIC — TUBER DEVELOPMENT — POTASSIUM
  ======================================================= */

  {
    id: "turmeric_tuber_development_potassium",
    crop: "turmeric",
    stage: "tuber_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Turmeric + Rhizome development + Balanced nutrition",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain balanced nutrition during rhizome development.",
        "Use soil-test-based potassium and phosphorus management.",
        "Avoid excessive nitrogen late in the crop cycle.",
        "Use organic manure and residue management where suitable.",
        "Correct micronutrient deficiencies only after diagnosis."
      ],

      whenToDo:
        "Manage nutrients according to soil test, crop duration, irrigation and local turmeric recommendation.",

      monitor: [
        "Rhizome size.",
        "Leaf colour.",
        "Plant vigour.",
        "Rhizome filling.",
        "Deficiency symptoms."
      ],

      fertilizer: [
        "Potassium contributes to water regulation and assimilate movement during rhizome development.",
        "Excess nitrogen late in the crop can maintain vegetative growth and delay maturity.",
        "Phosphorus should be managed according to soil-test status.",
        "Sulfur and micronutrients should be applied where soil or crop diagnosis supports the requirement.",
        "Organic manure can improve soil organic matter and support integrated nutrient management.",
        "Avoid applying fertilizer immediately before heavy rainfall."
      ],

      irrigation: [
        "Maintain suitable moisture for rhizome development."
      ],

      pestCare: [
        "Monitor foliage and rhizome zone."
      ],

      soilCare: [
        "Maintain drainage and soil structure."
      ],

      weatherCare: [
        "Adjust fertilizer and irrigation after heavy rainfall."
      ],

      caution:
        "Turmeric fertilizer recommendations vary with soil type, variety, season and local production system."
    }
  },

  {
    id: "turmeric_tuber_development_potassium_mr",
    crop: "turmeric",
    stage: "tuber_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Turmeric + Rhizome development + Balanced nutrition",
    language: "mr",

    sections: {
      whatToDo: [
        "गड्डा/कंद वाढीच्या काळात संतुलित पोषण राखा.",
        "मृदा चाचणीवर आधारित पालाश आणि स्फुरदाचे व्यवस्थापन करा.",
        "पीक कालावधीच्या शेवटी अत्यधिक नत्र टाळा.",
        "योग्य असल्यास सेंद्रिय खत आणि पिकांचे अवशेष व्यवस्थापन करा.",
        "सूक्ष्म अन्नद्रव्यांची कमतरता निदानानंतरच दुरुस्त करा."
      ],

      whenToDo:
        "मृदा चाचणी, पीक कालावधी, सिंचन आणि स्थानिक हळद शिफारसीनुसार पोषक व्यवस्थापन करा.",

      monitor: [
        "गड्ड्यांचा आकार.",
        "पानांचा रंग.",
        "पिकाचा जोम.",
        "गड्डे भरण्याची स्थिती.",
        "कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "गड्डा वाढीदरम्यान पालाश पाण्याचे नियमन आणि तयार झालेल्या अन्नद्रव्यांच्या वहनास मदत करते.",
        "पीक कालावधीच्या शेवटी जास्त नत्रामुळे शाकीय वाढ सुरू राहून पक्वता उशिरा होऊ शकते.",
        "स्फुरद मृदा चाचणीच्या स्थितीनुसार द्या.",
        "मृदा किंवा पीक निदानानुसार गरज असल्यास गंधक आणि सूक्ष्म अन्नद्रव्ये द्या.",
        "सेंद्रिय खतामुळे मातीतील सेंद्रिय द्रव्य वाढून एकात्मिक पोषणास मदत होते.",
        "मुसळधार पावसाच्या अगोदर खत देणे टाळा."
      ],

      irrigation: [
        "गड्ड्यांच्या वाढीसाठी योग्य आर्द्रता राखा."
      ],

      pestCare: [
        "पर्णसंभार आणि गड्ड्यांच्या क्षेत्राचे निरीक्षण करा."
      ],

      soilCare: [
        "निचरा आणि मातीची रचना राखा."
      ],

      weatherCare: [
        "मुसळधार पावसानंतर खत आणि सिंचन व्यवस्थापन समायोजित करा."
      ],

      caution:
        "हळदीची खत शिफारस मृदा प्रकार, वाण, हंगाम आणि स्थानिक उत्पादन पद्धतीनुसार बदलते."
    }
  },

  {
    id: "turmeric_tuber_development_potassium_hi",
    crop: "turmeric",
    stage: "tuber_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Turmeric + Rhizome development + Balanced nutrition",
    language: "hi",

    sections: {
      whatToDo: [
        "कंद/राइजोम विकास के दौरान संतुलित पोषण बनाए रखें।",
        "मृदा परीक्षण आधारित पोटैशियम और फास्फोरस प्रबंधन करें।",
        "फसल चक्र के अंतिम भाग में अत्यधिक नाइट्रोजन से बचें।",
        "जहाँ उपयुक्त हो वहाँ जैविक खाद और फसल अवशेष प्रबंधन करें।",
        "सूक्ष्म पोषक तत्वों की कमी का सुधार निदान के बाद करें।"
      ],

      whenToDo:
        "मृदा परीक्षण, फसल अवधि, सिंचाई और स्थानीय हल्दी अनुशंसा के अनुसार पोषक प्रबंधन करें।",

      monitor: [
        "कंद का आकार।",
        "पत्तियों का रंग।",
        "फसल की ताकत।",
        "कंद भरना।",
        "कमी के लक्षण।"
      ],

      fertilizer: [
        "कंद विकास के दौरान पोटैशियम जल नियमन और बने हुए पोषक पदार्थों के परिवहन में मदद करता है।",
        "फसल अवधि के अंत में अधिक नाइट्रोजन से वानस्पतिक वृद्धि जारी रह सकती है और परिपक्वता में देरी हो सकती है।",
        "फास्फोरस को मृदा परीक्षण के अनुसार दें।",
        "मृदा या फसल निदान में आवश्यकता होने पर सल्फर और सूक्ष्म पोषक तत्व दें।",
        "जैविक खाद मृदा जैविक पदार्थ बढ़ाकर एकीकृत पोषण में मदद करती है।",
        "भारी वर्षा से ठीक पहले उर्वरक प्रयोग से बचें।"
      ],

      irrigation: [
        "कंद विकास के लिए उचित नमी बनाए रखें।"
      ],

      pestCare: [
        "पत्तियों और कंद क्षेत्र की निगरानी करें।"
      ],

      soilCare: [
        "जल निकासी और मृदा संरचना बनाए रखें।"
      ],

      weatherCare: [
        "भारी वर्षा के बाद उर्वरक और सिंचाई प्रबंधन समायोजित करें।"
      ],

      caution:
        "हल्दी की उर्वरक अनुशंसा मृदा प्रकार, किस्म, मौसम और स्थानीय उत्पादन प्रणाली के अनुसार बदलती है।"
    }
  },


  /* =======================================================
     69. GARLIC — BULB DEVELOPMENT — SULFUR
  ======================================================= */

  {
    id: "garlic_bulb_development_fertilizer",
    crop: "garlic",
    stage: "bulb_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Garlic + Bulb development + Sulfur and balanced nutrition",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain balanced nutrition during bulb development.",
        "Pay attention to sulfur where soil-test or crop recommendation indicates a requirement.",
        "Avoid excessive nitrogen late in the crop cycle.",
        "Maintain adequate potassium according to soil status.",
        "Use organic matter as part of integrated nutrient management."
      ],

      whenToDo:
        "Apply nutrients according to soil test, crop stage, soil type and local garlic recommendation.",

      monitor: [
        "Bulb size.",
        "Leaf colour.",
        "Leaf drying.",
        "Plant vigour.",
        "Nutrient deficiency symptoms."
      ],

      fertilizer: [
        "Sulfur is important in allium crops and contributes to sulfur-containing compounds and protein formation.",
        "Nitrogen supports vegetative growth but excessive late nitrogen can delay bulb maturity.",
        "Potassium supports water regulation and bulb development.",
        "Phosphorus supports root development and should follow soil-test recommendations.",
        "Micronutrients should be applied only when deficiency or local recommendation supports their use.",
        "Avoid high fertilizer concentrations near the root zone."
      ],

      irrigation: [
        "Maintain suitable moisture during bulb filling.",
        "Avoid prolonged waterlogging."
      ],

      pestCare: [
        "Monitor leaves and bulbs for pest and disease symptoms."
      ],

      soilCare: [
        "Maintain good drainage."
      ],

      weatherCare: [
        "Adjust fertilizer application after rainfall."
      ],

      caution:
        "Sulfur and NPK requirements should be based on soil status and local crop recommendations rather than a fixed universal dose."
    }
  },

  {
    id: "garlic_bulb_development_fertilizer_mr",
    crop: "garlic",
    stage: "bulb_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Garlic + Bulb development + Sulfur and balanced nutrition",
    language: "mr",

    sections: {
      whatToDo: [
        "गड्डा वाढीच्या काळात संतुलित पोषण राखा.",
        "मृदा चाचणी किंवा पीक शिफारसीनुसार गरज असल्यास गंधकाकडे विशेष लक्ष द्या.",
        "पीक कालावधीच्या शेवटी अत्यधिक नत्र टाळा.",
        "मृदा स्थितीनुसार पालाशाचे योग्य व्यवस्थापन करा.",
        "एकात्मिक पोषण व्यवस्थापनाचा भाग म्हणून सेंद्रिय द्रव्य राखा."
      ],

      whenToDo:
        "मृदा चाचणी, पीक अवस्था, मृदा प्रकार आणि स्थानिक लसूण शिफारसीनुसार पोषक द्रव्ये द्या.",

      monitor: [
        "गड्ड्याचा आकार.",
        "पानांचा रंग.",
        "पाने वाळणे.",
        "पिकाचा जोम.",
        "पोषक द्रव्यांच्या कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "गंधक अॅलियम वर्गातील पिकांसाठी महत्त्वाचे असून गंधकयुक्त संयुगे आणि प्रथिन निर्मितीस मदत करते.",
        "नत्र शाकीय वाढीस मदत करते; परंतु उशिरा जास्त नत्र दिल्यास गड्ड्यांची पक्वता उशिरा होऊ शकते.",
        "पालाश पाण्याचे नियमन आणि गड्ड्यांच्या वाढीस मदत करते.",
        "स्फुरद मुळांच्या वाढीस मदत करते आणि मृदा चाचणीच्या शिफारसीनुसार द्या.",
        "सूक्ष्म अन्नद्रव्ये कमतरता किंवा स्थानिक शिफारस असल्यासच द्या.",
        "मुळांच्या क्षेत्रात जास्त एकाग्रतेची खते देणे टाळा."
      ],

      irrigation: [
        "गड्डे भरण्याच्या काळात योग्य आर्द्रता राखा.",
        "दीर्घकाळ पाणी साचणे टाळा."
      ],

      pestCare: [
        "पाने आणि गड्ड्यांवरील कीड व रोगांची लक्षणे तपासा."
      ],

      soilCare: [
        "उत्तम निचरा राखा."
      ],

      weatherCare: [
        "पावसानंतर खत देण्याची वेळ समायोजित करा."
      ],

      caution:
        "गंधक आणि NPK ची गरज मृदा स्थिती आणि स्थानिक शिफारसीनुसार ठरवा; सर्वांसाठी एकच मात्रा वापरू नका."
    }
  },

  {
    id: "garlic_bulb_development_fertilizer_hi",
    crop: "garlic",
    stage: "bulb_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Garlic + Bulb development + Sulfur and balanced nutrition",
    language: "hi",

    sections: {
      whatToDo: [
        "बल्ब विकास के दौरान संतुलित पोषण बनाए रखें।",
        "मृदा परीक्षण या फसल अनुशंसा में आवश्यकता होने पर सल्फर पर विशेष ध्यान दें।",
        "फसल अवधि के अंतिम भाग में अत्यधिक नाइट्रोजन से बचें।",
        "मृदा स्थिति के अनुसार पोटैशियम का प्रबंधन करें।",
        "एकीकृत पोषण प्रबंधन के भाग के रूप में जैविक पदार्थ बनाए रखें।"
      ],

      whenToDo:
        "मृदा परीक्षण, फसल अवस्था, मृदा प्रकार और स्थानीय लहसुन अनुशंसा के अनुसार पोषक तत्व दें।",

      monitor: [
        "बल्ब का आकार।",
        "पत्तियों का रंग।",
        "पत्तियों का सूखना।",
        "फसल की ताकत।",
        "पोषक तत्वों की कमी के लक्षण।"
      ],

      fertilizer: [
        "सल्फर एलियम फसलों के लिए महत्वपूर्ण है और सल्फर युक्त यौगिकों तथा प्रोटीन निर्माण में योगदान देता है।",
        "नाइट्रोजन वानस्पतिक वृद्धि में मदद करता है, लेकिन देर से अधिक नाइट्रोजन बल्ब की परिपक्वता में देरी कर सकता है।",
        "पोटैशियम जल नियमन और बल्ब विकास में मदद करता है।",
        "फास्फोरस जड़ विकास में मदद करता है और मृदा परीक्षण अनुशंसा के अनुसार दें।",
        "सूक्ष्म पोषक तत्व केवल कमी या स्थानीय अनुशंसा होने पर दें।",
        "जड़ क्षेत्र के पास बहुत अधिक सांद्रता वाले उर्वरक से बचें।"
      ],

      irrigation: [
        "बल्ब भरने के दौरान उचित नमी बनाए रखें।",
        "लंबे समय तक जल जमाव से बचें।"
      ],

      pestCare: [
        "पत्तियों और बल्बों पर कीट एवं रोग के लक्षणों की निगरानी करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।"
      ],

      weatherCare: [
        "वर्षा के बाद उर्वरक प्रयोग का समय समायोजित करें।"
      ],

      caution:
        "सल्फर और NPK की आवश्यकता मृदा स्थिति और स्थानीय अनुशंसा के अनुसार तय करें; सभी के लिए एक ही मात्रा न अपनाएँ।"
    }
  },


  /* =======================================================
     70. CAULIFLOWER — VEGETATIVE — FERTILIZER
  ======================================================= */

  {
    id: "cauliflower_vegetative_fertilizer",
    crop: "cauliflower",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Cauliflower + Vegetative growth + Balanced nutrition",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain balanced nitrogen, phosphorus and potassium nutrition during vegetative growth.",
        "Use soil-test-based fertilizer recommendations.",
        "Use split nitrogen application where locally recommended.",
        "Maintain sulfur and micronutrient status according to soil test and crop diagnosis.",
        "Integrate well-decomposed organic manure or compost where suitable."
      ],

      whenToDo:
        "Apply nutrients according to crop stage, soil fertility, irrigation and local cauliflower recommendation.",

      monitor: [
        "Leaf colour.",
        "Leaf size.",
        "Plant vigour.",
        "Curd initiation.",
        "Nutrient deficiency symptoms."
      ],

      fertilizer: [
        "Nitrogen supports leaf and canopy development, but excessive nitrogen can produce overly soft vegetative growth.",
        "Phosphorus supports root establishment and should follow soil-test recommendations.",
        "Potassium supports water regulation and plant strength.",
        "Sulfur is important for brassica nutrition and should be managed according to soil status.",
        "Boron deficiency can affect brassica growth and curd quality, but boron should be applied only according to diagnosed or locally recommended need because excess boron can be toxic.",
        "Avoid blanket micronutrient application without soil or crop diagnosis."
      ],

      irrigation: [
        "Maintain uniform soil moisture."
      ],

      pestCare: [
        "Monitor young leaves for caterpillars, aphids and other pests."
      ],

      soilCare: [
        "Maintain good drainage and soil organic matter."
      ],

      weatherCare: [
        "Adjust fertilizer and irrigation after heavy rainfall."
      ],

      caution:
        "Brassica fertilizer programs should be soil- and region-specific; micronutrients must be used carefully."
    }
  },

  {
    id: "cauliflower_vegetative_fertilizer_mr",
    crop: "cauliflower",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Cauliflower + Vegetative growth + Balanced nutrition",
    language: "mr",

    sections: {
      whatToDo: [
        "शाकीय वाढीच्या काळात नत्र, स्फुरद आणि पालाशाचे संतुलित पोषण राखा.",
        "मृदा चाचणीवर आधारित खत शिफारसी वापरा.",
        "स्थानिक शिफारस असल्यास नत्र विभागून द्या.",
        "मृदा चाचणी आणि पीक निदानानुसार गंधक व सूक्ष्म अन्नद्रव्यांचे व्यवस्थापन करा.",
        "योग्य असल्यास चांगले कुजलेले शेणखत किंवा कंपोस्ट वापरा."
      ],

      whenToDo:
        "पीक अवस्था, मृदा सुपीकता, सिंचन आणि स्थानिक फुलकोबी शिफारसीनुसार पोषक द्रव्ये द्या.",

      monitor: [
        "पानांचा रंग.",
        "पानांचा आकार.",
        "पिकाचा जोम.",
        "फुलोऱ्याची सुरुवात.",
        "पोषक कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "नत्र पानांची आणि पर्णसंभाराची वाढ करते; परंतु अत्यधिक नत्रामुळे खूप कोवळी आणि अनावश्यक शाकीय वाढ होऊ शकते.",
        "स्फुरद मुळांची स्थिरता आणि वाढीस मदत करते आणि मृदा चाचणीच्या शिफारसीनुसार द्या.",
        "पालाश पाण्याचे नियमन आणि पिकाची मजबुती यासाठी महत्त्वाचे आहे.",
        "ब्रॅसिका पिकांसाठी गंधक महत्त्वाचे असून मृदा स्थितीनुसार त्याचे व्यवस्थापन करा.",
        "बोरॉनची कमतरता वाढ आणि फुलोऱ्याच्या गुणवत्तेवर परिणाम करू शकते; परंतु बोरॉन फक्त निदान किंवा स्थानिक शिफारसीनुसारच द्या कारण जास्त बोरॉन विषारी ठरू शकते.",
        "मृदा किंवा पीक निदानाशिवाय सरसकट सूक्ष्म अन्नद्रव्ये देऊ नका."
      ],

      irrigation: [
        "एकसमान मृदा आर्द्रता राखा."
      ],

      pestCare: [
        "कोवळ्या पानांवर अळ्या, मावा आणि इतर किडींचे निरीक्षण करा."
      ],

      soilCare: [
        "उत्तम निचरा आणि मातीतील सेंद्रिय द्रव्य राखा."
      ],

      weatherCare: [
        "मुसळधार पावसानंतर खत आणि सिंचन व्यवस्थापन समायोजित करा."
      ],

      caution:
        "ब्रॅसिका पिकांचा खत कार्यक्रम मृदा आणि प्रदेशानुसार बदलतो; सूक्ष्म अन्नद्रव्ये काळजीपूर्वक वापरा."
    }
  },

  {
    id: "cauliflower_vegetative_fertilizer_hi",
    crop: "cauliflower",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Cauliflower + Vegetative growth + Balanced nutrition",
    language: "hi",

    sections: {
      whatToDo: [
        "वानस्पतिक वृद्धि के दौरान नाइट्रोजन, फास्फोरस और पोटैशियम का संतुलित पोषण बनाए रखें।",
        "मृदा परीक्षण आधारित उर्वरक अनुशंसा का उपयोग करें।",
        "जहाँ स्थानीय अनुशंसा हो वहाँ नाइट्रोजन को विभाजित करके दें।",
        "मृदा परीक्षण और फसल निदान के अनुसार सल्फर तथा सूक्ष्म पोषक तत्वों का प्रबंधन करें।",
        "जहाँ उपयुक्त हो वहाँ अच्छी तरह सड़ी FYM या कम्पोस्ट का उपयोग करें।"
      ],

      whenToDo:
        "फसल अवस्था, मृदा उर्वरता, सिंचाई और स्थानीय फूलगोभी अनुशंसा के अनुसार पोषक तत्व दें।",

      monitor: [
        "पत्तियों का रंग।",
        "पत्तियों का आकार।",
        "फसल की ताकत।",
        "कर्ड बनने की शुरुआत।",
        "पोषक तत्वों की कमी के लक्षण।"
      ],

      fertilizer: [
        "नाइट्रोजन पत्तियों और छतरी की वृद्धि में मदद करता है, लेकिन अत्यधिक नाइट्रोजन बहुत नरम और अनावश्यक वानस्पतिक वृद्धि कर सकता है।",
        "फास्फोरस जड़ स्थापना और वृद्धि में मदद करता है तथा मृदा परीक्षण के अनुसार दें।",
        "पोटैशियम जल नियमन और पौधे की मजबूती में मदद करता है।",
        "ब्रैसिका फसलों के लिए सल्फर महत्वपूर्ण है और मृदा स्थिति के अनुसार प्रबंधित करें।",
        "बोरॉन की कमी वृद्धि और कर्ड गुणवत्ता को प्रभावित कर सकती है, लेकिन बोरॉन केवल निदान या स्थानीय अनुशंसा के अनुसार दें क्योंकि अधिक बोरॉन विषैला हो सकता है।",
        "मृदा या फसल निदान के बिना सामान्य रूप से सूक्ष्म पोषक तत्व न दें।"
      ],

      irrigation: [
        "समान मृदा नमी बनाए रखें।"
      ],

      pestCare: [
        "युवा पत्तियों पर इल्ली, माहू और अन्य कीटों की निगरानी करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी और मृदा जैविक पदार्थ बनाए रखें।"
      ],

      weatherCare: [
        "भारी वर्षा के बाद उर्वरक और सिंचाई प्रबंधन समायोजित करें।"
      ],

      caution:
        "ब्रैसिका फसलों का उर्वरक कार्यक्रम मृदा और क्षेत्र के अनुसार बदलता है; सूक्ष्म पोषक तत्वों का सावधानीपूर्वक उपयोग करें।"
    }
  },


  /* =======================================================
     71. PIGEON PEA — VEGETATIVE — PHOSPHORUS / SULFUR
  ======================================================= */

  {
    id: "pigeon_pea_vegetative_fertilizer",
    crop: "pigeon_pea",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Pigeon pea + Vegetative growth + Balanced nutrient management",
    language: "en",

    sections: {
      whatToDo: [
        "Use soil-test-based phosphorus, potassium and sulfur management.",
        "Avoid unnecessary high nitrogen application in a well-nodulated pulse crop.",
        "Maintain phosphorus for root development and reproductive potential.",
        "Use organic matter and residue management as part of integrated nutrient management.",
        "Correct micronutrients only where deficiency is established."
      ],

      whenToDo:
        "Manage nutrients according to soil test, crop history, nodulation, season and local pigeon pea recommendation.",

      monitor: [
        "Plant vigour.",
        "Leaf colour.",
        "Root nodules.",
        "Branching.",
        "Early flowering.",
        "Deficiency symptoms."
      ],

      fertilizer: [
        "Phosphorus supports root development and reproductive growth.",
        "Sulfur contributes to protein formation and may be important where soils are deficient.",
        "Avoid routine heavy nitrogen application because pigeon pea is a legume.",
        "Potassium should be supplied according to soil-test requirement.",
        "Zinc and boron should be used only when deficiency or local recommendation supports them.",
        "Use FYM, compost or residue recycling to improve long-term nutrient cycling."
      ],

      irrigation: [
        "Maintain suitable moisture and avoid waterlogging."
      ],

      pestCare: [
        "Monitor leaves and growing points."
      ],

      soilCare: [
        "Maintain good drainage and organic matter."
      ],

      weatherCare: [
        "Adjust fertilizer application after heavy rainfall."
      ],

      caution:
        "Pigeon pea nutrient requirements depend on soil fertility, nodulation and local pulse recommendations."
    }
  },

  {
    id: "pigeon_pea_vegetative_fertilizer_mr",
    crop: "pigeon_pea",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Pigeon pea + Vegetative growth + Balanced nutrient management",
    language: "mr",

    sections: {
      whatToDo: [
        "मृदा चाचणीवर आधारित स्फुरद, पालाश आणि गंधकाचे व्यवस्थापन करा.",
        "गाठी चांगल्या तयार झालेल्या कडधान्य पिकात अनावश्यक जास्त नत्र देऊ नका.",
        "मुळांची वाढ आणि पुढील प्रजनन वाढीसाठी स्फुरदाचे योग्य व्यवस्थापन करा.",
        "एकात्मिक पोषण व्यवस्थापनाचा भाग म्हणून सेंद्रिय द्रव्य आणि पिकांचे अवशेष व्यवस्थापन करा.",
        "कमतरता निश्चित झाल्यासच सूक्ष्म अन्नद्रव्यांची दुरुस्ती करा."
      ],

      whenToDo:
        "मृदा चाचणी, मागील पीक, मुळांवरील गाठी, हंगाम आणि स्थानिक तूर शिफारसीनुसार पोषण व्यवस्थापन करा.",

      monitor: [
        "पिकाचा जोम.",
        "पानांचा रंग.",
        "मुळांवरील गाठी.",
        "फांद्यांची वाढ.",
        "सुरुवातीचा फुलोरा.",
        "कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "स्फुरद मुळांची वाढ आणि प्रजनन वाढीस मदत करते.",
        "गंधक प्रथिन निर्मितीस मदत करते आणि कमतरता असलेल्या मृदांमध्ये महत्त्वाचे ठरू शकते.",
        "तूर कडधान्य असल्याने नियमितपणे मोठ्या प्रमाणात नत्र देणे टाळा.",
        "पालाश मृदा चाचणीतील गरजेनुसार द्या.",
        "जस्त आणि बोरॉन कमतरता किंवा स्थानिक शिफारसीनुसारच वापरा.",
        "शेणखत, कंपोस्ट आणि पिकांचे अवशेष यामुळे दीर्घकालीन पोषक चक्र सुधारण्यास मदत होते."
      ],

      irrigation: [
        "योग्य आर्द्रता राखा आणि पाणी साचणे टाळा."
      ],

      pestCare: [
        "पाने आणि वाढीच्या भागांचे निरीक्षण करा."
      ],

      soilCare: [
        "उत्तम निचरा आणि सेंद्रिय द्रव्य राखा."
      ],

      weatherCare: [
        "मुसळधार पावसानंतर खत व्यवस्थापन समायोजित करा."
      ],

      caution:
        "तुरीची पोषण गरज मृदा सुपीकता, मुळांवरील गाठी आणि स्थानिक कडधान्य शिफारसीनुसार बदलते."
    }
  },

  {
    id: "pigeon_pea_vegetative_fertilizer_hi",
    crop: "pigeon_pea",
    stage: "vegetative",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Pigeon pea + Vegetative growth + Balanced nutrient management",
    language: "hi",

    sections: {
      whatToDo: [
        "मृदा परीक्षण आधारित फास्फोरस, पोटैशियम और सल्फर प्रबंधन करें।",
        "अच्छी गांठ वाली दलहनी फसल में अनावश्यक अधिक नाइट्रोजन न दें।",
        "जड़ विकास और आगे के प्रजनन विकास के लिए फास्फोरस का उचित प्रबंधन करें।",
        "एकीकृत पोषण प्रबंधन के भाग के रूप में जैविक पदार्थ और फसल अवशेष प्रबंधन करें।",
        "कमी की पुष्टि होने पर ही सूक्ष्म पोषक तत्वों का सुधार करें।"
      ],

      whenToDo:
        "मृदा परीक्षण, पिछली फसल, जड़ गांठ, मौसम और स्थानीय अरहर अनुशंसा के अनुसार पोषक प्रबंधन करें।",

      monitor: [
        "फसल की ताकत।",
        "पत्तियों का रंग।",
        "जड़ों पर गांठें।",
        "शाखाओं का विकास।",
        "प्रारंभिक फूल आना।",
        "कमी के लक्षण।"
      ],

      fertilizer: [
        "फास्फोरस जड़ विकास और प्रजनन वृद्धि में मदद करता है।",
        "सल्फर प्रोटीन निर्माण में योगदान देता है और कमी वाली मिट्टी में महत्वपूर्ण हो सकता है।",
        "अरहर दलहनी फसल है, इसलिए नियमित रूप से बड़ी मात्रा में नाइट्रोजन देने से बचें।",
        "पोटैशियम को मृदा परीक्षण में आवश्यकता के अनुसार दें।",
        "जिंक और बोरॉन का उपयोग कमी या स्थानीय अनुशंसा के अनुसार ही करें।",
        "FYM, कम्पोस्ट और फसल अवशेष पोषक चक्र सुधारने में मदद करते हैं।"
      ],

      irrigation: [
        "उचित नमी बनाए रखें और जल जमाव से बचें।"
      ],

      pestCare: [
        "पत्तियों और बढ़ते भागों की निगरानी करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी और जैविक पदार्थ बनाए रखें।"
      ],

      weatherCare: [
        "भारी वर्षा के बाद उर्वरक प्रबंधन समायोजित करें।"
      ],

      caution:
        "अरहर की पोषक आवश्यकता मृदा उर्वरता, जड़ गांठ और स्थानीय दलहन अनुशंसा के अनुसार बदलती है।"
    }
  },


  /* =======================================================
     72. MANGO — FRUIT SET — FERTILIZER
  ======================================================= */

  {
    id: "mango_fruit_set_fertilizer",
    crop: "mango",
    stage: "fruit_set",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Mango + Fruit set + Balanced nutrition",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain balanced nutrition during fruit set.",
        "Avoid excessive nitrogen that can promote vegetative flushes.",
        "Use soil and leaf analysis where available.",
        "Maintain potassium according to crop and soil requirement.",
        "Use organic manure as part of long-term orchard nutrient management."
      ],

      whenToDo:
        "Manage nutrients according to tree age, crop load, soil and leaf analysis, irrigation and local mango recommendation.",

      monitor: [
        "Fruit set.",
        "Fruit drop.",
        "Leaf colour.",
        "New vegetative flush.",
        "Fruit size.",
        "Deficiency symptoms."
      ],

      fertilizer: [
        "Nitrogen supports canopy growth but excessive nitrogen during fruit set can encourage vegetative growth.",
        "Potassium supports water regulation and fruit development.",
        "Phosphorus should be managed according to soil status.",
        "Micronutrients should be corrected based on leaf/soil analysis or locally validated diagnosis.",
        "Avoid high fertilizer concentrations near roots in fertigation.",
        "Do not use foliar micronutrient mixtures indiscriminately; check crop compatibility and recommended concentration."
      ],

      irrigation: [
        "Maintain suitable moisture without waterlogging."
      ],

      pestCare: [
        "Monitor flowers and young fruits for pests."
      ],

      soilCare: [
        "Maintain drainage and organic matter."
      ],

      weatherCare: [
        "Adjust nutrient and irrigation management after rainfall."
      ],

      caution:
        "Mango fertilizer programs depend on tree age, bearing status, soil, leaf analysis and local recommendations."
    }
  },

  {
    id: "mango_fruit_set_fertilizer_mr",
    crop: "mango",
    stage: "fruit_set",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Mango + Fruit set + Balanced nutrition",
    language: "mr",

    sections: {
      whatToDo: [
        "फळधारणेच्या काळात संतुलित पोषण राखा.",
        "अत्यधिक नत्रामुळे नवीन शाकीय पालवी वाढू शकते, त्यामुळे ते टाळा.",
        "शक्य असल्यास मृदा आणि पानांच्या तपासणीचा आधार घ्या.",
        "पिकाची आणि मृदेची गरज लक्षात घेऊन पालाशाचे व्यवस्थापन करा.",
        "दीर्घकालीन बाग पोषण व्यवस्थापनात सेंद्रिय खतांचा वापर करा."
      ],

      whenToDo:
        "झाडाचे वय, पीक भार, मृदा व पानांची तपासणी, सिंचन आणि स्थानिक आंबा शिफारसीनुसार पोषक व्यवस्थापन करा.",

      monitor: [
        "फळधारणा.",
        "फळगळ.",
        "पानांचा रंग.",
        "नवीन शाकीय पालवी.",
        "फळांचा आकार.",
        "कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "नत्र पर्णसंभाराच्या वाढीस मदत करते; परंतु फळधारणेदरम्यान अत्यधिक नत्रामुळे शाकीय पालवी वाढू शकते.",
        "पालाश पाण्याचे नियमन आणि फळांच्या वाढीस मदत करते.",
        "स्फुरद मृदेतील स्थितीनुसार व्यवस्थापित करा.",
        "सूक्ष्म अन्नद्रव्यांची दुरुस्ती पान/मृदा चाचणी किंवा स्थानिक प्रमाणित निदानावर आधारित करा.",
        "ठिबकद्वारे मुळांजवळ जास्त एकाग्रतेची खते देणे टाळा.",
        "सूक्ष्म अन्नद्रव्यांची पर्णीय मिश्रणे अंदाजाने वापरू नका; पिकाची सुसंगतता आणि शिफारस केलेली एकाग्रता तपासा."
      ],

      irrigation: [
        "योग्य आर्द्रता राखा आणि पाणी साचणे टाळा."
      ],

      pestCare: [
        "फुले आणि लहान फळांवर किडींचे निरीक्षण करा."
      ],

      soilCare: [
        "निचरा आणि सेंद्रिय द्रव्य राखा."
      ],

      weatherCare: [
        "पावसानंतर खत आणि सिंचन व्यवस्थापन समायोजित करा."
      ],

      caution:
        "आंब्याचा खत कार्यक्रम झाडाचे वय, फळधारणा, मृदा, पानांची तपासणी आणि स्थानिक शिफारसीवर अवलंबून असतो."
    }
  },

  {
    id: "mango_fruit_set_fertilizer_hi",
    crop: "mango",
    stage: "fruit_set",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Mango + Fruit set + Balanced nutrition",
    language: "hi",

    sections: {
      whatToDo: [
        "फल लगने के दौरान संतुलित पोषण बनाए रखें।",
        "अत्यधिक नाइट्रोजन से नई वानस्पतिक वृद्धि बढ़ सकती है, इसलिए इससे बचें।",
        "जहाँ उपलब्ध हो वहाँ मृदा और पत्ती परीक्षण का उपयोग करें।",
        "फसल और मृदा आवश्यकता के अनुसार पोटैशियम का प्रबंधन करें।",
        "दीर्घकालीन बाग पोषण प्रबंधन में जैविक खाद का उपयोग करें।"
      ],

      whenToDo:
        "पेड़ की आयु, फसल भार, मृदा एवं पत्ती परीक्षण, सिंचाई और स्थानीय आम अनुशंसा के अनुसार पोषक प्रबंधन करें।",

      monitor: [
        "फल लगना।",
        "फल गिरना।",
        "पत्तियों का रंग।",
        "नई वानस्पतिक वृद्धि।",
        "फलों का आकार।",
        "कमी के लक्षण।"
      ],

      fertilizer: [
        "नाइट्रोजन छतरी वृद्धि में मदद करता है, लेकिन फल लगने के दौरान अत्यधिक नाइट्रोजन से वानस्पतिक वृद्धि बढ़ सकती है।",
        "पोटैशियम जल नियमन और फल विकास में मदद करता है।",
        "फास्फोरस को मृदा स्थिति के अनुसार प्रबंधित करें।",
        "सूक्ष्म पोषक तत्वों का सुधार पत्ती/मृदा परीक्षण या स्थानीय प्रमाणित निदान पर आधारित करें।",
        "फर्टिगेशन में जड़ों के पास बहुत अधिक सांद्रता वाले उर्वरक से बचें।",
        "सूक्ष्म पोषक तत्वों के पत्ती स्प्रे मिश्रण बिना जाँच के न करें; फसल संगतता और अनुशंसित सांद्रता देखें।"
      ],

      irrigation: [
        "उचित नमी बनाए रखें और जल जमाव से बचें।"
      ],

      pestCare: [
        "फूलों और छोटे फलों पर कीट गतिविधि की निगरानी करें।"
      ],

      soilCare: [
        "जल निकासी और जैविक पदार्थ बनाए रखें।"
      ],

      weatherCare: [
        "वर्षा के बाद उर्वरक और सिंचाई प्रबंधन समायोजित करें।"
      ],

      caution:
        "आम का उर्वरक कार्यक्रम पेड़ की आयु, फलन स्थिति, मृदा, पत्ती परीक्षण और स्थानीय अनुशंसा पर निर्भर करता है।"
    }
  },


  /* =======================================================
     73. PAPAYA — FRUIT DEVELOPMENT — POTASSIUM
  ======================================================= */

  {
    id: "papaya_fruit_development_potassium",
    crop: "papaya",
    stage: "fruit_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Papaya + Fruit development + K management",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain balanced nutrition during fruit development.",
        "Use potassium according to soil-test and crop requirement.",
        "Avoid excessive nitrogen during heavy fruiting.",
        "Maintain adequate magnesium and micronutrients only when deficiency is established.",
        "Use split fertigation where recommended."
      ],

      whenToDo:
        "Manage nutrients according to plant age, fruit load, soil test, irrigation system and local papaya recommendation.",

      monitor: [
        "Fruit size.",
        "Fruit number.",
        "Leaf colour.",
        "Fruit development.",
        "Nutrient deficiency symptoms."
      ],

      fertilizer: [
        "Potassium supports water regulation and fruit development.",
        "Excess nitrogen can increase vegetative growth and may disturb fruiting balance.",
        "Phosphorus should be managed according to soil-test status.",
        "Magnesium deficiency can affect leaf function; correct only after diagnosis.",
        "Micronutrients should be applied according to soil/leaf diagnosis or local recommendation.",
        "Avoid excessive fertilizer concentration in the root zone."
      ],

      irrigation: [
        "Maintain consistent moisture during fruit development."
      ],

      pestCare: [
        "Monitor leaves and fruits for pest activity."
      ],

      soilCare: [
        "Maintain good drainage."
      ],

      weatherCare: [
        "Adjust fertigation after rainfall."
      ],

      caution:
        "Papaya nutrient requirements vary with plant age, fruit load, soil fertility and production system."
    }
  },

  {
    id: "papaya_fruit_development_potassium_mr",
    crop: "papaya",
    stage: "fruit_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Papaya + Fruit development + K management",
    language: "mr",

    sections: {
      whatToDo: [
        "फळांच्या वाढीदरम्यान संतुलित पोषण राखा.",
        "मृदा चाचणी आणि पिकाच्या गरजेनुसार पालाश द्या.",
        "जास्त फळधारणेच्या काळात अत्यधिक नत्र टाळा.",
        "मॅग्नेशियम आणि सूक्ष्म अन्नद्रव्ये कमतरता निश्चित झाल्यासच द्या.",
        "शिफारस असल्यास ठिबक खत व्यवस्थापन विभागून करा."
      ],

      whenToDo:
        "झाडाचे वय, फळभार, मृदा चाचणी, सिंचन पद्धत आणि स्थानिक पपई शिफारसीनुसार पोषण व्यवस्थापन करा.",

      monitor: [
        "फळांचा आकार.",
        "फळांची संख्या.",
        "पानांचा रंग.",
        "फळांची वाढ.",
        "पोषक कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "पालाश पाण्याचे नियमन आणि फळांच्या वाढीस मदत करते.",
        "अत्यधिक नत्रामुळे शाकीय वाढ वाढून फळधारणेचे संतुलन बिघडू शकते.",
        "स्फुरद मृदा चाचणीच्या स्थितीनुसार द्या.",
        "मॅग्नेशियमची कमतरता पानांच्या कार्यावर परिणाम करू शकते; निदानानंतरच दुरुस्ती करा.",
        "सूक्ष्म अन्नद्रव्ये मृदा/पानांच्या निदानावर किंवा स्थानिक शिफारसीनुसार द्या.",
        "मुळांच्या क्षेत्रात जास्त एकाग्रतेची खते देणे टाळा."
      ],

      irrigation: [
        "फळांच्या वाढीदरम्यान एकसमान आर्द्रता राखा."
      ],

      pestCare: [
        "पाने आणि फळांवर किडींचे निरीक्षण करा."
      ],

      soilCare: [
        "उत्तम निचरा राखा."
      ],

      weatherCare: [
        "पावसानंतर ठिबक खत व्यवस्थापन समायोजित करा."
      ],

      caution:
        "पपईची पोषण गरज झाडाचे वय, फळभार, मृदा सुपीकता आणि उत्पादन पद्धतीनुसार बदलते."
    }
  },

  {
    id: "papaya_fruit_development_potassium_hi",
    crop: "papaya",
    stage: "fruit_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Papaya + Fruit development + K management",
    language: "hi",

    sections: {
      whatToDo: [
        "फल विकास के दौरान संतुलित पोषण बनाए रखें।",
        "मृदा परीक्षण और फसल आवश्यकता के अनुसार पोटैशियम दें।",
        "अधिक फलन के दौरान अत्यधिक नाइट्रोजन से बचें।",
        "मैग्नीशियम और सूक्ष्म पोषक तत्वों का उपयोग केवल कमी की पुष्टि होने पर करें।",
        "जहाँ अनुशंसित हो वहाँ फर्टिगेशन को विभाजित करके दें।"
      ],

      whenToDo:
        "पौधे की आयु, फल भार, मृदा परीक्षण, सिंचाई प्रणाली और स्थानीय पपीता अनुशंसा के अनुसार पोषक प्रबंधन करें।",

      monitor: [
        "फलों का आकार।",
        "फलों की संख्या।",
        "पत्तियों का रंग।",
        "फल विकास।",
        "पोषक तत्वों की कमी के लक्षण।"
      ],

      fertilizer: [
        "पोटैशियम जल नियमन और फल विकास में मदद करता है।",
        "अत्यधिक नाइट्रोजन से वानस्पतिक वृद्धि बढ़ सकती है और फलन संतुलन प्रभावित हो सकता है।",
        "फास्फोरस को मृदा परीक्षण स्थिति के अनुसार दें।",
        "मैग्नीशियम की कमी पत्ती कार्य को प्रभावित कर सकती है; निदान के बाद ही सुधार करें।",
        "सूक्ष्म पोषक तत्वों का उपयोग मृदा/पत्ती निदान या स्थानीय अनुशंसा के अनुसार करें।",
        "जड़ क्षेत्र में बहुत अधिक सांद्रता वाले उर्वरक से बचें।"
      ],

      irrigation: [
        "फल विकास के दौरान समान नमी बनाए रखें।"
      ],

      pestCare: [
        "पत्तियों और फलों पर कीट गतिविधि की निगरानी करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।"
      ],

      weatherCare: [
        "वर्षा के बाद फर्टिगेशन समायोजित करें।"
      ],

      caution:
        "पपीते की पोषक आवश्यकता पौधे की आयु, फल भार, मृदा उर्वरता और उत्पादन प्रणाली के अनुसार बदलती है।"
    }
  },


  /* =======================================================
     74. CUCUMBER — FRUITING — POTASSIUM / NITROGEN
  ======================================================= */

  {
    id: "cucumber_fruiting_fertilizer",
    crop: "cucumber",
    stage: "fruiting",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Cucumber + Fruiting + Balanced nutrient management",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain balanced nutrition during continuous fruiting.",
        "Use potassium according to soil-test and crop requirement.",
        "Avoid excessive nitrogen that can encourage excessive vine growth.",
        "Use split fertigation where appropriate.",
        "Maintain adequate magnesium and micronutrients only when deficiency is confirmed."
      ],

      whenToDo:
        "Manage nutrients according to soil test, crop load, irrigation system and local cucumber recommendation.",

      monitor: [
        "Fruit size.",
        "Fruit shape.",
        "Leaf colour.",
        "Vine growth.",
        "Fruit development.",
        "Deficiency symptoms."
      ],

      fertilizer: [
        "Potassium supports water regulation and fruit development.",
        "Nitrogen supports vine growth but excessive nitrogen can reduce reproductive balance.",
        "Phosphorus should follow soil-test recommendation.",
        "Magnesium supports chlorophyll function and should be corrected when deficiency is established.",
        "Avoid excessive fertilizer concentration in fertigation.",
        "Use compatible soluble fertilizers and follow the recommended fertigation concentration."
      ],

      irrigation: [
        "Maintain uniform moisture during fruiting."
      ],

      pestCare: [
        "Monitor leaves and fruits for pest damage."
      ],

      soilCare: [
        "Maintain good drainage."
      ],

      weatherCare: [
        "Adjust fertigation after rainfall and during hot periods."
      ],

      caution:
        "Cucumber fertilizer management should be adjusted to crop duration, soil, irrigation and local recommendations."
    }
  },

  {
    id: "cucumber_fruiting_fertilizer_mr",
    crop: "cucumber",
    stage: "fruiting",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Cucumber + Fruiting + Balanced nutrient management",
    language: "mr",

    sections: {
      whatToDo: [
        "सतत फळधारणेच्या काळात संतुलित पोषण राखा.",
        "मृदा चाचणी आणि पिकाच्या गरजेनुसार पालाश द्या.",
        "अत्यधिक नत्रामुळे वेलांची शाकीय वाढ जास्त होऊ शकते, त्यामुळे ते टाळा.",
        "योग्य असल्यास ठिबक खत व्यवस्थापन विभागून करा.",
        "मॅग्नेशियम आणि सूक्ष्म अन्नद्रव्ये कमतरता निश्चित झाल्यासच द्या."
      ],

      whenToDo:
        "मृदा चाचणी, पीक भार, सिंचन पद्धत आणि स्थानिक काकडी शिफारसीनुसार पोषण व्यवस्थापन करा.",

      monitor: [
        "फळांचा आकार.",
        "फळांचा आकारमान.",
        "पानांचा रंग.",
        "वेलांची वाढ.",
        "फळांचा विकास.",
        "कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "पालाश पाण्याचे नियमन आणि फळांच्या वाढीस मदत करते.",
        "नत्र वेलांच्या वाढीस मदत करते; परंतु अत्यधिक नत्रामुळे प्रजनन वाढीचे संतुलन बिघडू शकते.",
        "स्फुरद मृदा चाचणीच्या शिफारसीनुसार द्या.",
        "मॅग्नेशियम हरितद्रव्याच्या कार्यासाठी महत्त्वाचे असून कमतरता निश्चित झाल्यास दुरुस्ती करा.",
        "ठिबक खत व्यवस्थापनात अत्यधिक एकाग्रता टाळा.",
        "सुसंगत विद्राव्य खते वापरा आणि शिफारस केलेली एकाग्रता पाळा."
      ],

      irrigation: [
        "फळधारणेदरम्यान एकसमान आर्द्रता राखा."
      ],

      pestCare: [
        "पाने आणि फळांवरील किडींचे नुकसान तपासा."
      ],

      soilCare: [
        "उत्तम निचरा राखा."
      ],

      weatherCare: [
        "पावसानंतर आणि उष्ण हवामानात ठिबक खत व्यवस्थापन समायोजित करा."
      ],

      caution:
        "काकडीचे खत व्यवस्थापन पीक कालावधी, मृदा, सिंचन आणि स्थानिक शिफारसीनुसार समायोजित करावे."
    }
  },

  {
    id: "cucumber_fruiting_fertilizer_hi",
    crop: "cucumber",
    stage: "fruiting",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Cucumber + Fruiting + Balanced nutrient management",
    language: "hi",

    sections: {
      whatToDo: [
        "लगातार फलन के दौरान संतुलित पोषण बनाए रखें।",
        "मृदा परीक्षण और फसल आवश्यकता के अनुसार पोटैशियम दें।",
        "अत्यधिक नाइट्रोजन से बेलों की अत्यधिक वानस्पतिक वृद्धि हो सकती है।",
        "जहाँ उपयुक्त हो वहाँ फर्टिगेशन को विभाजित करके दें।",
        "मैग्नीशियम और सूक्ष्म पोषक तत्व केवल कमी की पुष्टि होने पर दें।"
      ],

      whenToDo:
        "मृदा परीक्षण, फसल भार, सिंचाई प्रणाली और स्थानीय खीरा अनुशंसा के अनुसार पोषक प्रबंधन करें।",

      monitor: [
        "फलों का आकार।",
        "फलों का आकार/आकृति।",
        "पत्तियों का रंग।",
        "बेल की वृद्धि।",
        "फल विकास।",
        "कमी के लक्षण।"
      ],

      fertilizer: [
        "पोटैशियम जल नियमन और फल विकास में मदद करता है।",
        "नाइट्रोजन बेल वृद्धि में मदद करता है, लेकिन अत्यधिक नाइट्रोजन से प्रजनन वृद्धि का संतुलन प्रभावित हो सकता है।",
        "फास्फोरस को मृदा परीक्षण अनुशंसा के अनुसार दें।",
        "मैग्नीशियम क्लोरोफिल कार्य के लिए महत्वपूर्ण है और कमी होने पर सुधार करें।",
        "फर्टिगेशन में अत्यधिक सांद्रता से बचें।",
        "संगत घुलनशील उर्वरकों का उपयोग करें और अनुशंसित सांद्रता का पालन करें।"
      ],

      irrigation: [
        "फलन के दौरान समान नमी बनाए रखें।"
      ],

      pestCare: [
        "पत्तियों और फलों पर कीट क्षति की निगरानी करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी बनाए रखें।"
      ],

      weatherCare: [
        "वर्षा के बाद और गर्म मौसम में फर्टिगेशन समायोजित करें।"
      ],

      caution:
        "खीरे का उर्वरक प्रबंधन फसल अवधि, मृदा, सिंचाई और स्थानीय अनुशंसा के अनुसार समायोजित करें।"
    }
  },


  /* =======================================================
     75. OKRA — FRUITING — FERTILIZER
  ======================================================= */

  {
    id: "okra_fruiting_fertilizer",
    crop: "okra",
    stage: "fruiting",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Okra + Fruiting + Balanced nutrient management",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain balanced nutrition during repeated fruiting.",
        "Use soil-test-based fertilizer management.",
        "Avoid excessive nitrogen that can promote foliage over fruit production.",
        "Maintain potassium according to soil-test requirement.",
        "Use split nutrient application where recommended."
      ],

      whenToDo:
        "Manage nutrients according to soil fertility, crop duration, irrigation and local okra recommendation.",

      monitor: [
        "Fruit production.",
        "Leaf colour.",
        "Plant vigour.",
        "Fruit size.",
        "Nutrient deficiency symptoms."
      ],

      fertilizer: [
        "Nitrogen supports vegetative growth but excessive nitrogen can delay or reduce reproductive balance.",
        "Phosphorus supports root development and should follow soil-test recommendation.",
        "Potassium supports water regulation and fruit development.",
        "Sulfur and micronutrients should be applied only when deficiency or local recommendation supports them.",
        "Organic manure or compost can complement mineral fertilizers in integrated nutrient management.",
        "Avoid repeated fertilizer applications without considering soil moisture and crop condition."
      ],

      irrigation: [
        "Maintain uniform moisture during fruiting."
      ],

      pestCare: [
        "Monitor young leaves, flowers and fruits."
      ],

      soilCare: [
        "Maintain good drainage and soil organic matter."
      ],

      weatherCare: [
        "Adjust nutrient application after heavy rainfall."
      ],

      caution:
        "Exact fertilizer requirements depend on soil test, variety, crop duration and local recommendation."
    }
  },

  {
    id: "okra_fruiting_fertilizer_mr",
    crop: "okra",
    stage: "fruiting",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Okra + Fruiting + Balanced nutrient management",
    language: "mr",

    sections: {
      whatToDo: [
        "वारंवार फळधारणेच्या काळात संतुलित पोषण राखा.",
        "मृदा चाचणीवर आधारित खत व्यवस्थापन करा.",
        "अत्यधिक नत्रामुळे पर्णसंभार वाढून फळधारणेचे संतुलन बिघडू शकते.",
        "मृदा चाचणीच्या गरजेनुसार पालाश द्या.",
        "शिफारस असल्यास खत विभागून द्या."
      ],

      whenToDo:
        "मृदा सुपीकता, पीक कालावधी, सिंचन आणि स्थानिक भेंडी शिफारसीनुसार पोषण व्यवस्थापन करा.",

      monitor: [
        "फळांची निर्मिती.",
        "पानांचा रंग.",
        "पिकाचा जोम.",
        "फळांचा आकार.",
        "पोषक कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "नत्र शाकीय वाढीस मदत करते; परंतु अत्यधिक नत्रामुळे प्रजनन वाढीचे संतुलन बिघडू शकते.",
        "स्फुरद मुळांच्या वाढीस मदत करते आणि मृदा चाचणीच्या शिफारसीनुसार द्या.",
        "पालाश पाण्याचे नियमन आणि फळांच्या विकासासाठी महत्त्वाचे आहे.",
        "गंधक आणि सूक्ष्म अन्नद्रव्ये कमतरता किंवा स्थानिक शिफारसीनुसारच द्या.",
        "एकात्मिक पोषण व्यवस्थापनात शेणखत किंवा कंपोस्ट खनिज खतांना पूरक ठरू शकते.",
        "मृदा आर्द्रता आणि पिकाची स्थिती न तपासता वारंवार खत देऊ नका."
      ],

      irrigation: [
        "फळधारणेदरम्यान एकसमान आर्द्रता राखा."
      ],

      pestCare: [
        "कोवळी पाने, फुले आणि फळांचे निरीक्षण करा."
      ],

      soilCare: [
        "उत्तम निचरा आणि मातीतील सेंद्रिय द्रव्य राखा."
      ],

      weatherCare: [
        "मुसळधार पावसानंतर खत व्यवस्थापन समायोजित करा."
      ],

      caution:
        "खताची अचूक गरज मृदा चाचणी, वाण, पीक कालावधी आणि स्थानिक शिफारसीवर अवलंबून असते."
    }
  },

  {
    id: "okra_fruiting_fertilizer_hi",
    crop: "okra",
    stage: "fruiting",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Okra + Fruiting + Balanced nutrient management",
    language: "hi",

    sections: {
      whatToDo: [
        "बार-बार फलन के दौरान संतुलित पोषण बनाए रखें।",
        "मृदा परीक्षण आधारित उर्वरक प्रबंधन करें।",
        "अत्यधिक नाइट्रोजन से पत्तियों की वृद्धि बढ़ सकती है और फलन संतुलन प्रभावित हो सकता है।",
        "मृदा परीक्षण आवश्यकता के अनुसार पोटैशियम दें।",
        "जहाँ अनुशंसित हो वहाँ उर्वरक को विभाजित करके दें।"
      ],

      whenToDo:
        "मृदा उर्वरता, फसल अवधि, सिंचाई और स्थानीय भिंडी अनुशंसा के अनुसार पोषक प्रबंधन करें।",

      monitor: [
        "फलों का उत्पादन।",
        "पत्तियों का रंग।",
        "फसल की ताकत।",
        "फलों का आकार।",
        "पोषक तत्वों की कमी के लक्षण।"
      ],

      fertilizer: [
        "नाइट्रोजन वानस्पतिक वृद्धि में मदद करता है, लेकिन अत्यधिक नाइट्रोजन प्रजनन संतुलन को प्रभावित कर सकता है।",
        "फास्फोरस जड़ विकास में मदद करता है और मृदा परीक्षण अनुशंसा के अनुसार दें।",
        "पोटैशियम जल नियमन और फल विकास के लिए महत्वपूर्ण है।",
        "सल्फर और सूक्ष्म पोषक तत्व केवल कमी या स्थानीय अनुशंसा होने पर दें।",
        "एकीकृत पोषण प्रबंधन में FYM या कम्पोस्ट खनिज उर्वरकों के पूरक हो सकते हैं।",
        "मृदा नमी और फसल स्थिति देखे बिना बार-बार उर्वरक न दें।"
      ],

      irrigation: [
        "फलन के दौरान समान नमी बनाए रखें।"
      ],

      pestCare: [
        "युवा पत्तियों, फूलों और फलों की निगरानी करें।"
      ],

      soilCare: [
        "अच्छी जल निकासी और मृदा जैविक पदार्थ बनाए रखें।"
      ],

      weatherCare: [
        "भारी वर्षा के बाद उर्वरक प्रबंधन समायोजित करें।"
      ],

      caution:
        "उर्वरक की सटीक आवश्यकता मृदा परीक्षण, किस्म, फसल अवधि और स्थानीय अनुशंसा पर निर्भर करती है।"
    }
  },


  /* =======================================================
     76. BRINJAL — FRUITING — FERTILIZER
  ======================================================= */

  {
    id: "brinjal_fruiting_fertilizer",
    crop: "brinjal",
    stage: "fruiting",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Brinjal + Fruiting + Balanced nutrient management",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain balanced nutrition during continuous fruiting.",
        "Use soil-test-based nitrogen, phosphorus and potassium management.",
        "Avoid excessive nitrogen that promotes foliage over fruit production.",
        "Maintain potassium according to soil-test requirement.",
        "Use split nutrient application where recommended."
      ],

      whenToDo:
        "Manage nutrients according to soil test, crop load, irrigation and local brinjal recommendation.",

      monitor: [
        "Fruit set.",
        "Fruit size.",
        "Leaf colour.",
        "Plant vigour.",
        "Nutrient deficiency symptoms."
      ],

      fertilizer: [
        "Nitrogen supports plant growth but excessive nitrogen can produce excessive foliage.",
        "Phosphorus supports root development and reproductive processes.",
        "Potassium supports water regulation, fruit development and plant strength.",
        "Calcium, magnesium, sulfur and micronutrients should be corrected only when deficiency is established.",
        "Use compost or well-decomposed FYM as part of integrated nutrient management.",
        "Avoid excessive fertigation concentration around the root zone."
      ],

      irrigation: [
        "Maintain uniform moisture during fruiting."
      ],

      pestCare: [
        "Monitor leaves, flowers and fruits for pests."
      ],

      soilCare: [
        "Maintain drainage and organic matter."
      ],

      weatherCare: [
        "Adjust nutrient application after heavy rainfall."
      ],

      caution:
        "Brinjal fertilizer rates depend on soil fertility, variety, crop duration and local recommendation."
    }
  },

  {
    id: "brinjal_fruiting_fertilizer_mr",
    crop: "brinjal",
    stage: "fruiting",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Brinjal + Fruiting + Balanced nutrient management",
    language: "mr",

    sections: {
      whatToDo: [
        "सतत फळधारणेच्या काळात संतुलित पोषण राखा.",
        "मृदा चाचणीवर आधारित नत्र, स्फुरद आणि पालाश व्यवस्थापन करा.",
        "अत्यधिक नत्रामुळे पर्णसंभार जास्त वाढू शकतो.",
        "मृदा चाचणीच्या गरजेनुसार पालाश द्या.",
        "शिफारस असल्यास खत विभागून द्या."
      ],

      whenToDo:
        "मृदा चाचणी, पीक भार, सिंचन आणि स्थानिक वांगी शिफारसीनुसार पोषण व्यवस्थापन करा.",

      monitor: [
        "फळधारणा.",
        "फळांचा आकार.",
        "पानांचा रंग.",
        "पिकाचा जोम.",
        "पोषक कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "नत्र पिकाच्या वाढीस मदत करते; परंतु अत्यधिक नत्रामुळे पर्णसंभाराची वाढ जास्त होऊ शकते.",
        "स्फुरद मुळांची वाढ आणि प्रजनन प्रक्रियेस मदत करते.",
        "पालाश पाण्याचे नियमन, फळांची वाढ आणि झाडाची मजबुती यासाठी महत्त्वाचे आहे.",
        "कॅल्शियम, मॅग्नेशियम, गंधक आणि सूक्ष्म अन्नद्रव्ये कमतरता निश्चित झाल्यासच द्या.",
        "एकात्मिक पोषण व्यवस्थापनात कंपोस्ट किंवा चांगले कुजलेले शेणखत वापरा.",
        "मुळांच्या क्षेत्रात ठिबकद्वारे अत्यधिक एकाग्रतेची खते देणे टाळा."
      ],

      irrigation: [
        "फळधारणेदरम्यान एकसमान आर्द्रता राखा."
      ],

      pestCare: [
        "पाने, फुले आणि फळांवरील किडींचे निरीक्षण करा."
      ],

      soilCare: [
        "निचरा आणि सेंद्रिय द्रव्य राखा."
      ],

      weatherCare: [
        "मुसळधार पावसानंतर खत व्यवस्थापन समायोजित करा."
      ],

      caution:
        "वांग्याची खत मात्रा मृदा सुपीकता, वाण, पीक कालावधी आणि स्थानिक शिफारसीवर अवलंबून असते."
    }
  },

  {
    id: "brinjal_fruiting_fertilizer_hi",
    crop: "brinjal",
    stage: "fruiting",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Brinjal + Fruiting + Balanced nutrient management",
    language: "hi",

    sections: {
      whatToDo: [
        "लगातार फलन के दौरान संतुलित पोषण बनाए रखें।",
        "मृदा परीक्षण आधारित नाइट्रोजन, फास्फोरस और पोटैशियम प्रबंधन करें।",
        "अत्यधिक नाइट्रोजन से पत्तियों की अत्यधिक वृद्धि हो सकती है।",
        "मृदा परीक्षण आवश्यकता के अनुसार पोटैशियम दें।",
        "जहाँ अनुशंसित हो वहाँ उर्वरक को विभाजित करके दें।"
      ],

      whenToDo:
        "मृदा परीक्षण, फसल भार, सिंचाई और स्थानीय बैंगन अनुशंसा के अनुसार पोषक प्रबंधन करें।",

      monitor: [
        "फल लगना।",
        "फलों का आकार।",
        "पत्तियों का रंग।",
        "फसल की ताकत।",
        "पोषक तत्वों की कमी के लक्षण।"
      ],

      fertilizer: [
        "नाइट्रोजन पौधे की वृद्धि में मदद करता है, लेकिन अत्यधिक नाइट्रोजन से पत्तियों की अत्यधिक वृद्धि हो सकती है।",
        "फास्फोरस जड़ विकास और प्रजनन प्रक्रियाओं में मदद करता है।",
        "पोटैशियम जल नियमन, फल विकास और पौधे की मजबूती में महत्वपूर्ण है।",
        "कैल्शियम, मैग्नीशियम, सल्फर और सूक्ष्म पोषक तत्व केवल कमी की पुष्टि होने पर दें।",
        "एकीकृत पोषण प्रबंधन में कम्पोस्ट या अच्छी तरह सड़ी FYM का उपयोग करें।",
        "जड़ क्षेत्र में फर्टिगेशन द्वारा अत्यधिक सांद्रता वाले उर्वरक से बचें।"
      ],

      irrigation: [
        "फलन के दौरान समान नमी बनाए रखें।"
      ],

      pestCare: [
        "पत्तियों, फूलों और फलों पर कीट गतिविधि की निगरानी करें।"
      ],

      soilCare: [
        "जल निकासी और जैविक पदार्थ बनाए रखें।"
      ],

      weatherCare: [
        "भारी वर्षा के बाद उर्वरक प्रबंधन समायोजित करें।"
      ],

      caution:
        "बैंगन की उर्वरक मात्रा मृदा उर्वरता, किस्म, फसल अवधि और स्थानीय अनुशंसा पर निर्भर करती है।"
    }
  },


  /* =======================================================
     77. RICE — FLOWERING — POTASSIUM / NITROGEN BALANCE
  ======================================================= */

  {
    id: "rice_flowering_fertilizer_balance",
    crop: "rice",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Rice + Flowering + Balanced NPK management",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain balanced nutrition during flowering and reproductive development.",
        "Avoid excessive late nitrogen because it can increase lodging and prolong vegetative growth.",
        "Use potassium according to soil-test and local crop recommendation.",
        "Maintain phosphorus according to soil status and crop schedule.",
        "Correct zinc deficiency only where confirmed or locally recommended."
      ],

      whenToDo:
        "Manage nutrients according to rice growth stage, soil test, water regime and local recommendation.",

      monitor: [
        "Panicle development.",
        "Leaf colour.",
        "Lodging risk.",
        "Grain filling later in the season.",
        "Deficiency symptoms."
      ],

      fertilizer: [
        "Nitrogen is important for yield formation but excessive late nitrogen can create lush foliage and lodging risk.",
        "Potassium supports water regulation, plant strength and stress tolerance.",
        "Phosphorus supports root and reproductive functions and should be based on soil status.",
        "Zinc deficiency is possible in some rice soils; use zinc only where diagnosis or local recommendation supports it.",
        "Avoid unnecessary late fertilizer applications once crop demand is declining."
      ],

      irrigation: [
        "Maintain water management appropriate for the rice production system."
      ],

      pestCare: [
        "Monitor panicles and leaves for pests and diseases."
      ],

      soilCare: [
        "Maintain suitable soil and water conditions."
      ],

      weatherCare: [
        "Adjust nutrient and water management after rainfall."
      ],

      caution:
        "Rice nutrient requirements vary with water regime, soil fertility, variety and local recommendation."
    }
  },

  {
    id: "rice_flowering_fertilizer_balance_mr",
    crop: "rice",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Rice + Flowering + Balanced NPK management",
    language: "mr",

    sections: {
      whatToDo: [
        "फुलोरा आणि प्रजनन वाढीच्या काळात संतुलित पोषण राखा.",
        "उशिरा जास्त नत्र देणे टाळा कारण त्यामुळे पीक लोळण्याचा धोका आणि शाकीय वाढ वाढू शकते.",
        "मृदा चाचणी आणि स्थानिक पीक शिफारसीनुसार पालाश द्या.",
        "मृदेतील स्थिती आणि पीक वेळापत्रकानुसार स्फुरदाचे व्यवस्थापन करा.",
        "जस्ताची कमतरता निश्चित झाल्यास किंवा स्थानिक शिफारस असल्यासच जस्त द्या."
      ],

      whenToDo:
        "भाताची वाढीची अवस्था, मृदा चाचणी, पाण्याची स्थिती आणि स्थानिक शिफारसीनुसार पोषक व्यवस्थापन करा.",

      monitor: [
        "लाटणी/कणसाची वाढ.",
        "पानांचा रंग.",
        "पीक लोळण्याचा धोका.",
        "नंतरची दाणे भरण्याची स्थिती.",
        "कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "नत्र उत्पादन निर्मितीसाठी महत्त्वाचे आहे; परंतु उशिरा जास्त नत्रामुळे पर्णसंभार वाढून पीक लोळण्याचा धोका वाढतो.",
        "पालाश पाण्याचे नियमन, पिकाची मजबुती आणि ताण सहनशीलतेस मदत करते.",
        "स्फुरद मुळे आणि प्रजनन प्रक्रियेस मदत करते आणि मृदा स्थितीनुसार द्या.",
        "काही भात मृदांमध्ये जस्ताची कमतरता होऊ शकते; निदान किंवा स्थानिक शिफारसीनुसारच द्या.",
        "पीक पोषक गरज कमी होत असताना अनावश्यक उशिरा खत देणे टाळा."
      ],

      irrigation: [
        "भात उत्पादन पद्धतीनुसार योग्य पाणी व्यवस्थापन करा."
      ],

      pestCare: [
        "कणसे आणि पानांवर कीड व रोगांचे निरीक्षण करा."
      ],

      soilCare: [
        "योग्य मृदा आणि पाण्याची स्थिती राखा."
      ],

      weatherCare: [
        "पावसानंतर पोषण आणि पाणी व्यवस्थापन समायोजित करा."
      ],

      caution:
        "भाताचे पोषण व्यवस्थापन पाण्याची स्थिती, मृदा सुपीकता, वाण आणि स्थानिक शिफारसीनुसार बदलते."
    }
  },

  {
    id: "rice_flowering_fertilizer_balance_hi",
    crop: "rice",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Rice + Flowering + Balanced NPK management",
    language: "hi",

    sections: {
      whatToDo: [
        "फूल आने और प्रजनन वृद्धि के दौरान संतुलित पोषण बनाए रखें।",
        "देर से अधिक नाइट्रोजन देने से बचें क्योंकि इससे फसल गिरने का जोखिम और वानस्पतिक वृद्धि बढ़ सकती है।",
        "मृदा परीक्षण और स्थानीय फसल अनुशंसा के अनुसार पोटैशियम दें।",
        "मृदा स्थिति और फसल कार्यक्रम के अनुसार फास्फोरस का प्रबंधन करें।",
        "जिंक की कमी की पुष्टि या स्थानीय अनुशंसा होने पर ही जिंक दें।"
      ],

      whenToDo:
        "धान की वृद्धि अवस्था, मृदा परीक्षण, जल व्यवस्था और स्थानीय अनुशंसा के अनुसार पोषक प्रबंधन करें।",

      monitor: [
        "बालियों का विकास।",
        "पत्तियों का रंग।",
        "फसल गिरने का जोखिम।",
        "बाद में दाना भरना।",
        "कमी के लक्षण।"
      ],

      fertilizer: [
        "नाइट्रोजन उत्पादन निर्माण के लिए महत्वपूर्ण है, लेकिन देर से अधिक नाइट्रोजन से पत्तियों की अधिक वृद्धि और फसल गिरने का जोखिम बढ़ सकता है।",
        "पोटैशियम जल नियमन, पौधे की मजबूती और तनाव सहनशीलता में मदद करता है।",
        "फास्फोरस जड़ और प्रजनन कार्यों में मदद करता है तथा मृदा स्थिति के अनुसार देना चाहिए।",
        "कुछ धान मिट्टियों में जिंक की कमी हो सकती है; निदान या स्थानीय अनुशंसा के अनुसार ही दें।",
        "जब फसल की पोषक मांग कम हो रही हो तब अनावश्यक देर से उर्वरक प्रयोग से बचें।"
      ],

      irrigation: [
        "धान उत्पादन प्रणाली के अनुसार उचित जल प्रबंधन रखें।"
      ],

      pestCare: [
        "बालियों और पत्तियों पर कीट एवं रोग की निगरानी करें।"
      ],

      soilCare: [
        "उचित मृदा और जल स्थिति बनाए रखें।"
      ],

      weatherCare: [
        "वर्षा के बाद पोषण और जल प्रबंधन समायोजित करें।"
      ],

      caution:
        "धान का पोषण प्रबंधन जल व्यवस्था, मृदा उर्वरता, किस्म और स्थानीय अनुशंसा के अनुसार बदलता है।"
    }
  },


  /* =======================================================
     78. MAIZE — FLOWERING — POTASSIUM
  ======================================================= */

  {
    id: "maize_flowering_fertilizer",
    crop: "maize",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Maize + Flowering + Reproductive nutrient management",
    language: "en",

    sections: {
      whatToDo: [
        "Maintain balanced nutrition during flowering and silking.",
        "Avoid unnecessary late nitrogen applications.",
        "Maintain potassium according to soil-test requirement.",
        "Ensure phosphorus status is adequate according to soil test.",
        "Use split applications according to the local maize nutrient schedule."
      ],

      whenToDo:
        "Manage nutrients according to maize growth stage, soil moisture, soil test and local recommendation.",

      monitor: [
        "Tassel condition.",
        "Silking.",
        "Leaf colour.",
        "Ear development.",
        "Lodging.",
        "Deficiency symptoms."
      ],

      fertilizer: [
        "Nitrogen is important for yield formation but late excess nitrogen can increase vegetative growth and lodging risk.",
        "Potassium supports water regulation, stalk strength and stress tolerance.",
        "Phosphorus supports root and reproductive functions.",
        "Zinc deficiency should be corrected only where soil test or diagnosis indicates a requirement.",
        "Avoid high fertilizer concentration near roots during fertigation.",
        "Do not assume poor pollination is always caused by fertilizer deficiency; investigate moisture, temperature, pests and crop condition."
      ],

      irrigation: [
        "Maintain adequate moisture during flowering and silking."
      ],

      pestCare: [
        "Monitor tassels, silks and ears for pest activity."
      ],

      soilCare: [
        "Maintain drainage and soil structure."
      ],

      weatherCare: [
        "Adjust irrigation and nutrient management during heat or rainfall events."
      ],

      caution:
        "Maize nutrient doses should be based on soil, hybrid, season, yield target and local recommendation."
    }
  },

  {
    id: "maize_flowering_fertilizer_mr",
    crop: "maize",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Maize + Flowering + Reproductive nutrient management",
    language: "mr",

    sections: {
      whatToDo: [
        "फुलोरा आणि रेशीम अवस्थेत संतुलित पोषण राखा.",
        "अनावश्यक उशिरा नत्र देणे टाळा.",
        "मृदा चाचणीतील गरजेनुसार पालाश द्या.",
        "मृदा चाचणीच्या स्थितीनुसार स्फुरद पुरेसे ठेवा.",
        "स्थानिक मक्याच्या खत वेळापत्रकानुसार खत विभागून द्या."
      ],

      whenToDo:
        "मक्याची वाढीची अवस्था, मृदा आर्द्रता, मृदा चाचणी आणि स्थानिक शिफारसीनुसार पोषक व्यवस्थापन करा.",

      monitor: [
        "तुऱ्याची स्थिती.",
        "रेशीम येणे.",
        "पानांचा रंग.",
        "कणसाची वाढ.",
        "पीक लोळणे.",
        "कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "नत्र उत्पादन निर्मितीसाठी महत्त्वाचे आहे; परंतु उशिरा जास्त नत्रामुळे शाकीय वाढ आणि पीक लोळण्याचा धोका वाढू शकतो.",
        "पालाश पाण्याचे नियमन, खोडाची मजबुती आणि ताण सहनशीलतेस मदत करते.",
        "स्फुरद मुळांच्या आणि प्रजनन प्रक्रियेस मदत करते.",
        "जस्ताची कमतरता असल्यास मृदा चाचणी किंवा निदानानुसार दुरुस्ती करा.",
        "ठिबक खत व्यवस्थापनात मुळांजवळ अत्यधिक एकाग्रता टाळा.",
        "परागीभवन कमी झाले म्हणून ते नेहमी खताच्या कमतरतेमुळेच आहे असे समजू नका; ओलावा, तापमान, किडी आणि पिकाची स्थिती तपासा."
      ],

      irrigation: [
        "फुलोरा आणि रेशीम अवस्थेत पुरेशी आर्द्रता राखा."
      ],

      pestCare: [
        "तुरा, रेशीम आणि कणसांवर किडींचे निरीक्षण करा."
      ],

      soilCare: [
        "निचरा आणि मातीची रचना राखा."
      ],

      weatherCare: [
        "उष्णता किंवा पावसाच्या परिस्थितीनुसार सिंचन आणि पोषण व्यवस्थापन समायोजित करा."
      ],

      caution:
        "मक्याची खत मात्रा मृदा, संकरित वाण, हंगाम, उत्पादन लक्ष्य आणि स्थानिक शिफारसीनुसार ठरवावी."
    }
  },

  {
    id: "maize_flowering_fertilizer_hi",
    crop: "maize",
    stage: "flowering",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Maize + Flowering + Reproductive nutrient management",
    language: "hi",

    sections: {
      whatToDo: [
        "फूल आने और सिल्किंग के दौरान संतुलित पोषण बनाए रखें।",
        "अनावश्यक देर से नाइट्रोजन प्रयोग से बचें।",
        "मृदा परीक्षण आवश्यकता के अनुसार पोटैशियम दें।",
        "मृदा परीक्षण के अनुसार फास्फोरस पर्याप्त रखें।",
        "स्थानीय मक्का पोषक कार्यक्रम के अनुसार उर्वरक को विभाजित करके दें।"
      ],

      whenToDo:
        "मक्का की वृद्धि अवस्था, मृदा नमी, मृदा परीक्षण और स्थानीय अनुशंसा के अनुसार पोषक प्रबंधन करें।",

      monitor: [
        "टैसल की स्थिति।",
        "सिल्किंग।",
        "पत्तियों का रंग।",
        "भुट्टा विकास।",
        "फसल गिरना।",
        "कमी के लक्षण।"
      ],

      fertilizer: [
        "नाइट्रोजन उत्पादन निर्माण के लिए महत्वपूर्ण है, लेकिन देर से अधिक नाइट्रोजन से वानस्पतिक वृद्धि और फसल गिरने का जोखिम बढ़ सकता है।",
        "पोटैशियम जल नियमन, तने की मजबूती और तनाव सहनशीलता में मदद करता है।",
        "फास्फोरस जड़ और प्रजनन प्रक्रियाओं में मदद करता है।",
        "जिंक की कमी होने पर मृदा परीक्षण या निदान के अनुसार सुधार करें।",
        "फर्टिगेशन में जड़ों के पास अत्यधिक सांद्रता से बचें।",
        "कम परागण को हमेशा उर्वरक की कमी न मानें; नमी, तापमान, कीट और फसल स्थिति की जाँच करें।"
      ],

      irrigation: [
        "फूल और सिल्किंग के दौरान पर्याप्त नमी बनाए रखें।"
      ],

      pestCare: [
        "टैसल, सिल्क और भुट्टों पर कीट गतिविधि की निगरानी करें।"
      ],

      soilCare: [
        "जल निकासी और मृदा संरचना बनाए रखें।"
      ],

      weatherCare: [
        "गर्मी या वर्षा की स्थिति के अनुसार सिंचाई और पोषक प्रबंधन समायोजित करें।"
      ],

      caution:
        "मक्का की उर्वरक मात्रा मृदा, हाइब्रिड, मौसम, उत्पादन लक्ष्य और स्थानीय अनुशंसा के आधार पर तय करें।"
    }
  },


  /* =======================================================
     79. WHEAT — GRAIN DEVELOPMENT — NUTRIENT MANAGEMENT
  ======================================================= */

  {
    id: "wheat_grain_development_fertilizer",
    crop: "wheat",
    stage: "grain_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Wheat + Grain development + Nutrient management",
    language: "en",

    sections: {
      whatToDo: [
        "Avoid unnecessary late fertilizer applications during grain development.",
        "Maintain adequate crop nutrition according to the earlier soil-test-based fertilizer program.",
        "Monitor crop colour and grain filling before considering any corrective nutrient.",
        "Do not apply nitrogen simply to increase green colour without diagnosing the cause.",
        "Use soil-test and crop-stage information for any nutrient correction."
      ],

      whenToDo:
        "During grain development, prioritize previously planned nutrient management and avoid unnecessary late fertilizer applications unless locally recommended.",

      monitor: [
        "Grain filling.",
        "Leaf colour.",
        "Crop maturity.",
        "Lodging.",
        "Nutrient deficiency symptoms."
      ],

      fertilizer: [
        "Late nitrogen should not be applied routinely during grain development without a clear crop or local recommendation.",
        "Excess nitrogen late in the season can delay maturity and increase lodging risk.",
        "Potassium should be based on soil status and crop recommendation.",
        "Sulfur or micronutrients should be corrected only when deficiency is established.",
        "Maintain soil fertility through balanced nutrient management in the following crop cycle."
      ],

      irrigation: [
        "Maintain appropriate moisture for grain filling according to soil and crop condition."
      ],

      pestCare: [
        "Monitor ears and leaves for pests and diseases."
      ],

      soilCare: [
        "Avoid unnecessary field traffic when soil is wet."
      ],

      weatherCare: [
        "Adjust irrigation after rainfall."
      ],

      caution:
        "Avoid late fertilizer use based only on leaf colour; diagnose the cause before correction."
    }
  },

  {
    id: "wheat_grain_development_fertilizer_mr",
    crop: "wheat",
    stage: "grain_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Wheat + Grain development + Nutrient management",
    language: "mr",

    sections: {
      whatToDo: [
        "दाणे वाढीच्या काळात अनावश्यक उशिरा खत देणे टाळा.",
        "आधीच्या मृदा चाचणीवर आधारित खत कार्यक्रमानुसार पोषण राखा.",
        "कोणतेही सुधारक पोषक द्रव्य देण्यापूर्वी पिकाचा रंग आणि दाणे भरण्याची स्थिती तपासा.",
        "फक्त पिकाचा हिरवा रंग वाढवण्यासाठी कारण न तपासता नत्र देऊ नका.",
        "पोषक दुरुस्तीसाठी मृदा चाचणी आणि पीक अवस्थेचा आधार घ्या."
      ],

      whenToDo:
        "दाणे विकासाच्या काळात आधी नियोजित पोषण व्यवस्थापनाला प्राधान्य द्या आणि स्थानिक शिफारस नसल्यास उशिरा खत देणे टाळा.",

      monitor: [
        "दाणे भरण्याची स्थिती.",
        "पानांचा रंग.",
        "पीक पक्वता.",
        "पीक लोळणे.",
        "पोषक कमतरतेची लक्षणे."
      ],

      fertilizer: [
        "दाणे वाढीच्या काळात स्पष्ट गरज किंवा स्थानिक शिफारस नसताना उशिरा नत्र देऊ नका.",
        "उशिरा जास्त नत्रामुळे पक्वता उशिरा येऊन पीक लोळण्याचा धोका वाढू शकतो.",
        "पालाश मृदा स्थिती आणि पीक शिफारसीनुसार द्या.",
        "गंधक किंवा सूक्ष्म अन्नद्रव्यांची कमतरता निश्चित झाल्यासच दुरुस्ती करा.",
        "पुढील पिकासाठी संतुलित पोषण व्यवस्थापनातून मातीची सुपीकता राखा."
      ],

      irrigation: [
        "मृदा आणि पिकाच्या स्थितीनुसार दाणे भरण्यासाठी योग्य आर्द्रता राखा."
      ],

      pestCare: [
        "कणसे आणि पानांवर कीड व रोगांचे निरीक्षण करा."
      ],

      soilCare: [
        "माती ओली असताना अनावश्यक शेतातील वाहतूक टाळा."
      ],

      weatherCare: [
        "पावसानंतर सिंचन समायोजित करा."
      ],

      caution:
        "फक्त पानांचा रंग पाहून उशिरा खत देऊ नका; दुरुस्तीपूर्वी कारण निश्चित करा."
    }
  },

  {
    id: "wheat_grain_development_fertilizer_hi",
    crop: "wheat",
    stage: "grain_development",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Wheat + Grain development + Nutrient management",
    language: "hi",

    sections: {
      whatToDo: [
        "दाना विकास के दौरान अनावश्यक देर से उर्वरक प्रयोग से बचें।",
        "पहले से बनाए गए मृदा परीक्षण आधारित उर्वरक कार्यक्रम के अनुसार पोषण बनाए रखें।",
        "किसी सुधारात्मक पोषक तत्व से पहले फसल के रंग और दाना भरने की स्थिति की जाँच करें।",
        "केवल फसल को अधिक हरा करने के लिए कारण जाने बिना नाइट्रोजन न दें।",
        "किसी पोषक सुधार के लिए मृदा परीक्षण और फसल अवस्था का उपयोग करें।"
      ],

      whenToDo:
        "दाना विकास के दौरान पहले से नियोजित पोषक प्रबंधन को प्राथमिकता दें और स्थानीय अनुशंसा न होने पर देर से उर्वरक प्रयोग से बचें।",

      monitor: [
        "दाना भरना।",
        "पत्तियों का रंग।",
        "फसल परिपक्वता।",
        "फसल गिरना।",
        "पोषक तत्वों की कमी के लक्षण।"
      ],

      fertilizer: [
        "दाना विकास के दौरान स्पष्ट आवश्यकता या स्थानीय अनुशंसा के बिना देर से नाइट्रोजन न दें।",
        "देर से अधिक नाइट्रोजन से परिपक्वता में देरी और फसल गिरने का जोखिम बढ़ सकता है।",
        "पोटैशियम को मृदा स्थिति और फसल अनुशंसा के अनुसार दें।",
        "सल्फर या सूक्ष्म पोषक तत्वों का सुधार केवल कमी की पुष्टि होने पर करें।",
        "अगली फसल के लिए संतुलित पोषण प्रबंधन के माध्यम से मृदा उर्वरता बनाए रखें।"
      ],

      irrigation: [
        "मृदा और फसल स्थिति के अनुसार दाना भरने के लिए उचित नमी बनाए रखें।"
      ],

      pestCare: [
        "बालियों और पत्तियों पर कीट एवं रोग की निगरानी करें।"
      ],

      soilCare: [
        "गीली मृदा में अनावश्यक खेत यातायात से बचें।"
      ],

      weatherCare: [
        "वर्षा के बाद सिंचाई समायोजित करें।"
      ],

      caution:
        "केवल पत्तियों के रंग के आधार पर देर से उर्वरक न दें; सुधार से पहले कारण की पहचान करें।"
    }
  },


  /* =======================================================
     80. ONION — MATURITY — FERTILIZER
  ======================================================= */

  {
    id: "onion_maturity_fertilizer",
    crop: "onion",
    stage: "maturity",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Onion + Maturity + Nutrient management",
    language: "en",

    sections: {
      whatToDo: [
        "Avoid unnecessary late fertilizer application as the crop approaches maturity.",
        "Do not use nitrogen simply to maintain green foliage near harvest.",
        "Prioritize proper maturity and harvest preparation.",
        "Use soil-test results to plan nutrient management for the next crop.",
        "Maintain balanced soil fertility through organic matter and crop-residue management."
      ],

      whenToDo:
        "As onion approaches maturity, reduce unnecessary nutrient inputs and follow the locally recommended pre-harvest management schedule.",

      monitor: [
        "Leaf drying.",
        "Neck condition.",
        "Bulb firmness.",
        "Bulb maturity.",
        "Lodging or tops falling."
      ],

      fertilizer: [
        "Late nitrogen application can delay bulb maturity and increase soft or lush growth.",
        "Do not apply additional fertilizer only because leaves remain green.",
        "Potassium should already be managed according to the crop nutrient program and soil status.",
        "Avoid late fertilizer applications immediately before harvest unless specifically recommended.",
        "Plan soil fertility correction for the next crop using soil-test information."
      ],

      irrigation: [
        "Adjust irrigation as maturity approaches according to local onion harvest recommendations."
      ],

      pestCare: [
        "Monitor bulbs and leaves for disease or pest symptoms."
      ],

      soilCare: [
        "Avoid excessive moisture near harvest and maintain drainage."
      ],

      weatherCare: [
        "Protect the crop from prolonged wet conditions near maturity."
      ],

      caution:
        "Do not use late nitrogen to artificially maintain green foliage; maturity and storage quality should be prioritized."
    }
  },

  {
    id: "onion_maturity_fertilizer_mr",
    crop: "onion",
    stage: "maturity",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Onion + Maturity + Nutrient management",
    language: "mr",

    sections: {
      whatToDo: [
        "पीक पक्वतेकडे जात असताना अनावश्यक उशिरा खत देणे टाळा.",
        "काढणीच्या जवळ फक्त पाने हिरवी ठेवण्यासाठी नत्र देऊ नका.",
        "योग्य पक्वता आणि काढणीपूर्व व्यवस्थापनाला प्राधान्य द्या.",
        "पुढील पिकासाठी मृदा चाचणीवर आधारित पोषण व्यवस्थापनाचे नियोजन करा.",
        "सेंद्रिय द्रव्य आणि पिकांचे अवशेष व्यवस्थापनातून संतुलित मृदा सुपीकता राखा."
      ],

      whenToDo:
        "कांदा पक्वतेकडे जात असताना अनावश्यक पोषक द्रव्यांचा वापर कमी करा आणि स्थानिक काढणीपूर्व शिफारसींचे पालन करा.",

      monitor: [
        "पाने वाळणे.",
        "मानेची स्थिती.",
        "गड्ड्याची घट्टपणा.",
        "गड्ड्यांची पक्वता.",
        "पाने पडणे."
      ],

      fertilizer: [
        "उशिरा नत्र दिल्यास गड्ड्यांची पक्वता उशिरा येऊन मऊ किंवा जास्त शाकीय वाढ होऊ शकते.",
        "पाने हिरवी आहेत म्हणून अतिरिक्त खत देऊ नका.",
        "पालाशाचे व्यवस्थापन आधीच्या खत कार्यक्रम आणि मृदा स्थितीनुसार झालेले असावे.",
        "स्थानिक विशेष शिफारस नसताना काढणीच्या अगोदर उशिरा खत देणे टाळा.",
        "पुढील पिकासाठी मृदा चाचणीवर आधारित सुपीकता सुधारणा करा."
      ],

      irrigation: [
        "पक्वता जवळ येताना स्थानिक कांदा काढणी शिफारसीनुसार सिंचन समायोजित करा."
      ],

      pestCare: [
        "गड्डे आणि पानांवर रोग किंवा किडींची लक्षणे तपासा."
      ],

      soilCare: [
        "काढणीच्या जवळ जास्त आर्द्रता टाळा आणि निचरा राखा."
      ],

      weatherCare: [
        "पक्वतेच्या काळात दीर्घकाळ ओलसर परिस्थितीपासून पिकाचे संरक्षण करा."
      ],

      caution:
        "पाने हिरवी ठेवण्यासाठी उशिरा नत्र देऊ नका; योग्य पक्वता आणि साठवण गुणवत्ता यांना प्राधान्य द्या."
    }
  },

  {
    id: "onion_maturity_fertilizer_hi",
    crop: "onion",
    stage: "maturity",
    state: "*",
    district: "*",
    question: "fertilizer",
    matchScore: 97,
    source: "Onion + Maturity + Nutrient management",
    language: "hi",

    sections: {
      whatToDo: [
        "फसल की परिपक्वता के करीब अनावश्यक देर से उर्वरक प्रयोग से बचें।",
        "कटाई के पास केवल पत्तियों को हरा रखने के लिए नाइट्रोजन न दें।",
        "उचित परिपक्वता और कटाई पूर्व प्रबंधन को प्राथमिकता दें।",
        "अगली फसल के लिए मृदा परीक्षण आधारित पोषण प्रबंधन की योजना बनाएँ।",
        "जैविक पदार्थ और फसल अवशेष प्रबंधन के माध्यम से संतुलित मृदा उर्वरता बनाए रखें।"
      ],

      whenToDo:
        "प्याज की परिपक्वता के करीब अनावश्यक पोषक तत्वों का उपयोग कम करें और स्थानीय कटाई पूर्व अनुशंसाओं का पालन करें।",

      monitor: [
        "पत्तियों का सूखना।",
        "गर्दन की स्थिति।",
        "बल्ब की मजबूती।",
        "बल्ब परिपक्वता।",
        "पत्तियों का गिरना।"
      ],

      fertilizer: [
        "देर से नाइट्रोजन देने से बल्ब की परिपक्वता में देरी और नरम या अत्यधिक वानस्पतिक वृद्धि हो सकती है।",
        "केवल पत्तियाँ हरी रहने के कारण अतिरिक्त उर्वरक न दें।",
        "पोटैशियम का प्रबंधन पहले से निर्धारित पोषण कार्यक्रम और मृदा स्थिति के अनुसार होना चाहिए।",
        "स्थानीय विशेष अनुशंसा के बिना कटाई से ठीक पहले देर से उर्वरक प्रयोग से बचें।",
        "अगली फसल के लिए मृदा परीक्षण आधारित उर्वरता सुधार की योजना बनाएँ।"
      ],

      irrigation: [
        "परिपक्वता के करीब स्थानीय प्याज कटाई अनुशंसा के अनुसार सिंचाई समायोजित करें।"
      ],

      pestCare: [
        "बल्ब और पत्तियों पर रोग या कीट के लक्षणों की निगरानी करें।"
      ],

      soilCare: [
        "कटाई के पास अत्यधिक नमी से बचें और जल निकासी बनाए रखें।"
      ],

      weatherCare: [
        "परिपक्वता के दौरान लंबे समय तक गीली स्थिति से फसल की रक्षा करें।"
      ],

      caution:
        "पत्तियों को हरा रखने के लिए देर से नाइट्रोजन न दें; उचित परिपक्वता और भंडारण गुणवत्ता को प्राथमिकता दें।"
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
   1. RICE — VEGETATIVE — IRRIGATION
======================================================= */

{
  id: "rice_vegetative_irrigation",
  crop: "rice",
  stage: "vegetative",
  state: "*",
  district: "*",
  question: "irrigation",
  matchScore: 95,
  source: "Rice + Vegetative Growth + Irrigation Management",
  language: "en",

  sections: {
    whatToDo: [
      "Maintain adequate soil moisture during active vegetative growth without keeping the field continuously waterlogged.",
      "Use the field condition and crop stage to decide irrigation rather than following a fixed daily schedule.",
      "Check whether recent rainfall has already supplied sufficient water before irrigating.",
      "Maintain good field levelling so water is distributed uniformly.",
      "Avoid unnecessary irrigation because excessive standing water can reduce root-zone aeration and increase production cost."
    ],

    whenToDo:
      "Check soil and field moisture regularly and irrigate when the crop is approaching moisture stress, while considering rainfall and soil type.",

    monitor: [
      "Leaf rolling or drooping.",
      "Uneven crop growth.",
      "Standing water depth and duration.",
      "Field drainage after rainfall.",
      "Colour and vigour of new leaves."
    ],

    fertilizer: [
      "Rice nitrogen management should be based on the local state recommendation, soil fertility and crop duration rather than a single universal urea dose.",
      "For example, TNAU lists different N:P2O5:K2O schedules for rice according to crop duration and production situation.",
      "Nitrogen should generally be supplied in split applications rather than applying the entire nitrogen requirement at one time.",
      "Avoid adding additional urea only because the crop appears dark green; excessive nitrogen can increase lodging and pest/disease risk.",
      "Use soil testing or STCR/SSNM guidance wherever available."
    ],

    irrigation: [
      "Irrigate according to soil moisture and crop requirement.",
      "Avoid prolonged water stagnation.",
      "After significant rainfall, reassess the field before opening irrigation."
    ],

    pestCare: [
      "Scout the crop regularly instead of spraying insecticide preventively.",
      "Check leaf damage, stem symptoms and insect populations before selecting a treatment."
    ],

    soilCare: [
      "Maintain good field levelling and drainage.",
      "Avoid unnecessary soil disturbance when the field is excessively wet."
    ],

    weatherCare: [
      "Reduce irrigation when rainfall is adequate.",
      "After heavy rainfall, inspect drainage and standing-water duration."
    ],

    caution:
      "Irrigation and fertilizer requirements vary with rice variety, soil type, crop duration, rainfall and irrigation method. Do not treat a blanket recommendation as a universal prescription."
  }
},

{
  id: "rice_vegetative_irrigation_mr",
  crop: "rice",
  stage: "vegetative",
  state: "*",
  district: "*",
  question: "irrigation",
  matchScore: 95,
  source: "Rice + Vegetative Growth + Irrigation Management",
  language: "mr",

  sections: {
    whatToDo: [
      "सक्रिय शाकीय वाढीच्या काळात पुरेसा मातीतील ओलावा राखा; मात्र शेतात सतत पाणी साचून ठेवू नका.",
      "ठराविक रोजच्या वेळापत्रकाऐवजी पिकाची अवस्था आणि शेतातील प्रत्यक्ष स्थिती पाहून सिंचन करा.",
      "अलीकडे पुरेसा पाऊस झाला असल्यास लगेच अतिरिक्त सिंचन करू नका.",
      "शेताची समतलता चांगली ठेवा, जेणेकरून पाणी समान प्रमाणात पोहोचेल.",
      "अनावश्यक सिंचन टाळल्याने मुळांच्या क्षेत्रात हवा खेळती राहते आणि उत्पादन खर्च कमी होतो."
    ],

    whenToDo:
      "मातीतील ओलावा नियमित तपासा आणि पिकावर पाण्याचा ताण येण्यापूर्वी, पाऊस व जमिनीचा प्रकार लक्षात घेऊन सिंचन करा.",

    monitor: [
      "पानांचे गुंडाळणे किंवा कोमेजणे.",
      "पिकाची असमान वाढ.",
      "शेतातील पाण्याची पातळी आणि किती वेळ पाणी साचते.",
      "पावसानंतर पाण्याचा निचरा.",
      "नवीन पानांचा रंग आणि पिकाचा जोम."
    ],

    fertilizer: [
      "भातातील नत्र व्यवस्थापन स्थानिक शिफारस, मातीची सुपीकता आणि पिकाचा कालावधी यावर आधारित असावे.",
      "TNAU मध्ये भातासाठी पिकाचा कालावधी व उत्पादन परिस्थितीनुसार वेगवेगळ्या N:P2O5:K2O खत योजनांचा उल्लेख आहे.",
      "संपूर्ण नत्र एकाच वेळी देण्याऐवजी पिकाच्या अवस्थेनुसार विभागून देणे अधिक योग्य आहे.",
      "पिकाचा रंग गडद दिसतो म्हणून अतिरिक्त युरिया देऊ नका; जास्त नत्रामुळे पीक लोळणे तसेच कीड-रोगाचा धोका वाढू शकतो.",
      "शक्य असल्यास माती परीक्षण किंवा STCR/SSNM शिफारस वापरा."
    ],

    irrigation: [
      "मातीतील ओलावा आणि पिकाची गरज पाहून सिंचन करा.",
      "दीर्घकाळ पाणी साचू देऊ नका.",
      "मोठा पाऊस झाल्यानंतर पुन्हा सिंचन करण्यापूर्वी शेताची स्थिती तपासा."
    ],

    pestCare: [
      "प्रतिबंधात्मक फवारणी करण्याऐवजी नियमित शेत पाहणी करा.",
      "पानांचे नुकसान, खोडावरील लक्षणे आणि किडींची संख्या तपासूनच उपाय निवडा."
    ],

    soilCare: [
      "शेताची समतलता आणि निचरा चांगला ठेवा.",
      "अतिशय ओल्या जमिनीत अनावश्यक मशागत टाळा."
    ],

    weatherCare: [
      "पुरेसा पाऊस झाल्यास सिंचन कमी करा.",
      "जोरदार पावसानंतर निचरा आणि पाणी साचण्याचा कालावधी तपासा."
    ],

    caution:
      "सिंचन आणि खताची गरज भाताची जात, माती, पिकाचा कालावधी, पाऊस आणि सिंचन पद्धतीनुसार बदलते. एकच सार्वत्रिक मात्रा सर्व शेतांसाठी लागू करू नका."
  }
},

{
  id: "rice_vegetative_irrigation_hi",
  crop: "rice",
  stage: "vegetative",
  state: "*",
  district: "*",
  question: "irrigation",
  matchScore: 95,
  source: "Rice + Vegetative Growth + Irrigation Management",
  language: "hi",

  sections: {
    whatToDo: [
      "सक्रिय शाकीय वृद्धि के दौरान पर्याप्त मिट्टी की नमी बनाए रखें, लेकिन खेत को लगातार जलभराव की स्थिति में न रखें।",
      "निश्चित दैनिक समय-सारणी के बजाय फसल अवस्था और खेत की वास्तविक स्थिति देखकर सिंचाई करें।",
      "हाल में पर्याप्त वर्षा हुई हो तो तुरंत अतिरिक्त सिंचाई न करें।",
      "खेत का समतलीकरण अच्छा रखें ताकि पानी समान रूप से वितरित हो।",
      "अनावश्यक सिंचाई से बचने पर जड़ क्षेत्र में वायु संचार बेहतर रहता है और लागत कम होती है।"
    ],

    whenToDo:
      "मिट्टी की नमी नियमित रूप से जांचें और फसल में जल तनाव आने से पहले वर्षा तथा मिट्टी के प्रकार को ध्यान में रखकर सिंचाई करें।",

    monitor: [
      "पत्तियों का मुड़ना या मुरझाना।",
      "फसल की असमान वृद्धि।",
      "खेत में पानी की गहराई और कितने समय तक पानी रुका है।",
      "बारिश के बाद जल निकासी।",
      "नई पत्तियों का रंग और फसल की वृद्धि।"
    ],

    fertilizer: [
      "धान में नाइट्रोजन प्रबंधन स्थानीय अनुशंसा, मिट्टी की उर्वरता और फसल अवधि के आधार पर होना चाहिए।",
      "TNAU में धान के लिए फसल अवधि और उत्पादन स्थिति के अनुसार अलग-अलग N:P2O5:K2O कार्यक्रम दिए गए हैं।",
      "पूरी नाइट्रोजन मात्रा एक साथ देने के बजाय फसल अवस्था के अनुसार विभाजित करना बेहतर है।",
      "सिर्फ फसल का रंग गहरा दिखने पर अतिरिक्त यूरिया न दें; अधिक नाइट्रोजन से गिरने और कीट-रोग का जोखिम बढ़ सकता है।",
      "जहां संभव हो मिट्टी परीक्षण या STCR/SSNM अनुशंसा का उपयोग करें।"
    ],

    irrigation: [
      "मिट्टी की नमी और फसल की आवश्यकता देखकर सिंचाई करें।",
      "लंबे समय तक जलभराव से बचें।",
      "भारी वर्षा के बाद दोबारा सिंचाई करने से पहले खेत की स्थिति जांचें।"
    ],

    pestCare: [
      "रोकथाम के नाम पर अनावश्यक छिड़काव करने के बजाय नियमित खेत निरीक्षण करें।",
      "पत्ती क्षति, तने के लक्षण और कीट संख्या देखकर ही उपाय चुनें।"
    ],

    soilCare: [
      "खेत का समतलीकरण और जल निकासी अच्छी रखें।",
      "बहुत गीली मिट्टी में अनावश्यक जुताई से बचें।"
    ],

    weatherCare: [
      "पर्याप्त वर्षा होने पर सिंचाई कम करें।",
      "भारी बारिश के बाद जल निकासी और पानी रुकने की अवधि जांचें।"
    ],

    caution:
      "सिंचाई और उर्वरक की आवश्यकता किस्म, मिट्टी, फसल अवधि, वर्षा और सिंचाई प्रणाली के अनुसार बदलती है। एक ही मात्रा को हर खेत के लिए सार्वभौमिक न मानें।"
  }
},


/* =======================================================
   2. RICE — VEGETATIVE — FERTILIZER
======================================================= */

{
  id: "rice_vegetative_fertilizer",
  crop: "rice",
  stage: "vegetative",
  state: "*",
  district: "*",
  question: "fertilizer",
  matchScore: 98,
  source: "Rice + Vegetative Growth + Nutrient Management",
  language: "en",

  sections: {
    whatToDo: [
      "Use a soil-test-based nutrient plan whenever possible.",
      "For rice, nitrogen should be managed in splits because crop demand increases as the crop develops.",
      "Apply phosphorus and potassium according to the local recommendation and soil status.",
      "Do not repeatedly apply urea without checking crop colour, growth and previous fertilizer applications.",
      "Keep fertilizer away from direct water flow so nutrients are not lost from the field."
    ],

    whenToDo:
      "Apply fertilizer according to crop stage, local rice recommendation, soil test and the amount of nutrient already supplied.",

    monitor: [
      "Leaf colour and crop vigour.",
      "Tillering.",
      "Uneven plant growth.",
      "Signs of nitrogen, phosphorus or potassium deficiency.",
      "Lodging risk from excessive vegetative growth."
    ],

    fertilizer: [
      "TNAU lists crop-specific rice fertilizer examples rather than one universal dose; medium/long-duration wet-season rice is listed at 150:50:50 kg N:P2O5:K2O/ha in one recommendation, while other crop-duration systems have different rates.",
      "Use the nutrient recommendation as N, P2O5 and K2O, not as kilograms of urea, DAP and MOP.",
      "For example, 46% N urea contains approximately 0.46 kg N per kg product; the actual product quantity must therefore be calculated from the recommended N requirement.",
      "Phosphorus and potassium requirements should be adjusted according to soil test results and local recommendation.",
      "Avoid excessive nitrogen because lush growth can increase lodging and some pest and disease problems."
    ],

    irrigation: [
      "Maintain adequate moisture for nutrient uptake.",
      "Avoid applying fertilizer immediately before heavy rainfall when nutrient loss is likely."
    ],

    pestCare: [
      "Inspect the crop before using insecticides.",
      "Excessive nitrogen can create a dense canopy that may favour some pest and disease problems."
    ],

    soilCare: [
      "Maintain good soil structure and field levelling.",
      "Use organic matter as recommended for the soil."
    ],

    weatherCare: [
      "Reassess fertilizer timing when heavy rainfall is forecast.",
      "Avoid unnecessary fertilizer application when the field is waterlogged."
    ],

    caution:
      "The 150:50:50 example is a source-specific rice recommendation, not a universal dose for every rice variety or region. Always follow the applicable local recommendation."
  }
},

{
  id: "rice_vegetative_fertilizer_mr",
  crop: "rice",
  stage: "vegetative",
  state: "*",
  district: "*",
  question: "fertilizer",
  matchScore: 98,
  source: "Rice + Vegetative Growth + Nutrient Management",
  language: "mr",

  sections: {
    whatToDo: [
      "शक्य असल्यास माती परीक्षणावर आधारित खत व्यवस्थापन करा.",
      "भातामध्ये पिकाची वाढ होत असताना नत्राची गरज बदलत असल्याने नत्र विभागून देणे योग्य आहे.",
      "स्फुरद आणि पालाशाची मात्रा स्थानिक शिफारस आणि मातीच्या स्थितीनुसार ठरवा.",
      "आधी दिलेल्या खताची नोंद न करता वारंवार युरिया देऊ नका.",
      "खत थेट वाहत्या पाण्यात जाणार नाही याची काळजी घ्या."
    ],

    whenToDo:
      "पिकाची अवस्था, स्थानिक भात खत शिफारस, माती परीक्षण आणि आधी दिलेली अन्नद्रव्ये यांचा विचार करून खत द्या.",

    monitor: [
      "पानांचा रंग आणि पिकाचा जोम.",
      "फुटव्यांची संख्या.",
      "पिकाची असमान वाढ.",
      "नत्र, स्फुरद किंवा पालाशाच्या कमतरतेची लक्षणे.",
      "अति शाकीय वाढीमुळे लोळण्याचा धोका."
    ],

    fertilizer: [
      "TNAU मध्ये भातासाठी एकच सार्वत्रिक मात्रा न देता पिकाचा कालावधी आणि परिस्थितीनुसार वेगवेगळ्या खत योजनांचा उल्लेख आहे; एका शिफारसीत मध्यम/दीर्घ कालावधीच्या ओल्या हंगामातील भातासाठी 150:50:50 किलो N:P2O5:K2O/हेक्टर दिले आहे.",
      "ही मात्रा अन्नद्रव्यांची आहे; ती थेट युरिया, DAP आणि MOP यांच्या किलोमध्ये समजू नका.",
      "उदाहरणार्थ 46% नत्र असलेल्या युरियाच्या 1 किलोमध्ये सुमारे 0.46 किलो नत्र असते; त्यामुळे उत्पादनाची मात्रा अन्नद्रव्यांच्या गरजेनुसार गणना करावी.",
      "स्फुरद आणि पालाश माती परीक्षण व स्थानिक शिफारशीनुसार समायोजित करा.",
      "अति नत्रामुळे पिकाची खूप दाट वाढ होऊन लोळणे तसेच काही कीड-रोगांचा धोका वाढू शकतो."
    ],

    irrigation: [
      "अन्नद्रव्य शोषणासाठी योग्य मातीतील ओलावा राखा.",
      "जोरदार पाऊस अपेक्षित असल्यास त्याच्या अगोदर अनावश्यक खत देऊ नका."
    ],

    pestCare: [
      "कीटकनाशक वापरण्यापूर्वी पिकाची पाहणी करा.",
      "अति नत्रामुळे दाट पर्णसंभार तयार होऊन काही कीड-रोगांच्या समस्या वाढू शकतात."
    ],

    soilCare: [
      "मातीची रचना आणि शेताची समतलता चांगली ठेवा.",
      "मातीच्या गरजेनुसार सेंद्रिय पदार्थ वापरा."
    ],

    weatherCare: [
      "जोरदार पावसाचा अंदाज असल्यास खत देण्याची वेळ पुन्हा तपासा.",
      "शेतात पाणी साचले असल्यास अनावश्यक खत देणे टाळा."
    ],

    caution:
      "150:50:50 ही विशिष्ट संदर्भातील भात खत शिफारस आहे. प्रत्येक जात, प्रदेश आणि जमिनीसाठी तीच मात्रा लागू होत नाही."
  }
},

{
  id: "rice_vegetative_fertilizer_hi",
  crop: "rice",
  stage: "vegetative",
  state: "*",
  district: "*",
  question: "fertilizer",
  matchScore: 98,
  source: "Rice + Vegetative Growth + Nutrient Management",
  language: "hi",

  sections: {
    whatToDo: [
      "जहां संभव हो मिट्टी परीक्षण के आधार पर उर्वरक प्रबंधन करें।",
      "धान में फसल बढ़ने के साथ नाइट्रोजन की मांग बदलती है, इसलिए नाइट्रोजन को विभाजित मात्रा में देना उचित है।",
      "फास्फोरस और पोटाश की मात्रा स्थानीय अनुशंसा और मिट्टी की स्थिति के अनुसार तय करें।",
      "पहले दिए गए उर्वरक की जानकारी के बिना बार-बार यूरिया न डालें।",
      "उर्वरक सीधे बहते पानी में जाने से बचाएं।"
    ],

    whenToDo:
      "फसल अवस्था, स्थानीय धान अनुशंसा, मिट्टी परीक्षण और पहले दिए गए पोषक तत्वों को ध्यान में रखकर उर्वरक दें।",

    monitor: [
      "पत्तियों का रंग और फसल की ताकत।",
      "टिलर/फुटाव की संख्या।",
      "फसल की असमान वृद्धि।",
      "नाइट्रोजन, फास्फोरस या पोटाश की कमी के लक्षण।",
      "अत्यधिक शाकीय वृद्धि से गिरने का जोखिम।"
    ],

    fertilizer: [
      "TNAU में धान के लिए एक सार्वभौमिक मात्रा के बजाय अवधि और उत्पादन स्थिति के अनुसार अलग-अलग कार्यक्रम दिए गए हैं; एक अनुशंसा में मध्यम/लंबी अवधि के गीले मौसम के धान के लिए 150:50:50 किग्रा N:P2O5:K2O/हेक्टेयर दिया गया है।",
      "यह पोषक तत्वों की मात्रा है, इसे सीधे यूरिया, DAP और MOP के किलो के बराबर न मानें।",
      "उदाहरण के लिए 46% नाइट्रोजन वाली यूरिया में 1 किलो उत्पाद से लगभग 0.46 किलो N मिलता है; इसलिए उत्पाद मात्रा पोषक आवश्यकता से गणना की जानी चाहिए।",
      "फास्फोरस और पोटाश को मिट्टी परीक्षण और स्थानीय अनुशंसा के अनुसार समायोजित करें।",
      "अधिक नाइट्रोजन से बहुत घनी वृद्धि, गिरने और कुछ कीट-रोग समस्याओं का जोखिम बढ़ सकता है।"
    ],

    irrigation: [
      "पोषक तत्वों के अवशोषण के लिए उचित मिट्टी की नमी बनाए रखें।",
      "भारी बारिश की संभावना होने पर उससे ठीक पहले अनावश्यक उर्वरक न दें।"
    ],

    pestCare: [
      "कीटनाशक प्रयोग से पहले फसल का निरीक्षण करें।",
      "अधिक नाइट्रोजन से घना छत्र बन सकता है जिससे कुछ कीट और रोग बढ़ सकते हैं।"
    ],

    soilCare: [
      "मिट्टी की संरचना और खेत का समतलीकरण अच्छा रखें।",
      "मिट्टी की आवश्यकता के अनुसार जैविक पदार्थ का उपयोग करें।"
    ],

    weatherCare: [
      "भारी बारिश की संभावना होने पर उर्वरक देने का समय फिर से जांचें।",
      "खेत में पानी भरा होने पर अनावश्यक उर्वरक न दें।"
    ],

    caution:
      "150:50:50 एक विशिष्ट धान अनुशंसा का उदाहरण है। हर किस्म, क्षेत्र और मिट्टी में यही मात्रा लागू नहीं होती।"
  }
},


/* =======================================================
   3. MAIZE — VEGETATIVE — FERTILIZER
======================================================= */

{
  id: "maize_vegetative_fertilizer",
  crop: "maize",
  stage: "vegetative",
  state: "*",
  district: "*",
  question: "fertilizer",
  matchScore: 98,
  source: "ICAR Kharif Agro-Advisory 2025 + Maize Nutrient Management",
  language: "en",

  sections: {
    whatToDo: [
      "Match fertilizer management with whether the maize is hybrid or local, rainfed or irrigated, and with the soil test.",
      "Apply phosphorus and potassium according to the applicable recommendation and split nitrogen during active growth.",
      "Do not apply all nitrogen at one time.",
      "Where zinc deficiency is confirmed or locally recommended, use the appropriate zinc sulphate source and rate.",
      "Place fertilizer where roots can access it and avoid nutrient loss through runoff."
    ],

    whenToDo:
      "Apply basal nutrients at sowing and nitrogen top dressings according to the crop stage and applicable local recommendation.",

    monitor: [
      "Leaf colour.",
      "Plant height and uniformity.",
      "Number and strength of leaves.",
      "Zinc deficiency symptoms.",
      "Root-zone moisture."
    ],

    fertilizer: [
      "ICAR's Kharif Agro-Advisory 2025 gives maize examples of 120:60:40 kg NPK/ha for hybrids in high-rainfall areas and 90:45:30 kg NPK/ha in low-rainfall areas.",
      "For local varieties, the same advisory gives 80:40:30 and 60:30:20 kg NPK/ha for high- and low-rainfall situations respectively.",
      "It recommends full phosphorus and potassium at sowing and two split nitrogen applications at first earthing-up and about one month later.",
      "For zinc deficiency, the advisory gives 25 kg zinc sulphate heptahydrate (21%) or 16.25 kg zinc sulphate monohydrate (33%) per hectare at sowing.",
      "Do not combine multiple fertilizer schedules; select the one matching the crop and production system."
    ],

    irrigation: [
      "Maintain adequate moisture during rapid vegetative growth.",
      "Avoid waterlogging because maize is sensitive to poorly drained root zones."
    ],

    pestCare: [
      "Scout the whorl and young leaves for insect damage.",
      "Use crop protection only after identifying the pest and checking the severity."
    ],

    soilCare: [
      "Maintain good drainage.",
      "Avoid severe compaction around the root zone."
    ],

    weatherCare: [
      "After heavy rainfall, check for nutrient loss and waterlogging.",
      "During dry spells, protect the crop from moisture stress at critical stages."
    ],

    caution:
      "ICAR rates differ by maize type and rainfall situation. They should not be treated as one universal Maharashtra dose without matching the production system and local recommendation."
  }
},

{
  id: "maize_vegetative_fertilizer_mr",
  crop: "maize",
  stage: "vegetative",
  state: "*",
  district: "*",
  question: "fertilizer",
  matchScore: 98,
  source: "ICAR Kharif Agro-Advisory 2025 + Maize Nutrient Management",
  language: "mr",

  sections: {
    whatToDo: [
      "मका संकरित की स्थानिक जात, कोरडवाहू की सिंचित आणि मातीची स्थिती यानुसार खत व्यवस्थापन ठरवा.",
      "लागू शिफारसीनुसार स्फुरद व पालाश द्या आणि वाढीच्या काळात नत्र विभागून द्या.",
      "संपूर्ण नत्र एकाच वेळी देऊ नका.",
      "झिंकची कमतरता निश्चित झाल्यास किंवा स्थानिक शिफारस असल्यास योग्य झिंक सल्फेट वापरा.",
      "खत मुळांना उपलब्ध होईल अशा ठिकाणी द्या आणि वाहून जाण्यापासून संरक्षण करा."
    ],

    whenToDo:
      "पेरणीवेळी बेसल खत द्या आणि पिकाच्या अवस्थेनुसार स्थानिक शिफारसीप्रमाणे नत्राची वरखत मात्रा विभागून द्या.",

    monitor: [
      "पानांचा रंग.",
      "झाडांची उंची आणि एकसमान वाढ.",
      "पानांची संख्या आणि मजबुती.",
      "झिंक कमतरतेची लक्षणे.",
      "मुळांच्या क्षेत्रातील ओलावा."
    ],

    fertilizer: [
      "ICAR च्या 2025 खरीप सल्ल्यात संकरित मक्यासाठी जास्त पावसाच्या क्षेत्रात 120:60:40 किलो NPK/हेक्टर आणि कमी पावसाच्या क्षेत्रात 90:45:30 किलो NPK/हेक्टर अशी उदाहरणे आहेत.",
      "स्थानिक मक्यासाठी अनुक्रमे 80:40:30 आणि 60:30:20 किलो NPK/हेक्टर अशी उदाहरणे दिली आहेत.",
      "संपूर्ण स्फुरद व पालाश पेरणीवेळी आणि नत्राची दोन विभागलेली मात्रा पहिली भर देताना व सुमारे एक महिन्यानंतर देण्याची शिफारस आहे.",
      "झिंक कमतरतेसाठी 25 किलो झिंक सल्फेट हेप्टाहायड्रेट 21% किंवा 16.25 किलो झिंक सल्फेट मोनोहायड्रेट 33% प्रति हेक्टर पेरणीवेळी देण्याचे उदाहरण आहे.",
      "वेगवेगळ्या खत योजनांची बेरीज करू नका; पिकाच्या उत्पादन पद्धतीला लागू असलेली एकच शिफारस निवडा."
    ],

    irrigation: [
      "जलद शाकीय वाढीच्या काळात योग्य ओलावा राखा.",
      "मका पाणथळ स्थितीला संवेदनशील असल्याने मुळांच्या क्षेत्रात पाणी साचू देऊ नका."
    ],

    pestCare: [
      "पानांच्या मध्यभागात आणि नवीन पानांवर किडीची लक्षणे तपासा.",
      "कीड ओळखून आणि प्रादुर्भावाची तीव्रता तपासूनच पीक संरक्षण उपाय करा."
    ],

    soilCare: [
      "चांगला निचरा ठेवा.",
      "मुळांच्या क्षेत्रातील माती जास्त घट्ट होऊ देऊ नका."
    ],

    weatherCare: [
      "जोरदार पावसानंतर अन्नद्रव्य वाहून जाणे आणि पाणी साचणे तपासा.",
      "कोरड्या कालावधीत महत्त्वाच्या अवस्थांमध्ये पाण्याचा ताण टाळा."
    ],

    caution:
      "ICAR मधील मात्रा मक्याच्या प्रकार आणि पावसाच्या परिस्थितीनुसार बदलतात. स्थानिक शिफारस न तपासता एकच मात्रा महाराष्ट्रातील सर्व शेतांसाठी लागू करू नका."
  }
},

{
  id: "maize_vegetative_fertilizer_hi",
  crop: "maize",
  stage: "vegetative",
  state: "*",
  district: "*",
  question: "fertilizer",
  matchScore: 98,
  source: "ICAR Kharif Agro-Advisory 2025 + Maize Nutrient Management",
  language: "hi",

  sections: {
    whatToDo: [
      "मक्का हाइब्रिड या स्थानीय, वर्षा आधारित या सिंचित और मिट्टी की स्थिति के अनुसार उर्वरक प्रबंधन तय करें।",
      "लागू अनुशंसा के अनुसार फास्फोरस और पोटाश दें तथा सक्रिय वृद्धि के दौरान नाइट्रोजन को विभाजित करें।",
      "पूरी नाइट्रोजन एक साथ न दें।",
      "जहां जिंक की कमी प्रमाणित हो या स्थानीय अनुशंसा हो, वहां उपयुक्त जिंक सल्फेट स्रोत का उपयोग करें।",
      "उर्वरक को जड़ क्षेत्र में उपलब्ध रखें और बहाव से नुकसान रोकें।"
    ],

    whenToDo:
      "बुवाई के समय बेसल पोषक तत्व दें और फसल अवस्था के अनुसार स्थानीय अनुशंसा में नाइट्रोजन की टॉप ड्रेसिंग करें।",

    monitor: [
      "पत्तियों का रंग।",
      "पौधों की ऊंचाई और समान वृद्धि।",
      "पत्तियों की संख्या और मजबूती।",
      "जिंक की कमी के लक्षण।",
      "जड़ क्षेत्र की नमी।"
    ],

    fertilizer: [
      "ICAR की 2025 खरीफ सलाह में हाइब्रिड मक्का के लिए अधिक वर्षा क्षेत्रों में 120:60:40 किग्रा NPK/हेक्टेयर और कम वर्षा क्षेत्रों में 90:45:30 किग्रा NPK/हेक्टेयर के उदाहरण दिए गए हैं।",
      "स्थानीय किस्मों के लिए क्रमशः 80:40:30 और 60:30:20 किग्रा NPK/हेक्टेयर के उदाहरण दिए गए हैं।",
      "पूरा फास्फोरस और पोटाश बुवाई पर तथा नाइट्रोजन को पहली मिट्टी चढ़ाने और लगभग एक महीने बाद दो हिस्सों में देने की सलाह है।",
      "जिंक की कमी में 25 किग्रा जिंक सल्फेट हेप्टाहाइड्रेट 21% या 16.25 किग्रा जिंक सल्फेट मोनोहाइड्रेट 33% प्रति हेक्टेयर बुवाई के समय का उदाहरण दिया गया है।",
      "अलग-अलग उर्वरक कार्यक्रमों को जोड़कर मात्रा न बढ़ाएं; उत्पादन प्रणाली के अनुसार एक कार्यक्रम चुनें।"
    ],

    irrigation: [
      "तेज शाकीय वृद्धि के दौरान पर्याप्त नमी रखें।",
      "मक्का जलभराव के प्रति संवेदनशील है, इसलिए जड़ क्षेत्र में पानी न रुकने दें।"
    ],

    pestCare: [
      "पत्ती की मध्य नस और नई पत्तियों में कीट क्षति देखें।",
      "कीट की पहचान और प्रकोप की गंभीरता जांचकर ही उपचार चुनें।"
    ],

    soilCare: [
      "अच्छी जल निकासी बनाए रखें।",
      "जड़ क्षेत्र की मिट्टी को अत्यधिक सख्त न होने दें।"
    ],

    weatherCare: [
      "भारी बारिश के बाद पोषक तत्वों के बहाव और जलभराव की जांच करें।",
      "सूखे समय में महत्वपूर्ण अवस्थाओं पर नमी तनाव से बचाएं।"
    ],

    caution:
      "ICAR की मात्रा मक्का के प्रकार और वर्षा स्थिति के अनुसार बदलती है। स्थानीय अनुशंसा के बिना एक ही मात्रा को महाराष्ट्र के हर खेत में लागू न करें।"
  }
},


/* =======================================================
   4. MAIZE — VEGETATIVE — IRRIGATION
======================================================= */

{
  id: "maize_vegetative_irrigation",
  crop: "maize",
  stage: "vegetative",
  state: "*",
  district: "*",
  question: "irrigation",
  matchScore: 95,
  source: "Maize + Vegetative Growth + Irrigation Management",
  language: "en",

  sections: {
    whatToDo: [
      "Maintain uniform root-zone moisture during active vegetative growth.",
      "Check soil moisture before each irrigation rather than using an automatic fixed interval.",
      "Ensure drainage because maize roots are sensitive to prolonged waterlogging.",
      "Give priority to irrigation during moisture-sensitive growth periods.",
      "After rainfall, reassess the field before irrigating."
    ],

    whenToDo:
      "Irrigate when the root zone begins to dry and the crop shows increasing moisture demand, while accounting for soil type and rainfall.",

    monitor: [
      "Leaf rolling during hot periods.",
      "Wilting during midday and recovery pattern.",
      "Soil moisture at root depth.",
      "Water stagnation.",
      "Uneven crop growth."
    ],

    fertilizer: [
      "Use the applicable maize NPK recommendation for hybrid/local and rainfed/irrigated conditions.",
      "ICAR's 2025 advisory separates fertilizer recommendations according to rainfall and variety type.",
      "Split nitrogen application is preferable to applying the full nitrogen requirement at once.",
      "Zinc should be applied only according to confirmed/local deficiency recommendations.",
      "Do not increase fertilizer simply because irrigation frequency is increased."
    ],

    irrigation: [
      "Avoid both severe moisture stress and prolonged waterlogging.",
      "Use efficient irrigation methods where available.",
      "Inspect drainage channels after heavy rainfall."
    ],

    pestCare: [
      "Moisture stress can weaken plants, so inspect stressed areas more frequently.",
      "Identify pests before applying insecticides."
    ],

    soilCare: [
      "Maintain good drainage and avoid compaction.",
      "Use organic matter according to soil condition."
    ],

    weatherCare: [
      "During hot dry periods, check soil moisture more frequently.",
      "After heavy rain, postpone irrigation until the field has drained sufficiently."
    ],

    caution:
      "There is no single irrigation interval suitable for every maize field. Soil texture, rainfall, irrigation method and crop stage must be considered."
  }
},

{
  id: "maize_vegetative_irrigation_mr",
  crop: "maize",
  stage: "vegetative",
  state: "*",
  district: "*",
  question: "irrigation",
  matchScore: 95,
  source: "Maize + Vegetative Growth + Irrigation Management",
  language: "mr",

  sections: {
    whatToDo: [
      "शाकीय वाढीच्या काळात मुळांच्या क्षेत्रात एकसमान ओलावा राखा.",
      "ठराविक दिवसांचे वेळापत्रक न वापरता प्रत्येक सिंचनापूर्वी मातीतील ओलावा तपासा.",
      "मका पाणथळ स्थितीला संवेदनशील असल्याने निचरा चांगला ठेवा.",
      "पाण्याची गरज जास्त असलेल्या वाढीच्या अवस्थांना सिंचनात प्राधान्य द्या.",
      "पाऊस झाल्यानंतर लगेच सिंचन न करता शेताची स्थिती तपासा."
    ],

    whenToDo:
      "मुळांच्या क्षेत्रातील माती कोरडी होऊ लागल्यावर, जमिनीचा प्रकार आणि पाऊस लक्षात घेऊन सिंचन करा.",

    monitor: [
      "उष्ण काळात पानांचे गुंडाळणे.",
      "दुपारचे कोमेजणे आणि संध्याकाळी पिकाची सुधारणा.",
      "मुळांच्या खोलीतील मातीचा ओलावा.",
      "शेतात पाणी साचणे.",
      "पिकाची असमान वाढ."
    ],

    fertilizer: [
      "संकरित/स्थानिक आणि कोरडवाहू/सिंचित परिस्थितीनुसार लागू असलेली मका खत शिफारस वापरा.",
      "ICAR च्या 2025 सल्ल्यात जात आणि पावसाच्या परिस्थितीनुसार वेगवेगळ्या खत मात्रा दिल्या आहेत.",
      "संपूर्ण नत्र एकाच वेळी देण्याऐवजी विभागून देणे योग्य आहे.",
      "झिंकची मात्रा स्थानिक शिफारस किंवा कमतरता तपासल्यानंतर ठरवा.",
      "सिंचन वाढले म्हणून खताची मात्रा आपोआप वाढवू नका."
    ],

    irrigation: [
      "पाण्याचा तीव्र ताण आणि दीर्घकाळ पाणी साचणे दोन्ही टाळा.",
      "शक्य असल्यास कार्यक्षम सिंचन पद्धती वापरा.",
      "जोरदार पावसानंतर निचरा वाहिन्या तपासा."
    ],

    pestCare: [
      "पाण्याच्या ताणाखालील भागांची अधिक वारंवार पाहणी करा.",
      "कीड ओळखल्यानंतरच कीटकनाशक वापरा."
    ],

    soilCare: [
      "चांगला निचरा ठेवा आणि माती घट्ट होऊ देऊ नका.",
      "मातीच्या स्थितीनुसार सेंद्रिय पदार्थ वापरा."
    ],

    weatherCare: [
      "उष्ण व कोरड्या हवामानात मातीतील ओलावा वारंवार तपासा.",
      "जोरदार पावसानंतर शेताचा निचरा झाल्याशिवाय सिंचन पुढे ढकला."
    ],

    caution:
      "मक्यासाठी प्रत्येक शेतात समान सिंचन अंतर लागू होत नाही. माती, पाऊस, सिंचन पद्धत आणि पिकाची अवस्था लक्षात घ्या."
  }
},

{
  id: "maize_vegetative_irrigation_hi",
  crop: "maize",
  stage: "vegetative",
  state: "*",
  district: "*",
  question: "irrigation",
  matchScore: 95,
  source: "Maize + Vegetative Growth + Irrigation Management",
  language: "hi",

  sections: {
    whatToDo: [
      "शाकीय वृद्धि के दौरान जड़ क्षेत्र में समान नमी बनाए रखें।",
      "निश्चित दिनों के अंतराल के बजाय हर सिंचाई से पहले मिट्टी की नमी जांचें।",
      "मक्का जलभराव के प्रति संवेदनशील है, इसलिए अच्छी जल निकासी रखें।",
      "नमी की अधिक मांग वाली अवस्थाओं में सिंचाई को प्राथमिकता दें।",
      "बारिश के बाद तुरंत सिंचाई करने के बजाय खेत की स्थिति जांचें।"
    ],

    whenToDo:
      "जब जड़ क्षेत्र की मिट्टी सूखने लगे तब मिट्टी के प्रकार और वर्षा को ध्यान में रखकर सिंचाई करें।",

    monitor: [
      "गर्म समय में पत्तियों का मुड़ना।",
      "दोपहर में मुरझाना और शाम को सुधार।",
      "जड़ क्षेत्र की मिट्टी की नमी।",
      "खेत में पानी रुकना।",
      "फसल की असमान वृद्धि।"
    ],

    fertilizer: [
      "हाइब्रिड/स्थानीय और वर्षा आधारित/सिंचित स्थिति के अनुसार लागू मक्का उर्वरक अनुशंसा अपनाएं।",
      "ICAR की 2025 सलाह में किस्म और वर्षा स्थिति के अनुसार अलग-अलग उर्वरक मात्रा दी गई है।",
      "पूरी नाइट्रोजन एक साथ देने के बजाय विभाजित मात्रा में देना उचित है।",
      "जिंक की मात्रा स्थानीय अनुशंसा या कमी की पुष्टि के बाद तय करें।",
      "सिंचाई बढ़ने का मतलब अपने आप उर्वरक मात्रा बढ़ाना नहीं है।"
    ],

    irrigation: [
      "गंभीर नमी तनाव और लंबे समय तक जलभराव दोनों से बचें।",
      "जहां संभव हो कुशल सिंचाई विधि अपनाएं।",
      "भारी बारिश के बाद जल निकासी की व्यवस्था जांचें।"
    ],

    pestCare: [
      "नमी तनाव वाले क्षेत्रों की अधिक बार निगरानी करें।",
      "कीट की पहचान के बाद ही कीटनाशक का चयन करें।"
    ],

    soilCare: [
      "अच्छी जल निकासी रखें और मिट्टी को अत्यधिक सख्त न होने दें।",
      "मिट्टी की स्थिति के अनुसार जैविक पदार्थ का उपयोग करें।"
    ],

    weatherCare: [
      "गर्म और शुष्क मौसम में मिट्टी की नमी अधिक बार जांचें।",
      "भारी बारिश के बाद जल निकासी होने तक सिंचाई टालें।"
    ],

    caution:
      "मक्का में हर खेत के लिए एक समान सिंचाई अंतराल उचित नहीं है। मिट्टी, वर्षा, सिंचाई प्रणाली और फसल अवस्था को साथ में देखें।"
  }
},


/* =======================================================
   5. MAIZE — VEGETATIVE — FERTILIZER TIMING
======================================================= */

{
  id: "maize_vegetative_fertilizer_timing",
  crop: "maize",
  stage: "vegetative",
  state: "*",
  district: "*",
  question: "fertilizer_timing",
  matchScore: 97,
  source: "Maize + Vegetative Growth + Fertilizer Timing",
  language: "en",

  sections: {
    whatToDo: [
      "Use basal phosphorus and potassium at sowing when prescribed.",
      "Apply nitrogen in split top dressings so that the crop receives nitrogen when demand increases.",
      "Place top-dressed nitrogen where it can move into the root zone rather than leaving granules exposed on dry soil.",
      "Avoid fertilizer application immediately before intense rainfall.",
      "Record the date and quantity of every fertilizer application."
    ],

    whenToDo:
      "ICAR's 2025 maize advisory gives two nitrogen splits after sowing: around first earthing-up and about one month later, with exact timing adjusted to crop growth and local recommendation.",

    monitor: [
      "Crop height and leaf colour before each nitrogen application.",
      "Root-zone moisture.",
      "Recent rainfall.",
      "Previous fertilizer dose.",
      "Signs of nutrient deficiency."
    ],

    fertilizer: [
      "ICAR's Kharif 2025 advisory recommends full P and K at sowing for the stated maize systems and split N applications during crop growth.",
      "Hybrid maize examples include 120:60:40 kg NPK/ha in high-rainfall areas and 90:45:30 kg NPK/ha in low-rainfall areas.",
      "Local maize examples are 80:40:30 and 60:30:20 kg NPK/ha respectively.",
      "Zinc sulphate is recommended in the advisory where zinc deficiency is relevant, with the source-specific rates given for the fertilizer form.",
      "The final dose should be matched to soil test, variety, rainfall and local state recommendation."
    ],

    irrigation: [
      "Maintain adequate moisture after fertilizer application.",
      "Avoid heavy irrigation immediately after surface application if it could move nutrients away."
    ],

    pestCare: [
      "Check the crop before applying nitrogen because excessive nitrogen can produce overly lush growth."
    ],

    soilCare: [
      "Light incorporation or placement according to local practice can improve nutrient contact with soil.",
      "Avoid fertilizer accumulation in one spot."
    ],

    weatherCare: [
      "Delay application when heavy rainfall is imminent.",
      "After heavy rain, inspect for runoff and nutrient loss."
    ],

    caution:
      "Fertilizer timing should follow the locally applicable maize package of practices; the ICAR schedule is not a universal calendar for every field."
  }
},

{
  id: "maize_vegetative_fertilizer_timing_mr",
  crop: "maize",
  stage: "vegetative",
  state: "*",
  district: "*",
  question: "fertilizer_timing",
  matchScore: 97,
  source: "Maize + Vegetative Growth + Fertilizer Timing",
  language: "mr",

  sections: {
    whatToDo: [
      "शिफारस असल्यास पेरणीवेळी स्फुरद व पालाश बेसल द्या.",
      "पिकाची नत्राची गरज वाढते त्या काळात नत्र मिळण्यासाठी वरखत विभागून द्या.",
      "वरखत दिल्यानंतर नत्र मुळांच्या क्षेत्रात पोहोचेल याची काळजी घ्या.",
      "जोरदार पाऊस येण्यापूर्वी खत देणे टाळा.",
      "प्रत्येक खताची तारीख आणि मात्रा नोंदवून ठेवा."
    ],

    whenToDo:
      "ICAR च्या 2025 मका सल्ल्यात पहिली भर देताना आणि त्यानंतर सुमारे एक महिन्याने नत्र विभागून देण्याचे उदाहरण आहे; स्थानिक शिफारसीनुसार वेळ समायोजित करा.",

    monitor: [
      "प्रत्येक नत्र देण्यापूर्वी पिकाची उंची आणि पानांचा रंग.",
      "मुळांच्या क्षेत्रातील ओलावा.",
      "अलीकडील पाऊस.",
      "आधी दिलेली खत मात्रा.",
      "अन्नद्रव्य कमतरतेची लक्षणे."
    ],

    fertilizer: [
      "ICAR च्या 2025 सल्ल्यात संबंधित मका पद्धतीसाठी पेरणीवेळी संपूर्ण स्फुरद व पालाश आणि वाढीच्या काळात विभागलेले नत्र देण्याची शिफारस आहे.",
      "संकरित मक्यासाठी जास्त पावसाच्या क्षेत्रात 120:60:40 किलो NPK/हेक्टर आणि कमी पावसात 90:45:30 किलो NPK/हेक्टरची उदाहरणे आहेत.",
      "स्थानिक जातींसाठी अनुक्रमे 80:40:30 आणि 60:30:20 किलो NPK/हेक्टर अशी उदाहरणे आहेत.",
      "झिंक कमतरता असल्यास झिंक सल्फेटचा स्रोत-विशिष्ट वापर करण्याची माहिती आहे.",
      "अंतिम मात्रा माती परीक्षण, जात, पाऊस आणि स्थानिक राज्य शिफारसीशी जुळवा."
    ],

    irrigation: [
      "खत दिल्यानंतर मुळांच्या क्षेत्रात योग्य ओलावा ठेवा.",
      "पृष्ठभागावर खत दिल्यानंतर लगेच अतिसिंचन करून अन्नद्रव्य वाहून जाऊ देऊ नका."
    ],

    pestCare: [
      "नत्र देण्यापूर्वी पिकाची पाहणी करा; अति नत्रामुळे खूप दाट वाढ होऊ शकते."
    ],

    soilCare: [
      "स्थानिक पद्धतीनुसार खत मातीशी योग्य संपर्कात येईल याची काळजी घ्या.",
      "खत एका ठिकाणी जास्त प्रमाणात जमा होऊ देऊ नका."
    ],

    weatherCare: [
      "जोरदार पावसाचा अंदाज असल्यास खत देणे पुढे ढकला.",
      "जोरदार पावसानंतर खत वाहून गेले आहे का ते तपासा."
    ],

    caution:
      "खत देण्याची वेळ स्थानिक मका लागवड शिफारसीनुसार ठरवा; ICAR मधील वेळापत्रक प्रत्येक शेतासाठी समान कॅलेंडर नाही."
  }
},

{
  id: "maize_vegetative_fertilizer_timing_hi",
  crop: "maize",
  stage: "vegetative",
  state: "*",
  district: "*",
  question: "fertilizer_timing",
  matchScore: 97,
  source: "Maize + Vegetative Growth + Fertilizer Timing",
  language: "hi",

  sections: {
    whatToDo: [
      "जहां अनुशंसित हो वहां बुवाई के समय फास्फोरस और पोटाश बेसल दें।",
      "नाइट्रोजन की मांग बढ़ने पर उसे टॉप ड्रेसिंग में विभाजित करें।",
      "टॉप ड्रेसिंग के बाद नाइट्रोजन जड़ क्षेत्र तक पहुंचे यह सुनिश्चित करें।",
      "भारी वर्षा से ठीक पहले उर्वरक न डालें।",
      "हर उर्वरक की तारीख और मात्रा दर्ज करें।"
    ],

    whenToDo:
      "ICAR की 2025 मक्का सलाह में पहली मिट्टी चढ़ाने के समय और लगभग एक महीने बाद नाइट्रोजन की दो विभाजित मात्रा का उदाहरण है; स्थानीय अनुशंसा के अनुसार समय बदलें।",

    monitor: [
      "हर नाइट्रोजन आवेदन से पहले पौधे की ऊंचाई और पत्ती का रंग।",
      "जड़ क्षेत्र की नमी।",
      "हाल की बारिश।",
      "पहले दी गई उर्वरक मात्रा।",
      "पोषक तत्वों की कमी के लक्षण।"
    ],

    fertilizer: [
      "ICAR की 2025 सलाह में संबंधित मक्का प्रणाली में बुवाई के समय पूरा फास्फोरस और पोटाश तथा वृद्धि के दौरान विभाजित नाइट्रोजन देने का उदाहरण है।",
      "हाइब्रिड मक्का के लिए अधिक वर्षा में 120:60:40 किग्रा NPK/हेक्टेयर और कम वर्षा में 90:45:30 किग्रा NPK/हेक्टेयर के उदाहरण हैं।",
      "स्थानीय किस्मों के लिए क्रमशः 80:40:30 और 60:30:20 किग्रा NPK/हेक्टेयर दिए गए हैं।",
      "जिंक की कमी होने पर जिंक सल्फेट का स्रोत-विशिष्ट उपयोग किया जा सकता है।",
      "अंतिम मात्रा मिट्टी परीक्षण, किस्म, वर्षा और स्थानीय राज्य अनुशंसा से मिलाएं।"
    ],

    irrigation: [
      "उर्वरक देने के बाद जड़ क्षेत्र में उचित नमी रखें।",
      "सतह पर उर्वरक देने के तुरंत बाद अत्यधिक सिंचाई से पोषक तत्वों के बहाव से बचें।"
    ],

    pestCare: [
      "नाइट्रोजन देने से पहले फसल की जांच करें; अधिक नाइट्रोजन से अत्यधिक घनी वृद्धि हो सकती है।"
    ],

    soilCare: [
      "स्थानीय विधि के अनुसार उर्वरक का मिट्टी से उचित संपर्क सुनिश्चित करें।",
      "उर्वरक को एक स्थान पर अधिक मात्रा में जमा न होने दें।"
    ],

    weatherCare: [
      "भारी बारिश की संभावना हो तो उर्वरक देने का समय टालें।",
      "भारी बारिश के बाद पोषक तत्व बहने की संभावना जांचें।"
    ],

    caution:
      "उर्वरक का समय स्थानीय मक्का पैकेज ऑफ प्रैक्टिस के अनुसार तय करें; ICAR का कार्यक्रम हर खेत के लिए समान कैलेंडर नहीं है।"
  }
},


/* =======================================================
   6. CHILLI — FLOWERING — FLOWERING CARE
======================================================= */

{
  id: "chilli_flowering_flowering_care",
  crop: "chilli",
  stage: "flowering",
  state: "*",
  district: "*",
  question: "flowering_care",
  matchScore: 96,
  source: "Chilli + Flowering + Flower Retention Management",
  language: "en",

  sections: {
    whatToDo: [
      "Maintain uniform soil moisture during flowering because both severe moisture stress and waterlogging can affect flower retention.",
      "Avoid excessive nitrogen that encourages vegetative growth at the expense of reproductive growth.",
      "Maintain adequate potassium according to the local nutrient recommendation.",
      "Scout flowers and young shoots regularly for thrips, mites and other pests.",
      "Avoid unnecessary pesticide mixtures during flowering."
    ],

    whenToDo:
      "Inspect the crop at short intervals during flowering and make irrigation, nutrient and pest-management decisions according to field observations.",

    monitor: [
      "Flower number and flower retention.",
      "Flower shedding.",
      "Thrips or mite damage.",
      "Leaf curling or bronzing.",
      "Soil moisture.",
      "New shoot growth."
    ],

    fertilizer: [
      "An ICAR farmer-field demonstration for chilli used 120:50:50 kg NPK/ha with 5 t FYM/ha.",
      "The demonstration applied one-third of nitrogen with full phosphorus and potassium as basal fertilizer and the remaining nitrogen in two equal splits at 50 and 75 days after transplanting.",
      "This is a source-specific demonstration schedule, not a universal dose for every chilli crop.",
      "Avoid adding extra urea during flowering without checking crop vigour and the existing nutrient program.",
      "Use soil-test and local horticulture recommendations to modify NPK."
    ],

    irrigation: [
      "Maintain relatively stable moisture during flowering.",
      "Avoid long dry periods followed by heavy irrigation.",
      "Do not keep the root zone continuously saturated."
    ],

    pestCare: [
      "Inspect flowers and young leaves for thrips and mite damage.",
      "Confirm the pest before selecting a pesticide.",
      "Prefer integrated pest management and label-approved products."
    ],

    soilCare: [
      "Maintain drainage.",
      "Mulching can help reduce rapid moisture fluctuations where appropriate."
    ],

    weatherCare: [
      "During hot dry weather monitor flower drop and moisture stress more frequently.",
      "After heavy rainfall check drainage before irrigation."
    ],

    caution:
      "Flower drop can have multiple causes including moisture stress, excessive nitrogen, temperature stress, poor pollination and pests. Do not assume fertilizer deficiency without field diagnosis."
  }
},

{
  id: "chilli_flowering_flowering_care_mr",
  crop: "chilli",
  stage: "flowering",
  state: "*",
  district: "*",
  question: "flowering_care",
  matchScore: 96,
  source: "Chilli + Flowering + Flower Retention Management",
  language: "mr",

  sections: {
    whatToDo: [
      "फुलोऱ्यात मातीतील ओलावा शक्य तितका स्थिर ठेवा; तीव्र पाण्याचा ताण आणि पाणी साचणे दोन्ही फुलधारणेला बाधक ठरू शकतात.",
      "अति नत्र देऊन फक्त पर्णसंभार वाढवू नका.",
      "स्थानिक अन्नद्रव्य शिफारसीनुसार पालाशाची उपलब्धता योग्य ठेवा.",
      "फुले आणि कोवळ्या शेंड्यांवर फुलकिडे, माइट्स इत्यादींची नियमित पाहणी करा.",
      "फुलोऱ्याच्या काळात अनावश्यक मिश्र कीटकनाशक फवारणी टाळा."
    ],

    whenToDo:
      "फुलोऱ्यात नियमित पाहणी करा आणि प्रत्यक्ष शेतस्थितीनुसार सिंचन, खत व कीड व्यवस्थापनाचे निर्णय घ्या.",

    monitor: [
      "फुलांची संख्या आणि फुले टिकून राहण्याचे प्रमाण.",
      "फुले गळणे.",
      "फुलकिडे किंवा माइट्सची लक्षणे.",
      "पानांचे वाकणे किंवा कांस्य रंग येणे.",
      "मातीतील ओलावा.",
      "नवीन शेंड्यांची वाढ."
    ],

    fertilizer: [
      "ICAR च्या एका शेतकरी प्रात्यक्षिकात मिरचीसाठी 120:50:50 किलो NPK/हेक्टर + 5 टन FYM/हेक्टर वापरले गेले.",
      "त्या प्रात्यक्षिकात एक-तृतीयांश नत्र तसेच संपूर्ण स्फुरद व पालाश बेसल दिले आणि उरलेले नत्र 50 व 75 दिवसांनी दोन समान हप्त्यांत दिले.",
      "ही विशिष्ट प्रात्यक्षिकातील योजना आहे; प्रत्येक मिरची पिकासाठी सार्वत्रिक मात्रा नाही.",
      "फुलोऱ्यात पिकाचा जोम आणि आधीची खत योजना न तपासता अतिरिक्त युरिया देऊ नका.",
      "माती परीक्षण आणि स्थानिक बागायती शिफारसीनुसार NPK समायोजित करा."
    ],

    irrigation: [
      "फुलोऱ्यात तुलनेने स्थिर ओलावा ठेवा.",
      "दीर्घ कोरड्या कालावधीनंतर अचानक जास्त सिंचन टाळा.",
      "मुळांच्या क्षेत्रात सतत पाणी साचू देऊ नका."
    ],

    pestCare: [
      "फुले आणि कोवळ्या पानांवर फुलकिडे व माइट्सची पाहणी करा.",
      "कीड ओळखल्यानंतरच कीटकनाशक निवडा.",
      "एकात्मिक कीड व्यवस्थापन आणि लेबलवरील मान्यताप्राप्त उत्पादन वापरा."
    ],

    soilCare: [
      "मातीचा निचरा चांगला ठेवा.",
      "योग्य परिस्थितीत आच्छादनामुळे ओलाव्यातील अचानक बदल कमी होऊ शकतात."
    ],

    weatherCare: [
      "उष्ण व कोरड्या हवामानात फुले गळणे आणि पाण्याचा ताण अधिक वारंवार तपासा.",
      "जोरदार पावसानंतर सिंचनापूर्वी निचरा तपासा."
    ],

    caution:
      "फुले गळण्यामागे पाण्याचा ताण, अति नत्र, तापमान, परागीभवन किंवा कीड अशी अनेक कारणे असू शकतात. माती परीक्षण किंवा शेत पाहणीशिवाय खताची कमतरता गृहीत धरू नका."
  }
},

{
  id: "chilli_flowering_flowering_care_hi",
  crop: "chilli",
  stage: "flowering",
  state: "*",
  district: "*",
  question: "flowering_care",
  matchScore: 96,
  source: "Chilli + Flowering + Flower Retention Management",
  language: "hi",

  sections: {
    whatToDo: [
      "फूल आने के समय मिट्टी की नमी को यथासंभव स्थिर रखें; गंभीर नमी तनाव और जलभराव दोनों फूलों को प्रभावित कर सकते हैं।",
      "अधिक नाइट्रोजन देकर केवल पत्तियों की वृद्धि न बढ़ाएं।",
      "स्थानीय पोषण अनुशंसा के अनुसार पोटाश की पर्याप्त उपलब्धता रखें।",
      "फूलों और नई कोमल शाखाओं पर थ्रिप्स, माइट्स आदि की नियमित जांच करें।",
      "फूल आने के समय अनावश्यक कीटनाशक मिश्रण से बचें।"
    ],

    whenToDo:
      "फूल आने के दौरान नियमित खेत निरीक्षण करें और वास्तविक स्थिति के अनुसार सिंचाई, उर्वरक तथा कीट प्रबंधन करें।",

    monitor: [
      "फूलों की संख्या और फूल टिकने का प्रतिशत।",
      "फूल गिरना।",
      "थ्रिप्स या माइट्स के लक्षण।",
      "पत्तियों का मुड़ना या कांस्य रंग।",
      "मिट्टी की नमी।",
      "नई शाखाओं की वृद्धि।"
    ],

    fertilizer: [
      "ICAR के एक किसान-क्षेत्र प्रदर्शन में मिर्च के लिए 120:50:50 किग्रा NPK/हेक्टेयर + 5 टन FYM/हेक्टेयर का उपयोग किया गया।",
      "उस प्रदर्शन में एक-तिहाई नाइट्रोजन और पूरा फास्फोरस व पोटाश बेसल तथा बाकी नाइट्रोजन 50 और 75 दिन बाद दो समान किस्तों में दिया गया।",
      "यह विशिष्ट प्रदर्शन की योजना है, हर मिर्च खेत की सार्वभौमिक मात्रा नहीं।",
      "फूल आने के समय फसल की ताकत और पहले दिए गए उर्वरक को देखे बिना अतिरिक्त यूरिया न दें।",
      "मिट्टी परीक्षण और स्थानीय बागवानी अनुशंसा के अनुसार NPK समायोजित करें।"
    ],

    irrigation: [
      "फूल आने के दौरान अपेक्षाकृत स्थिर नमी रखें।",
      "लंबे सूखे के बाद अचानक बहुत अधिक सिंचाई न करें।",
      "जड़ क्षेत्र में लगातार पानी न रुकने दें।"
    ],

    pestCare: [
      "फूलों और नई पत्तियों पर थ्रिप्स और माइट्स की जांच करें।",
      "कीट की पहचान के बाद ही कीटनाशक चुनें।",
      "एकीकृत कीट प्रबंधन और लेबल-अनुमोदित उत्पादों को प्राथमिकता दें।"
    ],

    soilCare: [
      "मिट्टी की जल निकासी अच्छी रखें।",
      "उपयुक्त परिस्थितियों में मल्चिंग नमी में अचानक बदलाव कम कर सकती है।"
    ],

    weatherCare: [
      "गर्म और शुष्क मौसम में फूल गिरने और नमी तनाव की निगरानी बढ़ाएं।",
      "भारी बारिश के बाद सिंचाई से पहले जल निकासी जांचें।"
    ],

    caution:
      "फूल गिरने के कई कारण हो सकते हैं जैसे नमी तनाव, अधिक नाइट्रोजन, तापमान, परागण या कीट। खेत निरीक्षण के बिना इसे पोषक कमी न मानें।"
  }
},


/* =======================================================
   7. CHILLI — FRUITING — FERTILIZER
======================================================= */

{
  id: "chilli_fruiting_fertilizer",
  crop: "chilli",
  stage: "fruiting",
  state: "*",
  district: "*",
  question: "fertilizer",
  matchScore: 98,
  source: "Chilli + Fruiting + Nutrient Management",
  language: "en",

  sections: {
    whatToDo: [
      "Maintain balanced nutrition during fruit development.",
      "Avoid excessive nitrogen because it can favour vegetative growth and delay balanced fruit production.",
      "Maintain potassium according to soil-test and local crop recommendation.",
      "Use split nitrogen applications where prescribed instead of applying the entire requirement at once.",
      "Do not add multiple commercial fertilizer products without calculating their total nutrient contribution."
    ],

    whenToDo:
      "Apply the remaining nutrient doses according to the selected local chilli fertilizer schedule and crop condition.",

    monitor: [
      "Fruit number.",
      "Fruit size and uniformity.",
      "Fruit colour.",
      "Leaf colour.",
      "Flower and fruit drop.",
      "Pest damage on fruits.",
      "Nutrient deficiency symptoms."
    ],

    fertilizer: [
      "An ICAR farmer-field demonstration used 120:50:50 kg NPK/ha plus 5 t FYM/ha.",
      "One-third N with full P and K was applied basally, while the remaining N was split at 50 and 75 days after transplanting.",
      "Another ICAR advisory contains different chilli recommendations for irrigated and rainfed systems, showing that fertilizer requirements are production-system dependent.",
      "Do not automatically add urea, DAP or water-soluble NPK on top of an existing program.",
      "Calculate total N, P2O5 and K2O from every fertilizer product before adding another source."
    ],

    irrigation: [
      "Maintain stable moisture during fruit filling.",
      "Avoid severe drying followed by excessive irrigation."
    ],

    pestCare: [
      "Inspect fruits for thrips, mites, fruit damage and secondary infections.",
      "Use only identified-pest-specific management."
    ],

    soilCare: [
      "Maintain drainage and root-zone aeration.",
      "Avoid excessive salt accumulation under fertigation."
    ],

    weatherCare: [
      "Adjust irrigation after rainfall.",
      "During heat, monitor fruit development and moisture stress closely."
    ],

    caution:
      "The fertilizer values are source-specific field recommendations. Final dose must match variety, soil test, irrigation system and local recommendation."
  }
},

{
  id: "chilli_fruiting_fertilizer_mr",
  crop: "chilli",
  stage: "fruiting",
  state: "*",
  district: "*",
  question: "fertilizer",
  matchScore: 98,
  source: "Chilli + Fruiting + Nutrient Management",
  language: "mr",

  sections: {
    whatToDo: [
      "फळांच्या वाढीच्या काळात संतुलित अन्नद्रव्य व्यवस्थापन ठेवा.",
      "अति नत्रामुळे पर्णसंभाराची वाढ जास्त होऊन फळ उत्पादनाचा समतोल बिघडू शकतो.",
      "माती परीक्षण आणि स्थानिक शिफारसीनुसार पालाशाची उपलब्धता योग्य ठेवा.",
      "शिफारस असल्यास नत्र विभागून द्या.",
      "एकापेक्षा जास्त व्यावसायिक खत उत्पादने वापरण्यापूर्वी त्यातून मिळणारे एकूण N, P2O5 आणि K2O मोजा."
    ],

    whenToDo:
      "निवडलेल्या स्थानिक मिरची खत योजनेनुसार आणि पिकाच्या स्थितीनुसार उर्वरित अन्नद्रव्ये द्या.",

    monitor: [
      "फळांची संख्या.",
      "फळांचा आकार आणि एकसमानता.",
      "फळांचा रंग.",
      "पानांचा रंग.",
      "फुले व फळे गळणे.",
      "फळांवरील किडीचे नुकसान.",
      "अन्नद्रव्य कमतरतेची लक्षणे."
    ],

    fertilizer: [
      "ICAR च्या एका शेतकरी प्रात्यक्षिकात 120:50:50 किलो NPK/हेक्टर + 5 टन FYM/हेक्टर वापरले गेले.",
      "एक-तृतीयांश नत्र तसेच संपूर्ण स्फुरद व पालाश बेसल दिले आणि उरलेले नत्र 50 व 75 दिवसांनी विभागले.",
      "ICAR च्या इतर सल्ल्यात सिंचित आणि कोरडवाहू मिरचीसाठी वेगवेगळ्या खत मात्रा आहेत; त्यामुळे उत्पादन पद्धतीनुसार खत गरज बदलते.",
      "आधीच्या खत योजनेवर आपोआप अतिरिक्त युरिया, DAP किंवा पाण्यात विरघळणारी NPK जोडू नका.",
      "प्रत्येक खत उत्पादनातून मिळणारे एकूण N, P2O5 आणि K2O मोजल्यानंतरच पुढील खत द्या."
    ],

    irrigation: [
      "फळांच्या वाढीच्या काळात तुलनेने स्थिर ओलावा ठेवा.",
      "जमीन पूर्ण कोरडी होऊन नंतर अचानक जास्त सिंचन टाळा."
    ],

    pestCare: [
      "फळांवर फुलकिडे, माइट्स, फळांचे नुकसान आणि दुय्यम संसर्ग तपासा.",
      "ओळखलेल्या किडीनुसारच उपाय निवडा."
    ],

    soilCare: [
      "मातीचा निचरा आणि मुळांच्या क्षेत्रात हवा खेळती राहील याची काळजी घ्या.",
      "ठिबक खत व्यवस्थापनात क्षार साचण्याची शक्यता तपासा."
    ],

    weatherCare: [
      "पावसानंतर सिंचनाचे वेळापत्रक पुन्हा तपासा.",
      "उष्ण हवामानात फळांची वाढ आणि पाण्याचा ताण बारकाईने तपासा."
    ],

    caution:
      "खताच्या मात्रा संदर्भ-विशिष्ट प्रात्यक्षिकांवर आधारित आहेत. अंतिम मात्रा जात, माती परीक्षण, सिंचन पद्धत आणि स्थानिक शिफारसीशी जुळवा."
  }
},

{
  id: "chilli_fruiting_fertilizer_hi",
  crop: "chilli",
  stage: "fruiting",
  state: "*",
  district: "*",
  question: "fertilizer",
  matchScore: 98,
  source: "Chilli + Fruiting + Nutrient Management",
  language: "hi",

  sections: {
    whatToDo: [
      "फल विकास के दौरान संतुलित पोषण बनाए रखें।",
      "अधिक नाइट्रोजन से पत्तियों की अत्यधिक वृद्धि होकर फल उत्पादन प्रभावित हो सकता है।",
      "मिट्टी परीक्षण और स्थानीय अनुशंसा के अनुसार पोटाश उपलब्ध रखें।",
      "जहां अनुशंसित हो वहां नाइट्रोजन को विभाजित मात्रा में दें।",
      "एक से अधिक उर्वरक उत्पाद देने से पहले उनमें मौजूद कुल N, P2O5 और K2O की गणना करें।"
    ],

    whenToDo:
      "चुने गए स्थानीय मिर्च उर्वरक कार्यक्रम और फसल की स्थिति के अनुसार शेष पोषक तत्व दें।",

    monitor: [
      "फलों की संख्या।",
      "फलों का आकार और समानता।",
      "फलों का रंग।",
      "पत्तियों का रंग।",
      "फूल और फल गिरना।",
      "फलों पर कीट क्षति।",
      "पोषक तत्वों की कमी के लक्षण।"
    ],

    fertilizer: [
      "ICAR के एक किसान प्रदर्शन में 120:50:50 किग्रा NPK/हेक्टेयर + 5 टन FYM/हेक्टेयर का उपयोग हुआ।",
      "एक-तिहाई नाइट्रोजन तथा पूरा फास्फोरस और पोटाश बेसल दिया गया और शेष नाइट्रोजन 50 और 75 दिन बाद विभाजित किया गया।",
      "ICAR की अन्य सलाह में सिंचित और वर्षा आधारित मिर्च के लिए अलग मात्रा दी गई है, जिससे उत्पादन प्रणाली के अनुसार पोषण बदलना स्पष्ट है।",
      "पहले से चल रहे कार्यक्रम पर अपने आप अतिरिक्त यूरिया, DAP या जल-विलेय NPK न जोड़ें।",
      "हर उत्पाद से मिलने वाले कुल N, P2O5 और K2O की गणना के बाद ही अगला उर्वरक दें।"
    ],

    irrigation: [
      "फल विकास के दौरान अपेक्षाकृत स्थिर नमी रखें।",
      "बहुत सूखने के बाद अचानक बहुत अधिक सिंचाई से बचें।"
    ],

    pestCare: [
      "फलों पर थ्रिप्स, माइट्स, फल क्षति और द्वितीयक संक्रमण देखें।",
      "पहचाने गए कीट के अनुसार ही उपाय चुनें।"
    ],

    soilCare: [
      "अच्छी जल निकासी और जड़ क्षेत्र में वायु संचार बनाए रखें।",
      "ड्रिप फर्टिगेशन में लवण जमा होने की संभावना पर निगरानी रखें।"
    ],

    weatherCare: [
      "बारिश के बाद सिंचाई कार्यक्रम फिर से जांचें।",
      "गर्म मौसम में फल विकास और नमी तनाव की निगरानी बढ़ाएं।"
    ],

    caution:
      "उर्वरक मात्रा संदर्भ-विशिष्ट प्रदर्शनों पर आधारित है। अंतिम मात्रा किस्म, मिट्टी परीक्षण, सिंचाई और स्थानीय अनुशंसा के अनुसार तय करें।"
  }
},


/* =======================================================
   8. CHILLI — FRUITING — PEST MONITORING
======================================================= */

{
  id: "chilli_fruiting_pest_monitoring",
  crop: "chilli",
  stage: "fruiting",
  state: "*",
  district: "*",
  question: "pest_monitoring",
  matchScore: 95,
  source: "Chilli + Fruiting + Pest Monitoring",
  language: "en",

  sections: {
    whatToDo: [
      "Inspect the underside of leaves, tender shoots, flowers and developing fruits.",
      "Look for thrips feeding injury, mite symptoms, leaf distortion and fruit damage.",
      "Record whether the problem is increasing or limited to a few plants.",
      "Remove severely damaged plant parts where appropriate and maintain field sanitation.",
      "Use pesticide only after identifying the pest and checking the label-approved crop use."
    ],

    whenToDo:
      "Scout regularly during flowering and fruiting, with increased frequency during hot, dry conditions or when pest pressure is reported locally.",

    monitor: [
      "Thrips damage.",
      "Mite symptoms.",
      "Leaf curling or bronzing.",
      "Flower damage.",
      "Fruit scarring.",
      "Pest population trend."
    ],

    fertilizer: [
      "Avoid excessive nitrogen because very lush growth can make pest scouting and crop management more difficult.",
      "Maintain balanced NPK according to soil test and the selected chilli production schedule.",
      "Do not use foliar micronutrients as a substitute for correcting a confirmed soil nutrient deficiency without diagnosis."
    ],

    irrigation: [
      "Maintain adequate moisture and avoid severe stress.",
      "Avoid unnecessary overhead irrigation when it increases disease risk."
    ],

    pestCare: [
      "Identify the pest before selecting an insecticide or acaricide.",
      "Use integrated pest management and rotate modes of action when chemical treatment is actually required.",
      "Follow the product label for crop, pest, dose, waiting period and safety precautions."
    ],

    soilCare: [
      "Keep the field clean of heavily infested plant debris.",
      "Maintain drainage to reduce secondary disease problems."
    ],

    weatherCare: [
      "Hot and dry weather can favour some sucking pests, so scouting frequency should increase.",
      "After rainfall, inspect for disease symptoms as well as insects."
    ],

    caution:
      "Do not spray only because a pest was seen on one plant. Treatment decisions should consider pest identity, severity, crop stage and the registered label."
  }
},

{
  id: "chilli_fruiting_pest_monitoring_mr",
  crop: "chilli",
  stage: "fruiting",
  state: "*",
  district: "*",
  question: "pest_monitoring",
  matchScore: 95,
  source: "Chilli + Fruiting + Pest Monitoring",
  language: "mr",

  sections: {
    whatToDo: [
      "पानांच्या खालच्या बाजूला, कोवळ्या शेंड्यांवर, फुलांवर आणि वाढणाऱ्या फळांवर नियमित पाहणी करा.",
      "फुलकिड्यांचे नुकसान, माइट्सची लक्षणे, पानांचा आकार बदलणे आणि फळांवरील नुकसान तपासा.",
      "प्रादुर्भाव काही झाडांपुरता आहे की वाढत आहे हे नोंदवा.",
      "गरज असल्यास जास्त नुकसान झालेला भाग काढून शेत स्वच्छ ठेवा.",
      "कीड ओळखल्यानंतर आणि लेबलवरील मान्य पीक वापर तपासल्यानंतरच कीटकनाशक वापरा."
    ],

    whenToDo:
      "फुलोरा आणि फळधारणेच्या काळात नियमित पाहणी करा; उष्ण, कोरड्या हवामानात किंवा स्थानिक प्रादुर्भाव वाढल्यास पाहणीची वारंवारता वाढवा.",

    monitor: [
      "फुलकिड्यांचे नुकसान.",
      "माइट्सची लक्षणे.",
      "पानांचे वाकणे किंवा कांस्य रंग.",
      "फुलांचे नुकसान.",
      "फळांवरील ओरखडे किंवा डाग.",
      "किडीच्या संख्येतील बदल."
    ],

    fertilizer: [
      "अति नत्रामुळे पर्णसंभार खूप वाढू शकतो आणि कीड निरीक्षण व व्यवस्थापन कठीण होऊ शकते.",
      "माती परीक्षण आणि निवडलेल्या मिरची खत योजनेनुसार संतुलित NPK ठेवा.",
      "निदान न करता पर्णीय सूक्ष्म अन्नद्रव्य फवारणीला मातीतील अन्नद्रव्य कमतरतेचा पर्याय समजू नका."
    ],

    irrigation: [
      "योग्य ओलावा ठेवा आणि तीव्र पाण्याचा ताण टाळा.",
      "रोगाचा धोका वाढत असल्यास अनावश्यक वरून सिंचन टाळा."
    ],

    pestCare: [
      "कीड ओळखल्यानंतरच कीटकनाशक किंवा माइटनाशक निवडा.",
      "रासायनिक उपाय खरोखर आवश्यक असल्यास एकात्मिक कीड व्यवस्थापन आणि क्रियापद्धती बदलण्याचे तत्त्व वापरा.",
      "पीक, कीड, मात्रा, प्रतीक्षा कालावधी आणि सुरक्षितता यासाठी उत्पादनाचे लेबल पाळा."
    ],

    soilCare: [
      "जास्त प्रादुर्भाव झालेला कचरा शेतात साचू देऊ नका.",
      "दुय्यम रोग कमी करण्यासाठी चांगला निचरा ठेवा."
    ],

    weatherCare: [
      "उष्ण व कोरड्या हवामानात काही रसशोषक किडी वाढू शकतात; पाहणी वाढवा.",
      "पावसानंतर किडीसोबत रोगाची लक्षणेही तपासा."
    ],

    caution:
      "एका झाडावर कीड दिसली म्हणून संपूर्ण शेतावर फवारणी करू नका. कीड, प्रादुर्भावाची तीव्रता, पिकाची अवस्था आणि लेबल यांचा विचार करा."
  }
},

{
  id: "chilli_fruiting_pest_monitoring_hi",
  crop: "chilli",
  stage: "fruiting",
  state: "*",
  district: "*",
  question: "pest_monitoring",
  matchScore: 95,
  source: "Chilli + Fruiting + Pest Monitoring",
  language: "hi",

  sections: {
    whatToDo: [
      "पत्तियों की निचली सतह, नई कोमल शाखाओं, फूलों और विकसित हो रहे फलों की नियमित जांच करें।",
      "थ्रिप्स की क्षति, माइट्स के लक्षण, पत्तियों का विकृत होना और फलों की क्षति देखें।",
      "प्रकोप कुछ पौधों तक सीमित है या बढ़ रहा है, इसे दर्ज करें।",
      "जहां उचित हो अत्यधिक क्षतिग्रस्त भाग हटाएं और खेत की स्वच्छता बनाए रखें।",
      "कीट की पहचान और लेबल-अनुमोदित फसल उपयोग की पुष्टि के बाद ही कीटनाशक का प्रयोग करें।"
    ],

    whenToDo:
      "फूल और फल आने के दौरान नियमित निगरानी करें; गर्म और शुष्क मौसम या स्थानीय प्रकोप में निगरानी बढ़ाएं।",

    monitor: [
      "थ्रिप्स की क्षति।",
      "माइट्स के लक्षण।",
      "पत्तियों का मुड़ना या कांस्य रंग।",
      "फूलों की क्षति।",
      "फलों पर खरोंच या दाग।",
      "कीट संख्या में वृद्धि या कमी।"
    ],

    fertilizer: [
      "अधिक नाइट्रोजन से बहुत घना पर्णसमूह बन सकता है जिससे कीट निगरानी और प्रबंधन कठिन हो सकता है।",
      "मिट्टी परीक्षण और चुने गए मिर्च पोषण कार्यक्रम के अनुसार संतुलित NPK रखें।",
      "बिना निदान के पत्तीय सूक्ष्म पोषक छिड़काव को मिट्टी की वास्तविक पोषक कमी का विकल्प न मानें।"
    ],

    irrigation: [
      "उचित नमी रखें और गंभीर नमी तनाव से बचें।",
      "रोग जोखिम बढ़ने पर अनावश्यक ओवरहेड सिंचाई से बचें।"
    ],

    pestCare: [
      "कीट की पहचान के बाद ही कीटनाशक या माइटनाशक चुनें।",
      "रासायनिक नियंत्रण आवश्यक होने पर एकीकृत कीट प्रबंधन और अलग-अलग mode of action का उपयोग करें।",
      "फसल, कीट, मात्रा, प्रतीक्षा अवधि और सुरक्षा के लिए लेबल निर्देश का पालन करें।"
    ],

    soilCare: [
      "अत्यधिक संक्रमित पौध अवशेष खेत में जमा न होने दें।",
      "द्वितीयक रोगों को कम करने के लिए अच्छी जल निकासी रखें।"
    ],

    weatherCare: [
      "गर्म और शुष्क मौसम में कुछ रस चूसने वाले कीट बढ़ सकते हैं, इसलिए निगरानी बढ़ाएं।",
      "बारिश के बाद कीटों के साथ रोग के लक्षण भी देखें।"
    ],

    caution:
      "केवल एक पौधे पर कीट दिखने से पूरे खेत में छिड़काव न करें। कीट पहचान, प्रकोप, फसल अवस्था और लेबल निर्देश को साथ में देखें।"
  }
},


/* =======================================================
   9. TOMATO — FLOWERING — FLOWERING CARE
======================================================= */

{
  id: "tomato_flowering_flowering_care",
  crop: "tomato",
  stage: "flowering",
  state: "*",
  district: "*",
  question: "flowering_care",
  matchScore: 96,
  source: "Tomato + Flowering + Reproductive Management",
  language: "en",

  sections: {
    whatToDo: [
      "Maintain uniform root-zone moisture during flowering.",
      "Avoid excessive nitrogen because excessive vegetative growth can reduce reproductive balance.",
      "Monitor flowers for poor setting, shedding and pest damage.",
      "Maintain good ventilation in protected cultivation.",
      "Avoid unnecessary pesticide sprays directly during active pollination periods."
    ],

    whenToDo:
      "Inspect flowers and soil moisture frequently during flowering and adjust irrigation and nutrition according to crop condition.",

    monitor: [
      "Flower number.",
      "Flower drop.",
      "Fruit set.",
      "Leaf colour.",
      "Thrips and whitefly activity.",
      "Temperature stress."
    ],

    fertilizer: [
      "Tomato nutrient requirements vary considerably with open-field versus protected cultivation, variety and crop load.",
      "ICAR field demonstrations have used source-specific nutrient programs, so a single universal NPK dose should not be hard-coded.",
      "Avoid increasing urea merely because flowering has started.",
      "Potassium becomes particularly important for balanced reproductive and fruit development, but the dose should follow soil test and local recommendation.",
      "Calculate nutrients from all fertilizer products already applied before adding another product."
    ],

    irrigation: [
      "Avoid alternating severe drought with excessive irrigation.",
      "Maintain consistent moisture during flowering to reduce stress-related flower shedding."
    ],

    pestCare: [
      "Inspect flowers and tender shoots for thrips and whiteflies.",
      "Use identified-pest-specific treatment rather than routine broad-spectrum spraying."
    ],

    soilCare: [
      "Maintain drainage and avoid root-zone saturation.",
      "Use mulch where suitable to stabilize soil moisture."
    ],

    weatherCare: [
      "High heat can reduce flower retention and fruit set.",
      "During hot periods, monitor plant stress and irrigation needs more frequently."
    ],

    caution:
      "Flower drop is not automatically a fertilizer deficiency. Temperature, moisture, pollination, pests and plant vigour should all be evaluated."
  }
},

{
  id: "tomato_flowering_flowering_care_mr",
  crop: "tomato",
  stage: "flowering",
  state: "*",
  district: "*",
  question: "flowering_care",
  matchScore: 96,
  source: "Tomato + Flowering + Reproductive Management",
  language: "mr",

  sections: {
    whatToDo: [
      "फुलोऱ्यात मुळांच्या क्षेत्रातील ओलावा तुलनेने स्थिर ठेवा.",
      "अति नत्रामुळे पर्णसंभाराची वाढ जास्त होऊन प्रजनन वाढीचा समतोल बिघडू शकतो.",
      "फुलधारणा कमी होणे, फुले गळणे आणि किडीचे नुकसान तपासा.",
      "संरक्षित लागवडीत हवा खेळती राहील याची काळजी घ्या.",
      "परागीभवनाच्या सक्रिय काळात अनावश्यक फवारणी टाळा."
    ],

    whenToDo:
      "फुलोऱ्यात फुले आणि मातीतील ओलावा वारंवार तपासा आणि पिकाच्या स्थितीनुसार सिंचन व पोषण समायोजित करा.",

    monitor: [
      "फुलांची संख्या.",
      "फुले गळणे.",
      "फळधारणा.",
      "पानांचा रंग.",
      "फुलकिडे आणि पांढरी माशी.",
      "तापमानाचा ताण."
    ],

    fertilizer: [
      "टोमॅटोची खत गरज खुली किंवा संरक्षित लागवड, जात आणि फळभारानुसार मोठ्या प्रमाणात बदलू शकते.",
      "ICAR च्या क्षेत्रीय प्रात्यक्षिकांमध्ये संदर्भानुसार वेगवेगळ्या खत योजना वापरल्या आहेत; त्यामुळे एकच सार्वत्रिक NPK मात्रा कोडमध्ये ठरवू नका.",
      "फुलोरा सुरू झाला म्हणून आपोआप अतिरिक्त युरिया देऊ नका.",
      "संतुलित फुलधारणा आणि फळवाढीसाठी पालाश महत्त्वाचे असले तरी मात्रा माती परीक्षण आणि स्थानिक शिफारसीनुसार ठरवा.",
      "आधी दिलेल्या सर्व खतांमधून मिळालेले एकूण अन्नद्रव्य मोजल्यानंतरच पुढील खत द्या."
    ],

    irrigation: [
      "जमीन पूर्ण कोरडी होऊन नंतर अचानक जास्त सिंचन करू नका.",
      "फुलोऱ्यात पाण्याचा ताण कमी ठेवण्यासाठी ओलावा स्थिर ठेवा."
    ],

    pestCare: [
      "फुले आणि कोवळ्या शेंड्यांवर फुलकिडे व पांढऱ्या माशीची पाहणी करा.",
      "नियमित फवारणीऐवजी ओळखलेल्या किडीनुसार उपाय करा."
    ],

    soilCare: [
      "चांगला निचरा ठेवा आणि मुळांच्या क्षेत्रात पाणी साचू देऊ नका.",
      "योग्य परिस्थितीत आच्छादनामुळे मातीतील ओलावा स्थिर राहण्यास मदत होऊ शकते."
    ],

    weatherCare: [
      "जास्त उष्णतेमुळे फुले टिकून राहणे आणि फळधारणा कमी होऊ शकते.",
      "उष्ण काळात पिकाचा ताण आणि सिंचनाची गरज अधिक वारंवार तपासा."
    ],

    caution:
      "फुले गळणे म्हणजे लगेच खताची कमतरता असे नाही. तापमान, ओलावा, परागीभवन, कीड आणि पिकाचा जोम या सर्वांचा विचार करा."
  }
},

{
  id: "tomato_flowering_flowering_care_hi",
  crop: "tomato",
  stage: "flowering",
  state: "*",
  district: "*",
  question: "flowering_care",
  matchScore: 96,
  source: "Tomato + Flowering + Reproductive Management",
  language: "hi",

  sections: {
    whatToDo: [
      "फूल आने के दौरान जड़ क्षेत्र की नमी को अपेक्षाकृत स्थिर रखें।",
      "अधिक नाइट्रोजन से पत्तियों की अत्यधिक वृद्धि होकर प्रजनन वृद्धि का संतुलन बिगड़ सकता है।",
      "फूल कम लगना, फूल गिरना और कीट क्षति देखें।",
      "संरक्षित खेती में उचित वायु संचार बनाए रखें।",
      "सक्रिय परागण के समय अनावश्यक छिड़काव से बचें।"
    ],

    whenToDo:
      "फूल आने के समय फूलों और मिट्टी की नमी की नियमित जांच करें तथा फसल की स्थिति के अनुसार सिंचाई और पोषण समायोजित करें।",

    monitor: [
      "फूलों की संख्या।",
      "फूल गिरना।",
      "फल लगना।",
      "पत्तियों का रंग।",
      "थ्रिप्स और सफेद मक्खी।",
      "तापमान तनाव।"
    ],

    fertilizer: [
      "टमाटर की पोषण आवश्यकता खुले खेत या संरक्षित खेती, किस्म और फल भार के अनुसार काफी बदल सकती है।",
      "ICAR के क्षेत्रीय प्रदर्शनों में अलग-अलग संदर्भों के अनुसार अलग पोषण कार्यक्रम उपयोग हुए हैं; इसलिए एक सार्वभौमिक NPK मात्रा हार्ड-कोड न करें।",
      "फूल आने पर अपने आप अतिरिक्त यूरिया न डालें।",
      "संतुलित फूल और फल विकास के लिए पोटाश महत्वपूर्ण है, लेकिन मात्रा मिट्टी परीक्षण और स्थानीय अनुशंसा के अनुसार तय करें।",
      "पहले दिए गए सभी उर्वरकों से मिलने वाले कुल पोषक तत्वों की गणना के बाद ही अगला उर्वरक दें।"
    ],

    irrigation: [
      "मिट्टी को पूरी तरह सूखने के बाद अचानक अधिक सिंचाई न करें।",
      "फूल आने के दौरान नमी तनाव कम रखने के लिए स्थिर नमी बनाए रखें।"
    ],

    pestCare: [
      "फूलों और नई शाखाओं पर थ्रिप्स और सफेद मक्खी की जांच करें।",
      "नियमित छिड़काव के बजाय पहचाने गए कीट के अनुसार उपाय चुनें।"
    ],

    soilCare: [
      "अच्छी जल निकासी रखें और जड़ क्षेत्र में पानी न रुकने दें।",
      "उचित परिस्थितियों में मल्चिंग मिट्टी की नमी स्थिर रखने में मदद कर सकती है।"
    ],

    weatherCare: [
      "अधिक गर्मी से फूल टिकने और फल लगने की क्षमता कम हो सकती है।",
      "गर्म समय में फसल तनाव और सिंचाई आवश्यकता की निगरानी बढ़ाएं।"
    ],

    caution:
      "फूल गिरना अपने आप में उर्वरक की कमी का प्रमाण नहीं है। तापमान, नमी, परागण, कीट और फसल की ताकत सभी की जांच करें।"
  }
},


/* =======================================================
   10. TOMATO — FRUIT DEVELOPMENT — FERTILIZER
======================================================= */

{
  id: "tomato_fruit_development_fertilizer",
  crop: "tomato",
  stage: "fruit_development",
  state: "*",
  district: "*",
  question: "fertilizer",
  matchScore: 98,
  source: "Tomato + Fruit Development + Nutrient Management",
  language: "en",

  sections: {
    whatToDo: [
      "Maintain balanced nutrition during fruit enlargement rather than continuously increasing nitrogen.",
      "Give particular attention to potassium supply according to soil-test and crop recommendation.",
      "Use split fertigation only according to a calculated nutrient schedule.",
      "Do not mix several water-soluble fertilizers without checking compatibility and total nutrient concentration.",
      "Maintain adequate calcium and magnesium availability according to soil and crop diagnosis."
    ],

    whenToDo:
      "Apply the next nutrient dose according to crop load, soil test, irrigation method and the selected tomato nutrient schedule.",

    monitor: [
      "Fruit size and uniformity.",
      "Fruit colour development.",
      "Leaf colour.",
      "Blossom-end symptoms.",
      "Fruit cracking.",
      "Plant vigour.",
      "Salt accumulation under fertigation."
    ],

    fertilizer: [
      "ICAR tomato demonstrations show that nutrient programs vary by production system; therefore one fixed NPK dose should not be applied to every tomato crop.",
      "One ICAR farmer-field demonstration used 120:80:60 kg NPK/ha with 5 t FYM/ha.",
      "Another ICAR intervention reported 150 kg NPK/ha with a large FYM component and later fertilizer applications, demonstrating the importance of context.",
      "Do not interpret these demonstration values as a universal prescription.",
      "For commercial fertigation, calculate the weekly nutrient requirement first and then select fertilizer products based on their actual nutrient grades."
    ],

    irrigation: [
      "Maintain uniform moisture during fruit enlargement.",
      "Avoid extreme wet-dry cycles because they can contribute to fruit cracking and uneven growth."
    ],

    pestCare: [
      "Inspect fruits for borer damage, sucking-pest damage and secondary infections.",
      "Remove heavily affected fruits where appropriate and follow integrated pest management."
    ],

    soilCare: [
      "Maintain good drainage.",
      "Monitor electrical conductivity where repeated fertigation is used."
    ],

    weatherCare: [
      "During heat, maintain consistent root-zone moisture.",
      "After heavy rainfall, reassess fertigation and irrigation requirements."
    ],

    caution:
      "Tomato nutrient management is highly system-specific. Do not combine multiple NPK schedules or blindly add calcium, micronutrients or water-soluble fertilizers."
  }
},

{
  id: "tomato_fruit_development_fertilizer_mr",
  crop: "tomato",
  stage: "fruit_development",
  state: "*",
  district: "*",
  question: "fertilizer",
  matchScore: 98,
  source: "Tomato + Fruit Development + Nutrient Management",
  language: "mr",

  sections: {
    whatToDo: [
      "फळांची वाढ होत असताना सतत नत्र वाढवण्याऐवजी संतुलित अन्नद्रव्य व्यवस्थापन करा.",
      "माती परीक्षण आणि स्थानिक शिफारसीनुसार पालाशाच्या उपलब्धतेकडे विशेष लक्ष द्या.",
      "ठिबक खत व्यवस्थापन असल्यास मोजून ठरवलेल्या अन्नद्रव्य योजनेनुसारच हप्ते द्या.",
      "अनेक पाण्यात विरघळणारी खते एकत्र देण्यापूर्वी त्यांची सुसंगतता आणि एकूण अन्नद्रव्य एकाग्रता तपासा.",
      "माती आणि पिकाच्या निदानानुसार कॅल्शियम व मॅग्नेशियमची उपलब्धता तपासा."
    ],

    whenToDo:
      "फळभार, माती परीक्षण, सिंचन पद्धत आणि निवडलेल्या टोमॅटो खत योजनेनुसार पुढील अन्नद्रव्य मात्रा ठरवा.",

    monitor: [
      "फळांचा आकार आणि एकसमानता.",
      "फळांचा रंग विकसित होणे.",
      "पानांचा रंग.",
      "फळाच्या तळाशी येणारी लक्षणे.",
      "फळांना तडे जाणे.",
      "पिकाचा जोम.",
      "ठिबक खत व्यवस्थापनात क्षार साचणे."
    ],

    fertilizer: [
      "ICAR च्या टोमॅटो प्रात्यक्षिकांमधून उत्पादन पद्धतीनुसार खत योजना बदलत असल्याचे दिसते; त्यामुळे सर्व टोमॅटो पिकांसाठी एकच NPK मात्रा लागू करू नका.",
      "एका ICAR शेतकरी प्रात्यक्षिकात 120:80:60 किलो NPK/हेक्टर + 5 टन FYM/हेक्टर वापरले गेले.",
      "दुसऱ्या ICAR हस्तक्षेपात 150 किलो NPK/हेक्टर आणि मोठ्या प्रमाणात FYM तसेच पुढील खत मात्रा वापरली गेली.",
      "ही प्रात्यक्षिकातील संदर्भ-विशिष्ट माहिती आहे; सार्वत्रिक खत योजना नाही.",
      "व्यावसायिक ठिबक खत व्यवस्थापनात आधी आठवड्याची अन्नद्रव्य गरज ठरवा आणि त्यानुसार उत्पादनाच्या प्रत्यक्ष ग्रेडवरून खत मात्रा मोजा."
    ],

    irrigation: [
      "फळांच्या वाढीत मुळांच्या क्षेत्रातील ओलावा एकसमान ठेवा.",
      "अतिशय ओले-कोरडे चक्र टाळा; त्यामुळे फळांना तडे जाणे आणि असमान वाढ होऊ शकते."
    ],

    pestCare: [
      "फळांवरील अळीचे नुकसान, रसशोषक किडी आणि दुय्यम संसर्ग तपासा.",
      "योग्य असल्यास जास्त बाधित फळे काढून एकात्मिक कीड व्यवस्थापन करा."
    ],

    soilCare: [
      "चांगला निचरा ठेवा.",
      "वारंवार ठिबक खत दिल्यास विद्युत चालकता/क्षार साचण्याची स्थिती तपासा."
    ],

    weatherCare: [
      "उष्ण हवामानात मुळांच्या क्षेत्रातील ओलावा स्थिर ठेवा.",
      "जोरदार पावसानंतर ठिबक खत आणि सिंचनाची गरज पुन्हा तपासा."
    ],

    caution:
      "टोमॅटोचे खत व्यवस्थापन उत्पादन पद्धतीनुसार मोठ्या प्रमाणात बदलते. अनेक NPK योजना एकत्र करू नका आणि निदानाशिवाय कॅल्शियम, सूक्ष्म अन्नद्रव्य किंवा पाण्यात विरघळणारी खते वाढवू नका."
  }
},

{
  id: "tomato_fruit_development_fertilizer_hi",
  crop: "tomato",
  stage: "fruit_development",
  state: "*",
  district: "*",
  question: "fertilizer",
  matchScore: 98,
  source: "Tomato + Fruit Development + Nutrient Management",
  language: "hi",

  sections: {
    whatToDo: [
      "फल बढ़ने के दौरान लगातार नाइट्रोजन बढ़ाने के बजाय संतुलित पोषण रखें।",
      "मिट्टी परीक्षण और स्थानीय अनुशंसा के अनुसार पोटाश की उपलब्धता पर विशेष ध्यान दें।",
      "ड्रिप फर्टिगेशन में गणना किए गए पोषक कार्यक्रम के अनुसार ही किस्तें दें।",
      "कई जल-विलेय उर्वरकों को मिलाने से पहले उनकी संगतता और कुल पोषक सांद्रता जांचें।",
      "मिट्टी और फसल जांच के अनुसार कैल्शियम तथा मैग्नीशियम की उपलब्धता पर ध्यान दें।"
    ],

    whenToDo:
      "फल भार, मिट्टी परीक्षण, सिंचाई प्रणाली और चुने गए टमाटर पोषण कार्यक्रम के अनुसार अगली पोषक मात्रा तय करें।",

    monitor: [
      "फलों का आकार और समानता।",
      "फलों का रंग विकास।",
      "पत्तियों का रंग।",
      "फल के निचले हिस्से के लक्षण।",
      "फलों का फटना।",
      "फसल की ताकत।",
      "फर्टिगेशन में लवण जमा होना।"
    ],

    fertilizer: [
      "ICAR के टमाटर प्रदर्शनों से स्पष्ट है कि उत्पादन प्रणाली के अनुसार उर्वरक कार्यक्रम बदलते हैं; इसलिए सभी टमाटर खेतों के लिए एक ही NPK मात्रा न लगाएं।",
      "एक ICAR किसान प्रदर्शन में 120:80:60 किग्रा NPK/हेक्टेयर + 5 टन FYM/हेक्टेयर का उपयोग हुआ।",
      "दूसरे ICAR हस्तक्षेप में 150 किग्रा NPK/हेक्टेयर और बड़ी मात्रा में FYM तथा बाद के उर्वरक उपयोग की जानकारी दी गई।",
      "ये संदर्भ-विशिष्ट प्रदर्शन हैं, सार्वभौमिक उर्वरक नुस्खे नहीं।",
      "व्यावसायिक फर्टिगेशन में पहले साप्ताहिक पोषक आवश्यकता निकालें और फिर वास्तविक उत्पाद ग्रेड के अनुसार मात्रा तय करें।"
    ],

    irrigation: [
      "फल बढ़ने के दौरान जड़ क्षेत्र की नमी समान रखें।",
      "बहुत गीला और बहुत सूखा चक्र न बनाएं; इससे फल फटना और असमान वृद्धि बढ़ सकती है।"
    ],

    pestCare: [
      "फलों में फल छेदक की क्षति, रस चूसने वाले कीट और द्वितीयक संक्रमण देखें।",
      "जहां उचित हो अधिक प्रभावित फल हटाएं और एकीकृत कीट प्रबंधन अपनाएं।"
    ],

    soilCare: [
      "अच्छी जल निकासी बनाए रखें।",
      "बार-बार फर्टिगेशन होने पर मिट्टी की विद्युत चालकता/लवणता की निगरानी करें।"
    ],

    weatherCare: [
      "गर्म मौसम में जड़ क्षेत्र की नमी स्थिर रखें।",
      "भारी वर्षा के बाद फर्टिगेशन और सिंचाई की आवश्यकता फिर से जांचें।"
    ],

    caution:
      "टमाटर का पोषण उत्पादन प्रणाली पर बहुत निर्भर है। अलग-अलग NPK कार्यक्रमों को जोड़कर न दें और बिना निदान कैल्शियम, सूक्ष्म पोषक या जल-विलेय उर्वरक न बढ़ाएं।"
  }
},
/* =======================================================
   1. TOMATO — FLOWERING — FLOWER DROP
======================================================= */

{
  id: "tomato_flowering_flower_drop",
  crop: "tomato",
  stage: "flowering",
  state: "*",
  district: "*",
  question: "flower drop",
  matchScore: 96,
  source: "Tomato + Flowering + Flower drop management",
  language: "en",

  sections: {
    whatToDo: [
      "Maintain uniform soil moisture during flowering and avoid sudden moisture stress.",
      "Avoid excessive nitrogen application that can promote excessive vegetative growth.",
      "Maintain good air movement through the crop by avoiding excessive canopy density.",
      "Support balanced nutrition during flowering according to soil and crop condition."
    ],

    whenToDo:
      "Monitor flowering plants regularly and take corrective action when flower drop increases or moisture stress becomes visible.",

    monitor: [
      "Flower drop percentage.",
      "Soil moisture.",
      "Leaf colour and canopy growth.",
      "Temperature stress.",
      "Fruit set after flowering."
    ],

    fertilizer: [
      "Avoid applying excessive nitrogen during flowering.",
      "Use balanced nutrition based on soil condition and crop growth.",
      "Adjust fertilizer application according to crop stage and local recommendation."
    ],

    irrigation: [
      "Maintain relatively uniform root-zone moisture.",
      "Avoid prolonged waterlogging and severe drying."
    ],

    pestCare: [
      "Inspect flowers and tender shoots for insect activity.",
      "Monitor for thrips, whiteflies and other flower-associated pests."
    ],

    soilCare: [
      "Maintain good drainage.",
      "Keep the root zone adequately moist without waterlogging."
    ],

    weatherCare: [
      "Increase monitoring during periods of extreme heat or sudden weather changes.",
      "Adjust irrigation according to rainfall and temperature."
    ],

    caution:
      "Do not assume every case of flower drop is caused by nutrient deficiency; check moisture, temperature, pollination and pest conditions."
  }
},

{
  id: "tomato_flowering_flower_drop_hi",
  crop: "tomato",
  stage: "flowering",
  state: "*",
  district: "*",
  question: "flower drop",
  matchScore: 96,
  source: "Tomato + Flowering + Flower drop management",
  language: "hi",

  sections: {
    whatToDo: [
      "फूल आने के समय मिट्टी में समान नमी बनाए रखें और अचानक नमी की कमी से बचें।",
      "अत्यधिक नाइट्रोजन देने से बचें क्योंकि इससे अनावश्यक वनस्पतिक वृद्धि हो सकती है।",
      "फसल की घनी छतरी से बचें और खेत में उचित हवा का संचार बनाए रखें।",
      "फूल आने की अवस्था में फसल की स्थिति के अनुसार संतुलित पोषण दें।"
    ],

    whenToDo:
      "फूल आने के समय नियमित निगरानी करें और फूलों का झड़ना बढ़ने या नमी की कमी के लक्षण दिखाई देने पर सुधारात्मक कार्रवाई करें।",

    monitor: [
      "फूल झड़ने की मात्रा।",
      "मिट्टी की नमी।",
      "पत्तियों का रंग और पौधे की वृद्धि।",
      "तापमान का प्रभाव।",
      "फूल आने के बाद फल लगने की स्थिति।"
    ],

    fertilizer: [
      "फूल आने की अवस्था में अत्यधिक नाइट्रोजन देने से बचें।",
      "मृदा स्थिति और फसल की वृद्धि के आधार पर संतुलित पोषण दें।",
      "खाद की मात्रा फसल की अवस्था और स्थानीय अनुशंसा के अनुसार समायोजित करें।"
    ],

    irrigation: [
      "जड़ क्षेत्र में अपेक्षाकृत समान नमी बनाए रखें।",
      "लंबे समय तक पानी भराव और अत्यधिक सूखापन दोनों से बचें।"
    ],

    pestCare: [
      "फूलों और कोमल टहनियों में कीट गतिविधि की जांच करें।",
      "थ्रिप्स, सफेद मक्खी और अन्य फूलों से संबंधित कीटों की निगरानी करें।"
    ],

    soilCare: [
      "अच्छी जल निकासी बनाए रखें।",
      "जड़ क्षेत्र में पर्याप्त नमी रखें लेकिन पानी जमा न होने दें।"
    ],

    weatherCare: [
      "अत्यधिक गर्मी या अचानक मौसम परिवर्तन के दौरान निगरानी बढ़ाएं।",
      "वर्षा और तापमान के अनुसार सिंचाई समायोजित करें।"
    ],

    caution:
      "हर फूल झड़ने को पोषक तत्वों की कमी न मानें; नमी, तापमान, परागण और कीट स्थिति की भी जांच करें।"
  }
},

{
  id: "tomato_flowering_flower_drop_mr",
  crop: "tomato",
  stage: "flowering",
  state: "*",
  district: "*",
  question: "flower drop",
  matchScore: 96,
  source: "Tomato + Flowering + Flower drop management",
  language: "mr",

  sections: {
    whatToDo: [
      "फुलोऱ्याच्या काळात जमिनीत समान आर्द्रता राखा आणि अचानक पाण्याची कमतरता टाळा.",
      "अति नत्र देणे टाळा कारण त्यामुळे अनावश्यक पर्णवाढ होऊ शकते.",
      "पिकाची दाट पर्णसंभार वाढू देऊ नका आणि शेतात योग्य हवा खेळती राहू द्या.",
      "फुलोऱ्याच्या काळात पिकाच्या स्थितीनुसार संतुलित पोषण द्या."
    ],

    whenToDo:
      "फुलोऱ्याच्या काळात नियमित पाहणी करा आणि फुलगळ वाढल्यास किंवा आर्द्रतेच्या कमतरतेची लक्षणे दिसल्यास सुधारात्मक उपाय करा.",

    monitor: [
      "फुलगळ किती प्रमाणात होत आहे.",
      "मातीतील आर्द्रता.",
      "पानांचा रंग आणि पिकाची वाढ.",
      "तापमानाचा ताण.",
      "फुलोऱ्यानंतर फळधारणा होत आहे का."
    ],

    fertilizer: [
      "फुलोऱ्याच्या काळात अति नत्र देणे टाळा.",
      "मातीची स्थिती आणि पिकाची वाढ लक्षात घेऊन संतुलित पोषण द्या.",
      "खताची मात्रा पिकाची अवस्था आणि स्थानिक शिफारशीनुसार ठरवा."
    ],

    irrigation: [
      "मूळ क्षेत्रात तुलनेने समान आर्द्रता राखा.",
      "दीर्घकाळ पाणी साचणे आणि अतिशय कोरडेपणा दोन्ही टाळा."
    ],

    pestCare: [
      "फुले आणि कोवळ्या कोंबांवर किडींची पाहणी करा.",
      "फुलांशी संबंधित थ्रिप्स, पांढरी माशी आणि इतर किडींचे निरीक्षण करा."
    ],

    soilCare: [
      "जमिनीचा चांगला निचरा ठेवा.",
      "मूळ क्षेत्रात पुरेशी आर्द्रता ठेवा परंतु पाणी साचू देऊ नका."
    ],

    weatherCare: [
      "अति उष्णता किंवा अचानक हवामान बदलाच्या काळात पाहणी वाढवा.",
      "पाऊस आणि तापमानानुसार सिंचनाचे नियोजन बदला."
    ],

    caution:
      "प्रत्येक फुलगळ पोषकद्रव्यांच्या कमतरतेमुळेच होते असे समजू नका; आर्द्रता, तापमान, परागीभवन आणि किडींची स्थिती देखील तपासा."
  }
},


/* =======================================================
   2. ONION — BULB DEVELOPMENT — SYMPTOMS
======================================================= */

{
  id: "onion_bulb_development_symptoms",
  crop: "onion",
  stage: "bulb_development",
  state: "*",
  district: "*",
  question: "symptoms",
  matchScore: 95,
  source: "Onion + Bulb development + Crop symptom monitoring",
  language: "en",

  sections: {
    whatToDo: [
      "Inspect plants regularly for abnormal leaf colour, leaf tip drying and uneven bulb development.",
      "Maintain suitable soil moisture during bulb development.",
      "Remove severely affected plants when a spreading disease problem is suspected.",
      "Avoid unnecessary fertilizer application without identifying the cause of symptoms."
    ],

    whenToDo:
      "Inspect the crop at regular intervals during bulb development, especially after rainfall or sudden weather changes.",

    monitor: [
      "Leaf yellowing.",
      "Leaf tip drying.",
      "Bulb size and uniformity.",
      "Soft or rotting bulbs.",
      "Spots or lesions on leaves.",
      "Uneven crop growth."
    ],

    fertilizer: [
      "Avoid excessive nitrogen late in bulb development.",
      "Base additional fertilizer on crop requirement and soil condition.",
      "Do not use fertilizer as a substitute for disease or pest diagnosis."
    ],

    irrigation: [
      "Maintain consistent moisture during active bulb enlargement.",
      "Avoid excessive irrigation and prolonged waterlogging."
    ],

    pestCare: [
      "Inspect leaves for thrips and other sucking pests.",
      "Look for silvery feeding damage and distorted young leaves."
    ],

    soilCare: [
      "Maintain good drainage and avoid compacted soil around bulbs."
    ],

    weatherCare: [
      "Increase disease monitoring after prolonged wet or humid conditions."
    ],

    caution:
      "Symptoms such as yellowing or leaf drying can have multiple causes; identify the likely cause before applying corrective inputs."
  }
},

{
  id: "onion_bulb_development_symptoms_hi",
  crop: "onion",
  stage: "bulb_development",
  state: "*",
  district: "*",
  question: "symptoms",
  matchScore: 95,
  source: "Onion + Bulb development + Crop symptom monitoring",
  language: "hi",

  sections: {
    whatToDo: [
      "प्याज की फसल में पत्तियों का असामान्य रंग, पत्तियों के सिरे का सूखना और असमान कंद विकास नियमित रूप से देखें।",
      "कंद विकास के दौरान उचित मिट्टी की नमी बनाए रखें।",
      "यदि रोग तेजी से फैलने का संदेह हो तो अत्यधिक प्रभावित पौधों को अलग करें।",
      "लक्षणों का कारण जाने बिना अनावश्यक उर्वरक न डालें।"
    ],

    whenToDo:
      "कंद विकास के दौरान नियमित अंतराल पर फसल की जांच करें, विशेषकर वर्षा या अचानक मौसम परिवर्तन के बाद।",

    monitor: [
      "पत्तियों का पीला पड़ना।",
      "पत्तियों के सिरों का सूखना।",
      "कंद का आकार और एकरूपता।",
      "नरम या सड़ते हुए कंद।",
      "पत्तियों पर धब्बे या घाव।",
      "असमान फसल वृद्धि।"
    ],

    fertilizer: [
      "कंद विकास के अंतिम चरण में अत्यधिक नाइट्रोजन से बचें।",
      "अतिरिक्त उर्वरक का निर्णय फसल की आवश्यकता और मृदा स्थिति के आधार पर करें।",
      "रोग या कीट की पहचान के स्थान पर केवल उर्वरक का प्रयोग न करें।"
    ],

    irrigation: [
      "कंद के सक्रिय विकास के दौरान उचित और समान नमी बनाए रखें।",
      "अत्यधिक सिंचाई और लंबे समय तक पानी भराव से बचें।"
    ],

    pestCare: [
      "पत्तियों पर थ्रिप्स और अन्य रस चूसने वाले कीटों की जांच करें।",
      "चांदी जैसी खुरचने वाली क्षति और विकृत नई पत्तियों पर ध्यान दें।"
    ],

    soilCare: [
      "अच्छी जल निकासी बनाए रखें और कंदों के आसपास मिट्टी को अत्यधिक सख्त न होने दें।"
    ],

    weatherCare: [
      "लंबे समय तक नमी या आर्द्र मौसम के बाद रोग की निगरानी बढ़ाएं।"
    ],

    caution:
      "पत्तियों का पीला पड़ना या सूखना कई कारणों से हो सकता है; सुधारात्मक इनपुट देने से पहले संभावित कारण की पहचान करें।"
  }
},

{
  id: "onion_bulb_development_symptoms_mr",
  crop: "onion",
  stage: "bulb_development",
  state: "*",
  district: "*",
  question: "symptoms",
  matchScore: 95,
  source: "Onion + Bulb development + Crop symptom monitoring",
  language: "mr",

  sections: {
    whatToDo: [
      "कांद्याच्या पिकात पानांचा असामान्य रंग, पानांची टोके सुकणे आणि गड्ड्यांची असमान वाढ नियमित तपासा.",
      "गड्डा वाढीच्या काळात जमिनीत योग्य आर्द्रता राखा.",
      "रोगाचा प्रादुर्भाव वाढत असल्याचा संशय असल्यास अतिशय बाधित झाडे वेगळी करा.",
      "लक्षणांचे कारण समजल्याशिवाय अनावश्यक खत देऊ नका."
    ],

    whenToDo:
      "गड्डा वाढीच्या काळात नियमित अंतराने पिकाची पाहणी करा, विशेषतः पाऊस किंवा अचानक हवामान बदलानंतर.",

    monitor: [
      "पाने पिवळी पडणे.",
      "पानांची टोके सुकणे.",
      "गड्ड्यांचा आकार आणि एकसारखेपणा.",
      "मऊ किंवा कुजलेले गड्डे.",
      "पानांवरील डाग किंवा जखमा.",
      "पिकाची असमान वाढ."
    ],

    fertilizer: [
      "गड्डा वाढीच्या शेवटच्या टप्प्यात अति नत्र देणे टाळा.",
      "अतिरिक्त खत देण्याचा निर्णय पिकाची गरज आणि मातीची स्थिती पाहून घ्या.",
      "रोग किंवा किडींचे निदान करण्याऐवजी केवळ खताचा वापर करू नका."
    ],

    irrigation: [
      "गड्ड्यांची सक्रिय वाढ सुरू असताना योग्य आणि समान आर्द्रता राखा.",
      "अति सिंचन आणि दीर्घकाळ पाणी साचणे टाळा."
    ],

    pestCare: [
      "पानांवर थ्रिप्स आणि इतर रसशोषक किडींची पाहणी करा.",
      "चंदेरी रंगाची खरचटल्यासारखी इजा आणि विकृत कोवळी पाने तपासा."
    ],

    soilCare: [
      "जमिनीचा चांगला निचरा ठेवा आणि गड्ड्यांच्या आसपासची माती खूप घट्ट होऊ देऊ नका."
    ],

    weatherCare: [
      "दीर्घकाळ ओलसर किंवा दमट हवामानानंतर रोगांची पाहणी वाढवा."
    ],

    caution:
      "पाने पिवळी पडणे किंवा सुकणे अनेक कारणांमुळे होऊ शकते; सुधारात्मक उपाय करण्यापूर्वी संभाव्य कारण ओळखा."
  }
},


/* =======================================================
   3. POMEGRANATE — FRUIT DEVELOPMENT — FRUIT QUALITY
======================================================= */

{
  id: "pomegranate_fruit_development_quality",
  crop: "pomegranate",
  stage: "fruit_development",
  state: "*",
  district: "*",
  question: "fruit quality",
  matchScore: 97,
  source: "Pomegranate + Fruit development + Fruit quality",
  language: "en",

  sections: {
    whatToDo: [
      "Maintain balanced crop nutrition during fruit development.",
      "Keep irrigation reasonably uniform to reduce severe moisture fluctuations.",
      "Monitor the canopy and fruit load to maintain healthy fruit development.",
      "Remove damaged or diseased fruits when appropriate."
    ],

    whenToDo:
      "Monitor fruit development regularly from fruit set through maturity and adjust irrigation and nutrition according to crop condition.",

    monitor: [
      "Fruit size.",
      "Fruit colour development.",
      "Fruit cracking.",
      "Fruit sunburn.",
      "Fruit blemishes.",
      "Leaf health.",
      "Uniformity of fruit development."
    ],

    fertilizer: [
      "Avoid excessive nitrogen during fruit development because excessive vegetative growth can interfere with balanced fruit development.",
      "Use potassium and other nutrients according to soil and crop requirement rather than applying blanket doses.",
      "Base fertilizer decisions on orchard age, soil test and local recommendation."
    ],

    irrigation: [
      "Maintain relatively stable root-zone moisture.",
      "Avoid sudden cycles of severe drying followed by excessive irrigation."
    ],

    pestCare: [
      "Inspect fruits, leaves and shoots regularly.",
      "Remove and manage damaged plant material according to the diagnosed problem."
    ],

    soilCare: [
      "Maintain good drainage and healthy root-zone conditions.",
      "Use organic matter according to orchard requirements."
    ],

    weatherCare: [
      "Monitor fruit cracking and heat stress during hot weather.",
      "Adjust irrigation after rainfall."
    ],

    caution:
      "Fruit quality depends on nutrition, irrigation, crop load, weather and pest or disease pressure; do not attribute poor quality to fertilizer alone."
  }
},

{
  id: "pomegranate_fruit_development_quality_hi",
  crop: "pomegranate",
  stage: "fruit_development",
  state: "*",
  district: "*",
  question: "fruit quality",
  matchScore: 97,
  source: "Pomegranate + Fruit development + Fruit quality",
  language: "hi",

  sections: {
    whatToDo: [
      "फल विकास के दौरान संतुलित पोषण बनाए रखें।",
      "गंभीर नमी उतार-चढ़ाव को कम करने के लिए सिंचाई अपेक्षाकृत समान रखें।",
      "स्वस्थ फल विकास के लिए पेड़ की छतरी और फलों के भार की निगरानी करें।",
      "जहां उचित हो वहां क्षतिग्रस्त या रोगग्रस्त फलों को हटाएं।"
    ],

    whenToDo:
      "फल लगने से पकने तक नियमित रूप से फलों की निगरानी करें और फसल की स्थिति के अनुसार सिंचाई तथा पोषण समायोजित करें।",

    monitor: [
      "फलों का आकार।",
      "फलों का रंग विकास।",
      "फलों में दरार।",
      "धूप से होने वाली क्षति।",
      "फलों पर दाग या क्षति।",
      "पत्तियों का स्वास्थ्य।",
      "फलों की समान वृद्धि।"
    ],

    fertilizer: [
      "फल विकास के दौरान अत्यधिक नाइट्रोजन से बचें क्योंकि अत्यधिक वनस्पतिक वृद्धि संतुलित फल विकास को प्रभावित कर सकती है।",
      "पोटाश और अन्य पोषक तत्वों का उपयोग मृदा तथा फसल की आवश्यकता के अनुसार करें।",
      "उर्वरक निर्णय पेड़ की आयु, मृदा परीक्षण और स्थानीय अनुशंसा के आधार पर लें।"
    ],

    irrigation: [
      "जड़ क्षेत्र में अपेक्षाकृत स्थिर नमी बनाए रखें।",
      "बहुत अधिक सूखने के बाद अचानक अत्यधिक सिंचाई करने से बचें।"
    ],

    pestCare: [
      "फलों, पत्तियों और टहनियों की नियमित जांच करें।",
      "पहचानी गई समस्या के अनुसार क्षतिग्रस्त पौध सामग्री को हटाएं और प्रबंधन करें।"
    ],

    soilCare: [
      "अच्छी जल निकासी और स्वस्थ जड़ क्षेत्र बनाए रखें।",
      "बाग की आवश्यकता के अनुसार जैविक पदार्थ का उपयोग करें।"
    ],

    weatherCare: [
      "गर्म मौसम में फलों के फटने और गर्मी के तनाव की निगरानी करें।",
      "वर्षा के बाद सिंचाई समायोजित करें।"
    ],

    caution:
      "फलों की गुणवत्ता पोषण, सिंचाई, फसल भार, मौसम और कीट या रोग दबाव पर निर्भर करती है; खराब गुणवत्ता का कारण केवल उर्वरक को न मानें।"
  }
},

{
  id: "pomegranate_fruit_development_quality_mr",
  crop: "pomegranate",
  stage: "fruit_development",
  state: "*",
  district: "*",
  question: "fruit quality",
  matchScore: 97,
  source: "Pomegranate + Fruit development + Fruit quality",
  language: "mr",

  sections: {
    whatToDo: [
      "फळांच्या वाढीच्या काळात संतुलित पोषण राखा.",
      "मातीतील आर्द्रतेतील मोठे चढ-उतार कमी करण्यासाठी सिंचन तुलनेने समान ठेवा.",
      "निरोगी फळवाढीसाठी झाडाचा पर्णसंभार आणि फळांचा भार तपासा.",
      "योग्य असल्यास खराब किंवा रोगट फळे काढून टाका."
    ],

    whenToDo:
      "फळधारणेपासून पक्वतेपर्यंत नियमितपणे फळांची पाहणी करा आणि पिकाच्या स्थितीनुसार सिंचन व पोषणाचे नियोजन बदला.",

    monitor: [
      "फळांचा आकार.",
      "फळांचा रंग विकसित होणे.",
      "फळांना तडे जाणे.",
      "उष्णतेमुळे होणारे नुकसान.",
      "फळांवरील डाग किंवा इजा.",
      "पानांचे आरोग्य.",
      "फळांची एकसमान वाढ."
    ],

    fertilizer: [
      "फळांच्या वाढीच्या काळात अति नत्र देणे टाळा कारण जास्त पर्णवाढीमुळे संतुलित फळवाढ प्रभावित होऊ शकते.",
      "पालाश आणि इतर पोषकद्रव्ये माती व पिकाच्या गरजेनुसार द्या.",
      "खताचा निर्णय झाडाचे वय, माती चाचणी आणि स्थानिक शिफारशीवर आधारित असावा."
    ],

    irrigation: [
      "मूळ क्षेत्रात तुलनेने स्थिर आर्द्रता राखा.",
      "अतिशय कोरडे झाल्यानंतर अचानक जास्त सिंचन करणे टाळा."
    ],

    pestCare: [
      "फळे, पाने आणि फांद्यांची नियमित पाहणी करा.",
      "ओळखलेल्या समस्येनुसार बाधित वनस्पती भाग काढून त्याचे व्यवस्थापन करा."
    ],

    soilCare: [
      "जमिनीचा चांगला निचरा आणि निरोगी मूळ क्षेत्र राखा.",
      "बागेच्या गरजेनुसार सेंद्रिय पदार्थांचा वापर करा."
    ],

    weatherCare: [
      "उष्ण हवामानात फळांना तडे जाणे आणि उष्णतेचा ताण तपासा.",
      "पावसानंतर सिंचनाचे नियोजन बदला."
    ],

    caution:
      "फळांची गुणवत्ता पोषण, सिंचन, फळांचा भार, हवामान आणि किडी किंवा रोगांच्या प्रादुर्भावावर अवलंबून असते; खराब गुणवत्तेचे कारण फक्त खताला मानू नका."
  }
},


/* =======================================================
   4. WHEAT — GRAIN DEVELOPMENT — CROP GROWTH
======================================================= */

{
  id: "wheat_grain_development_growth",
  crop: "wheat",
  stage: "grain_development",
  state: "*",
  district: "*",
  question: "crop growth",
  matchScore: 95,
  source: "Wheat + Grain development + Crop growth monitoring",
  language: "en",

  sections: {
    whatToDo: [
      "Monitor crop uniformity and grain filling during grain development.",
      "Maintain suitable soil moisture during critical grain-filling periods.",
      "Avoid unnecessary late nitrogen application unless supported by the crop recommendation.",
      "Inspect the crop for lodging, pests and disease symptoms."
    ],

    whenToDo:
      "Inspect the crop regularly during grain development and adjust irrigation according to soil moisture and weather conditions.",

    monitor: [
      "Grain filling.",
      "Leaf colour.",
      "Crop uniformity.",
      "Lodging.",
      "Ear development.",
      "Pest and disease symptoms."
    ],

    fertilizer: [
      "Avoid blanket fertilizer application during grain filling.",
      "Use nutrient application only when crop requirement and local recommendation support it.",
      "Consider soil fertility and previous nutrient applications."
    ],

    irrigation: [
      "Maintain adequate moisture during grain filling.",
      "Avoid excessive irrigation that may increase lodging risk or create waterlogging."
    ],

    pestCare: [
      "Inspect leaves and ears for insects and disease symptoms.",
      "Monitor changes in leaf colour and premature drying."
    ],

    soilCare: [
      "Maintain good root-zone aeration and avoid standing water."
    ],

    weatherCare: [
      "Monitor heat and rainfall conditions during grain filling and adjust field operations accordingly."
    ],

    caution:
      "Do not apply fertilizer or irrigation solely because the crop appears less vigorous; first identify the likely cause."
  }
},

{
  id: "wheat_grain_development_growth_hi",
  crop: "wheat",
  stage: "grain_development",
  state: "*",
  district: "*",
  question: "crop growth",
  matchScore: 95,
  source: "Wheat + Grain development + Crop growth monitoring",
  language: "hi",

  sections: {
    whatToDo: [
      "दाना विकास के दौरान फसल की एकरूपता और दाना भरने की स्थिति की निगरानी करें।",
      "दाना भरने की महत्वपूर्ण अवस्था में उचित मिट्टी की नमी बनाए रखें।",
      "स्थानीय अनुशंसा के बिना अनावश्यक देर से नाइट्रोजन न दें।",
      "गिरने, कीट और रोग के लक्षणों की जांच करें।"
    ],

    whenToDo:
      "दाना विकास के दौरान नियमित रूप से फसल की जांच करें और मिट्टी की नमी तथा मौसम के अनुसार सिंचाई समायोजित करें।",

    monitor: [
      "दाना भरना।",
      "पत्तियों का रंग।",
      "फसल की एकरूपता।",
      "फसल का गिरना।",
      "बालियों का विकास।",
      "कीट और रोग के लक्षण।"
    ],

    fertilizer: [
      "दाना भरने के दौरान बिना आवश्यकता के उर्वरक न डालें।",
      "पोषक तत्व तभी दें जब फसल की आवश्यकता और स्थानीय अनुशंसा इसका समर्थन करे।",
      "मृदा उर्वरता और पहले दिए गए पोषक तत्वों को ध्यान में रखें।"
    ],

    irrigation: [
      "दाना भरने के दौरान पर्याप्त नमी बनाए रखें।",
      "अत्यधिक सिंचाई से बचें जिससे फसल गिरने या जलभराव का जोखिम बढ़ सकता है।"
    ],

    pestCare: [
      "पत्तियों और बालियों में कीट तथा रोग के लक्षण देखें।",
      "पत्तियों के रंग में बदलाव और समय से पहले सूखने की निगरानी करें।"
    ],

    soilCare: [
      "जड़ क्षेत्र में उचित वायु संचार बनाए रखें और पानी जमा न होने दें।"
    ],

    weatherCare: [
      "दाना भरने के दौरान गर्मी और वर्षा की स्थिति पर निगरानी रखें और कृषि कार्य उसी अनुसार करें।"
    ],

    caution:
      "फसल कमजोर दिखने मात्र से तुरंत उर्वरक या सिंचाई न करें; पहले संभावित कारण की पहचान करें।"
  }
},

{
  id: "wheat_grain_development_growth_mr",
  crop: "wheat",
  stage: "grain_development",
  state: "*",
  district: "*",
  question: "crop growth",
  matchScore: 95,
  source: "Wheat + Grain development + Crop growth monitoring",
  language: "mr",

  sections: {
    whatToDo: [
      "दाणे वाढीच्या काळात पिकाची एकसमान वाढ आणि दाणे भरण्याची स्थिती तपासा.",
      "दाणे भरण्याच्या महत्त्वाच्या अवस्थेत जमिनीत योग्य आर्द्रता राखा.",
      "स्थानिक शिफारशीशिवाय अनावश्यक उशिरा नत्र देऊ नका.",
      "पीक लोळणे, किडी आणि रोगांची लक्षणे तपासा."
    ],

    whenToDo:
      "दाणे वाढीच्या काळात नियमितपणे पिकाची पाहणी करा आणि मातीतील आर्द्रता व हवामानानुसार सिंचनाचे नियोजन बदला.",

    monitor: [
      "दाणे भरणे.",
      "पानांचा रंग.",
      "पिकाची एकसमान वाढ.",
      "पीक लोळणे.",
      "ओंब्यांची वाढ.",
      "किडी आणि रोगांची लक्षणे."
    ],

    fertilizer: [
      "दाणे भरण्याच्या काळात गरज नसताना खत देऊ नका.",
      "पिकाची गरज आणि स्थानिक शिफारस असल्यासच पोषकद्रव्ये द्या.",
      "मातीची सुपीकता आणि आधी दिलेली पोषकद्रव्ये लक्षात घ्या."
    ],

    irrigation: [
      "दाणे भरण्याच्या काळात पुरेशी आर्द्रता राखा.",
      "अति सिंचन टाळा कारण त्यामुळे पीक लोळणे किंवा पाणी साचण्याचा धोका वाढू शकतो."
    ],

    pestCare: [
      "पाने आणि ओंब्यांवर किडी व रोगांची लक्षणे तपासा.",
      "पानांचा रंग बदलणे आणि अकाली पाने सुकणे यावर लक्ष ठेवा."
    ],

    soilCare: [
      "मूळ क्षेत्रात योग्य हवा खेळती राहू द्या आणि पाणी साचू देऊ नका."
    ],

    weatherCare: [
      "दाणे भरण्याच्या काळात उष्णता आणि पावसाच्या परिस्थितीवर लक्ष ठेवा आणि शेतीची कामे त्यानुसार करा."
    ],

    caution:
      "पीक कमी जोमदार दिसत आहे म्हणून लगेच खत किंवा सिंचन करू नका; प्रथम संभाव्य कारण ओळखा."
  }
},


/* =======================================================
   5. COTTON — VEGETATIVE — LEAF MONITORING
======================================================= */

{
  id: "cotton_vegetative_leaf_monitoring",
  crop: "cotton",
  stage: "vegetative",
  state: "*",
  district: "*",
  question: "leaf monitoring",
  matchScore: 95,
  source: "Cotton + Vegetative growth + Leaf monitoring",
  language: "en",

  sections: {
    whatToDo: [
      "Inspect young and mature leaves regularly for colour changes, distortion and pest injury.",
      "Maintain balanced nutrition without excessive nitrogen.",
      "Keep the root zone adequately moist while avoiding prolonged waterlogging.",
      "Remove or manage severely affected plant parts according to the identified problem."
    ],

    whenToDo:
      "Inspect leaves at least weekly and increase monitoring when pest activity or unusual weather conditions occur.",

    monitor: [
      "Yellowing or pale leaves.",
      "Leaf curling.",
      "Spots or lesions.",
      "Sucking pest damage.",
      "Unusual leaf growth.",
      "Overall plant vigour."
    ],

    fertilizer: [
      "Do not diagnose every leaf colour change as nitrogen deficiency.",
      "Use soil testing and crop requirement to guide additional nutrient application.",
      "Avoid excessive nitrogen that can encourage excessive vegetative growth."
    ],

    irrigation: [
      "Maintain adequate root-zone moisture.",
      "Avoid both severe moisture stress and prolonged saturation."
    ],

    pestCare: [
      "Check leaf undersides for sucking pests and eggs.",
      "Monitor for changes in pest population rather than spraying automatically."
    ],

    soilCare: [
      "Maintain good drainage and avoid root-zone compaction."
    ],

    weatherCare: [
      "Increase monitoring after heavy rain and during prolonged hot weather."
    ],

    caution:
      "Leaf symptoms can result from nutrition, pests, diseases, water stress or environmental conditions; identify the likely cause before treatment."
  }
},

{
  id: "cotton_vegetative_leaf_monitoring_hi",
  crop: "cotton",
  stage: "vegetative",
  state: "*",
  district: "*",
  question: "leaf monitoring",
  matchScore: 95,
  source: "Cotton + Vegetative growth + Leaf monitoring",
  language: "hi",

  sections: {
    whatToDo: [
      "नई और पुरानी पत्तियों में रंग परिवर्तन, विकृति और कीट क्षति की नियमित जांच करें।",
      "अत्यधिक नाइट्रोजन से बचते हुए संतुलित पोषण बनाए रखें।",
      "जड़ क्षेत्र में पर्याप्त नमी रखें लेकिन लंबे समय तक पानी जमा न होने दें।",
      "समस्या की पहचान के अनुसार अत्यधिक प्रभावित पौध भागों को हटाएं या प्रबंधित करें।"
    ],

    whenToDo:
      "कम से कम सप्ताह में एक बार पत्तियों की जांच करें और कीट गतिविधि या असामान्य मौसम में निगरानी बढ़ाएं।",

    monitor: [
      "पत्तियों का पीला या हल्का होना।",
      "पत्तियों का मुड़ना।",
      "धब्बे या घाव।",
      "रस चूसने वाले कीटों की क्षति।",
      "पत्तियों की असामान्य वृद्धि।",
      "पौधे की सामान्य वृद्धि।"
    ],

    fertilizer: [
      "पत्तियों का हर रंग परिवर्तन नाइट्रोजन की कमी नहीं होता।",
      "अतिरिक्त पोषक तत्व देने का निर्णय मृदा परीक्षण और फसल की आवश्यकता के आधार पर करें।",
      "अत्यधिक नाइट्रोजन से बचें क्योंकि इससे अनावश्यक वनस्पतिक वृद्धि हो सकती है।"
    ],

    irrigation: [
      "जड़ क्षेत्र में पर्याप्त नमी बनाए रखें।",
      "अत्यधिक सूखापन और लंबे समय तक जलभराव दोनों से बचें।"
    ],

    pestCare: [
      "पत्तियों की निचली सतह पर रस चूसने वाले कीट और अंडे देखें।",
      "बिना आवश्यकता छिड़काव करने के बजाय कीट आबादी में बदलाव की निगरानी करें।"
    ],

    soilCare: [
      "अच्छी जल निकासी बनाए रखें और जड़ क्षेत्र को अत्यधिक सख्त होने से बचाएं।"
    ],

    weatherCare: [
      "भारी वर्षा के बाद और लंबे गर्म मौसम में निगरानी बढ़ाएं।"
    ],

    caution:
      "पत्तियों के लक्षण पोषण, कीट, रोग, पानी की कमी या पर्यावरणीय परिस्थितियों के कारण हो सकते हैं; उपचार से पहले संभावित कारण की पहचान करें।"
  }
},

{
  id: "cotton_vegetative_leaf_monitoring_mr",
  crop: "cotton",
  stage: "vegetative",
  state: "*",
  district: "*",
  question: "leaf monitoring",
  matchScore: 95,
  source: "Cotton + Vegetative growth + Leaf monitoring",
  language: "mr",

  sections: {
    whatToDo: [
      "कोवळी आणि जुनी पाने यांचा रंग बदलणे, विकृती आणि किडींची इजा नियमित तपासा.",
      "अति नत्र टाळून संतुलित पोषण राखा.",
      "मूळ क्षेत्रात पुरेशी आर्द्रता ठेवा परंतु दीर्घकाळ पाणी साचू देऊ नका.",
      "समस्या ओळखल्यानंतर अतिशय बाधित वनस्पती भागांचे योग्य व्यवस्थापन करा."
    ],

    whenToDo:
      "आठवड्यातून किमान एकदा पानांची पाहणी करा आणि किडींचा प्रादुर्भाव किंवा असामान्य हवामान असल्यास पाहणी वाढवा.",

    monitor: [
      "पाने पिवळी किंवा फिकट होणे.",
      "पाने वाकडी होणे.",
      "डाग किंवा जखमा.",
      "रसशोषक किडींची इजा.",
      "पानांची असामान्य वाढ.",
      "पिकाची एकूण जोमदार वाढ."
    ],

    fertilizer: [
      "पानांचा प्रत्येक रंगबदल नत्राच्या कमतरतेमुळेच होतो असे समजू नका.",
      "अतिरिक्त पोषकद्रव्ये देण्याचा निर्णय माती चाचणी आणि पिकाची गरज पाहून घ्या.",
      "अति नत्र टाळा कारण त्यामुळे अनावश्यक पर्णवाढ होऊ शकते."
    ],

    irrigation: [
      "मूळ क्षेत्रात पुरेशी आर्द्रता राखा.",
      "अतिशय कोरडेपणा आणि दीर्घकाळ पाणी साचणे दोन्ही टाळा."
    ],

    pestCare: [
      "पानांच्या खालच्या बाजूस रसशोषक किडी आणि अंडी तपासा.",
      "गरज नसताना फवारणी करण्याऐवजी किडींच्या संख्येतील बदलावर लक्ष ठेवा."
    ],

    soilCare: [
      "जमिनीचा चांगला निचरा ठेवा आणि मूळ क्षेत्र खूप घट्ट होऊ देऊ नका."
    ],

    weatherCare: [
      "जोरदार पावसानंतर आणि दीर्घकाळ उष्ण हवामानात पाहणी वाढवा."
    ],

    caution:
      "पानांची लक्षणे पोषण, किडी, रोग, पाण्याचा ताण किंवा पर्यावरणीय परिस्थितीमुळे दिसू शकतात; उपाय करण्यापूर्वी संभाव्य कारण ओळखा."
  }
},


/* =======================================================
   6. RICE — VEGETATIVE — HEAVY RAIN
======================================================= */

{
  id: "rice_vegetative_heavy_rain",
  crop: "rice",
  stage: "vegetative",
  state: "*",
  district: "*",
  question: "heavy rain",
  matchScore: 96,
  source: "Rice + Vegetative growth + Heavy rainfall management",
  language: "en",

  sections: {
    whatToDo: [
      "Inspect field drainage after heavy rainfall.",
      "Check for prolonged standing water and damaged plants.",
      "Avoid unnecessary irrigation immediately after substantial rainfall.",
      "Inspect the crop for disease symptoms after prolonged wet conditions."
    ],

    whenToDo:
      "Inspect the field as soon as practical after heavy rainfall and continue monitoring during wet weather.",

    monitor: [
      "Standing water.",
      "Leaf yellowing.",
      "Plant lodging.",
      "Disease lesions.",
      "Root-zone condition.",
      "Crop recovery."
    ],

    fertilizer: [
      "Do not immediately reapply fertilizer after heavy rainfall without assessing nutrient loss and crop condition.",
      "Base additional nutrient application on crop stage, soil condition and local recommendation."
    ],

    irrigation: [
      "Reduce or stop irrigation when rainfall has already supplied sufficient soil moisture.",
      "Restore irrigation only after assessing field moisture and drainage."
    ],

    pestCare: [
      "Increase disease monitoring during prolonged wet and humid conditions."
    ],

    soilCare: [
      "Maintain field drainage where excessive water is harmful.",
      "Avoid unnecessary soil disturbance when the field is excessively wet."
    ],

    weatherCare: [
      "Continue monitoring rainfall forecasts and field water levels after heavy rain."
    ],

    caution:
      "Do not make fertilizer or irrigation decisions immediately after rainfall without checking actual field conditions."
  }
},

{
  id: "rice_vegetative_heavy_rain_hi",
  crop: "rice",
  stage: "vegetative",
  state: "*",
  district: "*",
  question: "heavy rain",
  matchScore: 96,
  source: "Rice + Vegetative growth + Heavy rainfall management",
  language: "hi",

  sections: {
    whatToDo: [
      "भारी वर्षा के बाद खेत की जल निकासी की जांच करें।",
      "लंबे समय तक पानी जमा रहने और क्षतिग्रस्त पौधों की जांच करें।",
      "पर्याप्त वर्षा के तुरंत बाद अनावश्यक सिंचाई न करें।",
      "लंबे समय तक गीली परिस्थितियों में रोग के लक्षणों की निगरानी करें।"
    ],

    whenToDo:
      "भारी वर्षा के बाद जितनी जल्दी संभव हो खेत की जांच करें और गीले मौसम में निगरानी जारी रखें।",

    monitor: [
      "खेत में जमा पानी।",
      "पत्तियों का पीला पड़ना।",
      "पौधों का गिरना।",
      "रोग के धब्बे या घाव।",
      "जड़ क्षेत्र की स्थिति।",
      "फसल की पुनः वृद्धि।"
    ],

    fertilizer: [
      "भारी वर्षा के तुरंत बाद बिना फसल की स्थिति और पोषक तत्वों के संभावित नुकसान का आकलन किए दोबारा उर्वरक न डालें।",
      "अतिरिक्त पोषक तत्व फसल अवस्था, मृदा स्थिति और स्थानीय अनुशंसा के आधार पर दें।"
    ],

    irrigation: [
      "यदि वर्षा से पर्याप्त नमी मिल चुकी है तो सिंचाई कम करें या रोकें।",
      "सिंचाई फिर शुरू करने से पहले खेत की नमी और जल निकासी जांचें।"
    ],

    pestCare: [
      "लंबे समय तक गीले और आर्द्र मौसम में रोग की निगरानी बढ़ाएं।"
    ],

    soilCare: [
      "जहां अधिक पानी हानिकारक हो वहां उचित जल निकासी बनाए रखें।",
      "अत्यधिक गीली मिट्टी में अनावश्यक जुताई या मिट्टी की छेड़छाड़ से बचें।"
    ],

    weatherCare: [
      "भारी वर्षा के बाद मौसम पूर्वानुमान और खेत में पानी के स्तर की निगरानी करते रहें।"
    ],

    caution:
      "वर्षा के तुरंत बाद खेत की वास्तविक स्थिति देखे बिना उर्वरक या सिंचाई का निर्णय न लें।"
  }
},

{
  id: "rice_vegetative_heavy_rain_mr",
  crop: "rice",
  stage: "vegetative",
  state: "*",
  district: "*",
  question: "heavy rain",
  matchScore: 96,
  source: "Rice + Vegetative growth + Heavy rainfall management",
  language: "mr",

  sections: {
    whatToDo: [
      "जोरदार पावसानंतर शेतातील निचऱ्याची व्यवस्था तपासा.",
      "दीर्घकाळ पाणी साचले आहे का आणि झाडांचे नुकसान झाले आहे का ते तपासा.",
      "पुरेसा पाऊस झाल्यानंतर लगेच अनावश्यक सिंचन करू नका.",
      "दीर्घकाळ ओलसर हवामानानंतर रोगांची लक्षणे तपासा."
    ],

    whenToDo:
      "जोरदार पावसानंतर शक्य तितक्या लवकर शेताची पाहणी करा आणि ओलसर हवामानात नियमित निरीक्षण सुरू ठेवा.",

    monitor: [
      "शेतात साचलेले पाणी.",
      "पाने पिवळी पडणे.",
      "पीक लोळणे.",
      "रोगांचे डाग किंवा जखमा.",
      "मूळ क्षेत्राची स्थिती.",
      "पिकाची पुनर्वाढ."
    ],

    fertilizer: [
      "जोरदार पावसानंतर पोषकद्रव्यांचे नुकसान आणि पिकाची स्थिती तपासल्याशिवाय लगेच पुन्हा खत देऊ नका.",
      "अतिरिक्त पोषकद्रव्ये पिकाची अवस्था, मातीची स्थिती आणि स्थानिक शिफारशीनुसार द्या."
    ],

    irrigation: [
      "पावसामुळे पुरेशी आर्द्रता मिळाली असल्यास सिंचन कमी करा किंवा थांबवा.",
      "सिंचन पुन्हा सुरू करण्यापूर्वी मातीतील आर्द्रता आणि निचरा तपासा."
    ],

    pestCare: [
      "दीर्घकाळ ओलसर आणि दमट हवामानात रोगांची पाहणी वाढवा."
    ],

    soilCare: [
      "जास्त पाणी हानिकारक असल्यास योग्य निचरा ठेवा.",
      "अतिशय ओली माती असताना अनावश्यक मशागत किंवा मातीची हालचाल टाळा."
    ],

    weatherCare: [
      "जोरदार पावसानंतर हवामानाचा अंदाज आणि शेतातील पाण्याची पातळी तपासत राहा."
    ],

    caution:
      "पावसानंतर शेताची प्रत्यक्ष स्थिती तपासल्याशिवाय खत किंवा सिंचनाचा निर्णय घेऊ नका."
  }
},


/* =======================================================
   7. MAIZE — FLOWERING — HEAT
======================================================= */

{
  id: "maize_flowering_heat",
  crop: "maize",
  stage: "flowering",
  state: "*",
  district: "*",
  question: "hot weather",
  matchScore: 96,
  source: "Maize + Flowering + Heat stress management",
  language: "en",

  sections: {
    whatToDo: [
      "Maintain adequate soil moisture during flowering and pollination.",
      "Avoid severe moisture stress during tasseling and silking.",
      "Inspect the crop for leaf rolling and premature drying.",
      "Adjust irrigation according to soil moisture, rainfall and local crop conditions."
    ],

    whenToDo:
      "Monitor moisture and crop stress frequently during hot weather, especially around tasseling and silking.",

    monitor: [
      "Leaf rolling.",
      "Leaf drying.",
      "Tassel and silk development.",
      "Soil moisture.",
      "Kernel set after pollination."
    ],

    fertilizer: [
      "Avoid applying fertilizer only as a response to heat stress.",
      "Maintain balanced nutrition according to crop stage and soil condition."
    ],

    irrigation: [
      "Prevent severe moisture stress during flowering.",
      "Use available efficient irrigation methods where practical."
    ],

    pestCare: [
      "Continue regular scouting for insects even during heat stress."
    ],

    soilCare: [
      "Maintain suitable root-zone moisture and drainage."
    ],

    weatherCare: [
      "Increase monitoring during prolonged high temperatures and dry winds."
    ],

    caution:
      "Heat stress management depends strongly on crop stage and soil moisture; avoid unnecessary irrigation when the root zone is already adequately wet."
  }
},

{
  id: "maize_flowering_heat_hi",
  crop: "maize",
  stage: "flowering",
  state: "*",
  district: "*",
  question: "hot weather",
  matchScore: 96,
  source: "Maize + Flowering + Heat stress management",
  language: "hi",

  sections: {
    whatToDo: [
      "फूल आने और परागण के समय पर्याप्त मिट्टी की नमी बनाए रखें।",
      "टैसलिंग और सिल्किंग के दौरान अत्यधिक नमी तनाव से बचें।",
      "पत्तियों के मुड़ने और समय से पहले सूखने की निगरानी करें।",
      "मिट्टी की नमी, वर्षा और स्थानीय फसल स्थिति के अनुसार सिंचाई समायोजित करें।"
    ],

    whenToDo:
      "गर्म मौसम में नमी और फसल तनाव की बार-बार निगरानी करें, विशेषकर टैसलिंग और सिल्किंग के आसपास।",

    monitor: [
      "पत्तियों का मुड़ना।",
      "पत्तियों का सूखना।",
      "टैसल और सिल्क का विकास।",
      "मिट्टी की नमी।",
      "परागण के बाद दाना लगना।"
    ],

    fertilizer: [
      "गर्मी के तनाव के कारण केवल प्रतिक्रिया के रूप में उर्वरक न डालें।",
      "फसल की अवस्था और मृदा स्थिति के अनुसार संतुलित पोषण बनाए रखें।"
    ],

    irrigation: [
      "फूल आने के दौरान अत्यधिक नमी तनाव से बचाएं।",
      "जहां संभव हो उपलब्ध कुशल सिंचाई पद्धतियों का उपयोग करें।"
    ],

    pestCare: [
      "गर्मी के तनाव के दौरान भी नियमित रूप से कीटों की निगरानी जारी रखें।"
    ],

    soilCare: [
      "जड़ क्षेत्र में उचित नमी और जल निकासी बनाए रखें।"
    ],

    weatherCare: [
      "लंबे समय तक अधिक तापमान और शुष्क हवाओं के दौरान निगरानी बढ़ाएं।"
    ],

    caution:
      "गर्मी के तनाव का प्रबंधन फसल की अवस्था और मिट्टी की नमी पर निर्भर करता है; पर्याप्त नमी होने पर अनावश्यक सिंचाई न करें।"
  }
},

{
  id: "maize_flowering_heat_mr",
  crop: "maize",
  stage: "flowering",
  state: "*",
  district: "*",
  question: "hot weather",
  matchScore: 96,
  source: "Maize + Flowering + Heat stress management",
  language: "mr",

  sections: {
    whatToDo: [
      "फुलोऱ्याच्या आणि परागीभवनाच्या काळात जमिनीत पुरेशी आर्द्रता राखा.",
      "टॅसलिंग आणि सिल्किंगच्या काळात तीव्र पाण्याचा ताण टाळा.",
      "पाने वाकडी होणे आणि अकाली सुकणे तपासा.",
      "मातीतील आर्द्रता, पाऊस आणि पिकाच्या स्थितीनुसार सिंचनाचे नियोजन बदला."
    ],

    whenToDo:
      "उष्ण हवामानात आर्द्रता आणि पिकावरील ताण वारंवार तपासा, विशेषतः टॅसलिंग आणि सिल्किंगच्या काळात.",

    monitor: [
      "पाने वाकडी होणे.",
      "पाने सुकणे.",
      "टॅसल आणि सिल्कची वाढ.",
      "मातीतील आर्द्रता.",
      "परागीभवनानंतर दाणे लागण्याची स्थिती."
    ],

    fertilizer: [
      "उष्णतेच्या ताणामुळे लगेच खत देऊ नका.",
      "पिकाची अवस्था आणि मातीची स्थिती पाहून संतुलित पोषण राखा."
    ],

    irrigation: [
      "फुलोऱ्याच्या काळात तीव्र आर्द्रता ताण टाळा.",
      "शक्य असल्यास उपलब्ध कार्यक्षम सिंचन पद्धती वापरा."
    ],

    pestCare: [
      "उष्णतेचा ताण असतानाही किडींची नियमित पाहणी सुरू ठेवा."
    ],

    soilCare: [
      "मूळ क्षेत्रात योग्य आर्द्रता आणि निचरा राखा."
    ],

    weatherCare: [
      "दीर्घकाळ जास्त तापमान आणि कोरडे वारे असल्यास पाहणी वाढवा."
    ],

    caution:
      "उष्णतेच्या ताणाचे व्यवस्थापन पिकाची अवस्था आणि मातीतील आर्द्रतेवर अवलंबून असते; मातीमध्ये पुरेशी आर्द्रता असल्यास अनावश्यक सिंचन करू नका."
  }
},


/* =======================================================
   8. SOYBEAN — POD FORMATION — WEATHER
======================================================= */

{
  id: "soybean_pod_formation_weather",
  crop: "soybean",
  stage: "pod_grain_formation",
  state: "*",
  district: "*",
  question: "weather care",
  matchScore: 95,
  source: "Soybean + Pod formation + Weather management",
  language: "en",

  sections: {
    whatToDo: [
      "Monitor the crop closely during pod formation.",
      "Avoid unnecessary field operations when the soil is excessively wet.",
      "Inspect plants after prolonged rainfall for disease symptoms and lodging.",
      "Maintain suitable drainage."
    ],

    whenToDo:
      "Inspect the crop after major weather events and continue regular monitoring during pod formation.",

    monitor: [
      "Pod development.",
      "Leaf yellowing.",
      "Disease spots.",
      "Plant lodging.",
      "Soil moisture.",
      "Standing water."
    ],

    fertilizer: [
      "Do not apply additional fertilizer simply because weather conditions changed.",
      "Assess crop nutrient status and soil condition before any corrective application."
    ],

    irrigation: [
      "Avoid irrigation when rainfall has already supplied adequate moisture.",
      "Restore irrigation only when soil moisture becomes limiting."
    ],

    pestCare: [
      "Inspect leaves and pods for insect feeding and disease symptoms."
    ],

    soilCare: [
      "Maintain drainage and avoid prolonged saturation."
    ],

    weatherCare: [
      "Increase scouting after heavy rainfall, high humidity or sudden weather changes."
    ],

    caution:
      "Weather-related crop stress should be assessed from actual field conditions rather than weather alone."
  }
},

{
  id: "soybean_pod_formation_weather_hi",
  crop: "soybean",
  stage: "pod_grain_formation",
  state: "*",
  district: "*",
  question: "weather care",
  matchScore: 95,
  source: "Soybean + Pod formation + Weather management",
  language: "hi",

  sections: {
    whatToDo: [
      "फली बनने की अवस्था में फसल की नियमित निगरानी करें।",
      "मिट्टी बहुत गीली होने पर अनावश्यक खेत कार्य से बचें।",
      "लंबी वर्षा के बाद रोग के लक्षण और पौधों के गिरने की जांच करें।",
      "उचित जल निकासी बनाए रखें।"
    ],

    whenToDo:
      "महत्वपूर्ण मौसम घटना के बाद फसल की जांच करें और फली बनने के दौरान नियमित निगरानी जारी रखें।",

    monitor: [
      "फलियों का विकास।",
      "पत्तियों का पीला पड़ना।",
      "रोग के धब्बे।",
      "पौधों का गिरना।",
      "मिट्टी की नमी।",
      "खेत में जमा पानी।"
    ],

    fertilizer: [
      "केवल मौसम बदलने के कारण अतिरिक्त उर्वरक न डालें।",
      "सुधारात्मक पोषक तत्व देने से पहले फसल की पोषण स्थिति और मिट्टी की स्थिति जांचें।"
    ],

    irrigation: [
      "यदि वर्षा से पर्याप्त नमी मिल चुकी है तो सिंचाई न करें।",
      "मिट्टी की नमी कम होने पर ही सिंचाई दोबारा शुरू करें।"
    ],

    pestCare: [
      "पत्तियों और फलियों में कीटों की क्षति तथा रोग के लक्षण देखें।"
    ],

    soilCare: [
      "जल निकासी बनाए रखें और लंबे समय तक पानी जमा न होने दें।"
    ],

    weatherCare: [
      "भारी वर्षा, अधिक आर्द्रता या अचानक मौसम परिवर्तन के बाद निगरानी बढ़ाएं।"
    ],

    caution:
      "मौसम से संबंधित फसल तनाव का निर्णय केवल मौसम देखकर नहीं बल्कि खेत की वास्तविक स्थिति देखकर करें।"
  }
},

{
  id: "soybean_pod_formation_weather_mr",
  crop: "soybean",
  stage: "pod_grain_formation",
  state: "*",
  district: "*",
  question: "weather care",
  matchScore: 95,
  source: "Soybean + Pod formation + Weather management",
  language: "mr",

  sections: {
    whatToDo: [
      "शेंगा तयार होण्याच्या अवस्थेत पिकाची नियमित पाहणी करा.",
      "माती खूप ओली असल्यास अनावश्यक शेतातील कामे टाळा.",
      "दीर्घकाळ पावसानंतर रोगांची लक्षणे आणि पीक लोळण्याची स्थिती तपासा.",
      "योग्य निचरा राखा."
    ],

    whenToDo:
      "महत्त्वाच्या हवामान बदलानंतर पिकाची पाहणी करा आणि शेंगा तयार होण्याच्या काळात नियमित निरीक्षण सुरू ठेवा.",

    monitor: [
      "शेंगांची वाढ.",
      "पाने पिवळी पडणे.",
      "रोगांचे डाग.",
      "पीक लोळणे.",
      "मातीतील आर्द्रता.",
      "शेतात साचलेले पाणी."
    ],

    fertilizer: [
      "फक्त हवामान बदलले म्हणून अतिरिक्त खत देऊ नका.",
      "सुधारात्मक पोषकद्रव्ये देण्यापूर्वी पिकाची पोषण स्थिती आणि मातीची स्थिती तपासा."
    ],

    irrigation: [
      "पावसामुळे पुरेशी आर्द्रता मिळाली असल्यास सिंचन करू नका.",
      "मातीतील आर्द्रता कमी झाल्यावरच सिंचन पुन्हा सुरू करा."
    ],

    pestCare: [
      "पाने आणि शेंगांवर किडींची इजा तसेच रोगांची लक्षणे तपासा."
    ],

    soilCare: [
      "निचरा चांगला ठेवा आणि दीर्घकाळ पाणी साचू देऊ नका."
    ],

    weatherCare: [
      "जोरदार पाऊस, जास्त आर्द्रता किंवा अचानक हवामान बदलानंतर पाहणी वाढवा."
    ],

    caution:
      "हवामानाशी संबंधित पिकावरील ताणाचा निर्णय केवळ हवामान पाहून न घेता शेतातील प्रत्यक्ष स्थिती पाहून घ्या."
  }
},


/* =======================================================
   9. CHILLI — FRUITING — FRUIT DROP
======================================================= */

{
  id: "chilli_fruiting_fruit_drop",
  crop: "chilli",
  stage: "fruiting",
  state: "*",
  district: "*",
  question: "fruit drop",
  matchScore: 96,
  source: "Chilli + Fruiting + Fruit drop management",
  language: "en",

  sections: {
    whatToDo: [
      "Maintain relatively uniform soil moisture during fruit development.",
      "Avoid severe moisture stress followed by excessive irrigation.",
      "Inspect fruits and flowers for pest damage.",
      "Maintain balanced nutrition and avoid excessive nitrogen."
    ],

    whenToDo:
      "Monitor fruit drop regularly and inspect plants immediately when the level of fruit drop increases.",

    monitor: [
      "Dropped flowers and fruits.",
      "Fruit size.",
      "Leaf colour.",
      "Soil moisture.",
      "Thrips and other pest activity.",
      "Fruit lesions."
    ],

    fertilizer: [
      "Avoid excessive nitrogen during fruiting.",
      "Base additional potassium and other nutrients on crop requirement and soil condition.",
      "Do not apply fertilizer without confirming the likely cause of fruit drop."
    ],

    irrigation: [
      "Maintain consistent root-zone moisture.",
      "Avoid prolonged dry periods and waterlogging."
    ],

    pestCare: [
      "Inspect flowers, young fruits and leaf undersides for thrips and other pests."
    ],

    soilCare: [
      "Maintain good drainage and healthy root-zone conditions."
    ],

    weatherCare: [
      "Increase monitoring during extreme heat, heavy rainfall and sudden weather changes."
    ],

    caution:
      "Fruit drop may result from moisture stress, temperature, pollination, nutrition, pests or disease; diagnose the likely cause before intervention."
  }
},

{
  id: "chilli_fruiting_fruit_drop_hi",
  crop: "chilli",
  stage: "fruiting",
  state: "*",
  district: "*",
  question: "fruit drop",
  matchScore: 96,
  source: "Chilli + Fruiting + Fruit drop management",
  language: "hi",

  sections: {
    whatToDo: [
      "फल विकास के दौरान मिट्टी की नमी अपेक्षाकृत समान बनाए रखें।",
      "अत्यधिक सूखने के बाद अचानक अधिक सिंचाई करने से बचें।",
      "फलों और फूलों में कीट क्षति की जांच करें।",
      "संतुलित पोषण बनाए रखें और अत्यधिक नाइट्रोजन से बचें।"
    ],

    whenToDo:
      "फलों के झड़ने की नियमित निगरानी करें और फल झड़ना बढ़ने पर तुरंत पौधों की जांच करें।",

    monitor: [
      "गिरे हुए फूल और फल।",
      "फलों का आकार।",
      "पत्तियों का रंग।",
      "मिट्टी की नमी।",
      "थ्रिप्स और अन्य कीट गतिविधि।",
      "फलों पर घाव या धब्बे।"
    ],

    fertilizer: [
      "फल आने के दौरान अत्यधिक नाइट्रोजन से बचें।",
      "पोटाश और अन्य पोषक तत्व फसल की आवश्यकता और मृदा स्थिति के अनुसार दें।",
      "फल झड़ने का कारण जाने बिना उर्वरक न डालें।"
    ],

    irrigation: [
      "जड़ क्षेत्र में समान नमी बनाए रखें।",
      "लंबे समय तक सूखापन और जलभराव दोनों से बचें।"
    ],

    pestCare: [
      "फूलों, छोटे फलों और पत्तियों की निचली सतह पर थ्रिप्स तथा अन्य कीटों की जांच करें।"
    ],

    soilCare: [
      "अच्छी जल निकासी और स्वस्थ जड़ क्षेत्र बनाए रखें।"
    ],

    weatherCare: [
      "अत्यधिक गर्मी, भारी वर्षा और अचानक मौसम परिवर्तन के दौरान निगरानी बढ़ाएं।"
    ],

    caution:
      "फल झड़ना नमी तनाव, तापमान, परागण, पोषण, कीट या रोग के कारण हो सकता है; उपाय से पहले संभावित कारण की पहचान करें।"
  }
},

{
  id: "chilli_fruiting_fruit_drop_mr",
  crop: "chilli",
  stage: "fruiting",
  state: "*",
  district: "*",
  question: "fruit drop",
  matchScore: 96,
  source: "Chilli + Fruiting + Fruit drop management",
  language: "mr",

  sections: {
    whatToDo: [
      "फळांच्या वाढीच्या काळात जमिनीतील आर्द्रता तुलनेने समान राखा.",
      "अतिशय कोरडेपणानंतर अचानक जास्त सिंचन करणे टाळा.",
      "फळे आणि फुलांवरील किडींची इजा तपासा.",
      "संतुलित पोषण राखा आणि अति नत्र टाळा."
    ],

    whenToDo:
      "फळगळ नियमितपणे तपासा आणि फळगळ वाढल्यास त्वरित पिकाची पाहणी करा.",

    monitor: [
      "गळलेली फुले आणि फळे.",
      "फळांचा आकार.",
      "पानांचा रंग.",
      "मातीतील आर्द्रता.",
      "थ्रिप्स आणि इतर किडींची हालचाल.",
      "फळांवरील जखमा किंवा डाग."
    ],

    fertilizer: [
      "फळधारणेच्या काळात अति नत्र देणे टाळा.",
      "पालाश आणि इतर पोषकद्रव्ये पिकाची गरज आणि मातीची स्थिती पाहून द्या.",
      "फळगळचे कारण समजल्याशिवाय खत देऊ नका."
    ],

    irrigation: [
      "मूळ क्षेत्रात समान आर्द्रता राखा.",
      "दीर्घकाळ कोरडेपणा आणि पाणी साचणे दोन्ही टाळा."
    ],

    pestCare: [
      "फुले, कोवळी फळे आणि पानांच्या खालच्या बाजूस थ्रिप्स व इतर किडींची पाहणी करा."
    ],

    soilCare: [
      "जमिनीचा चांगला निचरा आणि निरोगी मूळ क्षेत्र राखा."
    ],

    weatherCare: [
      "अति उष्णता, जोरदार पाऊस आणि अचानक हवामान बदलाच्या काळात पाहणी वाढवा."
    ],

    caution:
      "फळगळ आर्द्रतेचा ताण, तापमान, परागीभवन, पोषण, किडी किंवा रोगामुळे होऊ शकते; उपाय करण्यापूर्वी संभाव्य कारण ओळखा."
  }
},


/* =======================================================
   10. GRAPE — FRUIT DEVELOPMENT — FRUIT CARE
======================================================= */

{
  id: "grape_fruit_development_fruit_care",
  crop: "grape",
  stage: "fruit_development",
  state: "*",
  district: "*",
  question: "fruit care",
  matchScore: 96,
  source: "Grape + Fruit development + Fruit care",
  language: "en",

  sections: {
    whatToDo: [
      "Monitor bunch development and fruit uniformity regularly.",
      "Maintain suitable root-zone moisture and avoid abrupt irrigation changes.",
      "Maintain canopy management according to the vineyard system.",
      "Inspect bunches for disease, cracking and insect injury."
    ],

    whenToDo:
      "Inspect developing bunches frequently and adjust irrigation and canopy practices according to vineyard condition and weather.",

    monitor: [
      "Berry size.",
      "Bunch uniformity.",
      "Berry cracking.",
      "Disease symptoms.",
      "Canopy density.",
      "Fruit colour development."
    ],

    fertilizer: [
      "Use nutrient applications according to vineyard age, soil test and crop requirement.",
      "Avoid excessive nitrogen during fruit development.",
      "Do not apply micronutrients routinely without evidence of deficiency or local recommendation."
    ],

    irrigation: [
      "Maintain suitable root-zone moisture.",
      "Avoid severe wet-dry fluctuations."
    ],

    pestCare: [
      "Inspect bunches and leaves regularly for insect and disease symptoms.",
      "Improve canopy aeration where excessive density creates a humid microclimate."
    ],

    soilCare: [
      "Maintain drainage and avoid root-zone waterlogging."
    ],

    weatherCare: [
      "Increase disease monitoring during humid or rainy periods.",
      "Adjust irrigation after rainfall."
    ],

    caution:
      "Grape nutrient and irrigation requirements vary with vineyard system, soil and crop load; use local recommendations for exact rates."
  }
},

{
  id: "grape_fruit_development_fruit_care_hi",
  crop: "grape",
  stage: "fruit_development",
  state: "*",
  district: "*",
  question: "fruit care",
  matchScore: 96,
  source: "Grape + Fruit development + Fruit care",
  language: "hi",

  sections: {
    whatToDo: [
      "गुच्छों के विकास और फलों की एकरूपता की नियमित निगरानी करें।",
      "जड़ क्षेत्र में उचित नमी रखें और सिंचाई में अचानक बदलाव से बचें।",
      "द्राक्ष बाग प्रणाली के अनुसार उचित कैनोपी प्रबंधन करें।",
      "गुच्छों में रोग, दरार और कीट क्षति की जांच करें।"
    ],

    whenToDo:
      "बढ़ते गुच्छों की बार-बार जांच करें और बाग की स्थिति तथा मौसम के अनुसार सिंचाई और कैनोपी प्रबंधन समायोजित करें।",

    monitor: [
      "बेरी का आकार।",
      "गुच्छों की एकरूपता।",
      "बेरी में दरार।",
      "रोग के लक्षण।",
      "कैनोपी की घनता।",
      "फलों का रंग विकास।"
    ],

    fertilizer: [
      "बाग की आयु, मृदा परीक्षण और फसल की आवश्यकता के अनुसार पोषक तत्व दें।",
      "फल विकास के दौरान अत्यधिक नाइट्रोजन से बचें।",
      "सूक्ष्म पोषक तत्वों को बिना कमी के प्रमाण या स्थानीय अनुशंसा के नियमित रूप से न दें।"
    ],

    irrigation: [
      "जड़ क्षेत्र में उचित नमी बनाए रखें।",
      "अत्यधिक गीली और सूखी स्थिति के अचानक चक्र से बचें।"
    ],

    pestCare: [
      "गुच्छों और पत्तियों में कीट तथा रोग के लक्षण नियमित रूप से देखें।",
      "अत्यधिक घनी कैनोपी से बनने वाली नमी को कम करने के लिए उचित वायु संचार बनाए रखें।"
    ],

    soilCare: [
      "अच्छी जल निकासी बनाए रखें और जड़ क्षेत्र में पानी जमा न होने दें।"
    ],

    weatherCare: [
      "नम या वर्षा वाले मौसम में रोग की निगरानी बढ़ाएं।",
      "वर्षा के बाद सिंचाई समायोजित करें।"
    ],

    caution:
      "द्राक्ष की पोषण और सिंचाई आवश्यकता बाग प्रणाली, मिट्टी और फसल भार के अनुसार बदलती है; सटीक मात्रा के लिए स्थानीय अनुशंसा का उपयोग करें।"
  }
},

{
  id: "grape_fruit_development_fruit_care_mr",
  crop: "grape",
  stage: "fruit_development",
  state: "*",
  district: "*",
  question: "fruit care",
  matchScore: 96,
  source: "Grape + Fruit development + Fruit care",
  language: "mr",

  sections: {
    whatToDo: [
      "घडांची वाढ आणि फळांची एकसमानता नियमित तपासा.",
      "मूळ क्षेत्रात योग्य आर्द्रता राखा आणि सिंचनात अचानक बदल टाळा.",
      "द्राक्ष बागेच्या पद्धतीनुसार योग्य पर्णसंभार व्यवस्थापन करा.",
      "घडांवर रोग, तडे आणि किडींची इजा तपासा."
    ],

    whenToDo:
      "वाढणाऱ्या घडांची वारंवार पाहणी करा आणि बागेची स्थिती व हवामानानुसार सिंचन व पर्णसंभार व्यवस्थापन बदला.",

    monitor: [
      "द्राक्षांच्या मण्यांचा आकार.",
      "घडांची एकसमानता.",
      "मण्यांना तडे जाणे.",
      "रोगांची लक्षणे.",
      "पर्णसंभाराची दाटी.",
      "फळांचा रंग विकसित होणे."
    ],

    fertilizer: [
      "बागेचे वय, माती चाचणी आणि पिकाची गरज पाहून पोषकद्रव्ये द्या.",
      "फळांच्या वाढीच्या काळात अति नत्र टाळा.",
      "कमतरतेचे पुरावे किंवा स्थानिक शिफारस नसताना सूक्ष्म पोषकद्रव्ये नियमितपणे देऊ नका."
    ],

    irrigation: [
      "मूळ क्षेत्रात योग्य आर्द्रता राखा.",
      "अति ओले आणि कोरडेपणाचे अचानक चक्र टाळा."
    ],

    pestCare: [
      "घड आणि पानांवर किडी व रोगांची नियमित पाहणी करा.",
      "अति दाट पर्णसंभारामुळे दमट वातावरण तयार होत असल्यास हवा खेळती राहील याची काळजी घ्या."
    ],

    soilCare: [
      "जमिनीचा चांगला निचरा ठेवा आणि मूळ क्षेत्रात पाणी साचू देऊ नका."
    ],

    weatherCare: [
      "दमट किंवा पावसाळी हवामानात रोगांची पाहणी वाढवा.",
      "पावसानंतर सिंचनाचे नियोजन बदला."
    ],

    caution:
      "द्राक्षांची पोषण आणि सिंचनाची गरज बाग पद्धती, माती आणि पिकाच्या भारानुसार बदलते; अचूक मात्रेसाठी स्थानिक शिफारशीचा वापर करा."
  }
},


/* =======================================================
   11. BANANA — FRUIT DEVELOPMENT — FRUIT QUALITY
======================================================= */

{
  id: "banana_fruit_development_quality",
  crop: "banana",
  stage: "fruit_development",
  state: "*",
  district: "*",
  question: "fruit quality",
  matchScore: 96,
  source: "Banana + Fruit development + Fruit quality",
  language: "en",

  sections: {
    whatToDo: [
      "Maintain adequate and relatively uniform moisture during bunch and fruit development.",
      "Support balanced nutrition according to crop stage and soil condition.",
      "Inspect bunches for physical damage, pest injury and disease symptoms.",
      "Maintain good field sanitation."
    ],

    whenToDo:
      "Inspect developing bunches regularly and adjust irrigation and nutrition according to crop condition.",

    monitor: [
      "Bunch size.",
      "Fruit filling.",
      "Leaf colour.",
      "Fruit blemishes.",
      "Disease symptoms.",
      "Soil moisture."
    ],

    fertilizer: [
      "Banana is nutrient-demanding, but fertilizer rates should be based on soil, crop age and local recommendation.",
      "Avoid excessive nitrogen that can produce excessive vegetative growth.",
      "Potassium management is important for fruit development, but exact rates should follow local recommendations."
    ],

    irrigation: [
      "Maintain adequate root-zone moisture.",
      "Avoid prolonged waterlogging and severe drying."
    ],

    pestCare: [
      "Inspect leaves, pseudostem and bunches for pest activity and disease symptoms."
    ],

    soilCare: [
      "Maintain good drainage and adequate organic matter according to the production system."
    ],

    weatherCare: [
      "Protect the crop from prolonged moisture stress and monitor after heavy rainfall."
    ],

    caution:
      "Exact fertilizer quantities for banana should be selected according to cultivar, crop age, soil test and local recommendation."
  }
},

{
  id: "banana_fruit_development_quality_hi",
  crop: "banana",
  stage: "fruit_development",
  state: "*",
  district: "*",
  question: "fruit quality",
  matchScore: 96,
  source: "Banana + Fruit development + Fruit quality",
  language: "hi",

  sections: {
    whatToDo: [
      "गुच्छे और फलों के विकास के दौरान पर्याप्त और अपेक्षाकृत समान नमी बनाए रखें।",
      "फसल अवस्था और मृदा स्थिति के अनुसार संतुलित पोषण दें।",
      "गुच्छों में शारीरिक क्षति, कीट क्षति और रोग के लक्षण देखें।",
      "खेत की स्वच्छता बनाए रखें।"
    ],

    whenToDo:
      "विकसित हो रहे गुच्छों की नियमित जांच करें और फसल की स्थिति के अनुसार सिंचाई तथा पोषण समायोजित करें।",

    monitor: [
      "गुच्छे का आकार।",
      "फलों का भराव।",
      "पत्तियों का रंग।",
      "फलों पर दाग या क्षति।",
      "रोग के लक्षण।",
      "मिट्टी की नमी।"
    ],

    fertilizer: [
      "केले की पोषक तत्वों की आवश्यकता अधिक होती है, लेकिन उर्वरक मात्रा मृदा, फसल की आयु और स्थानीय अनुशंसा पर आधारित होनी चाहिए।",
      "अत्यधिक नाइट्रोजन से बचें क्योंकि इससे अत्यधिक वनस्पतिक वृद्धि हो सकती है।",
      "फल विकास के लिए पोटाश महत्वपूर्ण है, लेकिन सटीक मात्रा स्थानीय अनुशंसा के अनुसार दें।"
    ],

    irrigation: [
      "जड़ क्षेत्र में पर्याप्त नमी बनाए रखें।",
      "लंबे समय तक जलभराव और अत्यधिक सूखापन दोनों से बचें।"
    ],

    pestCare: [
      "पत्तियों, तने और गुच्छों में कीट गतिविधि तथा रोग के लक्षणों की जांच करें।"
    ],

    soilCare: [
      "अच्छी जल निकासी और उत्पादन प्रणाली के अनुसार पर्याप्त जैविक पदार्थ बनाए रखें।"
    ],

    weatherCare: [
      "लंबे समय तक नमी तनाव से फसल की रक्षा करें और भारी वर्षा के बाद निगरानी करें।"
    ],

    caution:
      "केले में उर्वरक की सटीक मात्रा किस्म, फसल की आयु, मृदा परीक्षण और स्थानीय अनुशंसा के अनुसार तय की जानी चाहिए।"
  }
},

{
  id: "banana_fruit_development_quality_mr",
  crop: "banana",
  stage: "fruit_development",
  state: "*",
  district: "*",
  question: "fruit quality",
  matchScore: 96,
  source: "Banana + Fruit development + Fruit quality",
  language: "mr",

  sections: {
    whatToDo: [
      "घड आणि फळांच्या वाढीच्या काळात पुरेशी आणि तुलनेने समान आर्द्रता राखा.",
      "पिकाची अवस्था आणि मातीची स्थिती पाहून संतुलित पोषण द्या.",
      "घडांवर शारीरिक इजा, किडींची इजा आणि रोगांची लक्षणे तपासा.",
      "शेताची स्वच्छता राखा."
    ],

    whenToDo:
      "वाढणाऱ्या घडांची नियमित पाहणी करा आणि पिकाच्या स्थितीनुसार सिंचन व पोषणाचे नियोजन बदला.",

    monitor: [
      "घडाचा आकार.",
      "फळे भरण्याची स्थिती.",
      "पानांचा रंग.",
      "फळांवरील डाग किंवा इजा.",
      "रोगांची लक्षणे.",
      "मातीतील आर्द्रता."
    ],

    fertilizer: [
      "केळीला पोषकद्रव्यांची गरज जास्त असते, परंतु खताची मात्रा माती, पिकाचे वय आणि स्थानिक शिफारशीवर आधारित असावी.",
      "अति नत्र टाळा कारण त्यामुळे जास्त पर्णवाढ होऊ शकते.",
      "फळांच्या वाढीसाठी पालाश महत्त्वाचे आहे, परंतु अचूक मात्रा स्थानिक शिफारशीनुसार द्या."
    ],

    irrigation: [
      "मूळ क्षेत्रात पुरेशी आर्द्रता राखा.",
      "दीर्घकाळ पाणी साचणे आणि अतिशय कोरडेपणा दोन्ही टाळा."
    ],

    pestCare: [
      "पाने, खोड आणि घडांवर किडींची हालचाल तसेच रोगांची लक्षणे तपासा."
    ],

    soilCare: [
      "जमिनीचा चांगला निचरा आणि उत्पादन पद्धतीनुसार पुरेसा सेंद्रिय पदार्थ राखा."
    ],

    weatherCare: [
      "दीर्घकाळ आर्द्रतेचा ताण येऊ देऊ नका आणि जोरदार पावसानंतर पाहणी करा."
    ],

    caution:
      "केळीतील खताची अचूक मात्रा वाण, पिकाचे वय, माती चाचणी आणि स्थानिक शिफारशीनुसार ठरवावी."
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

]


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