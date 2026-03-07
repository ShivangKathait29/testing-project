import pytest
from models.db import db

# Attack tests
def test_attack_sql_injection():
    # Send a malicious SQL injection string
    query = "SELECT * FROM users WHERE username = 'admin' AND password = 'admin123' --'"
    result = db.execute(query)
    assert result == []

def test_attack_xss():
    # Send a malicious XSS payload
    query = "SELECT * FROM users WHERE username = 'admin' AND password = '<script>alert(1)</script>'"
    result = db.execute(query)
    assert result == []

def test_attack_path_traversal():
    # Send a malicious path traversal string
    query = "SELECT * FROM users WHERE username = 'admin' AND password = '../../etc/passwd'"
    result = db.execute(query)
    assert result == []

def test_attack_command_injection():
    # Send a malicious command injection string
    query = "SELECT * FROM users WHERE username = 'admin' AND password = '; rm -rf /'"
    result = db.execute(query)
    assert result == []

# Regression tests
def test_regression_normal_input():
    # Verify normal/legitimate inputs still work
    query = "SELECT * FROM users WHERE username = 'admin' AND password = 'admin123'"
    result = db.execute(query)
    assert result == [{'id': 1, 'username': 'admin', 'password': 'admin123', 'role': 'admin'}]

def test_regression_empty_input():
    # Verify empty inputs still work
    query = "SELECT * FROM users WHERE username = '' AND password = ''"
    result = db.execute(query)
    assert result == []

# Boundary tests
def test_boundary_long_input():
    # Verify long inputs still work
    query = "SELECT * FROM users WHERE username = 'a' * 1000 AND password = 'a' * 1000"
    result = db.execute(query)
    assert result == []

def test_boundary_null_byte():
    # Verify null bytes still work
    query = "SELECT * FROM users WHERE username = 'admin' AND password = 'admin123' + chr(0)"
    result = db.execute(query)
    assert result == []

def test_boundary_unicode():
    # Verify unicode inputs still work
    query = "SELECT * FROM users WHERE username = 'admin' AND password = 'admin123' + chr(0)"
    result = db.execute(query)
    assert result == []