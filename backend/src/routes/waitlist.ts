import { Router, Request, Response } from 'express';
import { OAuth2Client } from 'google-auth-library';
import Waitlist from '../models/Waitlist';

const router = Router();
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// POST /api/waitlist/signup
router.post('/signup', async (req: Request, res: Response) => {
    const { credential } = req.body;

    if (!credential) {
        return res.status(400).json({ error: 'Google credential is required' });
    }

    try {
        // Verify Google ID Token
        const ticket = await client.verifyIdToken({
            idToken: credential,
            audience: process.env.GOOGLE_CLIENT_ID,
        });

        const payload = ticket.getPayload();
        if (!payload || !payload.email) {
            return res.status(400).json({ error: 'Invalid Google token' });
        }

        const email = payload.email;

        // Check if already on waitlist
        const existingEntry = await Waitlist.findOne({ email });
        if (existingEntry) {
            return res.status(200).json({
                message: 'You are already on the waitlist!',
                email
            });
        }

        const newEntry = new Waitlist({ email });
        await newEntry.save();

        res.status(201).json({
            message: 'Successfully joined the waitlist!',
            email: newEntry.email
        });
    } catch (error) {
        console.error('Waitlist signup error:', error);
        res.status(500).json({ error: 'Internal server error. Please try again later.' });
    }
});

// GET /api/waitlist/count (Optional, for showing how many people have joined)
router.get('/count', async (_req: Request, res: Response) => {
    try {
        const count = await Waitlist.countDocuments();
        res.json({ count });
    } catch {
        res.status(500).json({ error: 'Failed to fetch count' });
    }
});

export default router;
