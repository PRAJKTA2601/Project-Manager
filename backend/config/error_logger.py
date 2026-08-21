"""
ShopSphere Buffered Error Logger
---------------------------------
Creates date-wise folders under BASE_DIR/errors/YYYY-MM-DD/
and writes buffered error logs into a .txt file.

Buffer flushes automatically when:
  - Buffer reaches 10 messages (capacity)
  - An ERROR or CRITICAL level log is received (flushLevel)
  - Server shuts down
"""

import logging
import os
from logging.handlers import MemoryHandler
from datetime import datetime
from pathlib import Path


class DailyFolderFileHandler(logging.FileHandler):
    """
    Custom handler that:
      1. Creates  errors/YYYY-MM-DD/  folder for today's date
      2. Writes logs into  errors/YYYY-MM-DD/errors_YYYY-MM-DD.txt
      3. Auto-creates a new folder each day (date-wise)
    """

    def __init__(self, base_dir: Path):
        self.base_dir = base_dir
        log_path = self._get_log_path()
        super().__init__(log_path, mode='a', encoding='utf-8', delay=False)

    def _get_log_path(self) -> str:
        today = datetime.now().strftime('%Y-%m-%d')
        folder = self.base_dir / 'errors' / today
        folder.mkdir(parents=True, exist_ok=True)
        return str(folder / f'errors_{today}.txt')

    def emit(self, record):
        """
        Check if the date has changed before writing each log.
        If yes, re-point to the new date folder/file automatically.
        """
        new_path = self._get_log_path()
        if new_path != self.baseFilename:
            self.close()
            self.baseFilename = new_path
            self.stream = self._open()
        super().emit(record)


def get_buffered_error_handler(base_dir: Path) -> MemoryHandler:
    """
    Returns a MemoryHandler (buffered handler) wrapping DailyFolderFileHandler.

    Buffer settings:
      capacity=10   → flushes after 10 log messages pile up
      flushLevel=ERROR → also flushes immediately on ERROR or CRITICAL
    """
    file_handler = DailyFolderFileHandler(base_dir)
    file_handler.setLevel(logging.DEBUG)
    file_handler.setFormatter(logging.Formatter(
        fmt='[%(asctime)s] [%(levelname)s] [%(name)s] %(message)s',
        datefmt='%Y-%m-%d %H:%M:%S'
    ))

    buffered = MemoryHandler(
        capacity=10,               # Hold up to 10 records in memory before flushing
        flushLevel=logging.ERROR,  # Flush immediately when ERROR or CRITICAL hits
        target=file_handler,
        flushOnClose=True          # Always flush on server shutdown
    )
    return buffered
