const { describe, it, expect, vi, beforeEach } = require('vitest');

vi.mock('../../models/user', () => ({
  create: vi.fn(),
  findOne: vi.fn(),
}));

vi.mock('../../utils/jwt', () => ({
  createToken: vi.fn(),
}));

const User = require('../../models/user');
const { createToken } = require('../../utils/jwt');
const { createUser, login } = require('../../controllers/userController');

describe('userController', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('creates a user and returns a token without password', async () => {
    const req = {
      body: {
        UserName: 'test-user',
        Email: 'test@example.com',
        Password: 'Password123',
      },
    };
    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    };

    const fakeUser = {
      _id: '123',
      UserName: 'test-user',
      Email: 'test@example.com',
      Password: 'hashed-password',
    };

    User.create.mockResolvedValue(fakeUser);
    createToken.mockReturnValue('signed-token');

    await createUser(req, res);

    expect(User.create).toHaveBeenCalledOnce();
    expect(createToken).toHaveBeenCalledWith(fakeUser);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({
      status: 'success',
      token: 'signed-token',
      data: {
        id: '123',
        UserName: 'test-user',
        Email: 'test@example.com',
      },
    });
    expect(res.json.mock.calls[0][0].data).not.toHaveProperty('Password');
  });

  it('logs in a user with a valid password', async () => {
    const user = {
      _id: '123',
      UserName: 'test-user',
      Email: 'test@example.com',
      comparePassword: vi.fn().mockResolvedValue(true),
    };

    User.findOne.mockResolvedValue(user);
    createToken.mockReturnValue('signed-token');

    const req = {
      body: {
        Email: 'test@example.com',
        Password: 'Password123',
      },
    };
    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    };

    await login(req, res);

    expect(User.findOne).toHaveBeenCalledWith({ Email: 'test@example.com' });
    expect(user.comparePassword).toHaveBeenCalledWith('Password123');
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      status: 'success',
      token: 'signed-token',
      data: {
        id: '123',
        UserName: 'test-user',
        Email: 'test@example.com',
      },
    });
  });

  it('rejects login when user does not exist', async () => {
    User.findOne.mockResolvedValue(null);

    const req = {
      body: {
        Email: 'wrong@example.com',
        Password: 'Password123',
      },
    };

    await expect(login(req, {})).rejects.toMatchObject({
      message: 'Invalid email or password',
      status: 401,
    });
    expect(createToken).not.toHaveBeenCalled();
  });

  it('rejects login when password does not match', async () => {
    User.findOne.mockResolvedValue({
      comparePassword: vi.fn().mockResolvedValue(false),
    });

    const req = {
      body: {
        Email: 'test@example.com',
        Password: 'wrong-password',
      },
    };

    await expect(login(req, {})).rejects.toMatchObject({
      message: 'Invalid email or password',
      status: 401,
    });
    expect(createToken).not.toHaveBeenCalled();
  });
});