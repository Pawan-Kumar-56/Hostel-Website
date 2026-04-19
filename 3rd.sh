# #!/bin/bash
# echo "System Uptime Information:"
# /usr/bin/uptime  # Use the path found by the 'which' command

#!/bin/bash
echo "System Uptime (in seconds):"
cat /proc/uptime | awk '{print $1}'