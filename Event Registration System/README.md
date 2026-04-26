# Event Registration System

A comprehensive web-based event registration system built with Flask, SQLAlchemy, and SQLite. This system allows organizers to create and manage events while enabling participants to register easily.

## Features

✅ **User Authentication**
- Secure registration and login
- Password hashing with Werkzeug
- Session management

✅ **Event Management**
- Create, edit, and delete events
- Set event capacity and manage registrations
- Event details and descriptions
- Date, time, and location management

✅ **Registration System**
- Participant registration with name, email, phone, and company
- Duplicate email prevention per event
- Real-time capacity checking
- Automatic email confirmations

✅ **Organizer Dashboard**
- View all created events
- See registration statistics
- Manage participants
- Export registrations to CSV

✅ **Email Notifications**
- Registration confirmation emails
- Event creation notifications
- HTML and plain text email formats

✅ **Responsive Design**
- Mobile-friendly interface
- Modern UI with Bootstrap-like styling
- Smooth animations and transitions

✅ **REST API**
- JSON endpoints for events
- Participant data API (organizer only)
- Easy integration with external services

## Project Structure

```
event-registration-system/
│
├── app.py                 # Main Flask application and routes
├── models.py              # Database models (User, Event, Registration)
├── config.py              # Configuration management
├── email_utils.py         # Email sending utilities
├── requirements.txt       # Python dependencies
├── .env.example           # Environment variables template
│
├── templates/             # HTML templates
│   ├── base.html          # Base template (navbar, footer)
│   ├── index.html         # Home page with events listing
│   ├── login.html         # Login page
│   ├── register.html      # User registration
│   ├── dashboard.html     # Organizer dashboard
│   ├── create_event.html  # Create event form
│   ├── edit_event.html    # Edit event form
│   ├── view_event.html    # Event details page
│   ├── register_for_event.html  # Participant registration
│   ├── registrations_list.html  # View all registrations
│   ├── 404.html           # 404 error page
│   └── 500.html           # 500 error page
│
├── static/
│   ├── css/
│   │   └── style.css      # Main stylesheet
│   └── js/
│       └── main.js        # JavaScript utilities
│
└── event_registration.db  # SQLite database (auto-created)
```

## Installation & Setup

### 1. Prerequisites

- Python 3.8 or higher
- pip (Python package manager)
- Virtual environment (recommended)

### 2. Clone or Download the Project

```bash
cd path/to/event-registration-system
```

### 3. Create Virtual Environment

**Windows (PowerShell):**
```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
```

**macOS/Linux:**
```bash
python3 -m venv venv
source venv/bin/activate
```

### 4. Install Dependencies

```bash
pip install -r requirements.txt
```

### 5. Configure Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Edit `.env` and configure:
- Change `SECRET_KEY` to a secure random value
- (Optional) Add email configuration for notifications

**Email Setup (Optional):**
- For Gmail: Use an [App Password](https://support.google.com/accounts/answer/185833)
- For other providers: Update MAIL_SERVER and MAIL_PORT

### 6. Initialize Database

```bash
python -c "from app import app, db; app.app_context().push(); db.create_all()"
```

Or use Flask CLI:

```bash
flask init-db
```

### 7. (Optional) Seed Sample Data

```bash
flask seed-db
```

This creates:
- 2 sample organizers
- 2 sample events
- 3 sample registrations

**Sample Login Credentials:**
- Username: `john_organizer` / Password: `password123`
- Username: `jane_organizer` / Password: `password123`

## Running the Application

### Development Mode

```bash
python app.py
```

Or with Flask CLI:

```bash
flask run
```

The application will be available at: `http://localhost:5000`

### Production Mode

For production deployment:

1. Set `FLASK_ENV=production` in `.env`
2. Set `SECRET_KEY` to a secure random value
3. Use a production WSGI server like Gunicorn:

```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:8000 app:app
```

## Database Schema

### Users Table
- `id` - Primary key
- `username` - Unique username
- `email` - Unique email address
- `password_hash` - Hashed password
- `created_at` - Account creation timestamp

### Events Table
- `id` - Primary key
- `name` - Event name
- `description` - Event description
- `location` - Event location
- `event_date` - Event date and time
- `capacity` - Maximum participants
- `organizer_id` - Foreign key to User
- `created_at` - Creation timestamp
- `updated_at` - Last update timestamp

### Registrations Table
- `id` - Primary key
- `name` - Participant name
- `email` - Participant email
- `phone` - Participant phone (optional)
- `company` - Participant company (optional)
- `event_id` - Foreign key to Event
- `registered_at` - Registration timestamp
- `status` - Registration status (confirmed/attended/cancelled)
- `notes` - Additional notes
- Unique constraint on (email, event_id)

## API Endpoints

### Public Endpoints

- `GET /` - Home page with all events
- `GET /event/<id>` - View event details
- `GET /register` - User registration form
- `POST /register` - Create new user account
- `GET /login` - Login form
- `POST /login` - Authenticate user
- `GET /api/events` - Get all events as JSON

### Authenticated User Endpoints

- `GET /dashboard` - Organizer dashboard
- `GET /logout` - Logout user
- `POST /event/create` - Create new event
- `POST /event/<id>/edit` - Edit event
- `POST /event/<id>/delete` - Delete event
- `GET /event/<id>/registrations` - View registrations for event

### Public Registration

- `GET /event/<id>/register` - Event registration form
- `POST /event/<id>/register` - Register for event

### Organizer-Only API

- `GET /api/event/<id>/participants` - Get participants as JSON

## Usage Guide

### For Participants

1. **Browse Events** - Visit homepage to see available events
2. **View Details** - Click on an event to see more information
3. **Register** - Click "Register for Event" and fill in your details
4. **Confirmation** - Receive confirmation email with event details

### For Organizers

1. **Create Account** - Register as an organizer
2. **Create Event** - Go to dashboard and click "Create New Event"
3. **Manage Event** - Edit details, set capacity, view location
4. **View Registrations** - See all registered participants
5. **Export Data** - Download participant list as CSV
6. **Manage Participants** - Remove registrations if needed

## Features in Detail

### Registration Features
- **Duplicate Prevention** - Same email can't register twice for same event
- **Capacity Management** - Automatically prevent registration when full
- **Confirmation Emails** - Optional email notifications
- **Flexible Fields** - Phone and company are optional

### Security Features
- **Password Hashing** - Werkzeug security
- **CSRF Protection** - Built into Flask-WTF
- **Session Management** - Secure cookie-based sessions
- **SQL Injection Prevention** - SQLAlchemy ORM protection
- **Input Validation** - Server-side validation on all inputs

### Email Features
- **Registration Confirmation** - Sent after successful registration
- **Event Creation Notification** - Sent to organizer
- **HTML Templates** - Professional formatted emails
- **Fallback Plain Text** - For email clients without HTML support

## Customization

### Change Application Theme

Edit `static/css/style.css`:
```css
:root {
    --primary-color: #007bff;        /* Change this */
    --secondary-color: #6c757d;      /* And this */
    --success-color: #28a745;        /* etc. */
}
```

### Modify Email Templates

Edit `email_utils.py` functions:
- `send_registration_confirmation()`
- `send_event_created_email()`

### Add Custom Fields

1. Update `Registration` model in `models.py`
2. Add form field to `register_for_event.html`
3. Update registration handler in `app.py`

## Troubleshooting

### Database Errors
```bash
# Reset database
rm event_registration.db
python -c "from app import app, db; app.app_context().push(); db.create_all()"
```

### Email Not Sending
1. Check MAIL_SERVER and MAIL_PORT in .env
2. Verify MAIL_USERNAME and MAIL_PASSWORD
3. Check email provider's security settings
4. Look for error messages in console

### Import Errors
```bash
# Reinstall dependencies
pip install --upgrade -r requirements.txt
```

### Port Already in Use
```bash
# Use different port
flask run --port=5001
```

## Security Considerations

⚠️ **For Production:**

1. ✅ Change SECRET_KEY to a secure random value
2. ✅ Set SESSION_COOKIE_SECURE = True (requires HTTPS)
3. ✅ Use a production WSGI server (Gunicorn, etc.)
4. ✅ Set up HTTPS with SSL certificate
5. ✅ Configure proper CORS headers if needed
6. ✅ Use environment variables for sensitive data
7. ✅ Implement rate limiting for API endpoints
8. ✅ Set up database backups
9. ✅ Enable logging and monitoring
10. ✅ Keep dependencies updated

## Performance Tips

- Use SQLite for small to medium deployments
- For large scale, migrate to PostgreSQL
- Implement caching for event listings
- Use CDN for static files
- Enable gzip compression
- Monitor database query performance

## License

This project is open source and available under the MIT License.

## Support

For issues, questions, or contributions, please refer to the documentation above or check the inline code comments.

## Future Enhancements

- [ ] Event categories and filtering
- [ ] User profile management
- [ ] Event reminders via email
- [ ] Waitlist functionality
- [ ] Payment integration
- [ ] QR code check-ins
- [ ] Event analytics dashboard
- [ ] Social media integration
- [ ] Two-factor authentication
- [ ] Advanced search and filtering

---

**Created with ❤️ using Flask and SQLAlchemy**
