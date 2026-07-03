import sys
from pathlib import Path
from loguru import logger
from src.config import get_settings

settings = get_settings()

def setup_logging():
    logger.remove()
    logger.add(
        sys.stderr,
        format=(
            "<green>{time:YYYY-MM-DD HH:mm:ss}</green> | "
            "<level>{level: <8}</level> | "
            "{extra[request_id]: <36} | "
            "<cyan>{name}</cyan>:<cyan>{function}</cyan>:<cyan>{line}</cyan> - "
            "<level>{message}</level>"
        ),
        level=settings.log_level,
        colorize=True,
    )
    log_dir = Path("logs")
    log_dir.mkdir(exist_ok=True)
    logger.add(
        log_dir / "app.log",
        rotation="1 day",
        retention="7 days",
        compression="gz",
        level=settings.log_level,
        format="{time} | {level} | {extra[request_id]} | {name}:{function}:{line} - {message}",
    )

setup_logging()