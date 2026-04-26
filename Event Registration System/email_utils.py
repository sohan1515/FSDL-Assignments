import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from flask import current_app

def send_email(to_email, subject, html_body, plain_body=None):
    """
    Send email notification
    
    Args:
        to_email: Recipient email address
        subject: Email subject
        html_body: HTML email body
        plain_body: Plain text fallback
    
    Returns:
        Boolean indicating success
    """
    if not current_app.config.get('MAIL_USERNAME'):
        print(f"Email service not configured. Skipping email to {to_email}")
        return False
    
    try:
        msg = MIMEMultipart('alternative')
        msg['Subject'] = subject
        msg['From'] = current_app.config['MAIL_DEFAULT_SENDER']
        msg['To'] = to_email
        
        # Add plain text part first
        if plain_body:
            msg.attach(MIMEText(plain_body, 'plain'))
        
        # Add HTML part
        msg.attach(MIMEText(html_body, 'html'))
        
        # Connect and send
        with smtplib.SMTP(current_app.config['MAIL_SERVER'], current_app.config['MAIL_PORT']) as server:
            if current_app.config['MAIL_USE_TLS']:
                server.starttls()
            
            if current_app.config['MAIL_USERNAME'] and current_app.config['MAIL_PASSWORD']:
                server.login(current_app.config['MAIL_USERNAME'], current_app.config['MAIL_PASSWORD'])
            
            server.send_message(msg)
        
        return True
    except Exception as e:
        print(f"Error sending email to {to_email}: {str(e)}")
        return False

def send_registration_confirmation(registration):
    """Send registration confirmation email"""
    html_body = f"""
    <html>
        <body>
            <h2>Registration Confirmation</h2>
            <p>Dear {registration.name},</p>
            <p>Thank you for registering for <strong>{registration.event.name}</strong>!</p>
            <p><strong>Event Details:</strong></p>
            <ul>
                <li><strong>Event:</strong> {registration.event.name}</li>
                <li><strong>Date:</strong> {registration.event.event_date.strftime('%B %d, %Y at %I:%M %p')}</li>
                <li><strong>Location:</strong> {registration.event.location or 'To be announced'}</li>
            </ul>
            <p>Your registration details:</p>
            <ul>
                <li><strong>Name:</strong> {registration.name}</li>
                <li><strong>Email:</strong> {registration.email}</li>
                <li><strong>Registered on:</strong> {registration.registered_at.strftime('%B %d, %Y')}</li>
            </ul>
            <p>If you have any questions, please don't hesitate to contact us.</p>
            <p>Best regards,<br>Event Registration System</p>
        </body>
    </html>
    """
    
    plain_body = f"""
    Registration Confirmation
    
    Dear {registration.name},
    
    Thank you for registering for {registration.event.name}!
    
    Event Details:
    - Event: {registration.event.name}
    - Date: {registration.event.event_date.strftime('%B %d, %Y at %I:%M %p')}
    - Location: {registration.event.location or 'To be announced'}
    
    Your registration details:
    - Name: {registration.name}
    - Email: {registration.email}
    - Registered on: {registration.registered_at.strftime('%B %d, %Y')}
    
    Best regards,
    Event Registration System
    """
    
    return send_email(
        registration.email,
        f"Registration Confirmation - {registration.event.name}",
        html_body,
        plain_body
    )

def send_event_created_email(event, organizer_email):
    """Send email when new event is created"""
    html_body = f"""
    <html>
        <body>
            <h2>Event Created Successfully</h2>
            <p>Your event <strong>{event.name}</strong> has been created!</p>
            <p><strong>Event Details:</strong></p>
            <ul>
                <li><strong>Event Name:</strong> {event.name}</li>
                <li><strong>Date:</strong> {event.event_date.strftime('%B %d, %Y at %I:%M %p')}</li>
                <li><strong>Location:</strong> {event.location or 'To be announced'}</li>
                <li><strong>Capacity:</strong> {event.capacity} participants</li>
            </ul>
            <p>You can now manage registrations and participants from your dashboard.</p>
        </body>
    </html>
    """
    
    return send_email(
        organizer_email,
        f"Event Created - {event.name}",
        html_body
    )
