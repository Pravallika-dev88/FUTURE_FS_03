# Frontend and Backend Setup Guide

## Project Structure

```
todo-app/
├── frontend/
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   └── README.md
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env
│   └── README.md
└── README.md
```

## Frontend Setup

The frontend is a pure HTML/CSS/JavaScript application with no build tools required.

### Running Locally

1. Open `frontend/index.html` in your browser
2. Or use a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server

# Using VS Code Live Server
Right-click index.html → Open with Live Server
```

### Features

- ✅ Add/Edit/Delete todos
- ✅ Due date management
- ✅ Category filtering
- ✅ Dark mode toggle
- ✅ Local storage persistence
- ✅ Fully responsive design
- ✅ No build process needed

## Backend Setup

### Prerequisites

- Node.js 14+
- MySQL 5.7+
- npm or yarn

### Installation

1. Navigate to backend directory:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Create `.env` file:

```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=todoapp
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

4. Create MySQL database and tables:

```sql
CREATE DATABASE todoapp;

USE todoapp;

CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE todos (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(50),
  due_date DATE,
  completed BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

5. Start the server:

```bash
npm start
```

Server will run on `http://localhost:5000`

### Development Mode

With hot-reload using nodemon:

```bash
npm run dev
```

## API Endpoints

### Todo Operations

**Get all todos**
```
GET /api/todos
```

**Create todo**
```
POST /api/todos
Content-Type: application/json

{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "category": "shopping",
  "due_date": "2026-06-10"
}
```

**Update todo**
```
PUT /api/todos/:id
Content-Type: application/json

{
  "title": "Buy groceries",
  "completed": true
}
```

**Delete todo**
```
DELETE /api/todos/:id
```

**Get by category**
```
GET /api/todos/category/work
```

## Connecting Frontend to Backend

Update `frontend/script.js` to use the backend API:

```javascript
const API_BASE_URL = 'http://localhost:5000/api';

// Example: Load todos from backend
async function loadTodosFromBackend() {
  try {
    const response = await fetch(`${API_BASE_URL}/todos`);
    const todos = await response.json();
    this.todos = todos;
    this.render();
  } catch (error) {
    console.error('Error loading todos:', error);
  }
}
```

## Deployment

### Frontend

1. **GitHub Pages**
   - Push code to GitHub
   - Enable GitHub Pages in repository settings
   - Frontend will be available at `https://username.github.io/repository`

2. **Netlify**
   - Connect repository to Netlify
   - Automatic deployment on push

3. **Vercel**
   - Similar to Netlify process
   - Automatic deployments

### Backend

1. **Heroku**
   ```bash
   heroku create your-app-name
   git push heroku main
   ```

2. **Railway**
   - Connect GitHub repository
   - Automatic deployments

3. **DigitalOcean**
   - Create App Platform
   - Connect repository

4. **AWS/EC2**
   - SSH into instance
   - Clone repository
   - Install Node.js and MySQL
   - Run server

## Testing

### Test Frontend

Use browser DevTools:
1. Open DevTools (F12)
2. Go to Application → Local Storage
3. Verify data is saved
4. Test all features

### Test Backend

Using curl:

```bash
# Get all todos
curl http://localhost:5000/api/todos

# Create todo
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Test","category":"work"}'
```

Using Postman:
1. Import API collection
2. Set up environment variables
3. Run tests

## Troubleshooting

### Frontend Issues

**Local storage not working**
- Check browser privacy settings
- Clear browser cache
- Try in incognito mode

**Dark mode not persisting**
- Verify localStorage access
- Check browser console for errors

### Backend Issues

**Cannot connect to MySQL**
- Verify MySQL is running
- Check credentials in .env
- Verify database exists

**Port already in use**
- Kill process: `lsof -ti:5000 | xargs kill -9`
- Or change PORT in .env

**CORS errors**
- Verify CORS middleware is enabled
- Update frontend API URL

## Performance Optimization

### Frontend
- Minify CSS/JS
- Optimize images
- Use caching

### Backend
- Add database indexes
- Implement pagination
- Cache frequently accessed data

## Security Considerations

- ✅ Use HTTPS in production
- ✅ Validate all inputs
- ✅ Use prepared statements
- ✅ Implement rate limiting
- ✅ Add authentication
- ✅ Hash passwords with bcrypt
- ✅ Use environment variables
- ✅ Enable CORS properly

## Next Steps

1. Add user authentication
2. Implement data synchronization
3. Add real-time updates (WebSocket)
4. Create mobile app
5. Add task analytics
6. Implement reminders/notifications

## Support

For issues or questions:
1. Check documentation
2. Review error logs
3. Test API endpoints
4. Check browser console

---

**Built with ❤️ as part of Future Interns Full Stack Web Development Program**