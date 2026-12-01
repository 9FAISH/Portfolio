import { aboutText, memories, photos, projects, reports, type Project, type Report } from './content'
import type { IconName } from './icons'

// What a window shows. A window's title and icon are derived from this.
export type Spec =
  | { app: 'explorer'; path: string }
  | { app: 'notepad'; name: string; text: string }
  | { app: 'report'; report: Report }
  | { app: 'project'; project: Project }
  | { app: 'experience' }
  | { app: 'awards' }
  | { app: 'photo'; index: number }
  | { app: 'browser' }
  | { app: 'cmd' }
  | { app: 'welcome' }
  | { app: 'crash' }
  | { app: 'dialog'; title: string; text: string }

// A folder has children; a file has `open`. `details` lines up with the parent's `columns`.
export type Node = {
  name: string
  icon: IconName
  open?: Spec
  children?: Node[]
  columns?: string[]
  details?: string[]
  hidden?: boolean // like the Windows attribute: only `dir /a` in cmd lists it
}

export const visible = (n: Node) => !n.hidden

const txt = (name: string, text: string): Node => ({ name, icon: 'text', open: { app: 'notepad', name, text } })

const repairLog = (n: number, body: string) =>
  txt(`laptop_repair_attempt_0${n}.log`, `laptop_repair_attempt_0${n}.log\n\n${body}\n`)

export const desktop: Node = {
  name: 'Desktop',
  icon: 'desktop',
  children: [
    { name: 'Getting Started', icon: 'welcome', open: { app: 'welcome' } },
    txt('About Me.txt', aboutText),
    {
      name: 'Bug Bounty Reports',
      icon: 'folder',
      columns: ['Severity', 'Program', 'Reported'],
      children: reports.map((r) => ({
        name: `${r.title}.rpt`,
        icon: 'report',
        open: { app: 'report', report: r },
        details: [r.cvss ? `${r.severity} (${r.cvss})` : r.severity, r.program, r.reported ?? ''],
      })),
    },
    {
      name: 'Projects',
      icon: 'folder',
      columns: ['When', 'Recognition'],
      children: projects.map((p) => ({
        name: `${p.name}.doc`,
        icon: 'doc',
        open: { app: 'project', project: p },
        details: [p.when, p.recognition ?? ''],
      })),
    },
    { name: 'Experience.doc', icon: 'doc', open: { app: 'experience' } },
    { name: 'Awards & Certificates', icon: 'award', open: { app: 'awards' } },
    {
      name: 'Pictures',
      icon: 'pictures',
      columns: ['Title'],
      children: photos.map((p, index) => ({ name: p.file, icon: 'image', open: { app: 'photo', index }, details: [p.title] })),
    },
    { name: 'Contact Me', icon: 'ie', open: { app: 'browser' } },
    { name: 'Command Prompt', icon: 'cmd', open: { app: 'cmd' } },
    txt('Roblox - Jailbreak', `Roblox - Jailbreak\n\n${memories.jailbreak}\n\nBack then I was breaking out of a prison in a game.\nThese days the escapes I look for are in real systems:\nopen the Bug Bounty Reports folder.\n`),
    {
      ...txt(
        'flag.txt',
        `flag.txt\n\nFLAG{th3y_s41d_1_br0k3_1t}\n\nMost people read what's on the screen.\nYou went looking for what wasn't.\nThat's the whole job.\n\nFound it? Send me the flag on LinkedIn. I'd like to know who you are.\n- Faris\n`,
      ),
      hidden: true,
    },
    {
      name: 'Downloads',
      icon: 'downloads',
      columns: ['Type'],
      children: [{ name: 'FortniteInstaller.exe', icon: 'exe', open: { app: 'crash' }, details: ['Application'] }],
    },
    {
      name: 'Recycle Bin',
      icon: 'bin',
      columns: ['Original location'],
      children: [
        { ...repairLog(1, `Family: "You broke the laptop."\nMe: I was trying to fix it.`), details: ['C:\\Users\\Faris'] },
        { ...repairLog(2, `${memories.broke}\n\nStatus: still trying to fix it.`), details: ['C:\\Users\\Faris'] },
        {
          ...repairLog(3, `Still breaking things.\nNow it's on purpose, with permission, and they get fixed.\n\nSee: Desktop\\Bug Bounty Reports`),
          details: ['C:\\Users\\Faris'],
        },
      ],
    },
  ],
}

export function find(path: string): Node | undefined {
  let node: Node | undefined = desktop
  for (const part of path.split('/').slice(1)) node = node?.children?.find((c) => c.name === part)
  return node
}

export const specOf = (node: Node, path: string): Spec => node.open ?? { app: 'explorer', path }

export function describe(spec: Spec): { title: string; icon: IconName; key: string } {
  switch (spec.app) {
    case 'explorer': return { title: spec.path.split('/').pop()!, icon: find(spec.path)?.icon ?? 'folder', key: 'explorer:' + spec.path }
    case 'notepad': return { title: `${spec.name} - Notepad`, icon: 'notepad', key: 'notepad:' + spec.name }
    case 'report': return { title: `${spec.report.severity} - Report Viewer`, icon: 'wordpad', key: 'report:' + spec.report.id }
    case 'project': return { title: `${spec.project.name}.doc - WordPad`, icon: 'wordpad', key: 'project:' + spec.project.id }
    case 'experience': return { title: 'Experience.doc - WordPad', icon: 'wordpad', key: 'experience' }
    case 'awards': return { title: 'Awards & Certificates', icon: 'award', key: 'awards' }
    case 'photo': return { title: `${photos[spec.index].file} - Windows Photo Viewer`, icon: 'photoviewer', key: 'photo' }
    case 'browser': return { title: 'Contact - Internet Explorer', icon: 'ie', key: 'browser' }
    case 'cmd': return { title: 'Command Prompt', icon: 'cmd', key: 'cmd' }
    case 'welcome': return { title: 'Getting Started', icon: 'welcome', key: 'welcome' }
    case 'crash': return { title: 'FortniteInstaller.exe', icon: 'exe', key: 'crash' }
    case 'dialog': return { title: spec.title, icon: 'exe', key: 'dialog:' + spec.title }
  }
}
