const hi = {
  common: {
    appName: 'एग्रीटेक',
    continue: 'आगे बढ़ें',
    cancel: 'रद्द करें',
    save: 'सहेजें',
    loading: 'कृपया प्रतीक्षा करें...',
    retry: 'फिर से कोशिश करें',
    back: 'वापस',
    logout: 'लॉग आउट',
    language: 'भाषा',
    english: 'English',
    hindi: 'हिन्दी',
    email: 'ईमेल पता',
    password: 'पासवर्ड',
    fullName: 'पूरा नाम',
    optional: 'वैकल्पिक',
    comingSoon: 'जल्द उपलब्ध होगा',
  },
  onboarding: {
    languageTitle: 'अपनी भाषा चुनें',
    languageSubtitle: 'एग्रीटेक का उपयोग जारी रखने के लिए भाषा चुनें।',
    welcomeEyebrow: 'खेती के लिए व्यावहारिक मार्गदर्शन',
    welcomeTitle: 'हर मौसम की शुरुआत बेहतर बनाएं।',
    welcomeDescription:
      'एग्रीटेक खेती के उपयोगी साधनों को एक साथ लाता है। भाषा चुनें, साइन इन करें और मोबाइल अनुभव देखें।',
    getStarted: 'शुरू करें',
  },
  auth: {
    loginTitle: 'वापसी पर स्वागत है',
    loginSubtitle: 'एग्रीटेक डैशबोर्ड पर जाने के लिए साइन इन करें।',
    registerTitle: 'अपना खाता बनाएं',
    registerSubtitle: 'एग्रीटेक का उपयोग करने के लिए खाता बनाएं।',
    login: 'साइन इन करें',
    register: 'खाता बनाएं',
    noAccount: 'एग्रीटेक पर नए हैं?',
    haveAccount: 'पहले से खाता है?',
    createAccountLink: 'खाता बनाएं',
    signInLink: 'इसके बजाय साइन इन करें',
    registrationSuccess:
      'आपका खाता बन गया है। पंजीकृत ईमेल और पासवर्ड से साइन इन करें।',
    passwordHint: 'कम से कम 8 अक्षरों का पासवर्ड रखें।',
    loginError: 'साइन इन नहीं हो सका। कृपया फिर से कोशिश करें।',
    registerError: 'खाता नहीं बन सका। कृपया फिर से कोशिश करें।',
    emailPlaceholder: 'you@example.com',
    namePlaceholder: 'आपका नाम',
    passwordPlaceholder: 'अपना पासवर्ड दर्ज करें',
  },
  dashboard: {
    greeting: 'नमस्ते, {{name}}',
    title: 'आप किस काम से शुरुआत करना चाहेंगे?',
    subtitle: 'देखने के लिए एक साधन चुनें।',
    profile: 'प्रोफ़ाइल और सेटिंग',
  },
  features: {
    planting: 'मार्गदर्शित बुवाई',
    disease: 'रोग पहचान',
    calculators: 'कैलकुलेटर',
    schemes: 'योजनाएं और सब्सिडी',
    fertilizer: 'उर्वरक मार्गदर्शन',
    weather: 'मौसम',
    marketplace: 'बाज़ार',
    assistant: 'AI सहायक',
    placeholderTitle: '{{feature}}',
    placeholderDescription:
      'यह पेज भविष्य के विकास के लिए तैयार है। इस चरण में सुविधा का लॉजिक शामिल नहीं है।',
  },
  disease: {
    sourceTitle: 'तस्वीर का स्रोत चुनें',
    sourceSubtitle:
      'डिवाइस से पत्ती की तस्वीर चुनें या कैमरा से नई तस्वीर लें।',
    uploadOptionTitle: 'डिवाइस से अपलोड करें',
    uploadOptionDescription:
      'फोटो लाइब्रेरी से JPEG, PNG या WebP पत्ती की तस्वीर चुनें।',
    cameraOptionTitle: 'कैमरा से लें',
    cameraOptionDescription:
      'प्रभावित पत्ती की तस्वीर लेने के लिए कैमरा उपयोग करें।',
    mediaPermissionDenied:
      'फोटो लाइब्रेरी की अनुमति नहीं मिली। पत्ती की तस्वीर अपलोड करने के लिए अनुमति दें।',
    pickerError: 'फोटो लाइब्रेरी नहीं खुल सकी। फिर से कोशिश करें।',
    unsupportedImage:
      'असमर्थित तस्वीर। JPEG, PNG या WebP पत्ती की तस्वीर चुनें।',
    cameraTitle: 'रोग पहचान',
    permissionTitle: 'कैमरा अनुमति आवश्यक है',
    permissionDescription:
      'रोग पहचान के लिए प्रभावित पत्ती की तस्वीर लेने हेतु कैमरा अनुमति दें।',
    requestPermission: 'कैमरा अनुमति मांगें',
    openSettings: 'सेटिंग खोलें',
    permissionDenied: 'कैमरा अनुमति नहीं मिली।',
    permissionRequestError: 'कैमरा अनुमति नहीं मांगी जा सकी। फिर से कोशिश करें।',
    settingsError: 'डिवाइस सेटिंग नहीं खुल सकी।',
    instruction: 'प्रभावित पत्ती को फ्रेम के अंदर रखें।',
    cameraStarting: 'कैमरा शुरू हो रहा है...',
    cameraInitError: 'कैमरा शुरू नहीं हो सका। अनुमति जांचें और फिर कोशिश करें।',
    retryCamera: 'कैमरा फिर शुरू करें',
    flipCamera: 'कैमरा बदलें',
    capture: 'पत्ती की तस्वीर लें',
    captureError: 'तस्वीर नहीं ली जा सकी। फिर से कोशिश करें।',
    previewTitle: 'पत्ती की तस्वीर देखें',
    retake: 'फिर से लें',
    analyze: 'विश्लेषण करें',
    analyzing: 'पत्ती का विश्लेषण हो रहा है...',
    invalidImage:
      'यह तस्वीर स्वीकार नहीं की जा सकी। साफ JPEG, PNG या WebP पत्ती की तस्वीर चुनें या लें।',
    modelUnavailable: 'रोग पहचान अभी उपलब्ध नहीं है। कृपया बाद में कोशिश करें।',
    unexpectedResponse: 'सर्वर से रोग पहचान का अप्रत्याशित परिणाम मिला।',
    resultEyebrow: 'विश्लेषण पूरा हुआ',
    resultTitle: 'पत्ती के विश्लेषण का परिणाम',
    predictedDisease: 'अनुमानित स्थिति',
    confidenceLabel: 'मॉडल का विश्वास: {{value}}',
    confidenceDisclaimer:
      'यह मॉडल का विश्वास स्कोर है, निदान की सटीकता की गारंटी नहीं। महत्वपूर्ण निर्णय के लिए कृषि विशेषज्ञ से पुष्टि करें।',
    scanAnother: 'दूसरी पत्ती स्कैन करें',
    noResultTitle: 'दिखाने के लिए परिणाम नहीं है',
    noResultDescription:
      'पहले पत्ती की तस्वीर लेकर उसका विश्लेषण करें। सर्वर का जवाब आने पर परिणाम यहां दिखेगा।',
    noImageTitle: 'पत्ती की तस्वीर नहीं चुनी गई',
    noImageDescription:
      'विश्लेषण से पहले डिवाइस से तस्वीर चुनें या कैमरा से नई तस्वीर लें।',
    chooseAnother: 'दूसरी तस्वीर चुनें',
    imageDescription: 'रोग विश्लेषण के लिए भेजी गई पत्ती की तस्वीर',
  },
  profile: {
    title: 'प्रोफ़ाइल और सेटिंग',
    account: 'खाता',
    languageTitle: 'ऐप की भाषा',
    languageSubtitle: 'ऐप में उपयोग की जाने वाली भाषा बदलें।',
    signedOut: 'आप साइन आउट हैं।',
    logoutError: 'सहेजे गए सत्र को सुरक्षित रूप से हटाया नहीं जा सका। फिर से कोशिश करें।',
  },
  session: {
    title: 'सत्र बहाल नहीं हो सका',
    description:
      'आपका सहेजा गया साइन-इन इस डिवाइस पर मौजूद है, लेकिन एग्रीटेक इसकी पुष्टि नहीं कर सका। कनेक्शन और API सेटिंग जांचें या साइन आउट करें।',
    configuration:
      'mobile/.env में EXPO_PUBLIC_API_BASE_URL को /api पर समाप्त होने वाले FastAPI पते से सेट करें।',
    retry: 'सत्र बहाल करने की फिर कोशिश करें',
    logout: 'सहेजा गया सत्र हटाएं',
  },
  errors: {
    apiNotConfigured:
      'API पता सेट नहीं है। mobile/.env में EXPO_PUBLIC_API_BASE_URL सेट करें।',
    network:
      'सर्वर से संपर्क नहीं हो सका। कनेक्शन और API पता जांचें।',
    timeout: 'अनुरोध का समय समाप्त हो गया। कनेक्शन जांचें और फिर कोशिश करें।',
    generic: 'कुछ गड़बड़ हुई। कृपया फिर से कोशिश करें।',
    secureStorage: 'सुरक्षित स्टोरेज उपलब्ध नहीं है। ऐप फिर से शुरू करके कोशिश करें।',
    notFoundTitle: 'पेज नहीं मिला',
    notFound: 'यह स्क्रीन उपलब्ध नहीं है।',
  },
  tabs: {
    home: 'होम',
    profile: 'प्रोफ़ाइल',
  },
  accessibility: {
    selectLanguage: '{{language}} चुनें',
    openFeature: '{{feature}} खोलें',
    changeLanguage: 'ऐप की भाषा {{language}} करें',
  },
} as const;

export default hi;
