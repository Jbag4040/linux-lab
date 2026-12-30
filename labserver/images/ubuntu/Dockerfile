# The machine a student gets. No compilers, no sudo, no setuid programs, and an ordinary user.
FROM ubuntu:24.04
RUN apt-get update \
 && DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends \
      bash-completion less nano vim-tiny man-db procps psmisc file tree gawk jq git python3-minimal tar gzip openssl \
 && rm -rf /var/lib/apt/lists/* \
 && ln -s vim.tiny /usr/bin/vim \
 && (find / -xdev -type f -perm /6000 -exec chmod a-s {} + || true) \
 && (! id ubuntu >/dev/null 2>&1 || userdel --remove ubuntu) \
 && useradd --create-home --uid 10001 --shell /bin/bash student \
 && mkdir -p /opt/lab-home && cp -a /etc/skel/. /opt/lab-home/ && chown -R student:student /opt/lab-home
COPY welcome.sh /etc/profile.d/lab.sh
USER student
WORKDIR /home/student
ENV LANG=C.UTF-8
CMD ["/bin/bash", "-l"]
