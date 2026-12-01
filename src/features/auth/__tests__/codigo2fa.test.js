import { describe, expect, it } from 'vitest';
import { esCodigo2faValido } from '../utils/codigo2fa.js';

describe('codigo2fa', () => {
    it('acepta el TOTP de 6 dígitos', () => {
        expect(esCodigo2faValido('123456')).toBe(true);
    });

    it('acepta un código de recuperación alfanumérico', () => {
        expect(esCodigo2faValido('a1b2c3d4e5')).toBe(true);
        expect(esCodigo2faValido('ABCD-1234')).toBe(true);
    });

    it('rechaza códigos demasiado cortos o con caracteres inválidos', () => {
        expect(esCodigo2faValido('12345')).toBe(false);
        expect(esCodigo2faValido('abc')).toBe(false);
        expect(esCodigo2faValido('123 456')).toBe(false);
        expect(esCodigo2faValido('')).toBe(false);
    });
});
