import { describe, test, expect, vi } from 'vitest';

const jwt = require('jsonwebtoken');
const { auth } = require('../../middlewares/auth.middleware');

describe('Auth Middleware', () => {

    test('should return 401 when token is missing', () => {
        const req = {
            headers: {}
        };

        const res = {};
        const next = vi.fn();

        auth(req, res, next);

        expect(next).toHaveBeenCalled();
        expect(next.mock.calls[0][0].statusCode).toBe(401);
    });

    test('should return 401 when token is invalid', () => {
        const req = {
            headers: {
                authorization: 'Bearer invalid-token'
            }
        };

        const res = {};
        const next = vi.fn();

        auth(req, res, next);

        expect(next).toHaveBeenCalled();
        expect(next.mock.calls[0][0].statusCode).toBe(401);
    });

    test('should return 401 when authorization format is invalid', () => {
        const req = {
            headers: {
                authorization: 'InvalidFormat token123'
            }
        };

        const res = {};
        const next = vi.fn();

        auth(req, res, next);

        expect(next).toHaveBeenCalled();
        expect(next.mock.calls[0][0].statusCode).toBe(401);
    });

    test('should set userData when token is valid', () => {
        process.env.JWT_SECRET = 'test-secret';

        const token = jwt.sign(
            { userId: '123', role: 'user' },
            process.env.JWT_SECRET
        );

        const req = {
            headers: {
                authorization: `Bearer ${token}`
            }
        };

        const res = {};
        const next = vi.fn();

        auth(req, res, next);

        expect(req.userData.userId).toBe('123');
        expect(req.userData.role).toBe('user');
        expect(next).toHaveBeenCalledWith();
    });

});