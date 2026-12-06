param([string]$Dest)
# Raccourcis de L'univers de Youssouf
#  Menu Démarrer : UN seul logiciel « L'univers de Youssouf » (mode enfant protégé par le Gardien) + l'espace parent.
#  Bureau        : le même logiciel, l'espace parent, et la version « fenêtre » réservée aux parents.
$edge = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe","$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
$page = "file:///" + ($Dest -replace '\\','/') + "/index.html"
$profileDir = Join-Path $Dest "profil"
$argsApp = "--app=`"$page`" --user-data-dir=`"$profileDir`" --start-maximized --allow-file-access-from-files --autoplay-policy=no-user-gesture-required"
$ps = "$env:SystemRoot\System32\WindowsPowerShell\v1.0\powershell.exe"
$argsLock = "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$Dest\lanceur-verrouille.ps1`" -Dest `"$Dest`""
$ws = New-Object -ComObject WScript.Shell
$desk = [Environment]::GetFolderPath("Desktop"); $menu = Join-Path ([Environment]::GetFolderPath("StartMenu")) "Programs"
# On enlève les anciens raccourcis (doublons)
foreach ($p in @($desk,$menu)) {
  foreach ($n in @("L'univers de Youssouf.lnk","L'univers de Youssouf - VERROUILLÉ.lnk","Espace parent - Gardien de Youssouf.lnk","L'univers de Youssouf (parents).lnk")) { Remove-Item -LiteralPath (Join-Path $p $n) -Force -ErrorAction SilentlyContinue }
}
function New-Lnk($dir,$name,$target,$arg,$ico,$desc,$hidden) {
  $l = $ws.CreateShortcut((Join-Path $dir $name)); $l.TargetPath = $target; $l.Arguments = $arg; $l.IconLocation = (Join-Path $Dest $ico); $l.WorkingDirectory = $Dest; $l.Description = $desc; if ($hidden) { $l.WindowStyle = 7 }; $l.Save()
}
foreach ($p in @($desk,$menu)) {
  New-Lnk $p "L'univers de Youssouf.lnk" $ps $argsLock "univers-verrou.ico" "L'univers de Youssouf pour Youssouf : plein écran protégé par le Gardien (Ctrl+Maj+Q + code parent)" $true
  New-Lnk $p "Espace parent - Gardien de Youssouf.lnk" $ps ($argsLock + " -Parent") "univers-verrou.ico" "Réglages du contrôle parental : temps par jour, horaires, pauses, historique" $true
}
New-Lnk $desk "L'univers de Youssouf (parents).lnk" $edge $argsApp "univers.ico" "L'univers de Youssouf dans une fenêtre normale, sans limite (pour les parents)" $false
