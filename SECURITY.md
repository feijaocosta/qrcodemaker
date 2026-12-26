# Security Policy

## Security Measures

### 1. Content Security Policy (CSP)
The application implements a strict Content Security Policy to prevent XSS attacks:

```
default-src 'self';
script-src 'self' https://kerux.kingdomapps.net https://www.googletagmanager.com;
style-src 'self';
font-src 'self';
img-src 'self' data: https://kerux-cdn.kingdomapps.net https://www.googletagmanager.com https://*.google-analytics.com;
connect-src 'self' https://kerux.kingdomapps.net https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com;
```

### 2. Input Validation
All user inputs are validated:
- URL format validation using native URL API
- Protocol whitelist: only `http://` and `https://` allowed
- Length restriction: maximum 2048 characters
- `<`, `>`, `'` and `"` are percent-encoded, never removed, so the destination does not change
- Links with user info before the host (`https://bank.com@evil.com`) are rejected
- The destination site is shown in the result

### 3. XSS Prevention
- No use of `innerHTML` with user-provided data
- All DOM manipulations use safe methods
- Link validation before processing (only http and https)

### 4. Data Privacy
- **The link stays on the device**: what the user types is never sent or stored
- **Ads**: one banner from Kerux Ads (Kingdom Apps' own ad server). It receives the site, position, language and a random visitor code kept in `localStorage`, used only to limit repetition, and counts views and clicks anonymously
- **Google Analytics only after "Aceitar"**: visits, QR Codes created (size only) and downloads. Nothing from Google loads before that, and the link is never sent
- **Client-side only**: The QR Code is created in the browser

### 5. Dependency Security
- External libraries loaded from trusted CDNs
- Subresource Integrity (SRI) hashes for CDN resources
- Minimal dependencies to reduce attack surface

## Reporting Security Issues

If you discover a security vulnerability, please:

1. **Do NOT** open a public issue
2. Contact the maintainers privately
3. Provide detailed information about the vulnerability
4. Allow time for the issue to be addressed before public disclosure

## Security Best Practices for Users

1. **Verify URL**: Always double-check the URL before generating QR code
2. **Use HTTPS**: Prefer HTTPS URLs when possible
3. **Don't share sensitive data**: Don't encode passwords or sensitive information in QR codes
4. **Verify source**: Ensure you're using the official deployment at `feijaocosta.github.io`

## Security Checklist

- [x] Content Security Policy implemented
- [x] Input validation for all user inputs
- [x] XSS prevention measures
- [x] The link is never persisted
- [x] HTTPS-only deployment on GitHub Pages
- [x] Analytics cookies only with consent
- [x] Minimal external dependencies
- [x] Regular security audits via CI/CD

## Known Limitations

1. **Client-side only**: No server-side validation
2. **Browser dependency**: Security depends on browser implementation
3. **CDN dependency**: Relies on jsdelivr.net availability

## Future Security Enhancements

- [ ] Implement Subresource Integrity for all external resources
- [ ] Add automated security scanning in CI/CD
- [ ] Implement rate limiting for QR code generation
- [ ] Add security headers via GitHub Pages (if supported)

## License

This security policy is part of the QR Code Maker project under Kingdom Apps.
