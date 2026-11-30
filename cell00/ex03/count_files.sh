cat << 'EOF' > count_files.sh
#!/bin/sh
find . -type f -o -type d | wc -l | tr -d ' '
EOF
