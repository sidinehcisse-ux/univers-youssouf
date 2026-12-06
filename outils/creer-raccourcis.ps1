param([string]$Dest)
# Crée deux raccourcis : l'appli normale (fenêtre) et l'appli VERROUILLÉE (plein écran, l'enfant ne peut pas sortir).
$edge = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe","$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
$page = "file:///" + ($Dest -replace '\\','/') + "/index.html"
$profileDir = Join-Path $Dest "profil"
$argsApp = "--app=`"$page`" --user-data-dir=`"$profileDir`" --start-maximized --allow-file-access-from-files --autoplay-policy=no-user-gesture-required"
$ps = "$env:SystemRoot\System32\WindowsPowerShell\v1.0\powershell.exe"
$argsLock = "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$Dest\lanceur-verrouille.ps1`" -Dest `"$Dest`""
$ws = New-Object -ComObject WScript.Shell
$places = @([Environment]::GetFolderPath("Desktop"), (Join-Path ([Environment]::GetFolderPath("StartMenu")) "Programs"))
foreach ($p in $places) {
  $l = $ws.CreateShortcut((Join-Path $p "L'univers de Youssouf.lnk"))
  $l.TargetPath = $edge; $l.Arguments = $argsApp; $l.IconLocation = (Join-Path $Dest "univers.ico"); $l.WorkingDirectory = $Dest; $l.Description = "L'univers de Youssouf (fenêtre normale)"; $l.Save()
  $l = $ws.CreateShortcut((Join-Path $p "L'univers de Youssouf - VERROUILLÉ.lnk"))
  $l.TargetPath = $ps; $l.Arguments = $argsLock; $l.IconLocation = (Join-Path $Dest "univers-verrou.ico"); $l.WorkingDirectory = $Dest; $l.WindowStyle = 7; $l.Description = "L'univers de Youssouf en mode verrouillé (sortie : Ctrl+Maj+Q + code parent)"; $l.Save()
  $l = $ws.CreateShortcut((Join-Path $p "Espace parent - Gardien de Youssouf.lnk"))
  $l.TargetPath = $ps; $l.Arguments = $argsLock + " -Parent"; $l.IconLocation = (Join-Path $Dest "univers-verrou.ico"); $l.WorkingDirectory = $Dest; $l.WindowStyle = 7; $l.Description = "Réglages du contrôle parental : temps par jour, horaires, pauses, historique"; $l.Save()
}
