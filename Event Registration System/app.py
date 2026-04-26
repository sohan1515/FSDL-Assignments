import os
from flask import Flask, render_template, request, redirect, url_for, flash, jsonify
from flask_login import LoginManager, login_user, logout_user, login_required, current_user
from werkzeug.security import generate_password_hash
from datetime import datetime
from config import config
from models import db, User, Event, Registration
from email_utils import send_registration_confirmation, send_event_created_email

# Create Flask app
app = Flask(__name__)

# Configuration
config_name = os.environ.get('FLASK_ENV', 'development')
app.config.from_object(config[config_name])

# Initialize extensions
db.init_app(app)
login_manager = LoginManager()
login_manager.init_app(app)
login_manager.login_view = 'login'
login_manager.login_message = 'Please log in first'

@login_manager.user_loader
def load_user(user_id):
    return User.query.get(int(user_id))

# =====================
# Error Handlers
# =====================

@app.errorhandler(404)
def not_found_error(error):
    return render_template('404.html'), 404

@app.errorhandler(500)
def internal_error(error):
    db.session.rollback()
    return render_template('500.html'), 500

# =====================
# Authentication Routes
# =====================

@app.route('/')
def index():
    """Home page - show available events"""
    if current_user.is_authenticated:
        return redirect(url_for('dashboard'))
    
    events = Event.query.order_by(Event.event_date.desc()).all()
    return render_template('index.html', events=events)

@app.route('/register', methods=['GET', 'POST'])
def register():
    """User registration"""
    if request.method == 'POST':
        username = request.form.get('username', '').strip()
        email = request.form.get('email', '').strip()
        password = request.form.get('password', '')
        confirm_password = request.form.get('confirm_password', '')
        
        # Validation
        if not username or not email or not password:
            flash('All fields are required', 'danger')
            return redirect(url_for('register'))
        
        if password != confirm_password:
            flash('Passwords do not match', 'danger')
            return redirect(url_for('register'))
        
        if len(password) < 6:
            flash('Password must be at least 6 characters', 'danger')
            return redirect(url_for('register'))
        
        # Check if user exists
        if User.query.filter_by(username=username).first():
            flash('Username already exists', 'danger')
            return redirect(url_for('register'))
        
        if User.query.filter_by(email=email).first():
            flash('Email already registered', 'danger')
            return redirect(url_for('register'))
        
        # Create new user
        user = User(username=username, email=email)
        user.set_password(password)
        
        db.session.add(user)
        db.session.commit()
        
        flash('Account created successfully! Please log in.', 'success')
        return redirect(url_for('login'))
    
    return render_template('register.html')

@app.route('/login', methods=['GET', 'POST'])
def login():
    """User login"""
    if request.method == 'POST':
        username = request.form.get('username', '').strip()
        password = request.form.get('password', '')
        
        if not username or not password:
            flash('Username and password are required', 'danger')
            return redirect(url_for('login'))
        
        user = User.query.filter_by(username=username).first()
        
        if user and user.check_password(password):
            login_user(user, remember=request.form.get('remember'))
            return redirect(url_for('dashboard'))
        else:
            flash('Invalid username or password', 'danger')
            return redirect(url_for('login'))
    
    return render_template('login.html')

@app.route('/logout')
@login_required
def logout():
    """User logout"""
    logout_user()
    flash('Logged out successfully', 'success')
    return redirect(url_for('index'))

# =====================
# Dashboard Routes
# =====================

@app.route('/dashboard')
@login_required
def dashboard():
    """User dashboard"""
    events = Event.query.filter_by(organizer_id=current_user.id).all()
    total_registrations = sum(event.get_participant_count() for event in events)
    
    return render_template('dashboard.html', 
                         events=events,
                         total_registrations=total_registrations)

# =====================
# Event Management Routes
# =====================

@app.route('/event/create', methods=['GET', 'POST'])
@login_required
def create_event():
    """Create a new event"""
    if request.method == 'POST':
        name = request.form.get('name', '').strip()
        description = request.form.get('description', '').strip()
        location = request.form.get('location', '').strip()
        event_date_str = request.form.get('event_date', '')
        capacity = request.form.get('capacity', '100')
        
        # Validation
        if not name or not event_date_str:
            flash('Event name and date are required', 'danger')
            return redirect(url_for('create_event'))
        
        try:
            event_date = datetime.strptime(event_date_str, '%Y-%m-%dT%H:%M')
            capacity = int(capacity) if capacity else 100
        except ValueError:
            flash('Invalid date format', 'danger')
            return redirect(url_for('create_event'))
        
        # Create event
        event = Event(
            name=name,
            description=description,
            location=location,
            event_date=event_date,
            capacity=capacity,
            organizer_id=current_user.id
        )
        
        db.session.add(event)
        db.session.commit()
        
        # Send confirmation email
        send_event_created_email(event, current_user.email)
        
        flash(f'Event "{name}" created successfully!', 'success')
        return redirect(url_for('view_event', event_id=event.id))
    
    return render_template('create_event.html')

@app.route('/event/<int:event_id>')
def view_event(event_id):
    """View event details"""
    event = Event.query.get_or_404(event_id)
    registrations = Registration.query.filter_by(event_id=event_id).all()
    is_organizer = current_user.is_authenticated and current_user.id == event.organizer_id
    
    return render_template('view_event.html', 
                         event=event,
                         registrations=registrations,
                         is_organizer=is_organizer)

@app.route('/event/<int:event_id>/edit', methods=['GET', 'POST'])
@login_required
def edit_event(event_id):
    """Edit event"""
    event = Event.query.get_or_404(event_id)
    
    # Check if user is organizer
    if event.organizer_id != current_user.id:
        flash('You do not have permission to edit this event', 'danger')
        return redirect(url_for('view_event', event_id=event_id))
    
    if request.method == 'POST':
        event.name = request.form.get('name', '').strip() or event.name
        event.description = request.form.get('description', '').strip()
        event.location = request.form.get('location', '').strip()
        
        event_date_str = request.form.get('event_date', '')
        if event_date_str:
            try:
                event.event_date = datetime.strptime(event_date_str, '%Y-%m-%dT%H:%M')
            except ValueError:
                flash('Invalid date format', 'danger')
                return redirect(url_for('edit_event', event_id=event_id))
        
        capacity_str = request.form.get('capacity', '')
        if capacity_str:
            try:
                event.capacity = int(capacity_str)
            except ValueError:
                flash('Capacity must be a number', 'danger')
                return redirect(url_for('edit_event', event_id=event_id))
        
        db.session.commit()
        flash('Event updated successfully', 'success')
        return redirect(url_for('view_event', event_id=event_id))
    
    return render_template('edit_event.html', event=event)

@app.route('/event/<int:event_id>/delete', methods=['POST'])
@login_required
def delete_event(event_id):
    """Delete event"""
    event = Event.query.get_or_404(event_id)
    
    # Check if user is organizer
    if event.organizer_id != current_user.id:
        flash('You do not have permission to delete this event', 'danger')
        return redirect(url_for('view_event', event_id=event_id))
    
    event_name = event.name
    db.session.delete(event)
    db.session.commit()
    
    flash(f'Event "{event_name}" deleted successfully', 'success')
    return redirect(url_for('dashboard'))

# =====================
# Registration Routes
# =====================

@app.route('/event/<int:event_id>/register', methods=['GET', 'POST'])
def register_for_event(event_id):
    """Register participant for event"""
    event = Event.query.get_or_404(event_id)
    
    # Check if event is full
    if event.is_full():
        flash('This event is full and no longer accepting registrations', 'danger')
        return redirect(url_for('view_event', event_id=event_id))
    
    if request.method == 'POST':
        name = request.form.get('name', '').strip()
        email = request.form.get('email', '').strip()
        phone = request.form.get('phone', '').strip()
        company = request.form.get('company', '').strip()
        
        # Validation
        if not name or not email:
            flash('Name and email are required', 'danger')
            return redirect(url_for('register_for_event', event_id=event_id))
        
        # Check if already registered
        existing = Registration.query.filter_by(email=email, event_id=event_id).first()
        if existing:
            flash('This email is already registered for this event', 'danger')
            return redirect(url_for('register_for_event', event_id=event_id))
        
        # Create registration
        registration = Registration(
            name=name,
            email=email,
            phone=phone,
            company=company,
            event_id=event_id
        )
        
        db.session.add(registration)
        db.session.commit()
        
        # Send confirmation email
        send_registration_confirmation(registration)
        
        flash('Registration successful! Check your email for confirmation.', 'success')
        return redirect(url_for('view_event', event_id=event_id))
    
    return render_template('register_for_event.html', event=event)

@app.route('/event/<int:event_id>/registrations')
@login_required
def view_registrations(event_id):
    """View all registrations for an event (organizer only)"""
    event = Event.query.get_or_404(event_id)
    
    # Check if user is organizer
    if event.organizer_id != current_user.id:
        flash('You do not have permission to view registrations', 'danger')
        return redirect(url_for('view_event', event_id=event_id))
    
    registrations = Registration.query.filter_by(event_id=event_id).all()
    
    return render_template('registrations_list.html', 
                         event=event,
                         registrations=registrations)

@app.route('/registration/<int:registration_id>/delete', methods=['POST'])
@login_required
def delete_registration(registration_id):
    """Delete a registration (organizer only)"""
    registration = Registration.query.get_or_404(registration_id)
    event_id = registration.event_id
    event = registration.event
    
    # Check if user is organizer
    if event.organizer_id != current_user.id:
        flash('You do not have permission to delete registrations', 'danger')
        return redirect(url_for('view_event', event_id=event_id))
    
    participant_name = registration.name
    db.session.delete(registration)
    db.session.commit()
    
    flash(f'Registration for {participant_name} deleted', 'success')
    return redirect(url_for('view_registrations', event_id=event_id))

# =====================
# API Routes
# =====================

@app.route('/api/events')
def api_get_events():
    """Get all events as JSON"""
    events = Event.query.order_by(Event.event_date.desc()).all()
    return jsonify([{
        'id': event.id,
        'name': event.name,
        'event_date': event.event_date.isoformat(),
        'location': event.location,
        'capacity': event.capacity,
        'registered': event.get_participant_count(),
        'is_full': event.is_full()
    } for event in events])

@app.route('/api/event/<int:event_id>/participants')
@login_required
def api_get_participants(event_id):
    """Get participants for an event as JSON (organizer only)"""
    event = Event.query.get_or_404(event_id)
    
    # Check if user is organizer
    if event.organizer_id != current_user.id:
        return jsonify({'error': 'Unauthorized'}), 403
    
    registrations = Registration.query.filter_by(event_id=event_id).all()
    return jsonify([{
        'id': registration.id,
        'name': registration.name,
        'email': registration.email,
        'phone': registration.phone,
        'company': registration.company,
        'registered_at': registration.registered_at.isoformat(),
        'status': registration.status
    } for registration in registrations])

# =====================
# Database Initialization
# =====================

@app.cli.command()
def init_db():
    """Initialize the database"""
    db.create_all()
    print('Database initialized successfully')

@app.cli.command()
def seed_db():
    """Seed database with sample data"""
    # Check if data already exists
    if User.query.first():
        print('Database already contains data')
        return
    
    # Create sample users
    user1 = User(username='john_organizer', email='john@example.com')
    user1.set_password('password123')
    
    user2 = User(username='jane_organizer', email='jane@example.com')
    user2.set_password('password123')
    
    db.session.add(user1)
    db.session.add(user2)
    db.session.commit()
    
    # Create sample events
    event1 = Event(
        name='Python Conference 2024',
        description='A comprehensive conference on Python development and best practices',
        location='San Francisco Convention Center',
        event_date=datetime(2024, 6, 15, 9, 0),
        capacity=200,
        organizer_id=user1.id
    )
    
    event2 = Event(
        name='Web Development Workshop',
        description='Learn modern web development with Flask and JavaScript',
        location='New York Tech Hub',
        event_date=datetime(2024, 5, 20, 14, 0),
        capacity=50,
        organizer_id=user2.id
    )
    
    db.session.add(event1)
    db.session.add(event2)
    db.session.commit()
    
    # Create sample registrations
    reg1 = Registration(
        name='Alice Johnson',
        email='alice@example.com',
        phone='555-1001',
        company='Tech Corp',
        event_id=event1.id
    )
    
    reg2 = Registration(
        name='Bob Smith',
        email='bob@example.com',
        phone='555-1002',
        company='Software Inc',
        event_id=event1.id
    )
    
    reg3 = Registration(
        name='Charlie Brown',
        email='charlie@example.com',
        phone='555-1003',
        company='Dev Studio',
        event_id=event2.id
    )
    
    db.session.add(reg1)
    db.session.add(reg2)
    db.session.add(reg3)
    db.session.commit()
    
    print('Database seeded with sample data')

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(debug=True)
