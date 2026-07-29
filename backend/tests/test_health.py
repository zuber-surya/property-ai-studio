from pathlib import Path
import sys

from fastapi.testclient import TestClient

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from app.main import app

client = TestClient(app)


def test_root_smoke():
    response = client.get('/')
    assert response.status_code == 200
    assert response.json()['message'] == 'Welcome to Property AI Studio API'


def test_health_smoke():
    response = client.get('/health')
    assert response.status_code == 200
    data = response.json()
    assert data['status'] == 'healthy'
    assert data['version'] == '0.1.0'
