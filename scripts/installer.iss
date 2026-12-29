[Setup]
AppId=com.agentatlas.workbench
AppName=AgentAtlas
AppVersion=1.0.0
DefaultDirName={autopf}\AgentAtlas
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
PrivilegesRequired=admin
DisableProgramGroupPage=yes
DisableDirPage=yes
UsePreviousAppDir=no
UninstallDisplayIcon={app}\AgentAtlas.exe
SetupIconFile=..\src-tauri\icons\icon.ico
OutputDir=..\dist\installer
OutputBaseFilename=AgentAtlas-1.0.0-windows-x64-setup
Compression=lzma2
SolidCompression=yes

[Files]
Source: "..\dist\portable\*"; DestDir: "{app}"; Flags: ignoreversion recursesubdirs createallsubdirs

[Icons]
Name: "{commonprograms}\AgentAtlas"; Filename: "{app}\AgentAtlas.exe"; WorkingDir: "{app}"
