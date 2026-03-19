import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';
import { format } from 'date-fns';

const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/bookings', async (req, res) => {
  try {
    const bookings = await prisma.booking.findMany({
      orderBy: [{ date: 'asc' }, { time: 'asc' }],
    });

    res.json(
      bookings.map((booking) => ({
        ...booking,
        dateLabel: format(new Date(booking.date), 'EEEE, MMMM d'),
      }))
    );
  } catch (error) {
    console.error('Failed to fetch bookings', error);
    res.status(500).json({ error: 'Unable to load bookings.' });
  }
});

app.post('/api/bookings', async (req, res) => {
  try {
    const { date, time, members } = req.body;

    if (!date || !time || !members) {
      return res.status(400).json({ error: 'Date, time, and member count are required.' });
    }

    const memberCount = Number(members);
    if (Number.isNaN(memberCount) || memberCount < 1 || memberCount > 8) {
      return res.status(400).json({ error: 'Member count must be between 1 and 8.' });
    }

    const existing = await prisma.booking.findFirst({ where: { date: new Date(date), time } });
    if (existing) {
      return res.status(409).json({ error: 'That court slot is already booked. Please choose another time.' });
    }

    const booking = await prisma.booking.create({
      data: {
        date: new Date(date),
        time,
        members: memberCount,
      },
    });

    return res.status(201).json(booking);
  } catch (error) {
    console.error('Failed to create booking', error);
    return res.status(500).json({ error: 'Unable to create booking.' });
  }
});

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.listen(process.env.PORT || 3001, () => {
  console.log('Server listening on port 3001');
});
