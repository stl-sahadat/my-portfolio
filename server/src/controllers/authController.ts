import crypto from 'crypto';
import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Admin } from '../models/Admin';
import { isDBConnected } from '../config/db';
import { AuthRequest } from '../middlewares/authMiddleware';

function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error('JWT_SECRET environment variable must be set (minimum 16 characters).');
  }
  return secret;
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export const loginAdmin = async (req: Request, res: Response): Promise<void> => {
  try {
    const { username, password } = req.body;

    if (!password || typeof password !== 'string') {
      res.status(400).json({ success: false, message: 'Password is required' });
      return;
    }

    let jwtSecret: string;
    try {
      jwtSecret = getJwtSecret();
    } catch (cfgErr) {
      console.error('[AuthController] Misconfiguration:', (cfgErr as Error).message);
      res.status(500).json({ success: false, message: 'Server authentication is not configured.' });
      return;
    }

    const adminUser = username ? String(username).trim().toLowerCase() : 'sahadat';
    const configuredAdminPass = process.env.ADMIN_PASSWORD || '';

    // 1. If DB is connected, use MongoDB + Bcrypt verification
    if (isDBConnected()) {
      let admin = await Admin.findOne({
        $or: [{ username: adminUser }, { email: adminUser }],
      });

      // Initialize admin if first time (only when ADMIN_PASSWORD env var is explicitly configured)
      if (!admin) {
        if (!configuredAdminPass) {
          res.status(503).json({
            success: false,
            message: 'Admin account not initialized. Set ADMIN_PASSWORD in server environment.',
          });
          return;
        }

        if (safeEqual(password, configuredAdminPass)) {
          const salt = await bcrypt.genSalt(10);
          const hashedPassword = await bcrypt.hash(configuredAdminPass, salt);

          admin = await Admin.create({
            username: process.env.ADMIN_USERNAME || 'sahadat',
            email: process.env.ADMIN_NOTIFICATION_EMAIL || 'sahadat.info01@gmail.com',
            passwordHash: hashedPassword,
          });

          const token = jwt.sign(
            { userId: admin._id, username: admin.username },
            jwtSecret,
            { expiresIn: '7d' }
          );

          res.status(200).json({
            success: true,
            message: 'Admin initialized & authenticated successfully',
            token,
            user: { username: admin.username, email: admin.email },
          });
          return;
        }

        res.status(401).json({ success: false, message: 'Invalid credentials' });
        return;
      }

      // Verify bcrypt password
      const isMatch = await bcrypt.compare(password, admin.passwordHash);
      if (!isMatch) {
        res.status(401).json({ success: false, message: 'Invalid credentials' });
        return;
      }

      const token = jwt.sign(
        { userId: admin._id, username: admin.username },
        jwtSecret,
        { expiresIn: '7d' }
      );

      res.status(200).json({
        success: true,
        message: 'Admin logged in successfully',
        token,
        user: { username: admin.username, email: admin.email },
      });
      return;
    }

    // 2. Database offline: only allow login if ADMIN_PASSWORD env var is explicitly set
    if (!configuredAdminPass) {
      res.status(503).json({
        success: false,
        message: 'Database offline and ADMIN_PASSWORD is not configured.',
      });
      return;
    }

    if (safeEqual(password, configuredAdminPass)) {
      const token = jwt.sign(
        { userId: 'admin-env', username: process.env.ADMIN_USERNAME || 'sahadat' },
        jwtSecret,
        { expiresIn: '7d' }
      );

      res.status(200).json({
        success: true,
        message: 'Admin authenticated successfully',
        token,
        user: {
          username: process.env.ADMIN_USERNAME || 'sahadat',
          email: process.env.ADMIN_NOTIFICATION_EMAIL || 'sahadat.info01@gmail.com',
        },
      });
      return;
    }

    res.status(401).json({ success: false, message: 'Invalid credentials' });
  } catch (error) {
    console.error('[AuthController] Login error:', error);
    res.status(500).json({ success: false, message: 'Authentication server error' });
  }
};

export const getAdminProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = req.user;
    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error retrieving profile' });
  }
};

export const updateAdminPassword = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { currentPassword, newPassword } = req.body;
    const userId = req.user?.userId;

    if (!newPassword || newPassword.length < 6) {
      res.status(400).json({
        success: false,
        message: 'New password must be at least 6 characters long.',
      });
      return;
    }

    if (!isDBConnected()) {
      res.status(400).json({
        success: false,
        message: 'Database connection required to persist password update.',
      });
      return;
    }

    const admin = await Admin.findById(userId);
    if (!admin) {
      res.status(404).json({ success: false, message: 'Admin account not found' });
      return;
    }

    const isMatch = await bcrypt.compare(currentPassword, admin.passwordHash);
    if (!isMatch) {
      res.status(400).json({ success: false, message: 'Incorrect current password' });
      return;
    }

    const salt = await bcrypt.genSalt(10);
    admin.passwordHash = await bcrypt.hash(newPassword, salt);
    await admin.save();

    res.status(200).json({
      success: true,
      message: 'Password updated successfully',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error changing password' });
  }
};
