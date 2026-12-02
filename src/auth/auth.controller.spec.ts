import { Test, TestingModule } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { AccountsService } from 'src/entities/accounts/accounts.service';
import { AccountCreateDTO, LoginDTO } from 'src/entities/accounts/accounts.dto';

describe('AuthController', () => {
    let controller: AuthController;

    const authService = {
        login: jest.fn(),
        register: jest.fn(),
        refresh: jest.fn(),
        logout: jest.fn(),
    };

    const cookieRes = () => ({ cookie: jest.fn(), clearCookie: jest.fn() });

    const refreshResult = () => ({
        access_token: 'access-123',
        refresh_token: 'refresh-123',
        profile: { user_id: 'u1', email: 'user@test.com' },
        expires_at: '2030-01-01T00:00:00.000Z',
    });

    beforeEach(async () => {
        jest.resetAllMocks();
        const module: TestingModule = await Test.createTestingModule({
            controllers: [AuthController],
            providers: [
                { provide: AuthService, useValue: authService },
                { provide: ConfigService, useValue: { get: () => undefined } },
                { provide: AccountsService, useValue: {} },
            ],
        }).compile();

        controller = module.get<AuthController>(AuthController);
    });

    it('should be defined', () => {
        expect(controller).toBeDefined();
    });

    // Contract: every auth session response must carry expires_at (ISO8601)
    // so the frontend can persist the session without a second /auth/refresh
    // round trip right after login/register.
    describe('session response contract', () => {
        it('login returns access_token, profile and expires_at', async () => {
            const tokens = refreshResult();
            authService.login.mockResolvedValue(tokens);

            const body: LoginDTO = {
                email: 'user@test.com',
                password: 'secret',
            } as LoginDTO;
            const result = await controller.login(body, cookieRes());

            expect(result).toEqual({
                access_token: 'access-123',
                profile: tokens.profile,
                expires_at: '2030-01-01T00:00:00.000Z',
            });
        });

        it('refresh returns access_token, profile and expires_at', async () => {
            const tokens = refreshResult();
            authService.refresh.mockResolvedValue(tokens);

            const result = await controller.refresh(
                { cookies: { refresh_token_cecit: 'r' } },
                cookieRes(),
            );

            expect(result).toEqual({
                access_token: 'access-123',
                profile: tokens.profile,
                expires_at: '2030-01-01T00:00:00.000Z',
            });
        });

        it('register returns access_token, profile and expires_at', async () => {
            const tokens = refreshResult();
            authService.register.mockResolvedValue(tokens);

            const body: AccountCreateDTO = {
                email: 'user@test.com',
                password: 'secret',
            } as unknown as AccountCreateDTO;
            const result = await controller.register(body, cookieRes());

            expect(result).toEqual({
                access_token: 'access-123',
                profile: tokens.profile,
                expires_at: '2030-01-01T00:00:00.000Z',
            });
        });
    });
});
