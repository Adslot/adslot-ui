import _ from 'lodash';

// http: is intentionally allowed — users link to non-HTTPS intranet/legacy hosts.
const ALLOWED_PROTOCOLS = ['http:', 'https:', 'mailto:'];

const RELATIVE_URL_BASE = 'https://relative.invalid';

export const hasUrlScheme = (url) => /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(url);

export const isSameOriginRelativeUrl = (url) => {
  try {
    return _.isEqual(new URL(url, RELATIVE_URL_BASE).origin, RELATIVE_URL_BASE);
  } catch {
    return false;
  }
};

/**
 * Returns a safe href, or '' if the input cannot be made safe. Bare domains
 * are upgraded to https; javascript:/data: and other schemes are rejected so
 * they can never be written into an anchor's href.
 */
const sanitizeUrl = (input) => {
  const trimmed = _.trim(input);
  if (_.isEqual(trimmed, '')) {
    return '';
  }
  const candidate = hasUrlScheme(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const { protocol } = new URL(candidate);
    return _.includes(ALLOWED_PROTOCOLS, protocol) ? candidate : '';
  } catch {
    return '';
  }
};

// LinkPlugin's validateUrl gate — rejects anything sanitizeUrl strips
// (i.e. only http/https/mailto survive).
export const isValidLinkUrl = (url) => !_.isEqual(sanitizeUrl(url), '');

export default sanitizeUrl;
