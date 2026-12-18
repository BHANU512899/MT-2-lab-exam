// Part B: MongoDB Queries for College Event Registration Application
// Run in mongosh, MongoDB Compass (Mongosh tab), or VS Code MongoDB Playground

// Setup: Select database and insert initial event records (run once)
use('eventsDB');

db.events.insertMany([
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
    seatsLeft: 0
  },
  {
    id: 3,
    name: '24-Hour Hackathon',
    club: 'Coding Club',
    category: 'Technical',
    fee: 300,
    seatsLeft: 12
  },
  {
    id: 4,
    name: 'Classical Dance Night',
    club: 'Dance Club',
    category: 'Cultural',
    fee: 150,
    seatsLeft: 40
  },
  {
    id: 5,
    name: 'Startup Pitch',
    club: 'E-Cell',
    category: 'Business',
    fee: 250,
    seatsLeft: 8
  },
  {
    id: 6,
    name: 'Quiz Mania',
    club: 'Quiz Club',
    category: 'General',
    fee: 50,
    seatsLeft: 0
  }
]);

// Q5. New event: Insert Technical event id 7 ("AI Workshop") and display all Technical events
db.events.insertOne({
  id: 7,
  name: 'AI Workshop',
  club: 'Coding Club',
  category: 'Technical',
  fee: 180,
  seatsLeft: 25
});

db.events.find({ category: 'Technical' });

// Q6. Fee search: Display only name and fee of events with fee from 100 to 250 (inclusive)
db.events.find(
  { fee: { $gte: 100, $lte: 250 } },
  { _id: 0, name: 1, fee: 1 }
);

// Q7. Open registrations: Technical and Business events with at least 1 seat left, sorted by fee low to high
db.events
  .find({
    category: { $in: ['Technical', 'Business'] },
    seatsLeft: { $gte: 1 }
  })
  .sort({ fee: 1 });

// Q8. Fee revision: Increase fee of every Cultural event by 25; add tag "featured" to event id 1 without duplicates
db.events.updateMany(
  { category: 'Cultural' },
  { $inc: { fee: 25 } }
);

db.events.updateOne(
  { id: 1 },
  { $addToSet: { tags: 'featured' } }
);

// Q9. End-of-day registration update: Single ordered bulkWrite() call
db.events.bulkWrite([
  {
    insertOne: {
      document: {
        id: 8,
        name: 'Robotics Expo',
        club: 'Robotics Club',
        category: 'Technical',
        fee: 220,
        seatsLeft: 18
      }
    }
  },
  {
    updateOne: {
      filter: { id: 4 },
      update: { $inc: { seatsLeft: -5 } }
    }
  },
  {
    updateOne: {
      filter: { id: 12 },
      update: { $set: { fee: 120 } },
      upsert: true
    }
  },
  {
    deleteMany: {
      filter: { seatsLeft: 0 }
    }
  }
]);
