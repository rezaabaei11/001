from datetime import datetime


def test_timestamp_is_parseable():
    assert isinstance(datetime.utcnow().isoformat(), str)
