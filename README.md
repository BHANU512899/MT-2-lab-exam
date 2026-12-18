# MT2-LABEXAM — College Event Registration Application (Set G)

A Node.js, Express.js, and MongoDB lab project for managing college cultural and technical fest events and seat bookings.

## Project Structure

```text
MT2-LABEXAM/
|-- package.json
|-- .gitignore
|-- README.md
|-- expressApp.js
|-- events.mongodb.js
|-- screenshots/
```

## Setup & Run Steps

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the Express REST API server (Part A):
   ```bash
   node expressApp.js
   ```
   Expected console output:
   ```text
   Express Server running at http://localhost:3000
   ```
3. Run the MongoDB queries (Part B):
   - Start your MongoDB server (`mongod` or MongoDB Compass).
   - Open `events.mongodb.js` in `mongosh`, MongoDB Compass, or VS Code MongoDB Playground.
   - Run the initial setup block once (`use('eventsDB')` and `db.events.insertMany(...)`), then run queries **Q5** through **Q9** in order.

## Part A: Express.js REST API Endpoints (`http://localhost:3000`)

### HTML Endpoints
| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | Returns an HTML welcome page for the college fest (`200`) |
| `GET` | `/rules` | Returns an HTML list (`<ul>`) of three event rules (`200`) |

### JSON Event Endpoints
| Method | Endpoint | Description | Status Codes |
| --- | --- | --- | --- |
| `GET` | `/events` | Get all events | `200` |
| `GET` | `/events/:id` | Get a single event by `id` | `200`, `404` |
| `POST` | `/events` | Add a new event | `201`, `400`, `409` |
| `PUT` | `/events/:id` | Update an event without changing its `id` | `200`, `400`, `404` |
| `DELETE` | `/events/:id` | Delete an event by `id` | `200`, `404` |
| `POST` | `/events/:id/register` | Register one student (`seatsLeft` decremented by `1`) | `200`, `400`, `404` |

### Error Handling
- Unknown routes return `404` with `{ "message": "Route not found" }`.
- Malformed JSON in the request body returns `400` with `{ "message": "Invalid JSON in request body" }`.
- Unexpected server errors return `500` with `{ "message": "Internal server error" }`.

### Sample `POST /events` Request Body
```json
{
  "id": 4,
  "name": "Poster Making",
  "club": "Art Club",
  "category": "Cultural",
  "fee": 80,
  "seatsLeft": 25
}
```

## Part B: MongoDB Queries (`events.mongodb.js`)
- **Q5:** Insert event `id: 7` (`AI Workshop`) and display all `Technical` events.
- **Q6:** Display only `name` and `fee` for events with `fee` between `100` and `250` (inclusive).
- **Q7:** List `Technical` and `Business` events with `seatsLeft >= 1`, sorted by `fee` ascending.
- **Q8:** Increase `fee` of all `Cultural` events by `25`, and add tag `"featured"` to event `id: 1` without duplicates (`$addToSet`).
- **Q9:** Execute a single `bulkWrite()` to insert event `id: 8`, decrement `seatsLeft` of event `id: 4` by `5`, upsert `fee: 120` on event `id: 12`, and delete all events with `seatsLeft: 0`.
