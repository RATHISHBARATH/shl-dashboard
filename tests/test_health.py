from fastapi.testclient import TestClient
from src.main import app

client = TestClient(app)

def test_health_detailed():
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] in ("ok", "degraded")