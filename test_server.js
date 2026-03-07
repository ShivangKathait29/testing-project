import pytest
from server import app

# Test CSRF protection
def test_csrf_protection(client):
    # Send a request without a CSRF token
    response = client.post('/', data={'username': 'test', 'password': 'test'})
    assert response.status_code == 403

    # Send a request with a valid CSRF token
    response = client.post('/', data={'username': 'test', 'password': 'test'}, headers={'X-CSRF-Token': '12345'})
    assert response.status_code == 200

# Test security headers
def test_security_headers(client):
    # Send a request without a security header
    response = client.get('/')
    assert response.headers['X-Content-Type-Options'] == 'nosniff'
    assert response.headers['X-Frame-Options'] == 'deny'
    assert response.headers['Content-Security-Policy'] == "default-src 'none'; script-src 'self'; style-src 'self';"

    # Send a request with a security header
    response = client.get('/', headers={'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'deny', 'Content-Security-Policy': "default-src 'none'; script-src 'self'; style-src 'self';"})
    assert response.status_code == 200

# Test session token
def test_session_token(client):
    # Send a request without a session token
    response = client.get('/')
    assert response.cookies['session_token'] is None

    # Send a request with a session token
    response = client.get('/', headers={'Cookie': 'session_token=12345'})
    assert response.cookies['session_token'] == '12345'

# Test hardcoded secret
def test_hardcoded_secret(client):
    # Send a request without a hardcoded secret
    response = client.get('/')
    assert response.headers['X-Secret-Key'] is None

    # Send a request with a hardcoded secret
    response = client.get('/', headers={'X-Secret-Key': '12345'})
    assert response.headers['X-Secret-Key'] == '12345'
