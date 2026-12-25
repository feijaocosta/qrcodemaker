/**
 * Domain Layer - URL Validator
 * Business logic for URL validation
 * Kingdom Apps - QR Code Maker
 */

export class URLValidator {
    /**
     * Validates a URL string
     * @param {string} url - The URL to validate
     * @returns {{isValid: boolean, error: string|null}}
     */
    static validate(url) {
        // Check if URL is empty
        if (!url || url.trim() === '') {
            return {
                isValid: false,
                error: 'Cole ou digite o link.'
            };
        }

        // Check URL length
        if (url.length > 2048) {
            return {
                isValid: false,
                error: 'O link passou de 2.048 caracteres. Use um link mais curto.'
            };
        }

        // Check for valid URL format
        try {
            const urlObject = new URL(url);
            
            // Only allow http and https protocols
            if (!['http:', 'https:'].includes(urlObject.protocol)) {
                return {
                    isValid: false,
                    error: 'O link precisa começar com https:// ou http://'
                };
            }

            // "https://banco.com.br@golpe.com" parece o banco, mas abre golpe.com
            const beforePath = /^https?:[\\/]*([^/?#]*)/i.exec(url.trim())[1];
            if (/[@\\]/.test(beforePath) || /^https?:\/\/[^/?#]*@/.test(urlObject.href)) {
                return {
                    isValid: false,
                    error: 'Este link tem um @ antes do endereço do site, o que pode esconder o destino real. Use o endereço direto do site.'
                };
            }

            return {
                isValid: true,
                error: null
            };
        } catch (error) {
            return {
                isValid: false,
                error: 'Confira o link. Ele precisa começar com https://, como em https://exemplo.com.br'
            };
        }
    }

    /**
     * Prepares the link for the QR Code. Risky characters are encoded, never
     * removed: removing them would change where the link goes.
     * @param {string} url - The URL to sanitize
     * @returns {string} - Sanitized URL
     */
    static sanitize(url) {
        if (!url) return '';

        return url.trim().replace(/[<>'"]/g, (char) => '%' + char.charCodeAt(0).toString(16).toUpperCase());
    }

    /**
     * Site that opens when someone reads the QR Code
     * @param {string} url - A valid URL
     * @returns {string} - Host, e.g. "exemplo.com.br"
     */
    static destination(url) {
        return new URL(url).host;
    }
}
