import express from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());

const events = [
  {
    id: 1,
    name: 'Web Dev Bootcamp',
    club: 'Coding Club',
    category: 'Technical',
    fee: 200,
    seatsLeft: 30
  },
  {
    id: 2,
    name: 'Photography Walk',
    club: 'Photo Club',
    category: 'Cultural',
    fee: 100,
    seatsLeft: 15
  },
  {
    id: 3,
    name: '24-Hour Hackathon',
    club: 'Coding Club',
    category: 'Technical',
    fee: 300,
    seatsLeft: 12
  }
];

const isNonEmptyString = (value) => typeof value === 'string' && value.trim().length > 0;
const isPositiveNumber = (value) => typeof value === 'number' && Number.isFinite(value) && value > 0;
const isNonNegativeInteger = (value) => typeof value === 'number' && Number.isInteger(value) && value >= 0;
const isPositiveInteger = (value) => typeof value === 'number' && Number.isInteger(value) && value > 0;

const findEventIndexById = (rawId) => {
  const eventId = Number(rawId);
  if (!Number.isInteger(eventId)) {
    return -1;
  }
  return events.findIndex((event) => event.id === eventId);
};

// Q1. HTML responses
app.get('/', (req, res) => {
  res.status(200).send(
    '<!DOCTYPE html>' +
    '<html lang="en"><head><meta charset="UTF-8"><title>College Fest</title></head>' +
    '<body>' +
    '<h1>Welcome to the College Cultural &amp; Technical Fest!</h1>' +
    '<p>Explore events, check rules, and book your seats online.</p>' +
    '</body></html>'
  );
});

app.get('/rules', (req, res) => {
  res.status(200).send(
    '<!DOCTYPE html>' +
    '<html lang="en"><head><meta charset="UTF-8"><title>Event Rules</title></head>' +
    '<body>' +
    '<h1>Event Rules</h1>' +
    '<ul>' +
    '<li>Students must carry a valid college ID card to participate.</li>' +
    '<li>Participants should arrive at the venue 15 minutes before the event starts.</li>' +
    '<li>Seat registration is subject to availability and payment of the event fee.</li>' +
    '</ul>' +
    '</body></html>'
  );
});

// Q2. JSON responses
app.get('/events', (req, res) => {
  res.status(200).json(events);
});

app.get('/events/:id', (req, res) => {
  const index = findEventIndexById(req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Event not found' });
  }
  res.status(200).json(events[index]);
});

// Q3. Add, update, delete events and register students
app.post('/events', (req, res) => {
  const body = req.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return res.status(400).json({ message: 'Invalid request body' });
  }

  const { id, name, club, category, fee, seatsLeft } = body;

  if (
    id === undefined || id === null ||
    !isNonEmptyString(name) ||
    !isNonEmptyString(club) ||
    !isNonEmptyString(category) ||
    fee === undefined || fee === null ||
    seatsLeft === undefined || seatsLeft === null
  ) {
    return res.status(400).json({
      message: 'All fields (id, name, club, category, fee, seatsLeft) are required'
    });
  }

  if (!isPositiveInteger(id)) {
    return res.status(400).json({ message: 'id must be a positive integer' });
  }

  if (!isPositiveNumber(fee)) {
    return res.status(400).json({ message: 'fee must be a positive number' });
  }

  if (!isNonNegativeInteger(seatsLeft)) {
    return res.status(400).json({ message: 'seatsLeft must be a non-negative integer' });
  }

  if (events.some((event) => event.id === id)) {
    return res.status(409).json({ message: 'Event ID already exists' });
  }

  const newEvent = {
    id,
    name: name.trim(),
    club: club.trim(),
    category: category.trim(),
    fee,
    seatsLeft
  };

  events.push(newEvent);
  res.status(201).json({
    message: 'Event added successfully',
    event: newEvent
  });
});

app.put('/events/:id', (req, res) => {
  const index = findEventIndexById(req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Event not found' });
  }

  const body = req.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return res.status(400).json({ message: 'Invalid request body' });
  }

  const { name, club, category, fee, seatsLeft } = body;
  const updatableFields = ['name', 'club', 'category', 'fee', 'seatsLeft'];
  const hasUpdates = updatableFields.some((field) => body[field] !== undefined);

  if (!hasUpdates) {
    return res.status(400).json({ message: 'Provide at least one event field to update' });
  }

  if (name !== undefined && !isNonEmptyString(name)) {
    return res.status(400).json({ message: 'name must be a non-empty string' });
  }
  if (club !== undefined && !isNonEmptyString(club)) {
    return res.status(400).json({ message: 'club must be a non-empty string' });
  }
  if (category !== undefined && !isNonEmptyString(category)) {
    return res.status(400).json({ message: 'category must be a non-empty string' });
  }
  if (fee !== undefined && !isPositiveNumber(fee)) {
    return res.status(400).json({ message: 'fee must be a positive number' });
  }
  if (seatsLeft !== undefined && !isNonNegativeInteger(seatsLeft)) {
    return res.status(400).json({ message: 'seatsLeft must be a non-negative integer' });
  }

  const existingEvent = events[index];
  const updatedEvent = {
    id: existingEvent.id,
    name: name !== undefined ? name.trim() : existingEvent.name,
    club: club !== undefined ? club.trim() : existingEvent.club,
    category: category !== undefined ? category.trim() : existingEvent.category,
    fee: fee !== undefined ? fee : existingEvent.fee,
    seatsLeft: seatsLeft !== undefined ? seatsLeft : existingEvent.seatsLeft
  };

  events[index] = updatedEvent;
  res.status(200).json({
    message: 'Event updated successfully',
    event: updatedEvent
  });
});

app.delete('/events/:id', (req, res) => {
  const index = findEventIndexById(req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Event not found' });
  }

  const [deletedEvent] = events.splice(index, 1);
  res.status(200).json({
    message: 'Event deleted successfully',
    event: deletedEvent
  });
});

app.post('/events/:id/register', (req, res) => {
  const index = findEventIndexById(req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Event not found' });
  }

  const event = events[index];
  if (event.seatsLeft <= 0) {
    return res.status(400).json({ message: 'No seats left for this event' });
  }

  event.seatsLeft -= 1;
  res.status(200).json({
    message: 'Student registered successfully',
    event
  });
});

// Q4. Error handling
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ message: 'Invalid JSON in request body' });
  }
  return res.status(500).json({ message: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});
