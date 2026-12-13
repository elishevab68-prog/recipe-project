import { describe, test, expect, vi } from 'vitest';

const checkPermission = require('../../middlewares/permission');

describe('Permission Middleware', () => {

    test('should allow admin when admin role is required', () => {
        const req = {
            userData: {
                userId: '123',
                role: 'admin'
            }
        };

        const next = vi.fn();

        const middleware = checkPermission(['admin']);
        middleware(req, {}, next);

        expect(next).toHaveBeenCalledWith();
    });

    test('should return 403 when user does not have permission', () => {
        const req = {
            userData: {
                userId: '123',
                role: 'user'
            }
        };

        const next = vi.fn();

        const middleware = checkPermission(['admin']);
        middleware(req, {}, next);

        expect(next).toHaveBeenCalled();
        expect(next.mock.calls[0][0].status).toBe(403);
    });

    test('should return 403 when userData is missing', () => {
        const req = {};

        const next = vi.fn();

        const middleware = checkPermission(['admin']);
        middleware(req, {}, next);

        expect(next).toHaveBeenCalled();
        expect(next.mock.calls[0][0].status).toBe(403);
    });

});