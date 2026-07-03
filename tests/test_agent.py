import pytest
from src.models import Message
from src.agent import Agent


@pytest.mark.asyncio
async def test_clarification(agent: Agent):
    messages = [Message(role="user", content="I need an assessment")]
    response = await agent.process(messages)
    assert response.recommendations == []
    assert "tell me" in response.reply.lower()
    assert not response.end_of_conversation


@pytest.mark.asyncio
async def test_recommendation(agent: Agent):
    messages = [
        Message(role="user", content="Hiring a Java developer who works with stakeholders"),
        Message(role="user", content="Mid-level, around 4 years")
    ]
    response = await agent.process(messages)
    assert len(response.recommendations) > 0
    assert any("Java" in r.name for r in response.recommendations)
    assert response.reply
    assert not response.end_of_conversation


@pytest.mark.asyncio
async def test_refusal(agent: Agent):
    messages = [Message(role="user", content="What is the legal requirement for hiring?")]
    response = await agent.process(messages)
    assert "I'm here to help" in response.reply
    assert response.recommendations == []