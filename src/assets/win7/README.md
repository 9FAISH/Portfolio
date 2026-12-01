# Real Windows 7 files

Already added:

- `wallpaper.jpg`: the Windows 7 default wallpaper "Harmony" (img0.jpg, 1920×1200). From the Internet Archive,
  https://archive.org/details/Windows-wallcollection (`Img0_(Windows_7).jpg`). MD5
  `da288dceaafd7c97f1b09c594eac7868` matches the archive's own record.
- `flag.svg`: the 2002–2012 Windows flag logo used by Windows 7 (four colored paths, no scripts). From Wikimedia
  Commons, "Unofficial Windows logo variant - 2002–2012 (Multicolored).svg", public domain on Commons.
  It is used for the Start orb, the "Starting Windows" screen and the login wordmark.

Drop files here with these exact names. Any image type works (`.png`, `.jpg`, `.gif`, `.webp`).
Each file you add replaces the drawn original right away. Any file you leave out keeps the original.

These files belong to Microsoft. Get them from a genuine Windows 7 install, such as a
Windows 7 virtual machine or ISO you own, not from random asset websites.

| File | What it is | Where it lives in Windows 7 |
|---|---|---|
| `wallpaper` | Default desktop wallpaper ("Harmony", the blue one with the logo) | `C:\Windows\Web\Wallpaper\Windows\img0.jpg` |
| `login-background` | Blue login screen background | `C:\Windows\System32\imageres.dll`, bitmap/image resources (largest blue image). Or skip it: the drawn one is close |
| `orb` | Start button orb, a single state (the normal one) | `C:\Windows\explorer.exe`, bitmap resources 6801–6805 (the orb sprite; crop the top third) |
| `logo` | "Windows 7" wordmark shown at the bottom of the login screen | `C:\Windows\Branding\Basebrd\basebrd.dll`, bitmap resources |
| `boot-logo` | Windows logo shown on the "Starting Windows" screen | Any clean PNG of the Windows 7 logo from your install's branding files |
| `icons/folder` | Folder | `imageres.dll`, icon 4 |
| `icons/text` | Text document (Notepad file) | `imageres.dll`, icon 98 (or `notepad.exe`'s document icon) |
| `icons/doc` | WordPad document | `C:\Program Files\Windows NT\Accessories\wordpad.exe`, document icon |
| `icons/report` | Bug bounty report | Your choice: a document icon with a shield, e.g. `imageres.dll` icon 78 |
| `icons/award` | Awards & Certificates | `imageres.dll`, certificate icon |
| `icons/globe` | Contact (Internet Explorer) | `C:\Program Files\Internet Explorer\iexplore.exe`, icon 1 |
| `icons/cmd` | Command Prompt | `C:\Windows\System32\cmd.exe`, icon 1 |
| `icons/exe` | FortniteInstaller.exe (generic application) | `imageres.dll`, icon 11 |
| `icons/bin` | Recycle Bin (full) | `imageres.dll`, icon 50 (full bin) |
| `icons/welcome` | Getting Started | `imageres.dll` or `shell32.dll` |

Icon numbers are from memory and may be off by a few. Open the DLL in an icon viewer
(Resource Hacker, NirSoft IconsExtract) on the Windows 7 machine and pick by eye.
Export each icon as a 48×48 or 256×256 PNG.

Your Windows 11 PC has different icons in the same DLLs. They must come from Windows 7.

Also added, in `src/assets/sounds/`:

- `startup.ogg`: the Windows 7 startup sound, played when you log in. From the Internet Archive,
  https://archive.org/details/ding_20210409 (`Startup.mp3`, which is really Ogg Vorbis audio). MD5
  `44a1962253c94dc9d12c2845e1ac4693` matches the archive's record.

Also added, from the Internet Archive (each file checked against the archive's MD5 and its file signature):

- `icons/*.png`: real Windows Vista/7 `imageres.dll` icons, converted from .ico to 96×96 PNG.
  https://archive.org/details/windows-vista-and-7-icons-and-resources (folder "windows vista imageres dll").
  folder = 3, text = 102, doc = 90, report = 78, award = 14, globe = 25, exe = 15, bin = 54 (full), image = 72,
  welcome = 81. There is no Command Prompt icon in imageres.dll, so `cmd` keeps the drawn one.
  (That item's "Resources" folder is from Windows XP, so it was not used.)
- `user.png`: Windows 7's default user picture (`user.bmp`, the orange flower), converted to PNG.
  https://archive.org/details/windows-7-user-account-pictures
- `logo.png`: the real "Windows 7 Home Premium" wordmark for the login screen, from the same
  imageres collection item (folder "Windows 7 winbrand").
