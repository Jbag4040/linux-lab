# /home is an empty memory disk in every lab, so the usual start-up files are copied in on login.
[ -e "$HOME/.bashrc" ] || cp -a /opt/lab-home/. "$HOME/" 2>/dev/null
if [ -z "$LAB_WELCOMED" ]; then
  export LAB_WELCOMED=1
  printf '\033[1mReal Ubuntu 24.04 container.\033[0m It is yours alone, has no network, and is deleted when you finish.\n'
  printf 'Files in your home folder are kept until then. Try: ls -la /  |  ps aux  |  cat /etc/os-release\n\n'
fi
