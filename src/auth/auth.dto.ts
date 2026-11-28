import { IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export interface jwt_payload {
    sub: string;
    email: string;
    role: string;
    jti?: string;
}

export interface RefreshTokenDTO {
    refresh_token: string;
    id_account: string;
}

export interface TokensInterface {
    access_token: string;
    refresh_token: string;
}

export interface ProfilePayload {
    user_id: string;
    email: string;
    role: string;
}

// Respuesta del refresh: incluye el perfil para que el cliente no necesite
// un segundo request a GET /auth/profile.
export interface RefreshResult extends TokensInterface {
    profile: ProfilePayload;
    expires_at: string; // ISO8601
}

export class RefreshTokenSaveDTO {
    @IsEmail()
    @IsNotEmpty()
    email: string;
    @IsNotEmpty()
    token: string;
}

export class UpdateProfileDTO {
    process: 'PASSWD' | 'EMAIL';
    @IsEmail()
    @IsNotEmpty()
    email: string;
    @IsOptional()
    @IsEmail()
    new_email?: string;
    @IsString()
    @IsNotEmpty()
    current_password: string;
    new_password?: string;
}

export class UpdateProfileAdminDTO {
    @IsNotEmpty()
    id_account: string;
    @IsEmail()
    @IsNotEmpty()
    email: string;
    @IsEmail()
    @IsNotEmpty()
    new_email: string;
}
