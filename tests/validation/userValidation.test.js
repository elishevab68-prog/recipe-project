import { describe, it, expect } from 'vitest';
const { userValidationSchema } = require('../../validations/userValidation');

describe('userValidationSchema', () => {

    it('should accept valid user data', () => {
        const user = {
            UserName: 'David',
            Email: 'david@gmail.com',
            Password: '123456'
        };

        const { error } = userValidationSchema.validate(user);

        expect(error).toBeUndefined();
    });

    it('should reject invalid email', () => {
        const user = {
            UserName: 'David',
            Email: 'not-an-email',
            Password: '123456'
        };

        const { error } = userValidationSchema.validate(user);

        expect(error).toBeDefined();
    });

    it('should reject missing username', () => {
        const user = {
            Email: 'david@gmail.com',
            Password: '123456'
        };

        const { error } = userValidationSchema.validate(user);

        expect(error).toBeDefined();
    });

});+21