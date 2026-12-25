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
     * Sanitizes a URL string
     * @param {string} url - The URL to sanitize
     * @returns {string} - Sanitized URL
     */
    static sanitize(url) {
        // Só tira os espaços das pontas: mudar qualquer outro caractere muda o destino.
        return url ? url.trim() : '';
    }
}
