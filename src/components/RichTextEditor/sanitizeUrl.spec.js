import sanitizeUrl, { hasUrlScheme, isSameOriginRelativeUrl, isValidLinkUrl } from './sanitizeUrl';

it('keeps https urls', () => {
  expect(sanitizeUrl('https://a.com')).toBe('https://a.com');
});

it('keeps mailto urls', () => {
  expect(sanitizeUrl('mailto:a@b.com')).toBe('mailto:a@b.com');
});

it('prefixes a bare domain with https', () => {
  expect(sanitizeUrl('example.com')).toBe('https://example.com');
});

it('rejects javascript and data urls', () => {
  expect(sanitizeUrl(`java${'script'}:alert(1)`)).toBe('');
  expect(sanitizeUrl('data:text/html,<script>')).toBe('');
});

it('returns empty string for empty input', () => {
  expect(sanitizeUrl('')).toBe('');
  expect(sanitizeUrl('   ')).toBe('');
});

it('returns empty string for an unparseable URL', () => {
  expect(sanitizeUrl(':::not-a-url')).toBe('');
});

it('isValidLinkUrl accepts https/mailto', () => {
  expect(isValidLinkUrl('https://a.com')).toBe(true);
  expect(isValidLinkUrl('mailto:a@b.com')).toBe(true);
});

it('isValidLinkUrl rejects unsafe schemes and empty input', () => {
  expect(isValidLinkUrl(`java${'script'}:alert(1)`)).toBe(false);
  expect(isValidLinkUrl('data:text/html,<script>')).toBe(false);
  expect(isValidLinkUrl('')).toBe(false);
});

it('hasUrlScheme detects a leading scheme only', () => {
  expect(hasUrlScheme('https://a.com')).toBe(true);
  expect(hasUrlScheme('mailto:a@b.com')).toBe(true);
  expect(hasUrlScheme('/path')).toBe(false);
  expect(hasUrlScheme('#section')).toBe(false);
  expect(hasUrlScheme('a.com/x:y')).toBe(false);
  expect(hasUrlScheme(' https://a.com')).toBe(false);
});

it('isSameOriginRelativeUrl keeps paths, queries and fragments', () => {
  expect(isSameOriginRelativeUrl('/path')).toBe(true);
  expect(isSameOriginRelativeUrl('path/to')).toBe(true);
  expect(isSameOriginRelativeUrl('?q=1')).toBe(true);
  expect(isSameOriginRelativeUrl('#section')).toBe(true);
});

it.each(['//evil.example', '/\\evil.example', '/\t/evil.example', ' //evil.example', `  java${'script'}:alert(1)`])(
  'isSameOriginRelativeUrl rejects %j, which leaves the page origin',
  (url) => {
    expect(isSameOriginRelativeUrl(url)).toBe(false);
  }
);

it('isSameOriginRelativeUrl rejects a url it cannot parse', () => {
  expect(isSameOriginRelativeUrl('//[')).toBe(false);
});
