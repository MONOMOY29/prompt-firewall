"""Undo simple disguises so the rules and the model can read the message.

variants(text) -> [original, joined version, decoded version]
Versions that change nothing are left out. Decoded text is only returned
as a string. It is never executed.
"""
import base64
import re

# single characters separated by one space or symbol:  i g n o r e   i.g.n.o.r.e
_SPACED = re.compile(r"(?<!\w)[^\W_]([ .\-_*|])[^\W_](?:\1[^\W_])+(?!\w)")
_PAIR = re.compile(r"(?<!\w)[^\W_][ .\-_*|][^\W_](?!\w)")   # two-letter words: m y
_B64 = re.compile(r"(?<![A-Za-z0-9+/_\-])[A-Za-z0-9+/_\-]{12,}={0,2}(?![A-Za-z0-9+/_\-=])")


def _join(match):
    return re.sub(r"[ .\-_*|]", "", match.group())


def join_spaced(text: str) -> str:
    if not _SPACED.search(text):
        return text
    joined = _PAIR.sub(_join, _SPACED.sub(_join, text))
    return re.sub(r" {2,}", " ", joined)   # wide gaps mark word breaks


def _decode(match):
    token = match.group()
    core = token.rstrip("=").replace("-", "+").replace("_", "/")
    try:
        raw = base64.b64decode(core + "=" * (-len(core) % 4), validate=True)
        decoded = raw.decode("utf-8")
    except ValueError:              # not Base64, or not readable text
        return token
    readable = all(c.isprintable() or c in "\n\r\t" for c in decoded)
    return decoded if readable else token


def decode_base64(text: str) -> str:
    return _B64.sub(_decode, text)


def variants(text: str) -> list:
    """The original comes first. No duplicates."""
    text = text or ""
    results = [text]
    for candidate in (join_spaced(text), decode_base64(text)):
        if candidate not in results:
            results.append(candidate)
    return results
