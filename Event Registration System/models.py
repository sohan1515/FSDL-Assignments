from flask_sqlalchemy import SQLAlchemy
from flask_login import UserMixin
from werkzeug.security import generate_password_hash, check_password_hash
from datetime import datetime

db = SQLAlchemy()

class User(UserMixin, db.Model):
    """User model for authentication"""
    __tablename__ = 'users'
    
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False, index=True)
    email = db.Column(db.String(120), unique=True, nullable=False, index=True)
    password_hash = db.Column(db.String(255), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Relationships
    events = db.relationship('Event', back_populates='organizer', cascade='all, delete-orphan')
    
    def set_password(self, password):
        """Hash and set password"""
        self.password_hash = generate_password_hash(password)
    
    def check_password(self, password):
        """Check if password matches hash"""
        return check_password_hash(self.password_hash, password)
    
    def __repr__(self):
        return f'<User {self.username}>'

class Event(db.Model):
    """Event model"""
    __tablename__ = 'events'
    
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(200), nullable=False, index=True)
    description = db.Column(db.Text)
    location = db.Column(db.String(200))
    event_date = db.Column(db.DateTime, nullable=False)
    capacity = db.Column(db.Integer, default=100)
    organizer_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    organizer = db.relationship('User', back_populates='events')
    registrations = db.relationship('Registration', back_populates='event', cascade='all, delete-orphan')
    
    def get_participant_count(self):
        """Get number of registrations for this event"""
        return len(self.registrations)
    
    def is_full(self):
        """Check if event capacity is reached"""
        return self.get_participant_count() >= self.capacity
    
    def __repr__(self):
        return f'<Event {self.name}>'

class Registration(db.Model):
    """Registration model for participant details"""
    __tablename__ = 'registrations'
    
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(120), nullable=False)
    email = db.Column(db.String(120), nullable=False, index=True)
    phone = db.Column(db.String(20))
    company = db.Column(db.String(120))
    event_id = db.Column(db.Integer, db.ForeignKey('events.id'), nullable=False)
    registered_at = db.Column(db.DateTime, default=datetime.utcnow)
    status = db.Column(db.String(20), default='confirmed')  # confirmed, attended, cancelled
    notes = db.Column(db.Text)
    
    # Relationships
    event = db.relationship('Event', back_populates='registrations')
    
    __table_args__ = (
        db.UniqueConstraint('email', 'event_id', name='unique_email_per_event'),
    )
    
    def __repr__(self):
        return f'<Registration {self.name} for {self.event.name}>'
