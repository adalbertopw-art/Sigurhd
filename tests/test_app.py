import pytest
from app import app as flask_app

@pytest.fixture
def app():
    yield flask_app

@pytest.fixture
def client(app):
    return app.test_client()

def test_index_page_after_login(client):
    """
    Tests that the index page is accessible after a successful login.
    This test is expected to fail before the fix because of the TemplateNotFound error.
    """
    # Log in as the admin user
    with client.session_transaction() as session:
        session['user_id'] = 1
        session['username'] = 'admin'

    # Access the index page
    response = client.get('/')

    # Check that the response is successful
    assert response.status_code == 200
    # Check that the response contains some expected text from index.html
    assert b'Dashboard Principal' in response.data
