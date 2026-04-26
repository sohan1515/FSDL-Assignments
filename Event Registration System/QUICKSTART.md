# Quick Start Guide

Get your Event Registration System running in 5 minutes!

## Step-by-Step Setup

### 1. Install Python Dependencies (1 minute)

```bash
pip install -r requirements.txt
```

### 2. Initialize Database (30 seconds)

```bash
python -c "from app import app, db; app.app_context().push(); db.create_all()"
```

### 3. Load Sample Data (30 seconds)

```bash
flask seed-db
```

**Sample Accounts Created:**
- Username: `john_organizer`, Password: `password123`
- Username: `jane_organizer`, Password: `password123`

### 4. Start the Application (10 seconds)

```bash
python app.py
```

You'll see:
```
WARNING in app.run command by default does not use a reloader
WARNING in app.run command by default does not use a debugger
 * Running on http://127.0.0.1:5000
```

### 5. Open in Browser (5 seconds)

Visit: **http://localhost:5000**

---

## First Time Usage

### As a Participant:
1. Go to homepage
2. Click on an event
3. Click "Register for Event"
4. Fill in your details and submit

### As an Organizer:
1. Click "Register" on the homepage
2. Create an organizer account
3. Login with your credentials
4. Click "Dashboard"
5. Click "Create New Event"
6. Fill in event details and save
7. Go back to event page and view registrations

---

## What's Included?

✅ 3 Working sample events  
✅ 2 pre-configured organizer accounts  
✅ 3 sample registrations  
✅ Full-featured registration system  
✅ Email notification support  
✅ CSV export functionality  
✅ Responsive web interface  

---

## Common Commands

```bash
# Run development server
python app.py

# Reset database
rm event_registration.db
python -c "from app import app, db; app.app_context().push(); db.create_all()"

# Check Flask version
flask --version

# Run Flask shell (Python REPL with app context)
flask shell
```

---

## Email Configuration (Optional)

To enable email notifications:

1. Create `.env` file (copy from `.env.example`)
2. Add your email provider details:

```env
MAIL_SERVER=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-password
```

**For Gmail:**
- Use [App Password](https://support.google.com/accounts/answer/185833) instead of regular password
- Enable 2-factor authentication first

---

## Troubleshooting

**Port 5000 already in use?**
```bash
flask run --port=5001
```

**Module not found errors?**
```bash
pip install --upgrade -r requirements.txt
```

**Database locked?**
```bash
rm event_registration.db
python -c "from app import app, db; app.app_context().push(); db.create_all()"
```

**Can't login?**
```bash
# Reset database with fresh seed
rm event_registration.db
python -c "from app import app, db; app.app_context().push(); db.create_all()"
flask seed-db
```

---

## Next Steps

1. **Customize** - Edit `static/css/style.css` to change colors
2. **Add Fields** - Modify `models.py` to add custom registration fields
3. **Deploy** - See README.md for production deployment guide
4. **Integrate** - Use REST API endpoints for custom integrations

---

## Support

For detailed documentation, see **README.md**

Happy organizing! 🎉
