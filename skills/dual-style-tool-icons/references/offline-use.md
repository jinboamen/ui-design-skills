# Offline composition

Run these commands from this skill directory in a Python 3.10+ environment. Supply one transparent square foreground per concept, preserving all silhouette cutouts. Put all working files outside the delivery folder.

```sh
python3 -m pip install -r scripts/requirements.txt
python3 scripts/check_offline_assets.py --require-complete
python3 scripts/compose_offline.py color-01 foreground.png Timer/Color/ColorTimer1.png
python3 scripts/compose_offline.py frost-01 foreground.png Timer/Frost/FrostTimer1.png
```

Repeat for concepts 2 and 3. Create matching editable vector files following [Color](color-style.md). Validate using `python3 scripts/validate_icon_output.py Timer Timer`. Replace Timer with the chosen tool name. The manifest lists relative paths and file checksums. Changing the templates requires updating the manifest.
