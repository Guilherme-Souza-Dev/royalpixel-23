// Sistema de Validação Centralizado
class ValidationSystem {
    constructor() {
        this.rules = {
            username: {
                required: true,
                minLength: 3,
                maxLength: 20,
                pattern: /^[a-zA-Z0-9_]+$/,
                message: 'Usuário deve ter 3-20 caracteres (apenas letras, números e _)'
            },
            email: {
                required: true,
                pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Email inválido'
            },
            fullname: {
                required: true,
                minLength: 2,
                maxLength: 100,
                pattern: /^[a-zA-ZÀ-ÿ\s]+$/,
                message: 'Nome deve ter 2-100 caracteres (apenas letras e espaços)'
            },
            password: {
                required: true,
                minLength: 8,
                pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                message: 'Senha deve ter pelo menos 8 caracteres, incluindo maiúscula, minúscula e número'
            }
        };
    }

    validate(fieldName, value) {
        const rule = this.rules[fieldName];
        if (!rule) return { isValid: true, message: '' };

        // Verificar se é obrigatório
        if (rule.required && (!value || value.trim() === '')) {
            return { isValid: false, message: 'Campo obrigatório' };
        }

        // Se vazio e não obrigatório, é válido
        if (!value || value.trim() === '') {
            return { isValid: true, message: '' };
        }

        const trimmedValue = value.trim();

        // Verificar comprimento mínimo
        if (rule.minLength && trimmedValue.length < rule.minLength) {
            return { isValid: false, message: rule.message };
        }

        // Verificar comprimento máximo
        if (rule.maxLength && trimmedValue.length > rule.maxLength) {
            return { isValid: false, message: rule.message };
        }

        // Verificar padrão
        if (rule.pattern && !rule.pattern.test(trimmedValue)) {
            return { isValid: false, message: rule.message };
        }

        return { isValid: true, message: '✓ Válido' };
    }

    sanitize(value) {
        if (typeof value !== 'string') return '';
        return value
            .trim()
            .replace(/[<>\"'&]/g, '') // Remove caracteres perigosos
            .substring(0, 1000); // Limita tamanho
    }

    validateForm(formData) {
        const errors = [];
        const sanitizedData = {};

        for (const [key, value] of Object.entries(formData)) {
            if (this.rules[key]) {
                const sanitizedValue = this.sanitize(value);
                const validation = this.validate(key, sanitizedValue);
                
                if (!validation.isValid) {
                    errors.push({ field: key, message: validation.message });
                } else {
                    sanitizedData[key] = sanitizedValue;
                }
            }
        }

        return {
            isValid: errors.length === 0,
            errors,
            sanitizedData
        };
    }

    getPasswordStrength(password) {
        let score = 0;
        const checks = {
            length: password.length >= 8,
            longLength: password.length >= 12,
            lowercase: /[a-z]/.test(password),
            uppercase: /[A-Z]/.test(password),
            numbers: /\d/.test(password),
            symbols: /[^A-Za-z0-9]/.test(password)
        };

        score = Object.values(checks).filter(Boolean).length;

        if (score <= 3) return { level: 'weak', text: 'fraca', score };
        if (score <= 4) return { level: 'medium', text: 'média', score };
        return { level: 'strong', text: 'forte', score };
    }

    validatePasswordMatch(password, confirmPassword) {
        if (!password || !confirmPassword) {
            return { isValid: false, message: 'Preencha ambos os campos de senha' };
        }
        
        if (password !== confirmPassword) {
            return { isValid: false, message: 'Senhas não coincidem' };
        }
        
        return { isValid: true, message: '✓ Senhas coincidem' };
    }
}

// Instância global
window.ValidationSystem = new ValidationSystem();