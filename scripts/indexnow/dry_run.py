"""Offline comparison of two local builds. No delivery credentials required."""
import argparse
from pathlib import Path
from unittest.mock import Mock

import manifest
from delivery import changes, deliver

parser = argparse.ArgumentParser()
parser.add_argument("previous", type=Path, help="Previous checkout containing .next and public")
args = parser.parse_args()
current = manifest.build()
manifest.BUILD = args.previous / ".next/server/app"
manifest.PUBLIC = args.previous / "public"
manifest.image_digest.cache_clear()
old = manifest.build()
for name, baseline in [("delta", old), ("replay", current)]:
    sample = "0"*32
    transport = Mock(side_effect=[(200, sample.encode(), None), (202, b"", None)])
    if len(manifest_delta := changes(baseline, current)) > 100:
        print(f"Offline {name}: blocked {len(manifest_delta)} URLs, posts=0")
        continue
    count = deliver(baseline, current, "0"*40, sample, check=Mock(), send=transport)
    print(f"Offline {name}: {count} URLs")
