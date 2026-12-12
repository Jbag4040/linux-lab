// Lesson content lives here as plain data. Add a lesson by adding an object.
// check(view) runs after every command: view.cwd, view.node(path), view.ran(regex).
export const lessons = [
  {
    id: 'where-am-i',
    title: 'Where am I?',
    body: 'Every shell session has a working directory. <code>pwd</code> prints it and <code>ls</code> lists what is inside.',
    task: 'Run <code>pwd</code>, then <code>ls</code>.',
    hint: 'Type pwd, press Enter, then type ls.',
    check: v => v.ran(/^pwd/) && v.ran(/^ls/),
  },
  {
    id: 'make-things',
    title: 'Create files',
    body: '<code>mkdir</code> makes a directory and <code>touch</code> creates an empty file.',
    task: 'Create a directory <code>lab</code> in your home folder, with a file <code>notes.txt</code> inside it.',
    hint: 'mkdir lab, then touch lab/notes.txt',
    check: v => v.node('~/lab/notes.txt'),
  },
  // TODO: permissions, networking (ip, ping), services (systemctl, ss), SSH, logs.
];
