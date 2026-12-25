/**
 * Presentation Layer - UI Controller
 * Handles user interface interactions
 * Kingdom Apps - QR Code Maker
 */

export class UIController {
    constructor() {
        this.form = document.getElementById('qrForm');
        this.urlInput = document.getElementById('urlInput');
        this.urlField = document.getElementById('urlField');
        this.formCard = document.getElementById('formCard');
        this.appError = document.getElementById('appError');
        this.errorMessage = document.getElementById('errorMessage');
        this.resultContainer = document.getElementById('resultContainer');
        this.qrcodeDisplay = document.getElementById('qrcodeDisplay');
        this.downloadBtn = document.getElementById('downloadBtn');
        this.editBtn = document.getElementById('editBtn');
        this.newQrBtn = document.getElementById('newQrBtn');
        this.resultTitle = document.getElementById('resultTitle');
        this.resultHost = document.getElementById('resultHost');
        this.resultLink = document.getElementById('resultLink');
        this.currentCanvas = null;
    }

    /**
     * Display error message
     * @param {string} message - Error message to display
     */
    showError(message) {
        this.errorMessage.textContent = message;
        this.errorMessage.hidden = false;
        this.urlField.classList.add('ka-campo-erro');
        this.urlInput.setAttribute('aria-invalid', 'true');
        this.urlInput.focus();
    }

    /**
     * Display a problem that is not about the link field
     * @param {string} message - Message to display
     */
    showAppError(message) {
        this.appError.querySelector('span').textContent = message;
        this.appError.hidden = false;
    }

    /**
     * Clear error message
     */
    clearError() {
        this.errorMessage.textContent = '';
        this.errorMessage.hidden = true;
        this.appError.hidden = true;
        this.urlField.classList.remove('ka-campo-erro');
        this.urlInput.removeAttribute('aria-invalid');
    }

    /**
     * Get form values
     * @returns {{url: string, size: number}}
     */
    getFormValues() {
        return {
            url: this.urlInput.value.trim(),
            size: parseInt(this.form.querySelector('[name=size]:checked').value, 10)
        };
    }

    /**
     * Show QR code result in place of the form
     * @param {string} url - The link stored in the QR Code
     * @param {string} host - The site that opens when it is read
     */
    showResult(url, host) {
        this.resultHost.textContent = host;
        this.resultLink.textContent = url;
        this.formCard.hidden = true;
        this.resultContainer.hidden = false;
        window.scrollTo(0, 0);
        this.resultTitle.focus();
    }

    /**
     * Go back to the form, keeping what was typed
     */
    hideResult() {
        this.resultContainer.hidden = true;
        this.formCard.hidden = false;
        this.urlInput.focus();
    }

    /**
     * Reset form
     */
    resetForm() {
        this.form.reset();
        this.clearError();
        this.hideResult();
    }

    /**
     * Set current canvas
     * @param {HTMLCanvasElement} canvas
     */
    setCurrentCanvas(canvas) {
        this.currentCanvas = canvas;
    }

    /**
     * Get current canvas
     * @returns {HTMLCanvasElement|null}
     */
    getCurrentCanvas() {
        return this.currentCanvas;
    }

    /**
     * Get QR code display container
     * @returns {HTMLElement}
     */
    getQRCodeDisplay() {
        return this.qrcodeDisplay;
    }

    /**
     * Disable form submission
     */
    disableForm() {
        const submitBtn = this.form.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.classList.add('ka-girando');
        submitBtn.textContent = 'Criando';
    }

    /**
     * Enable form submission
     */
    enableForm() {
        const submitBtn = this.form.querySelector('button[type="submit"]');
        submitBtn.disabled = false;
        submitBtn.classList.remove('ka-girando');
        submitBtn.textContent = 'Criar QR Code';
    }
}
