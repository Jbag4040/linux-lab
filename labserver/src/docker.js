/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// The only file that talks to Docker. Everything a student could abuse is decided here, and nothing in these options
// comes from the browser.
import Docker from 'dockerode';
const LABEL = 'dev.linux-lab.session';

export function containerOptions(cfg, { id, user }) {
  const mb = n => n * 1024 * 1024;
  return {
    name: 'lab-' + id, Image: cfg.image, Hostname: 'linux-lab', User: '10001:10001', WorkingDir: '/home/student',
    Cmd: ['/bin/bash', '-l'], Env: ['TERM=xterm-256color', 'HOME=/home/student', 'USER=student'],
    Tty: true, OpenStdin: true, StdinOnce: false, AttachStdin: true, AttachStdout: true, AttachStderr: true,
    Labels: { [LABEL]: id, 'dev.linux-lab.user': user }, NetworkDisabled: true, StopTimeout: 1,
    HostConfig: {
      NetworkMode: 'none', Privileged: false, CapDrop: ['ALL'], SecurityOpt: ['no-new-privileges:true'],
      ReadonlyRootfs: true, Tmpfs: { '/home/student': `rw,nosuid,nodev,size=${mb(cfg.homeMb)},uid=10001,gid=10001,mode=0750`, '/tmp': 'rw,nosuid,nodev,noexec,size=33554432,mode=1777' },
      Memory: mb(cfg.memoryMb), MemorySwap: mb(cfg.memoryMb), NanoCpus: Math.round(cfg.cpus * 1e9), PidsLimit: cfg.pids,
      Ulimits: [{ Name: 'nofile', Soft: 1024, Hard: 1024 }, { Name: 'core', Soft: 0, Hard: 0 }],
      Init: true, IpcMode: 'private', ShmSize: 16 * 1024 * 1024, Binds: [], Devices: [], RestartPolicy: { Name: 'no' }, LogConfig: { Type: 'none', Config: {} },
      ...(cfg.runtime ? { Runtime: cfg.runtime } : {}),
    },
  };
}

export function dockerDriver(cfg, docker = new Docker()) {
  const gone = e => e?.statusCode === 404 || e?.statusCode === 409 || e?.statusCode === 304;
  return {
    async ready() {
      await docker.ping();
      if (cfg.needUserns && !(await docker.info()).SecurityOptions?.some(x => /userns|rootless/.test(x))) throw new Error('user namespaces are off. Add "userns-remap": "default" to /etc/docker/daemon.json and restart Docker (see README.md)');
      await docker.getImage(cfg.image).inspect();
    },
    // Starts a container and returns its terminal: { stream, resize, destroy }. The server stays attached for the whole
    // session, so a dropped browser connection does not end the student's shell.
    async start(meta) {
      const c = await docker.createContainer(containerOptions(cfg, meta));
      const destroy = () => c.remove({ force: true, v: true }).catch(e => { if (!gone(e)) throw e; });
      try {
        // Docker reserves Ctrl-P Ctrl-Q for detaching, which would swallow Ctrl-P in bash and vim. An unlikely sequence replaces it.
        const stream = await c.attach({ stream: true, stdin: true, stdout: true, stderr: true, hijack: true, detachKeys: 'ctrl-^,ctrl-],ctrl-^,ctrl-]' });
        await c.start();
        return { stream, resize: (cols, rows) => c.resize({ w: cols, h: rows }).catch(() => {}), destroy };
      } catch (e) { await destroy().catch(() => {}); throw e; }
    },
    // After a crash or restart no session is known any more, so every labelled container is a leftover.
    async removeLeftovers() { const l = await docker.listContainers({ all: true, filters: { label: [LABEL] } }); await Promise.all(l.map(x => docker.getContainer(x.Id).remove({ force: true, v: true }).catch(e => { if (!gone(e)) throw e; }))); return l.length; },
  };
}
