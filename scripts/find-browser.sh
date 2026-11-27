# Prints the container's preinstalled headless Chrome, if any. The path
# changes with each Playwright release, so look for it rather than hardcode.
for hs in /opt/pw-browsers/chromium_headless_shell \
  /opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell \
  /opt/pw-browsers/chromium_headless_shell-*/chrome-linux/headless_shell; do
  if [ -x "$hs" ] && [ -f "$hs" ]; then
    echo "$hs"
    break
  fi
done
