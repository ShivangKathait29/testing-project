import pytest
from server import app

# Test for CSRF protection
def test_csrf_protection(client):
    # Send a request without a CSRF token
    response = client.post('/', data={'username': 'test'})
    assert response.status_code == 403

    # Send a request with a valid CSRF token
    token = response.get_cookie('csrf_token')
    response = client.post('/', data={'username': 'test'}, headers={'X-CSRF-Token': token})
    assert response.status_code == 200

# Test for secure cookies
def test_secure_cookies(client):
    # Send a request without a secure cookie
    response = client.get('/')
    assert response.cookies.get('session_token') is None

    # Send a request with a secure cookie
    response = client.get('/', headers={'Cookie': 'session_token=SAMPLE-TOKEN-12345; HttpOnly; Secure'})
    assert response.cookies.get('session_token') is not None

# Test for secure session
def test_secure_session(client):
    # Send a request without a secure session
    response = client.get('/')
    assert response.cookies.get('session_token') is None

    # Send a request with a secure session
    response = client.get('/', headers={'Cookie': 'session_token=SAMPLE-TOKEN-12345; HttpOnly; Secure'})
    assert response.cookies.get('session_token') is not None

# Test for hardcoded password
def test_hardcoded_password(client):
    # Send a request with a hardcoded password
    response = client.post('/', data={'username': 'test', 'password': 'test'})
    assert response.status_code == 403

# Test for potential path traversal
def test_potential_path_traversal(client):
    # Send a request with a potential path traversal
    response = client.get('/../etc/passwd')
    assert response.status_code == 403

# Test for command injection
def test_command_injection(client):
    # Send a request with a command injection
    response = client.post('/', data={'username': 'test', 'password': '; rm -rf /'})
    assert response.status_code == 403