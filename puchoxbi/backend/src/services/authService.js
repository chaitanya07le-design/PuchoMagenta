import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import { query } from '../config/db.js';
import { logAudit } from '../middleware/audit.js';

function generateTokens(user) {
  const payload = {
    sub: user.id,
    email: user.email,
    companyId: user.company_id,
    branchId: user.branch_id,
    role: user.role,
  };

  const accessToken = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '24h',
  });

  const refreshToken = jwt.sign({ sub: user.id, type: 'refresh' }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  });

  return { accessToken, refreshToken };
}

export async function loginUser(email, password, otpCode, rememberMe) {
  const result = await query(
    `SELECT id, company_id, branch_id, email, password_hash, full_name, role, is_active, otp_code, otp_expires_at
     FROM users WHERE email = $1 AND is_active = true`,
    [email.toLowerCase().trim()]
  );

  if (result.rows.length === 0) {
    throw new Error('Invalid email or password');
  }

  const user = result.rows[0];
  const isValidPassword = await bcrypt.compare(password, user.password_hash);

  if (!isValidPassword) {
    throw new Error('Invalid email or password');
  }

  // OTP verification if enabled
  if (user.otp_code) {
    if (!otpCode) {
      return { requiresOtp: true, userId: user.id };
    }
    if (otpCode !== user.otp_code) {
      throw new Error('Invalid OTP code');
    }
    if (user.otp_expires_at && new Date(user.otp_expires_at) < new Date()) {
      throw new Error('OTP code expired');
    }
    await query('UPDATE users SET otp_code = NULL, otp_expires_at = NULL WHERE id = $1', [user.id]);
  }

  const tokens = generateTokens(user);

  // Store refresh token hash
  const refreshHash = await bcrypt.hash(tokens.refreshToken, 10);
  await query(
    `INSERT INTO refresh_tokens (id, user_id, token_hash, expires_at)
     VALUES ($1, $2, $3, NOW() + INTERVAL '${rememberMe ? '30' : '7'} days')`,
    [uuidv4(), user.id, refreshHash]
  );

  // Update last login
  await query('UPDATE users SET last_login_at = NOW(), refresh_token_hash = $1 WHERE id = $2', [refreshHash, user.id]);

  return {
    user: {
      id: user.id,
      companyId: user.company_id,
      branchId: user.branch_id,
      email: user.email,
      fullName: user.full_name,
      role: user.role,
    },
    ...tokens,
  };
}

export async function refreshAccessToken(token) {
  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    throw new Error('Invalid refresh token');
  }

  if (decoded.type !== 'refresh') {
    throw new Error('Invalid token type');
  }

  const result = await query(
    `SELECT u.id, u.email, u.company_id, u.branch_id, u.role, u.full_name, u.is_active, u.refresh_token_hash
     FROM users u WHERE u.id = $1 AND u.is_active = true`,
    [decoded.sub]
  );

  if (result.rows.length === 0) {
    throw new Error('User not found');
  }

  const user = result.rows[0];
  const isValid = await bcrypt.compare(token, user.refresh_token_hash);
  if (!isValid) {
    throw new Error('Invalid refresh token');
  }

  const accessToken = jwt.sign(
    { sub: user.id, email: user.email, companyId: user.company_id, branchId: user.branch_id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
  );

  return { accessToken };
}

export async function requestPasswordReset(email) {
  const result = await query('SELECT id FROM users WHERE email = $1 AND is_active = true', [email.toLowerCase().trim()]);
  if (result.rows.length === 0) {
    return { message: 'If the email exists, a reset link has been sent.' };
  }

  const token = uuidv4();
  await query(
    `INSERT INTO password_reset_tokens (user_id, token, expires_at) VALUES ($1, $2, NOW() + INTERVAL '1 hour')`,
    [result.rows[0].id, token]
  );

  return { message: 'If the email exists, a reset link has been sent.', token };
}

export async function resetPassword(token, newPassword) {
  const result = await query(
    `SELECT user_id FROM password_reset_tokens WHERE token = $1 AND expires_at > NOW() AND used = false`,
    [token]
  );

  if (result.rows.length === 0) {
    throw new Error('Invalid or expired reset token');
  }

  const passwordHash = await bcrypt.hash(newPassword, 12);
  await query('UPDATE users SET password_hash = $1 WHERE id = $2', [passwordHash, result.rows[0].user_id]);
  await query('UPDATE password_reset_tokens SET used = true WHERE token = $1', [token]);

  return { message: 'Password reset successfully' };
}

export async function generateOtp(userId) {
  const otp = String(Math.floor(100000 + Math.random() * 900000));
  await query(
    `UPDATE users SET otp_code = $1, otp_expires_at = NOW() + INTERVAL '5 minutes' WHERE id = $2`,
    [otp, userId]
  );
  return { otp };
}
