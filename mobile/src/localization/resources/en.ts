const en = {
  common: {
    appName: 'AgriTech',
    continue: 'Continue',
    cancel: 'Cancel',
    save: 'Save',
    loading: 'Please wait...',
    retry: 'Try again',
    back: 'Back',
    logout: 'Log out',
    language: 'Language',
    english: 'English',
    hindi: 'हिन्दी',
    email: 'Email address',
    password: 'Password',
    fullName: 'Full name',
    optional: 'Optional',
    comingSoon: 'Coming soon',
  },
  onboarding: {
    languageTitle: 'Choose your language',
    languageSubtitle: 'Select a language to continue using AgriTech.',
    welcomeEyebrow: 'Farming guidance, made practical',
    welcomeTitle: 'A better start for every season.',
    welcomeDescription:
      'AgriTech brings practical farm tools together. Choose your language, sign in, and explore the mobile experience.',
    getStarted: 'Get started',
  },
  auth: {
    loginTitle: 'Welcome back',
    loginSubtitle: 'Sign in to continue to your AgriTech dashboard.',
    registerTitle: 'Create your account',
    registerSubtitle: 'Set up an account to use AgriTech.',
    login: 'Sign in',
    register: 'Create account',
    noAccount: 'New to AgriTech?',
    haveAccount: 'Already have an account?',
    createAccountLink: 'Create an account',
    signInLink: 'Sign in instead',
    registrationSuccess:
      'Your account was created. Sign in with the email and password you registered.',
    passwordHint: 'Use at least 8 characters.',
    loginError: 'Could not sign in. Please try again.',
    registerError: 'Could not create your account. Please try again.',
    emailPlaceholder: 'you@example.com',
    namePlaceholder: 'Your name',
    passwordPlaceholder: 'Enter your password',
  },
  dashboard: {
    greeting: 'Hello, {{name}}',
    title: 'What would you like to work on?',
    subtitle: 'Choose a tool to explore.',
    profile: 'Profile & settings',
  },
  features: {
    planting: 'Guided Planting',
    disease: 'Disease Detection',
    calculators: 'Calculators',
    schemes: 'Schemes & Subsidies',
    fertilizer: 'Fertilizer Guidance',
    weather: 'Weather',
    marketplace: 'Marketplace',
    assistant: 'AI Assistant',
    placeholderTitle: '{{feature}}',
    placeholderDescription:
      'This destination is ready for future development. Feature logic is not included in this phase.',
  },
  disease: {
    sourceTitle: 'Choose an image source',
    sourceSubtitle:
      'Upload a leaf photo from your device or capture a new image with the camera.',
    uploadOptionTitle: 'Upload from device',
    uploadOptionDescription:
      'Choose a JPEG, PNG or WebP leaf image from your photo library.',
    cameraOptionTitle: 'Capture with camera',
    cameraOptionDescription:
      'Use the camera to photograph the affected leaf.',
    mediaPermissionDenied:
      'Photo library permission was not granted. Allow access to upload a leaf image.',
    pickerError: 'The photo library could not be opened. Please try again.',
    unsupportedImage:
      'Unsupported image. Choose a JPEG, PNG or WebP leaf photo.',
    cameraTitle: 'Disease Detection',
    permissionTitle: 'Camera access needed',
    permissionDescription:
      'Allow camera access to photograph an affected leaf for disease detection.',
    requestPermission: 'Request camera access',
    openSettings: 'Open settings',
    permissionDenied: 'Camera permission was not granted.',
    permissionRequestError: 'Could not request camera permission. Please try again.',
    settingsError: 'Could not open device settings.',
    instruction: 'Position the affected leaf inside the frame.',
    cameraStarting: 'Starting camera...',
    cameraInitError: 'The camera could not start. Check camera access and try again.',
    retryCamera: 'Retry camera',
    flipCamera: 'Flip camera',
    capture: 'Capture leaf',
    captureError: 'The photo could not be captured. Please try again.',
    previewTitle: 'Review leaf photo',
    retake: 'Retake',
    analyze: 'Analyze',
    analyzing: 'Analyzing leaf...',
    invalidImage:
      'This image could not be accepted. Choose or capture a clear JPEG, PNG or WebP leaf photo.',
    modelUnavailable:
      'Disease detection is temporarily unavailable. Please try again later.',
    unexpectedResponse: 'The server returned an unexpected disease result.',
    resultEyebrow: 'Analysis complete',
    resultTitle: 'Leaf analysis result',
    predictedDisease: 'Predicted condition',
    confidenceLabel: 'Model confidence: {{value}}',
    confidenceDisclaimer:
      'Confidence is the model’s score, not a guarantee of diagnostic accuracy. Confirm important decisions with a qualified agriculture expert.',
    scanAnother: 'Scan another leaf',
    noResultTitle: 'No result to show',
    noResultDescription:
      'Capture and analyze a leaf first. Your result will appear here after the server responds.',
    noImageTitle: 'No leaf image selected',
    noImageDescription:
      'Choose a photo from your device or capture a new image before analyzing.',
    chooseAnother: 'Choose another image',
    imageDescription: 'Captured leaf submitted for disease analysis',
  },
  profile: {
    title: 'Profile & settings',
    account: 'Account',
    languageTitle: 'App language',
    languageSubtitle: 'Change the language used throughout the app.',
    signedOut: 'You are signed out.',
    logoutError: 'Could not securely clear the saved session. Please try again.',
  },
  session: {
    title: 'Could not restore your session',
    description:
      'Your saved sign-in is still on this device, but AgriTech could not verify it. Check your connection and API settings, or sign out.',
    configuration:
      'Set EXPO_PUBLIC_API_BASE_URL in mobile/.env to your FastAPI URL ending in /api.',
    retry: 'Try restoring session',
    logout: 'Clear saved session',
  },
  errors: {
    apiNotConfigured:
      'The API URL is not configured. Set EXPO_PUBLIC_API_BASE_URL in mobile/.env.',
    network:
      'Could not reach the server. Check your connection and the configured API URL.',
    timeout: 'The request timed out. Check your connection and try again.',
    generic: 'Something went wrong. Please try again.',
    secureStorage: 'Secure storage could not be accessed. Restart the app and try again.',
    notFoundTitle: 'Page not found',
    notFound: 'This screen is not available.',
  },
  tabs: {
    home: 'Home',
    profile: 'Profile',
  },
  accessibility: {
    selectLanguage: 'Select {{language}}',
    openFeature: 'Open {{feature}}',
    changeLanguage: 'Change app language to {{language}}',
  },
} as const;

export default en;
