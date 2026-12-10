const DEFAULT_ERROR = 'common.errors.unexpected';

const validationFieldKeys = {
  auth: {
    email: 'auth.emailLabel',
    full_name: 'auth.nameLabel',
    password: 'auth.passwordLabel',
  },
  crop: {
    N: 'cropFields.nitrogen',
    P: 'cropFields.phosphorus',
    K: 'cropFields.potassium',
    temperature: 'cropFields.temperature',
    humidity: 'cropFields.humidity',
    ph: 'cropFields.ph',
    rainfall: 'cropFields.rainfall',
  },
};

const getRequestPath = (error) => {
  const url = error?.config?.url;
  return typeof url === 'string' ? url.split('?')[0].toLowerCase() : '';
};

const getResponseMessage = (error) => {
  const data = error?.response?.data;
  const message = data?.error?.message || data?.detail || data?.message;
  return typeof message === 'string' ? message.toLowerCase() : '';
};

const getValidationMessage = (error, path) => {
  const data = error?.response?.data;
  const details = data?.error?.details || data?.details || data?.detail;
  if (!Array.isArray(details) || details.length === 0) return null;

  const issue = details[0];
  const location = Array.isArray(issue?.loc) ? issue.loc : [];
  const field = location[location.length - 1];
  const type = typeof issue?.type === 'string' ? issue.type : '';
  const isMissing = type === 'missing' || type.endsWith('_missing');
  const isAuth = path.includes('/auth/login') || path.includes('/auth/register');

  if (isAuth) {
    if (field === 'email') {
      return isMissing ? 'auth.errors.emailRequired' : 'auth.errors.emailInvalid';
    }
    if (field === 'password') {
      if (isMissing) return 'auth.errors.passwordRequired';
      if (path.includes('/auth/register') && type === 'string_too_short') {
        return 'auth.errors.passwordMin';
      }
    }
    if (field === 'full_name' && isMissing) return 'auth.errors.nameRequired';
  }

  const moduleName = path.includes('/crop/') ? 'crop' : null;
  const fieldKey = moduleName && validationFieldKeys[moduleName][field];

  if (isMissing) {
    return fieldKey
      ? { key: 'common.errors.fieldRequired', params: { field: { key: fieldKey } } }
      : 'common.errors.invalidInput';
  }
  if (!fieldKey) return 'common.errors.invalidInput';

  if (type === 'string_too_long' || type === 'too_long') {
    return { key: 'common.errors.fieldTooLong', params: { field: { key: fieldKey } } };
  }
  if (type.includes('greater_than') || type.includes('less_than')) {
    return { key: 'common.errors.fieldOutOfRange', params: { field: { key: fieldKey } } };
  }
  return { key: 'common.errors.fieldInvalid', params: { field: { key: fieldKey } } };
};

export const getUserFriendlyError = (error, fallback = DEFAULT_ERROR) => {
  const response = error?.response;
  const status = response?.status;
  const path = getRequestPath(error);
  const responseMessage = getResponseMessage(error);

  if (!response) {
    if (error?.code === 'ERR_NETWORK' || error?.message === 'Network Error') {
      return 'common.errors.network';
    }
    if (error?.code === 'ECONNABORTED' || error?.code === 'ETIMEDOUT') {
      return 'common.errors.timeout';
    }
    return fallback;
  }

  if (status === 401) {
    return path.includes('/auth/login')
      ? 'auth.errors.invalidCredentials'
      : 'common.errors.sessionExpired';
  }
  if (status === 409 && path.includes('/auth/register')) {
    return 'auth.errors.emailAlreadyRegistered';
  }
  if (status === 413 || (path.includes('/disease/') && responseMessage.includes('exceeds maximum'))) {
    return 'diseaseFields.fileTooLarge';
  }
  if (status === 429) {
    return path.includes('/chatbot/')
      ? 'chatbot.errors.rateLimit'
      : 'common.errors.rateLimited';
  }
  if (status === 408) return 'common.errors.timeout';

  if ([502, 503, 504].includes(status) && path.includes('/chatbot/')) {
    return 'chatbot.errors.unavailable';
  }
  if (status >= 500) return 'common.errors.serviceUnavailable';

  if (status === 422) {
    return getValidationMessage(error, path) || 'common.errors.invalidInput';
  }

  if (status === 400 && path.includes('/disease/')) {
    if (responseMessage.includes('invalid file type')) return 'diseaseFields.invalidFile';
    if (responseMessage.includes('no file uploaded')) return 'diseaseFields.fileRequired';
    if (responseMessage.includes('empty') || responseMessage.includes('corrupted') || responseMessage.includes('unreadable')) {
      return 'diseaseFields.invalidImage';
    }
  }

  if (status === 404) {
    return fallback === DEFAULT_ERROR ? 'common.errors.notFound' : fallback;
  }
  if (status === 400 || status === 422) return 'common.errors.invalidInput';
  if (status === 403) return 'common.errors.forbidden';

  return fallback;
};

export default getUserFriendlyError;
