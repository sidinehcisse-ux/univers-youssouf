param([string]$Dest = "$env:LOCALAPPDATA\UniversYoussouf", [switch]$Parent, [switch]$Fenetre, [switch]$MajSeule)
# ==================================================================================
#  LE GARDIEN DE YOUSSOUF — contrôle parental de « L'univers de Youssouf » sur Windows
#  - Mode enfant plein écran : l'enfant ne peut pas sortir (touches Windows, Alt+Tab, Alt+F4… bloquées)
#  - Temps d'écran par jour (différent chaque jour de la semaine) + bonus du parent
#  - Horaires autorisés (ex. 8 h 00 → 19 h 30), pauses obligatoires pour les yeux
#  - Compteur visible, annonces vocales « il te reste 5 minutes », écran de fin
#  - Historique jour par jour, code parent, lancement au démarrage de Windows
#  Pour le parent : Ctrl + Maj + Q (ou le bouton « Espace parent » de l'écran de fin) puis le code.
# ==================================================================================
$ErrorActionPreference = "SilentlyContinue"
$ProgressPreference = "SilentlyContinue"   # sans ça, les téléchargements de PowerShell 5.1 sont très lents
$script:logPath = Join-Path $Dest "gardien-erreurs.log"
function Write-Log([string]$m) { try { Add-Content -Path $script:logPath -Value ("{0:dd/MM HH:mm:ss}  {1}" -f (Get-Date), $m) -Encoding UTF8 } catch {} }
trap { Write-Log ("ERREUR ligne {0} : {1}" -f $_.InvocationInfo.ScriptLineNumber, $_); continue }
Write-Log ("Démarrage du gardien" + $(if ($Parent) { " (espace parent)" } elseif ($Fenetre) { " (fenêtre parents)" } else { "" }))
# Demande du parent (13 déc. 2026) : l'univers s'ouvre TOUJOURS verrouillé (on n'en sort qu'avec Ctrl+Maj+Q et le code parent)
if ($Fenetre) { $Fenetre = $false }
Add-Type -AssemblyName System.Windows.Forms, System.Drawing, Microsoft.VisualBasic
[Windows.Forms.Application]::EnableVisualStyles()

$cfgPath = Join-Path $Dest "verrou.json"
$regPath = Join-Path $Dest "gardien.json"
$jrnPath = Join-Path $Dest "journal.json"
$runKey  = "HKCU:\Software\Microsoft\Windows\CurrentVersion\Run"
$me      = $MyInvocation.MyCommand.Path
# ---------- L'univers remplace le bureau de Windows (19 déc. 2026) ----------
# Au démarrage de la session, Windows lance demarrage-univers.vbs à la place du bureau (stratégie « Shell » de l'utilisateur) :
# l'enfant ne voit jamais le bureau ni la barre des tâches. Le bureau normal (explorer.exe) ne s'ouvre que quand le parent
# quitte avec Ctrl + Maj + Q et le code. Sécurité : si le gardien plante 3 fois de suite en moins d'une minute, le bureau s'ouvre.
$polSys = "HKCU:\Software\Microsoft\Windows\CurrentVersion\Policies\System"
$vbsPath = Join-Path $Dest "demarrage-univers.vbs"
function Set-Coquille([bool]$on) {
  try {
    if ($on) {
      if (-not $me -or -not (Test-Path $me)) { return $false }
      $ps = "$env:SystemRoot\System32\WindowsPowerShell\v1.0\powershell.exe"
      $v = @"
Set sh = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
dest = "$Dest"
gardien = "$me"
flag = dest & "\quitter.flag"
If fso.FileExists(flag) Then fso.DeleteFile flag
fails = 0
Do
  If Not fso.FileExists(gardien) Then Exit Do
  t0 = Timer
  sh.Run """$ps"" -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File """ & gardien & """ -Dest """ & dest & """", 0, True
  If fso.FileExists(flag) Then
    fso.DeleteFile flag
    Exit Do
  End If
  If Abs(Timer - t0) < 60 Then fails = fails + 1 Else fails = 0
  If fails >= 3 Then Exit Do
Loop
sh.Run "explorer.exe", 1, False
"@
      Set-Content -Path $vbsPath -Value $v -Encoding Unicode
      if (-not (Test-Path $vbsPath)) { return $false }
      New-Item -Path $polSys -Force | Out-Null
      Set-ItemProperty -Path $polSys -Name Shell -Value ("wscript.exe `"" + $vbsPath + "`"") -Type String
      Write-Log "L'univers est maintenant le premier écran de Windows (à la place du bureau)"
    } else {
      Remove-ItemProperty -Path $polSys -Name Shell -ErrorAction SilentlyContinue
      Write-Log "Le bureau Windows normal est rétabli au démarrage"
    }
    return $true
  } catch { Write-Log ("Coquille : " + $_); return $false }
}
function Get-Coquille { [bool](Get-ItemProperty -Path $polSys -Name Shell -ErrorAction SilentlyContinue) }
function Get-Hash([string]$s) { $b = [Text.Encoding]::UTF8.GetBytes("uy-" + $s); ([BitConverter]::ToString([Security.Cryptography.SHA256]::Create().ComputeHash($b))) -replace "-","" }

# Une seule fois (demande du parent, 19 déc. 2026) : l'univers devient le premier écran de Windows, avant le bureau
$mk2 = Join-Path $Dest "coquille.done"
if (-not $Parent -and -not $MajSeule -and -not (Test-Path $mk2)) {
  if (Set-Coquille $true) { Remove-ItemProperty -Path $runKey -Name "GardienYoussouf" -ErrorAction SilentlyContinue; Set-Content -Path $mk2 -Value (Get-Date).ToString("s") -Encoding ASCII }
}

# ---------- Une seule fois à la fois (sauf l'espace parent seul) ----------
if (-not $Parent -and -not $Fenetre -and -not $MajSeule) {
  $mutex = New-Object System.Threading.Mutex($false, "UniversYoussoufVerrouille")
  $got = $false; try { $got = $mutex.WaitOne(0) } catch { $got = $true }
  if (-not $got) {
    # Le gardien tourne déjà (souvent lancé au démarrage de Windows) : on lui demande de remettre l'appli devant
    $flag = Join-Path $Dest "relance.flag"
    try { Set-Content -Path $flag -Value (Get-Date).Ticks -Encoding ASCII } catch {}
    Write-Log "Déjà ouvert : demande de réaffichage envoyée"
    for ($i = 0; $i -lt 16; $i++) { Start-Sleep -Milliseconds 500; if (-not (Test-Path $flag)) { exit } }
    # Pas de réponse en 8 s : l'ancien gardien est bloqué, on le remplace
    Write-Log "Ancien gardien bloqué : on le remplace"
    Get-CimInstance Win32_Process -Filter "Name='powershell.exe'" | Where-Object { $_.ProcessId -ne $PID -and $_.CommandLine -like "*lanceur-verrouille.ps1*" -and $_.CommandLine -notlike "*-Parent*" -and $_.CommandLine -notlike "*-Fenetre*" } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }
    Remove-Item $flag -Force -ErrorAction SilentlyContinue
    try { $got = $mutex.WaitOne(8000) } catch { $got = $true }
    if (-not $got) { Write-Log "Impossible de reprendre la main"; exit }
  }
}

# ---------- Code parent (choisi au premier lancement) ----------
function New-Pin {
  while ($true) {
    $p1 = [Microsoft.VisualBasic.Interaction]::InputBox("Choisis le CODE PARENT (4 chiffres ou plus).`n`nIl sert à ouvrir l'espace parent avec Ctrl + Maj + Q.", "Le gardien de Youssouf - Code parent", "")
    if ($p1 -eq "") { return $false }
    if ($p1.Length -lt 4) { [Windows.Forms.MessageBox]::Show("Le code doit avoir au moins 4 caractères.") | Out-Null; continue }
    $p2 = [Microsoft.VisualBasic.Interaction]::InputBox("Retape le code parent pour confirmer.", "Le gardien de Youssouf - Code parent", "")
    if ($p1 -eq $p2) { @{ pin = (Get-Hash $p1) } | ConvertTo-Json | Set-Content -Path $cfgPath -Encoding UTF8; return $true }
    [Windows.Forms.MessageBox]::Show("Les deux codes ne sont pas pareils. Recommence.") | Out-Null
  }
}
if (-not (Test-Path $cfgPath)) { if (-not (New-Pin)) { exit } }
$cfg = Get-Content $cfgPath -Raw | ConvertFrom-Json

# ---------- Règles et journal ----------
# jours : minutes autorisées, dans l'ordre Dimanche, Lundi, Mardi, Mercredi, Jeudi, Vendredi, Samedi
function Default-Rules { [ordered]@{ actif = $true; jours = @(90,45,45,90,45,45,90); debut = "08:00"; fin = "19:30"; pauseToutes = 30; pauseDuree = 5 } }
function Load-Rules {
  $d = Default-Rules
  if (Test-Path $regPath) {
    $o = Get-Content $regPath -Raw -Encoding UTF8 | ConvertFrom-Json
    foreach ($k in @($d.Keys)) { if ($null -ne $o.$k) { $d[$k] = $o.$k } }
  }
  $d.jours = @($d.jours | ForEach-Object { [int]$_ }); $d.pauseToutes = [int]$d.pauseToutes; $d.pauseDuree = [int]$d.pauseDuree; $d.actif = [bool]$d.actif
  $d
}
function Save-Rules { $script:R | ConvertTo-Json -Depth 4 | Set-Content $regPath -Encoding UTF8; $script:rulesStamp = (Get-Item $regPath).LastWriteTimeUtc }
function Load-Journal {
  $h = @{}
  if (Test-Path $jrnPath) {
    $o = Get-Content $jrnPath -Raw -Encoding UTF8 | ConvertFrom-Json
    foreach ($p in $o.PSObject.Properties) { $h[$p.Name] = @{ sec = [double]$p.Value.sec; bonus = [int]$p.Value.bonus; bloque = [bool]$p.Value.bloque } }
  }
  $h
}
function Save-Journal {
  $o = [ordered]@{}
  foreach ($k in ($script:J.Keys | Sort-Object | Select-Object -Last 90)) { $d = $script:J[$k]; $o[$k] = [ordered]@{ sec = [int]$d.sec; bonus = $d.bonus; bloque = $d.bloque } }
  $o | ConvertTo-Json -Depth 4 | Set-Content $jrnPath -Encoding UTF8
  $script:jrnStamp = (Get-Item $jrnPath).LastWriteTimeUtc
}
function Today { (Get-Date).ToString("yyyy-MM-dd") }
function Day([string]$k) { if (-not $script:J.ContainsKey($k)) { $script:J[$k] = @{ sec = 0.0; bonus = 0; bloque = $false } }; $script:J[$k] }
function Limit-Min { [int]$script:R.jours[[int](Get-Date).DayOfWeek] + (Day (Today)).bonus }
function Remaining-Sec { if (-not $script:R.actif) { return 999999 }; (Limit-Min) * 60 - (Day (Today)).sec }
function In-Hours { if (-not $script:R.actif) { return $true }; $n = (Get-Date).ToString("HH:mm"); ($n -ge $script:R.debut) -and ($n -lt $script:R.fin) }
function Fmt-Min([double]$s) { if ($s -lt 0) { $s = 0 }; $m = [math]::Ceiling($s / 60); if ($m -ge 60) { "{0} h {1:00}" -f [math]::Floor($m / 60), ($m % 60) } else { "$m min" } }
$script:R = Load-Rules; $script:J = Load-Journal
if (-not (Test-Path $regPath)) { Save-Rules }
$script:rulesStamp = (Get-Item $regPath).LastWriteTimeUtc
$script:jrnStamp = if (Test-Path $jrnPath) { (Get-Item $jrnPath).LastWriteTimeUtc } else { [datetime]::MinValue }

# ---------- Voix ----------
$script:tts = $null
try { Add-Type -AssemblyName System.Speech; $script:tts = New-Object System.Speech.Synthesis.SpeechSynthesizer
  $fr = $script:tts.GetInstalledVoices() | Where-Object { $_.VoiceInfo.Culture.Name -like "fr*" } | Select-Object -First 1
  if ($fr) { $script:tts.SelectVoice($fr.VoiceInfo.Name) }; $script:tts.Rate = -1 } catch {}
function Speak([string]$t) { try { if ($script:tts) { $script:tts.SpeakAsyncCancelAll(); [void]$script:tts.SpeakAsync($t) } } catch {} }

# ---------- Fenêtre « code parent » ----------
function Ask-Code {
  $dlg = New-Object Windows.Forms.Form
  $dlg.Text = "Espace parent"; $dlg.TopMost = $true; $dlg.StartPosition = "CenterScreen"; $dlg.Size = New-Object Drawing.Size(400,200); $dlg.FormBorderStyle = "FixedDialog"; $dlg.MaximizeBox = $false; $dlg.MinimizeBox = $false
  $lb = New-Object Windows.Forms.Label; $lb.Text = "Tape le code parent :"; $lb.SetBounds(16,14,360,22); $lb.Font = New-Object Drawing.Font("Segoe UI",11); $dlg.Controls.Add($lb)
  $tb = New-Object Windows.Forms.TextBox; $tb.UseSystemPasswordChar = $true; $tb.SetBounds(16,44,350,30); $tb.Font = New-Object Drawing.Font("Segoe UI",14); $dlg.Controls.Add($tb)
  $ok = New-Object Windows.Forms.Button; $ok.Text = "Entrer"; $ok.SetBounds(176,100,92,36); $ok.DialogResult = "OK"; $dlg.Controls.Add($ok); $dlg.AcceptButton = $ok
  $no = New-Object Windows.Forms.Button; $no.Text = "Annuler"; $no.SetBounds(274,100,92,36); $no.DialogResult = "Cancel"; $dlg.Controls.Add($no); $dlg.CancelButton = $no
  $dlg.Add_Shown({ $dlg.Activate(); $tb.Focus() })
  $r = $dlg.ShowDialog()
  if ($r -ne "OK") { return $false }
  $cfg = Get-Content $cfgPath -Raw | ConvertFrom-Json
  if ((Get-Hash $tb.Text) -eq $cfg.pin) { return $true }
  [Windows.Forms.MessageBox]::Show("Code incorrect.","Le gardien de Youssouf") | Out-Null; return $false
}

# ---------- Espace parent ----------
function Show-Parent([bool]$standalone) {
  $script:J = Load-Journal; $script:R = Load-Rules
  $f = New-Object Windows.Forms.Form
  $f.Text = "Le gardien de Youssouf — Espace parent"; $f.TopMost = $true; $f.StartPosition = "CenterScreen"; $f.Size = New-Object Drawing.Size(640,560)
  $f.FormBorderStyle = "FixedDialog"; $f.MaximizeBox = $false; $f.Font = New-Object Drawing.Font("Segoe UI",10.5)
  $tabs = New-Object Windows.Forms.TabControl; $tabs.SetBounds(10,10,605,440); $f.Controls.Add($tabs)
  $big = New-Object Drawing.Font("Segoe UI",13,[Drawing.FontStyle]::Bold)

  # --- Aujourd'hui ---
  $t1 = New-Object Windows.Forms.TabPage; $t1.Text = "Aujourd'hui"; $tabs.TabPages.Add($t1)
  $info = New-Object Windows.Forms.Label; $info.SetBounds(16,16,560,110); $info.Font = $big; $t1.Controls.Add($info)
  $refresh = {
    $d = Day (Today); $lim = Limit-Min
    $etat = if ($d.bloque) { "Bloqué pour aujourd'hui" } elseif (-not $script:R.actif) { "Limites désactivées" } elseif (-not (In-Hours)) { "En dehors des horaires ($($script:R.debut) - $($script:R.fin))" } else { "Autorisé" }
    $info.Text = "Temps utilisé aujourd'hui : $(Fmt-Min $d.sec)`nLimite du jour : $lim min" + $(if ($d.bonus -ne 0) { " (dont bonus $($d.bonus) min)" } else { "" }) + "`nTemps restant : $(Fmt-Min (Remaining-Sec))`nÉtat : $etat"
  }
  & $refresh
  $x = 16
  foreach ($n in 15,30,60) {
    $b = New-Object Windows.Forms.Button; $b.Text = "+ $n min"; $b.SetBounds($x,140,110,44); $b.Tag = $n
    $b.Add_Click({ param($s) (Day (Today)).bonus += [int]$s.Tag; & $refresh }); $t1.Controls.Add($b); $x += 120
  }
  $bz = New-Object Windows.Forms.Button; $bz.Text = "Annuler les bonus"; $bz.SetBounds($x,140,150,44); $bz.Add_Click({ (Day (Today)).bonus = 0; & $refresh }); $t1.Controls.Add($bz)
  $bb = New-Object Windows.Forms.Button; $bb.SetBounds(16,200,250,48)
  $setB = { $bb.Text = if ((Day (Today)).bloque) { "Débloquer pour aujourd'hui" } else { "Bloquer l'écran pour aujourd'hui" } }; & $setB
  $bb.Add_Click({ $d = Day (Today); $d.bloque = -not $d.bloque; & $setB; & $refresh }); $t1.Controls.Add($bb)
  $br = New-Object Windows.Forms.Button; $br.Text = "Remettre le compteur du jour à zéro"; $br.SetBounds(280,200,290,48); $br.Add_Click({ (Day (Today)).sec = 0; & $refresh }); $t1.Controls.Add($br)
  $tip = New-Object Windows.Forms.Label; $tip.SetBounds(16,268,560,120); $tip.ForeColor = [Drawing.Color]::DimGray
  $tip.Text = "Les bonus et le blocage ne valent que pour aujourd'hui.`nRaccourci parent dans l'appli : Ctrl + Maj + Q.`nLe compteur ne tourne que lorsque l'appli est ouverte en mode enfant."
  $t1.Controls.Add($tip)

  # --- Règles ---
  $t2 = New-Object Windows.Forms.TabPage; $t2.Text = "Règles"; $tabs.TabPages.Add($t2)
  $cA = New-Object Windows.Forms.CheckBox; $cA.Text = "Activer les limites de temps et d'horaires"; $cA.Checked = $script:R.actif; $cA.SetBounds(16,12,400,26); $t2.Controls.Add($cA)
  $lj = New-Object Windows.Forms.Label; $lj.Text = "Temps autorisé par jour (minutes) :"; $lj.Font = $big; $lj.SetBounds(16,46,500,26); $t2.Controls.Add($lj)
  $noms = @("Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi","Dimanche"); $idx = @(1,2,3,4,5,6,0); $nums = @{}
  for ($i = 0; $i -lt 7; $i++) {
    $col = [math]::Floor($i / 4); $row = $i % 4
    $l = New-Object Windows.Forms.Label; $l.Text = $noms[$i]; $l.SetBounds((20 + $col * 280),(82 + $row * 36),100,26); $t2.Controls.Add($l)
    $nu = New-Object Windows.Forms.NumericUpDown; $nu.Minimum = 0; $nu.Maximum = 600; $nu.Increment = 5; $nu.Value = [int]$script:R.jours[$idx[$i]]; $nu.SetBounds((125 + $col * 280),(80 + $row * 36),80,26); $t2.Controls.Add($nu); $nums[$idx[$i]] = $nu
  }
  $lh = New-Object Windows.Forms.Label; $lh.Text = "Horaires autorisés :"; $lh.Font = $big; $lh.SetBounds(16,232,300,26); $t2.Controls.Add($lh)
  $mk = { param($v) $p = New-Object Windows.Forms.DateTimePicker; $p.Format = "Custom"; $p.CustomFormat = "HH:mm"; $p.ShowUpDown = $true; $p.Value = [datetime]::ParseExact($v,"HH:mm",$null); $p }
  $l1 = New-Object Windows.Forms.Label; $l1.Text = "de"; $l1.SetBounds(20,268,30,26); $t2.Controls.Add($l1)
  $pd = & $mk $script:R.debut; $pd.SetBounds(55,266,80,26); $t2.Controls.Add($pd)
  $l2 = New-Object Windows.Forms.Label; $l2.Text = "à"; $l2.SetBounds(145,268,20,26); $t2.Controls.Add($l2)
  $pf = & $mk $script:R.fin; $pf.SetBounds(170,266,80,26); $t2.Controls.Add($pf)
  $lp = New-Object Windows.Forms.Label; $lp.Text = "Pause pour les yeux :"; $lp.Font = $big; $lp.SetBounds(16,308,300,26); $t2.Controls.Add($lp)
  $l3 = New-Object Windows.Forms.Label; $l3.Text = "toutes les"; $l3.SetBounds(20,344,80,26); $t2.Controls.Add($l3)
  $np = New-Object Windows.Forms.NumericUpDown; $np.Minimum = 0; $np.Maximum = 180; $np.Increment = 5; $np.Value = $script:R.pauseToutes; $np.SetBounds(100,342,60,26); $t2.Controls.Add($np)
  $l4 = New-Object Windows.Forms.Label; $l4.Text = "min, pendant"; $l4.SetBounds(166,344,95,26); $t2.Controls.Add($l4)
  $nd = New-Object Windows.Forms.NumericUpDown; $nd.Minimum = 1; $nd.Maximum = 30; $nd.Value = [math]::Max(1,$script:R.pauseDuree); $nd.SetBounds(262,342,50,26); $t2.Controls.Add($nd)
  $l5 = New-Object Windows.Forms.Label; $l5.Text = "min   (0 = pas de pause)"; $l5.SetBounds(318,344,240,26); $t2.Controls.Add($l5)

  # --- Historique ---
  $t3 = New-Object Windows.Forms.TabPage; $t3.Text = "Historique"; $tabs.TabPages.Add($t3)
  $lv = New-Object Windows.Forms.ListView; $lv.View = "Details"; $lv.FullRowSelect = $true; $lv.SetBounds(10,10,575,350)
  [void]$lv.Columns.Add("Jour",170); [void]$lv.Columns.Add("Temps",90); [void]$lv.Columns.Add("",290)
  $tot = 0
  for ($i = 0; $i -lt 14; $i++) {
    $dt = (Get-Date).Date.AddDays(-$i); $k = $dt.ToString("yyyy-MM-dd"); $s = 0; if ($script:J.ContainsKey($k)) { $s = $script:J[$k].sec }
    if ($i -lt 7) { $tot += $s }
    $it = New-Object Windows.Forms.ListViewItem($dt.ToString("dddd d MMMM")); [void]$it.SubItems.Add($(Fmt-Min $s)); [void]$it.SubItems.Add(("■" * [math]::Min(40,[math]::Ceiling($s / 300)))); [void]$lv.Items.Add($it)
  }
  $t3.Controls.Add($lv)
  $lt = New-Object Windows.Forms.Label; $lt.Text = "Total des 7 derniers jours : $(Fmt-Min $tot)    (un carré = 5 minutes)"; $lt.Font = $big; $lt.SetBounds(10,368,575,30); $t3.Controls.Add($lt)

  # --- Sécurité ---
  $t4 = New-Object Windows.Forms.TabPage; $t4.Text = "Sécurité"; $tabs.TabPages.Add($t4)
  $lc = New-Object Windows.Forms.Label; $lc.Text = "Changer le code parent :"; $lc.Font = $big; $lc.SetBounds(16,14,400,26); $t4.Controls.Add($lc)
  $c1 = New-Object Windows.Forms.TextBox; $c1.UseSystemPasswordChar = $true; $c1.SetBounds(20,50,170,28); $t4.Controls.Add($c1)
  $c2 = New-Object Windows.Forms.TextBox; $c2.UseSystemPasswordChar = $true; $c2.SetBounds(200,50,170,28); $t4.Controls.Add($c2)
  $bc = New-Object Windows.Forms.Button; $bc.Text = "Changer"; $bc.SetBounds(380,48,100,30); $t4.Controls.Add($bc)
  $bc.Add_Click({
    if ($c1.Text.Length -lt 4) { [Windows.Forms.MessageBox]::Show("Le code doit avoir au moins 4 caractères.") | Out-Null; return }
    if ($c1.Text -ne $c2.Text) { [Windows.Forms.MessageBox]::Show("Les deux codes ne sont pas pareils.") | Out-Null; return }
    @{ pin = (Get-Hash $c1.Text) } | ConvertTo-Json | Set-Content -Path $cfgPath -Encoding UTF8; $c1.Text = ""; $c2.Text = ""
    [Windows.Forms.MessageBox]::Show("Nouveau code enregistré.") | Out-Null })
  $lc2 = New-Object Windows.Forms.Label; $lc2.Text = "(nouveau code, puis le même pour confirmer)"; $lc2.ForeColor = [Drawing.Color]::DimGray; $lc2.SetBounds(20,82,460,22); $t4.Controls.Add($lc2)
  $cs = New-Object Windows.Forms.CheckBox; $cs.Text = "Au démarrage de Windows, ouvrir directement l'univers (sans le bureau)"; $cs.SetBounds(16,124,560,26)
  $cs.Checked = (Get-Coquille) -or [bool](Get-ItemProperty -Path $runKey -Name "GardienYoussouf" -ErrorAction SilentlyContinue); $t4.Controls.Add($cs)
  $lt2 = New-Object Windows.Forms.Label; $lt2.ForeColor = [Drawing.Color]::DimGray; $lt2.SetBounds(16,156,560,100)
  $lt2.Text = "Conseil : pour une protection maximale, crée une session Windows « Youssouf » (compte enfant, sans droits d'administrateur) et coche cette case dans cette session. Youssouf arrivera directement dans son univers."
  $t4.Controls.Add($lt2)
  if (-not $standalone) {
    $bq = New-Object Windows.Forms.Button; $bq.Text = "Quitter le mode enfant (rendre l'ordinateur)"; $bq.SetBounds(16,280,360,48); $bq.ForeColor = [Drawing.Color]::DarkRed
    $bq.Add_Click({ $f.Tag = "quit"; $f.DialogResult = "OK"; $f.Close() }); $t4.Controls.Add($bq)
  }

  # --- Boutons du bas ---
  $save = New-Object Windows.Forms.Button; $save.Text = "Enregistrer"; $save.SetBounds(380,462,115,40); $f.Controls.Add($save)
  $cancel = New-Object Windows.Forms.Button; $cancel.Text = "Fermer"; $cancel.SetBounds(500,462,115,40); $cancel.DialogResult = "Cancel"; $f.Controls.Add($cancel); $f.CancelButton = $cancel
  $save.Add_Click({
    $script:R.actif = $cA.Checked
    $script:R.jours = @(0..6 | ForEach-Object { [int]$nums[$_].Value })
    $script:R.debut = $pd.Value.ToString("HH:mm"); $script:R.fin = $pf.Value.ToString("HH:mm")
    $script:R.pauseToutes = [int]$np.Value; $script:R.pauseDuree = [int]$nd.Value
    Save-Rules; Save-Journal
    $cmd = "`"$env:SystemRoot\System32\WindowsPowerShell\v1.0\powershell.exe`" -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$me`" -Dest `"$Dest`""
    if ($cs.Checked) { [void](Set-Coquille $true); Remove-ItemProperty -Path $runKey -Name "GardienYoussouf" -ErrorAction SilentlyContinue } else { [void](Set-Coquille $false); Remove-ItemProperty -Path $runKey -Name "GardienYoussouf" -ErrorAction SilentlyContinue }
    $f.Tag = "ok"; $f.DialogResult = "OK"; $f.Close() })
  $f.Add_Shown({ $f.Activate() })
  [void]$f.ShowDialog()
  if ($f.Tag -eq "quit") { Save-Journal; return "quit" }
  return "ok"
}

if ($Parent) { if (Ask-Code) { Show-Parent $true | Out-Null }; exit }

# ---------- Mise à jour automatique depuis GitHub (au lancement, puis à chaque pause) ----------
function Update-App {
try {
  Write-Log "Recherche de mise à jour"
  [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
  $base = "https://raw.githubusercontent.com/sidinehcisse-ux/univers-youssouf/main/"
  $remote = Invoke-RestMethod -Uri ($base + "version.json?t=" + [DateTime]::Now.Ticks) -TimeoutSec 10
  $localV = 0; $lv = Join-Path $Dest "version.json"
  if (Test-Path $lv) { $localV = (Get-Content $lv -Raw | ConvertFrom-Json).v }
  if ($remote.v -gt $localV) {
    # 1) on télécharge tout à côté (.nouveau) ; 2) on remplace seulement si TOUT est arrivé.
    #    Ainsi l'appli n'est jamais à moitié mise à jour (c'est ce qui l'empêchait parfois de s'ouvrir).
    $ok = $true; $todo = @()
    foreach ($p in $remote.files.PSObject.Properties) {
      $name = $p.Name; $want = $p.Value
      if ($name -like "*..*") { continue }
      $fl = Join-Path $Dest ($name -replace "/","\")
      if ((Test-Path $fl) -and ((Get-FileHash $fl -Algorithm SHA1).Hash.ToLower() -eq $want)) { continue }
      $tmp = "$fl.nouveau"; New-Item -ItemType Directory -Force -Path (Split-Path $fl) | Out-Null
      if ((Test-Path $tmp) -and ((Get-FileHash $tmp -Algorithm SHA1).Hash.ToLower() -eq $want)) { $todo += ,@($tmp,$fl); continue }
      $got = $false
      for ($try = 0; $try -lt 2 -and -not $got; $try++) {
        try {
          Invoke-WebRequest -Uri ($base + ($name -replace " ","%20") + "?v=" + $want) -OutFile $tmp -UseBasicParsing -TimeoutSec 300
          if ((Get-FileHash $tmp -Algorithm SHA1).Hash.ToLower() -eq $want) { $got = $true } else { Remove-Item $tmp -Force -ErrorAction SilentlyContinue }
        } catch { Write-Log ("Téléchargement raté : " + $name) }
      }
      if ($got) { $todo += ,@($tmp,$fl) } else { $ok = $false }
    }
    if ($ok) {
      foreach ($t in $todo) { Move-Item $t[0] $t[1] -Force }
      $remote | ConvertTo-Json -Depth 5 | Set-Content $lv -Encoding UTF8
    }
    Write-Log ("Mise à jour version " + $remote.v + " : " + $(if ($ok) { "terminée" } else { "incomplète" }))
  }
} catch { Write-Log ("Mise à jour impossible : " + $_) }
  # Le gardien se met aussi à jour lui-même (pris en compte au prochain lancement)
  try {
    $ng = Invoke-WebRequest -Uri ("https://raw.githubusercontent.com/sidinehcisse-ux/univers-youssouf/main/outils/lanceur-verrouille.ps1?t=" + [DateTime]::Now.Ticks) -UseBasicParsing -TimeoutSec 30
    $txt = [Text.Encoding]::UTF8.GetString($ng.RawContentStream.ToArray())
    if ($txt.Length -gt 20000 -and $txt.Contains("ReleaseMutex") -and $me -and (Test-Path $me)) {
      $old = [IO.File]::ReadAllText($me)
      if ($old.TrimStart([char]0xFEFF) -ne $txt.TrimStart([char]0xFEFF)) { [IO.File]::WriteAllText($me, $txt.TrimStart([char]0xFEFF), (New-Object Text.UTF8Encoding($true))); Write-Log "Gardien mis à jour (prochain lancement)" }
    }
  } catch {}
}

# ---------- Une seule icône « L'univers de Youssouf » : mise à jour puis ouverture, sans code ----------
function Fix-ParentLnk {
  try {
    if (-not $me) { return }
    $ws = New-Object -ComObject WScript.Shell
    $ps = "$env:SystemRoot\System32\WindowsPowerShell\v1.0\powershell.exe"
    $arg = "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$me`" -Dest `"$Dest`""
    $desk = [Environment]::GetFolderPath("Desktop"); $menu = Join-Path ([Environment]::GetFolderPath("StartMenu")) "Programs"
    foreach ($d in @($desk,$menu)) {
      foreach ($n in @("L'univers de Youssouf (parents).lnk","Espace parent - Gardien de Youssouf.lnk","L'univers de Youssouf - VERROUILLÉ.lnk")) { Remove-Item -LiteralPath (Join-Path $d $n) -Force -ErrorAction SilentlyContinue }
      $lnk = Join-Path $d "L'univers de Youssouf.lnk"
      if (Test-Path -LiteralPath $lnk) { $l = $ws.CreateShortcut($lnk); if ($l.Arguments -eq $arg) { continue } }
      $l = $ws.CreateShortcut($lnk); $l.TargetPath = $ps; $l.Arguments = $arg; $l.IconLocation = (Join-Path $Dest "univers.ico"); $l.WorkingDirectory = $Dest
      $l.Description = "L'univers de Youssouf (verrouillé : Ctrl+Maj+Q et le code parent pour sortir)"; $l.WindowStyle = 7; $l.Save()
    }
    # Bureau rangé (demande du parent) : les anciens fichiers de l'univers vont dans Documents\Univers de Youssouf - anciens fichiers (rien n'est effacé)
    $arch = Join-Path ([Environment]::GetFolderPath("MyDocuments")) "Univers de Youssouf - anciens fichiers"
    foreach ($n in @("Reparer univers Youssouf.cmd","reparation-univers.txt","UniversYoussouf-PC","UniversYoussouf-PC.zip","UniversYoussouf-Android","UniversYoussouf-Android.zip")) {
      $src = Join-Path $desk $n
      if (Test-Path -LiteralPath $src) { New-Item -ItemType Directory -Force -Path $arch | Out-Null; $dst = Join-Path $arch $n; if (Test-Path -LiteralPath $dst) { $dst = Join-Path $arch ("{0:yyyyMMdd-HHmm} " -f (Get-Date) + $n) }; Move-Item -LiteralPath $src -Destination $dst -Force }
    }
    Write-Log "Icônes : une seule icône L'univers de Youssouf (verrouillé, mises à jour automatiques)"
  } catch { Write-Log ("Icônes : " + $_) }
}

# Démarrage rapide (19 déc. 2026) : la mise à jour et la préparation du PC (Ollama…) se font dans un 2e processus caché,
# pour que l'univers s'ouvre tout de suite au démarrage de Windows (avant, l'enfant avait le temps d'ouvrir un navigateur).
if (-not $MajSeule -and -not $Parent) {
  try { Start-Process -FilePath "$env:SystemRoot\System32\WindowsPowerShell\v1.0\powershell.exe" -WindowStyle Hidden -ArgumentList "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$me`" -Dest `"$Dest`" -MajSeule" } catch { Update-App }
  # Windows lance les programmes de démarrage tout de suite (sans le délai habituel de plusieurs secondes)
  try { $sk = "HKCU:\Software\Microsoft\Windows\CurrentVersion\Explorer\Serialize"; New-Item -Path $sk -Force | Out-Null; Set-ItemProperty -Path $sk -Name StartupDelayInMSec -Value 0 -Type DWord; Set-ItemProperty -Path $sk -Name WaitForIdleState -Value 0 -Type DWord } catch {}
} elseif ($Parent) { Update-App }
if (-not $MajSeule) { Fix-ParentLnk }
function Prep-PC {
  # Studio magique : l'univers parle à l'IA du PC (Ollama, comme Jarvis), sans limite de questions
  try {
    $oa = Join-Path $env:LOCALAPPDATA "Programs\Ollama\ollama app.exe"
    if ([Environment]::GetEnvironmentVariable("OLLAMA_ORIGINS","User") -ne "*") {
      [Environment]::SetEnvironmentVariable("OLLAMA_ORIGINS","*","User"); $env:OLLAMA_ORIGINS = "*"
      Get-Process -Name "ollama app","ollama" -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue; Start-Sleep -Milliseconds 800
      Write-Log "Ollama : l'univers peut maintenant lui parler (OLLAMA_ORIGINS)"
    }
    $env:OLLAMA_ORIGINS = "*"
    # Ollama lancé sans l'autorisation (ex. ouvert à la main avant le réglage) : on le relance avec
    if (Get-Process -Name "ollama app","ollama" -ErrorAction SilentlyContinue) {
      $bloque = $false
      try { Invoke-WebRequest -Uri "http://127.0.0.1:11434/api/tags" -Headers @{ Origin = "null" } -UseBasicParsing -TimeoutSec 5 | Out-Null } catch { if ($_.Exception.Response -and [int]$_.Exception.Response.StatusCode -eq 403) { $bloque = $true } }
      if ($bloque) { Get-Process -Name "ollama app","ollama" -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue; Start-Sleep -Milliseconds 800; Write-Log "Ollama relancé avec l'autorisation pour l'univers" }
    }
    if ((Test-Path $oa) -and -not (Get-Process -Name "ollama app","ollama" -ErrorAction SilentlyContinue)) { Start-Process -FilePath $oa -WindowStyle Hidden }
  } catch { Write-Log ("Ollama : " + $_) }
  # Caméra (DJI Osmo Pocket 3) et micro autorisés d'office pour l'univers : plus de fenêtre « Autoriser »
  try {
    foreach ($k in @("AudioCaptureAllowedUrls","VideoCaptureAllowedUrls")) {
      $rk = "HKCU:\Software\Policies\Microsoft\Edge\$k"
      New-Item -Path $rk -Force -ErrorAction Stop | Out-Null
      New-ItemProperty -Path $rk -Name "1" -Value "file:///*" -PropertyType String -Force -ErrorAction Stop | Out-Null
    }
  } catch { Write-Log ("Autorisations Edge : " + $_) }
}
if ($MajSeule) { Write-Log "Mise à jour en arrière-plan"; Update-App; Prep-PC; Write-Log "Mise à jour en arrière-plan terminée"; exit }
if ($Parent) { Prep-PC }
# Une seule fois (demande du parent) : démarrage automatique avec Windows, et plus de limite de temps (réglable dans l'espace parent)
$mk = Join-Path $Dest "verrou-auto.done"
if (-not $Parent -and -not (Test-Path $mk) -and -not (Get-Coquille)) {
  try {
    $cmdRun = "`"$env:SystemRoot\System32\WindowsPowerShell\v1.0\powershell.exe`" -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$me`" -Dest `"$Dest`""
    New-ItemProperty -Path $runKey -Name "GardienYoussouf" -Value $cmdRun -PropertyType String -Force | Out-Null
    $script:R.actif = $false; Save-Rules
    Set-Content -Path $mk -Value (Get-Date).ToString("s") -Encoding ASCII
    Write-Log "Demande du parent : l'univers démarre avec Windows, verrouillé, sans limite de temps"
  } catch { Write-Log ("Démarrage automatique : " + $_) }
}

if ($Fenetre) {
  # Demande du parent (déc. 2026) : plus de plein écran verrouillé, l'appli s'ouvre à jour dans une fenêtre, sans code
  $edgeF = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe","$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe","$env:LOCALAPPDATA\Microsoft\Edge\Application\msedge.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
  $pageF = "file:///" + ($Dest -replace '\\','/') + "/index.html"
  # Studio magique : l'univers parle à l'IA du PC (Ollama, comme Jarvis), sans limite de questions
  try {
    $oa = Join-Path $env:LOCALAPPDATA "Programs\Ollama\ollama app.exe"
    if ([Environment]::GetEnvironmentVariable("OLLAMA_ORIGINS","User") -ne "*") {
      [Environment]::SetEnvironmentVariable("OLLAMA_ORIGINS","*","User"); $env:OLLAMA_ORIGINS = "*"
      Get-Process -Name "ollama app","ollama" -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue; Start-Sleep -Milliseconds 800
      Write-Log "Ollama : l'univers peut maintenant lui parler (OLLAMA_ORIGINS)"
    }
    $env:OLLAMA_ORIGINS = "*"
    # Ollama lancé sans l'autorisation (ex. ouvert à la main avant le réglage) : on le relance avec
    if (Get-Process -Name "ollama app","ollama" -ErrorAction SilentlyContinue) {
      $bloque = $false
      try { Invoke-WebRequest -Uri "http://127.0.0.1:11434/api/tags" -Headers @{ Origin = "null" } -UseBasicParsing -TimeoutSec 5 | Out-Null } catch { if ($_.Exception.Response -and [int]$_.Exception.Response.StatusCode -eq 403) { $bloque = $true } }
      if ($bloque) { Get-Process -Name "ollama app","ollama" -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue; Start-Sleep -Milliseconds 800; Write-Log "Ollama relancé avec l'autorisation pour l'univers" }
    }
    if ((Test-Path $oa) -and -not (Get-Process -Name "ollama app","ollama" -ErrorAction SilentlyContinue)) { Start-Process -FilePath $oa -WindowStyle Hidden }
  } catch { Write-Log ("Ollama : " + $_) }
  $profF = Join-Path $Dest "profil"
  # Caméra (DJI Osmo Pocket 3) et micro autorisés d'office pour l'univers : plus de fenêtre « Autoriser »
  try {
    foreach ($k in @("AudioCaptureAllowedUrls","VideoCaptureAllowedUrls")) {
      $rk = "HKCU:\Software\Policies\Microsoft\Edge\$k"
      New-Item -Path $rk -Force -ErrorAction Stop | Out-Null
      New-ItemProperty -Path $rk -Name "1" -Value "file:///*" -PropertyType String -Force -ErrorAction Stop | Out-Null
    }
  } catch { Write-Log ("Autorisations Edge : " + $_) }
  # Un Edge de l'univers resté ouvert en arrière-plan garderait les anciens réglages : on le ferme avant de relancer
  try { Get-CimInstance Win32_Process -Filter "Name='msedge.exe'" | Where-Object { $_.CommandLine -like "*$profF*" } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }; Start-Sleep -Milliseconds 600 } catch {}
  if ($edgeF) { Start-Process -FilePath $edgeF -ArgumentList "--app=`"$pageF`" --user-data-dir=`"$profF`" --start-maximized --allow-file-access-from-files --autoplay-policy=no-user-gesture-required --use-fake-ui-for-media-stream --test-type --disable-background-mode" }
  else { [Windows.Forms.MessageBox]::Show("Microsoft Edge est introuvable sur ce PC.","L'univers de Youssouf") | Out-Null }
  exit
}


# ---------- Blocage du clavier ----------
Add-Type -ReferencedAssemblies System.Windows.Forms -TypeDefinition @"
using System;
using System.Diagnostics;
using System.Runtime.InteropServices;
using System.Text;
public static class KioskHook {
  const int WH_KEYBOARD_LL = 13, WM_KEYDOWN = 0x100, WM_SYSKEYDOWN = 0x104;
  delegate IntPtr Proc(int nCode, IntPtr wParam, IntPtr lParam);
  static Proc proc = Callback; static IntPtr hook = IntPtr.Zero;
  public static volatile bool UnlockAsked = false;
  public static volatile bool Paused = false;
  [StructLayout(LayoutKind.Sequential)] struct KB { public int vk, scan, flags, time; public IntPtr extra; }
  [DllImport("user32.dll")] static extern IntPtr SetWindowsHookEx(int id, Proc fn, IntPtr mod, uint thread);
  [DllImport("user32.dll")] static extern bool UnhookWindowsHookEx(IntPtr h);
  [DllImport("user32.dll")] static extern IntPtr CallNextHookEx(IntPtr h, int n, IntPtr w, IntPtr l);
  [DllImport("user32.dll")] static extern short GetAsyncKeyState(int vk);
  [DllImport("kernel32.dll")] static extern IntPtr GetModuleHandle(string name);
  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h);
  [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
  [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int cmd);
  [DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr h, out uint pid);
  // Garde des fenêtres : seules l'univers, Petite Lune et Netflix ont le droit d'être ouverts.
  // Toute autre fenêtre d'Edge (nouvelle fenêtre, autre site, « Enregistrer sous », outils…) est fermée.
  delegate bool EnumProc(IntPtr h, IntPtr l);
  [DllImport("user32.dll")] static extern bool EnumWindows(EnumProc f, IntPtr l);
  [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr h);
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern int GetWindowText(IntPtr h, StringBuilder s, int n);
  [DllImport("user32.dll")] static extern bool PostMessage(IntPtr h, uint m, IntPtr w, IntPtr l);
  public static string LastClosed = "";
  public static int Guard(uint[] pids) {
    int good = 0, bad = 0;
    EnumProc f = (h, l) => {
      if (!IsWindowVisible(h)) return true;
      uint p; GetWindowThreadProcessId(h, out p); if (Array.IndexOf(pids, p) < 0) return true;
      var sb = new StringBuilder(512); GetWindowText(h, sb, 512); string t = sb.ToString(); if (t.Length == 0) return true;
      string tl = t.ToLowerInvariant();
      if (tl.Contains("youssouf") || tl.Contains("netflix") || tl.Contains("petite lune")) good++;
      else { bad++; LastClosed = t; PostMessage(h, 0x0010, IntPtr.Zero, IntPtr.Zero); }
      return true; };
    EnumWindows(f, IntPtr.Zero); GC.KeepAlive(f);
    return (good == 0 && bad > 0) ? 1 : 0;
  }
  // Toute fenêtre qui n'est pas à l'univers (navigateur, Roblox, explorateur, jeux…) est réduite ou fermée.
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern int GetClassName(IntPtr h, StringBuilder s, int n);
  [DllImport("user32.dll")] static extern bool IsIconic(IntPtr h);
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern IntPtr FindWindow(string c, string t);
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern IntPtr FindWindowEx(IntPtr p, IntPtr after, string c, string t);
  public static string LastHidden = "";
  public static void Enforce(uint[] ok, uint self) {
    EnumProc f = (h, l) => {
      if (!IsWindowVisible(h) || IsIconic(h)) return true;
      uint p; GetWindowThreadProcessId(h, out p); if (p == self || Array.IndexOf(ok, p) >= 0) return true;
      var cb = new StringBuilder(256); GetClassName(h, cb, 256); string c = cb.ToString();
      if (c == "Shell_TrayWnd" || c == "Shell_SecondaryTrayWnd" || c == "Progman" || c == "WorkerW" || c == "Windows.UI.Core.CoreWindow" || c == "IME" || c == "tooltips_class32") return true;
      var sb = new StringBuilder(256); GetWindowText(h, sb, 256); string t = sb.ToString();
      if (c == "CabinetWClass" || c == "ExploreWClass") { PostMessage(h, 0x0010, IntPtr.Zero, IntPtr.Zero); LastHidden = "Explorateur " + t; return true; }
      if (t.Length == 0) return true;
      ShowWindow(h, 6); LastHidden = t; return true; };
    EnumWindows(f, IntPtr.Zero); GC.KeepAlive(f);
  }
  public static void Taskbar(bool show) {
    IntPtr h = FindWindow("Shell_TrayWnd", null); if (h != IntPtr.Zero) ShowWindow(h, show ? 5 : 0);
    IntPtr s2 = IntPtr.Zero; while ((s2 = FindWindowEx(IntPtr.Zero, s2, "Shell_SecondaryTrayWnd", null)) != IntPtr.Zero) ShowWindow(s2, show ? 5 : 0);
  }
  static bool Down(int vk) { return (GetAsyncKeyState(vk) & 0x8000) != 0; }
  public static void Start() { using (var p = Process.GetCurrentProcess()) using (var m = p.MainModule) hook = SetWindowsHookEx(WH_KEYBOARD_LL, proc, GetModuleHandle(m.ModuleName), 0); }
  public static void Stop() { if (hook != IntPtr.Zero) UnhookWindowsHookEx(hook); hook = IntPtr.Zero; }
  static IntPtr Callback(int n, IntPtr w, IntPtr l) {
    if (n >= 0 && !Paused) {
      KB k = (KB)Marshal.PtrToStructure(l, typeof(KB));
      int vk = k.vk; bool ctrl = Down(0x11), alt = (k.flags & 0x20) != 0 || Down(0x12), shift = Down(0x10);
      bool isDown = (w == (IntPtr)WM_KEYDOWN || w == (IntPtr)WM_SYSKEYDOWN);
      if (ctrl && shift && vk == 0x51) { if (isDown) UnlockAsked = true; return (IntPtr)1; }   // Ctrl+Maj+Q = code parent
      if (vk == 0x5B || vk == 0x5C || vk == 0x5D) return (IntPtr)1;                            // touches Windows et menu
      if (alt && vk != 0x12 && vk != 0xA4 && vk != 0xA5) return (IntPtr)1;                       // Alt+Tab, Alt+F4, Alt+Échap…
      if (ctrl && (vk == 0x1B || (vk >= 0x41 && vk <= 0x5A) || vk == 0x09 || (vk >= 0x30 && vk <= 0x39) || vk == 0xBB || vk == 0xBD || vk == 0x6B || vk == 0x6D)) return (IntPtr)1; // Ctrl+lettres, Ctrl+Échap, zoom…
      if (vk >= 0x70 && vk <= 0x87) return (IntPtr)1;                                              // F1 à F24
      if (vk == 0xA6 || vk == 0xA7 || vk == 0xAC) return (IntPtr)1;                                // touches navigateur
    }
    return CallNextHookEx(hook, n, w, l);
  }
}
"@


# ---------- Lancement de l'appli en plein écran ----------
$edge = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe","$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe","$env:LOCALAPPDATA\Microsoft\Edge\Application\msedge.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $edge) { try { $edge = (Get-ItemProperty "HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\App Paths\msedge.exe" -ErrorAction Stop)."(default)" } catch {} }
if (-not $edge) { Write-Log "Microsoft Edge introuvable"; [Windows.Forms.MessageBox]::Show("Microsoft Edge est introuvable sur ce PC.`nL'univers de Youssouf a besoin d'Edge pour s'ouvrir.","L'univers de Youssouf") | Out-Null; Set-TaskMgr $false; exit }
if (-not (Test-Path (Join-Path $Dest "index.html"))) { Write-Log "index.html manquant"; [Windows.Forms.MessageBox]::Show("Les fichiers de l'appli sont manquants dans $Dest.`nBranche le PC à internet puis relance.","L'univers de Youssouf") | Out-Null; exit }
$profileDir = Join-Path $Dest "profil"
$page = "file:///" + ($Dest -replace '\\','/') + "/index.html?pc=verrou"
function Stop-Edge { Get-CimInstance Win32_Process -Filter "Name='msedge.exe'" | Where-Object { $_.CommandLine -like "*$profileDir*" } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force } }
function Start-Edge {
  Stop-Edge
  # Pas de --kiosk : le mode kiosque d'Edge est une navigation InPrivate qui efface tout à la fermeture
  # (connexion YouTube Kids / Netflix, étoiles, réglages parents). Fenêtre appli plein écran + clavier bloqué par le Gardien à la place.
  $a2 = "--app=`"$page`" --start-fullscreen --user-data-dir=`"$profileDir`" --no-first-run --use-fake-ui-for-media-stream --test-type --allow-file-access-from-files --autoplay-policy=no-user-gesture-required --disable-features=Translate,msUndersideButton --overscroll-history-navigation=0"
  Start-Process -FilePath $edge -ArgumentList $a2 -PassThru
}
function Our-Pids { @(Get-CimInstance Win32_Process -Filter "Name='msedge.exe'" | Where-Object { $_.CommandLine -like "*$profileDir*" } | ForEach-Object { [uint32]$_.ProcessId }) }

# Gestionnaire des tâches désactivé pendant le mode enfant (rétabli à la sortie)
$polKey = "HKCU:\Software\Microsoft\Windows\CurrentVersion\Policies\System"
$expKey = "HKCU:\Software\Microsoft\Windows\CurrentVersion\Policies\Explorer"
# Pendant le mode enfant : pas de Gestionnaire des tâches, pas de Win+L, pas de « Changer le mot de passe » ni « Se déconnecter » (Ctrl+Alt+Suppr), pas de barre d'outils. Tout est rétabli à la sortie.
function Set-TaskMgr([bool]$off) {
  if ($off) { New-Item -Path $polKey -Force | Out-Null; New-Item -Path $expKey -Force | Out-Null
    foreach ($n in "DisableTaskMgr","DisableLockWorkstation","DisableChangePassword") { Set-ItemProperty -Path $polKey -Name $n -Value 1 -Type DWord }
    Set-ItemProperty -Path $expKey -Name NoLogoff -Value 1 -Type DWord }
  else { foreach ($n in "DisableTaskMgr","DisableLockWorkstation","DisableChangePassword") { Remove-ItemProperty -Path $polKey -Name $n -ErrorAction SilentlyContinue }
    Remove-ItemProperty -Path $expKey -Name NoLogoff -ErrorAction SilentlyContinue }
}

# ---------- Écran de fin / pause / nuit (plein écran, au-dessus de tout) ----------
$lock = New-Object Windows.Forms.Form
$lock.FormBorderStyle = "None"; $lock.WindowState = "Maximized"; $lock.TopMost = $true; $lock.ShowInTaskbar = $false
$lock.BackColor = [Drawing.Color]::FromArgb(24,32,90); $lock.StartPosition = "Manual"
$lkTitle = New-Object Windows.Forms.Label; $lkTitle.ForeColor = [Drawing.Color]::White; $lkTitle.Font = New-Object Drawing.Font("Segoe UI",48,[Drawing.FontStyle]::Bold); $lkTitle.TextAlign = "MiddleCenter"; $lkTitle.Dock = "Top"; $lkTitle.Height = 300
$lkText = New-Object Windows.Forms.Label; $lkText.ForeColor = [Drawing.Color]::FromArgb(255,230,150); $lkText.Font = New-Object Drawing.Font("Segoe UI",26); $lkText.TextAlign = "TopCenter"; $lkText.Dock = "Fill"; $lkText.Padding = New-Object Windows.Forms.Padding(80,10,80,10)
$lkBtn = New-Object Windows.Forms.Button; $lkBtn.Text = "Espace parent"; $lkBtn.Dock = "Bottom"; $lkBtn.Height = 56; $lkBtn.FlatStyle = "Flat"; $lkBtn.ForeColor = [Drawing.Color]::FromArgb(160,170,220); $lkBtn.Font = New-Object Drawing.Font("Segoe UI",12); $lkBtn.FlatAppearance.BorderSize = 0
$lkBtn.Add_Click({ [KioskHook]::UnlockAsked = $true })
$lock.Controls.Add($lkText); $lock.Controls.Add($lkTitle); $lock.Controls.Add($lkBtn)
$lock.Add_FormClosing({ param($s,$e) if (-not $script:quitting) { $e.Cancel = $true } })

# ---------- Petit compteur de temps (en haut à droite) ----------
$badge = New-Object Windows.Forms.Form
$badge.FormBorderStyle = "None"; $badge.TopMost = $true; $badge.ShowInTaskbar = $false; $badge.StartPosition = "Manual"
$badge.Size = New-Object Drawing.Size(150,44); $badge.BackColor = [Drawing.Color]::FromArgb(40,60,160); $badge.Opacity = 0.85
$wa = [Windows.Forms.Screen]::PrimaryScreen.Bounds; $badge.Location = New-Object Drawing.Point(($wa.Right - 168), ($wa.Bottom - 64))
$bl = New-Object Windows.Forms.Label; $bl.Dock = "Fill"; $bl.ForeColor = [Drawing.Color]::White; $bl.Font = New-Object Drawing.Font("Segoe UI",15,[Drawing.FontStyle]::Bold); $bl.TextAlign = "MiddleCenter"; $badge.Controls.Add($bl)
$badge.Add_FormClosing({ param($s,$e) if (-not $script:quitting) { $e.Cancel = $true } })

# ---------- Bouton maison (en bas à gauche) : revenir dans l'univers depuis la télé (YouTube Kids, Netflix) ----------
$homeF = New-Object Windows.Forms.Form
$homeF.FormBorderStyle = "None"; $homeF.TopMost = $true; $homeF.ShowInTaskbar = $false; $homeF.StartPosition = "Manual"
$homeF.Size = New-Object Drawing.Size(84,84); $homeF.BackColor = [Drawing.Color]::FromArgb(255,200,61); $homeF.Opacity = 0.92
$homeF.Location = New-Object Drawing.Point(($wa.Left + 14), ($wa.Bottom - 98))
$hl = New-Object Windows.Forms.Label; $hl.Dock = "Fill"; $hl.Text = [char]::ConvertFromUtf32(0x1F3E0); $hl.Font = New-Object Drawing.Font("Segoe UI Emoji",30); $hl.TextAlign = "MiddleCenter"; $hl.Cursor = [Windows.Forms.Cursors]::Hand; $homeF.Controls.Add($hl)
$script:goHome = $false
$hl.Add_Click({ $script:goHome = $true }); $homeF.Add_Click({ $script:goHome = $true })
$homeF.Add_FormClosing({ param($s,$e) if (-not $script:quitting) { $e.Cancel = $true } })

function Show-Lock([string]$state) {
  switch ($state) {
    "fini"    { $lkTitle.Text = "C'est fini pour aujourd'hui !"; $lkText.Text = "Bravo Youssouf, tu as bien joué et bien appris.`nMaintenant, on range l'écran : va jouer, dessiner ou lire un livre.`n`nÀ demain !" }
    "horaire" { $lkTitle.Text = "L'univers de Youssouf se repose"; $lkText.Text = "Ce n'est pas l'heure de l'écran.`nIl revient à $($script:R.debut)." }
    "bloque"  { $lkTitle.Text = "Pas d'écran aujourd'hui"; $lkText.Text = "Papa ou maman a mis l'écran en pause pour aujourd'hui.`nOn fait autre chose ensemble !" }
    "pause"   { $lkTitle.Text = "C'est la pause !"; $lkText.Text = "Lève-toi, bouge les bras, bois un verre d'eau`net regarde loin par la fenêtre pour reposer tes yeux." }
  }
  if (-not $lock.Visible) { $lock.Show() }
  $lock.TopMost = $true; $lock.BringToFront(); $lock.Activate()
}
function Hide-Lock { if ($lock.Visible) { $lock.Hide() } }

# ---------- Démarrage ----------
Write-Log "Lancement du mode enfant"
Set-TaskMgr $true
[KioskHook]::Start()
[KioskHook]::Taskbar($false)
# Programmes interdits pendant le mode enfant : fermés aussitôt (navigateurs, Roblox, jeux, outils système)
$script:interdits = @("RobloxPlayerBeta","RobloxPlayerLauncher","RobloxStudioBeta","RobloxStudioLauncherBeta","Roblox","RobloxPlayerInstaller","Windows10Universal","chrome","firefox","opera","opera_gx","brave","vivaldi","iexplore","WindowsTerminal","cmd","regedit","mmc","Taskmgr","SystemSettings","WinStore.App","steam","EpicGamesLauncher","Minecraft.Windows","MinecraftLauncher","Discord","TikTok","WhatsApp","Telegram")
function Enforce-Kiosk {
  try { Get-Process -Name $script:interdits -ErrorAction SilentlyContinue | ForEach-Object { Write-Log ("Programme interdit fermé : " + $_.ProcessName); Stop-Process -Id $_.Id -Force -ErrorAction SilentlyContinue } } catch {}
  if ($script:tick % 4 -eq 0) { try { Get-CimInstance Win32_Process -Filter "Name='msedge.exe'" | Where-Object { $_.CommandLine -notlike "*$profileDir*" -and $_.CommandLine -notlike "*--type=*" } | ForEach-Object { Write-Log "Autre fenêtre Edge fermée"; Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue } } catch {} }
  try { [KioskHook]::Enforce([uint32[]]@($script:pids), [uint32]$PID); if ([KioskHook]::LastHidden) { Write-Log ("Fenêtre cachée : " + [KioskHook]::LastHidden); [KioskHook]::LastHidden = "" } } catch {}
  [KioskHook]::Taskbar($false)
}
$script:state = ""; $script:pids = @(); $script:tick = 0; $script:busy = $false; $script:quitting = $false
$script:last = Get-Date; $script:cont = 0.0; $script:pauseFin = $null; $script:warn = @{}; $script:saveT = 0; $script:dayKey = Today

function Wanted-State {
  $d = Day (Today)
  if ($d.bloque) { return "bloque" }
  if (-not (In-Hours)) { return "horaire" }
  if ((Remaining-Sec) -le 0) { return "fini" }
  if ($script:pauseFin -and (Get-Date) -lt $script:pauseFin) { return "pause" }
  "jeu"
}
function Quit-All {
  try { Set-Content -Path (Join-Path $Dest "quitter.flag") -Value "1" -Encoding ASCII } catch {}
  if (-not (Get-Process -Name explorer -ErrorAction SilentlyContinue)) { try { Start-Process explorer.exe } catch {} }
  $script:quitting = $true; $timer.Stop(); [KioskHook]::Stop(); [KioskHook]::Taskbar($true); Set-TaskMgr $false; Save-Journal; Stop-Edge
  $lock.Close(); $badge.Close(); $homeF.Close(); $form.Close()
}

$form = New-Object Windows.Forms.Form
$form.ShowInTaskbar = $false; $form.WindowState = "Minimized"; $form.Opacity = 0; $form.FormBorderStyle = "None"
$timer = New-Object Windows.Forms.Timer; $timer.Interval = 700
$timer.Add_Tick({
  if ($script:busy) { $script:last = Get-Date; return }
  $script:tick++
  $now = Get-Date; $dt = ($now - $script:last).TotalSeconds; $script:last = $now; if ($dt -gt 5 -or $dt -lt 0) { $dt = 0 }

  # ----- Espace parent demandé (Ctrl+Maj+Q ou bouton) -----
  if ([KioskHook]::UnlockAsked) {
    [KioskHook]::UnlockAsked = $false; $script:busy = $true; [KioskHook]::Paused = $true; [KioskHook]::Taskbar($true)
    $lock.TopMost = $false; $badge.Hide(); $homeF.Hide()
    if (Ask-Code) {
      Save-Journal
      $res = Show-Parent $false
      if ($res -eq "quit") { Quit-All; return }
      $script:warn = @{}; $script:state = ""
    }
    $lock.TopMost = $true; [KioskHook]::Paused = $false; [KioskHook]::Taskbar($false); $script:busy = $false; $script:last = Get-Date; return
  }

  # ----- Mode enfant : rien d'autre que l'univers (programmes interdits fermés, autres fenêtres réduites, barre des tâches cachée) -----
  if (-not [KioskHook]::Paused) { if ($script:tick % 2 -eq 0) { $script:pids = Our-Pids }; Enforce-Kiosk }

  # ----- Quelqu'un a recliqué sur l'icône : on remet l'appli (ou l'écran de repos) devant -----
  $rf = Join-Path $Dest "relance.flag"
  if (Test-Path $rf) {
    Remove-Item $rf -Force -ErrorAction SilentlyContinue; Write-Log "Réaffichage demandé"
    if ($script:state -eq "jeu") { Start-Edge | Out-Null; $script:pids = Our-Pids } else { $script:state = "" }
    return
  }

  # ----- Nouveau jour, règles modifiées depuis l'espace parent -----
  if ((Today) -ne $script:dayKey) { $script:dayKey = Today; $script:warn = @{}; $script:cont = 0 }
  if ($script:tick % 14 -eq 0) {
    $rs = (Get-Item $regPath).LastWriteTimeUtc; if ($rs -ne $script:rulesStamp) { $script:R = Load-Rules; $script:rulesStamp = $rs; $script:state = "" }
    if (Test-Path $jrnPath) { $js = (Get-Item $jrnPath).LastWriteTimeUtc
      if ($js -ne $script:jrnStamp) { $keep = (Day (Today)).sec; $script:J = Load-Journal; $d = Day (Today); if ($keep -gt $d.sec) { $d.sec = $keep }; $script:jrnStamp = $js; $script:state = "" } }
  }

  $want = Wanted-State
  if ($want -ne $script:state) {
    $old = $script:state; $script:state = $want
    if ($want -eq "jeu") {
      Hide-Lock; $script:pids = Our-Pids; if ($script:pids.Count -eq 0) { Start-Edge | Out-Null }
      if ($old -eq "pause") { Speak "C'est reparti ! Bon retour dans ton univers." }
    } else {
      Stop-Edge; $badge.Hide(); $homeF.Hide(); Show-Lock $want
      if ($want -eq "pause") { Update-App }
      switch ($want) { "fini" { Speak "C'est fini pour aujourd'hui. Bravo Youssouf, à demain !" } "pause" { Speak "C'est la pause ! Lève-toi, bouge et bois un verre d'eau." } "horaire" { Speak "Ce n'est pas l'heure de l'écran." } }
    }
  }

  if ($script:state -eq "jeu") {
    $d = Day (Today); $d.sec += $dt; $script:cont += $dt
    $rem = Remaining-Sec
    if ($script:R.actif) {
      if ($rem -le 300 -and -not $script:warn["5"]) { $script:warn["5"] = $true; Speak "Youssouf, il te reste cinq minutes." }
      if ($rem -le 60 -and -not $script:warn["1"]) { $script:warn["1"] = $true; Speak "Encore une minute, et on range l'écran." }
      if ($script:R.pauseToutes -gt 0 -and $script:cont -ge $script:R.pauseToutes * 60 -and $rem -gt 120) { $script:cont = 0; $script:pauseFin = (Get-Date).AddMinutes($script:R.pauseDuree) }
      $bl.Text = "Reste " + (Fmt-Min $rem)
      $badge.BackColor = if ($rem -le 300) { [Drawing.Color]::FromArgb(230,90,40) } else { [Drawing.Color]::FromArgb(40,60,160) }
      if (-not $badge.Visible) { $badge.Show() }; $badge.TopMost = $true
    } elseif ($badge.Visible) { $badge.Hide() }
    if ($script:goHome) { $script:goHome = $false; Write-Log "Bouton maison : retour dans l'univers"; Start-Edge | Out-Null; Start-Sleep -Milliseconds 800; $script:pids = Our-Pids }
    if (-not $homeF.Visible) { $homeF.Show() }; $homeF.TopMost = $true
    # Relance si l'appli a été fermée
    if ($script:tick % 3 -eq 0) { $script:pids = Our-Pids; if ($script:pids.Count -eq 0) { Start-Edge | Out-Null; return } }
    # Ferme toute fenêtre d'Edge qui n'est pas l'univers, Petite Lune ou Netflix ; si l'univers a quitté ces sites, on le relance
    if ($script:pids.Count -gt 0) { $g = [KioskHook]::Guard([uint32[]]$script:pids); if ([KioskHook]::LastClosed) { Write-Log ("Fenêtre fermée : " + [KioskHook]::LastClosed); [KioskHook]::LastClosed = "" }
      if ($g -eq 1) { Write-Log "Sortie de l'univers détectée : relance"; Start-Edge | Out-Null; Start-Sleep -Milliseconds 800; $script:pids = Our-Pids; return } }
    # Remet l'appli devant si autre chose prend la place
    $fg = [KioskHook]::GetForegroundWindow(); [uint32]$fpid = 0; [KioskHook]::GetWindowThreadProcessId($fg, [ref]$fpid) | Out-Null
    if ($script:pids.Count -gt 0 -and -not ($script:pids -contains $fpid) -and $fpid -ne $PID) {
      $w = (Get-Process -Id $script:pids -ErrorAction SilentlyContinue | Where-Object { $_.MainWindowHandle -ne 0 } | Select-Object -First 1)
      if ($w) { [KioskHook]::ShowWindow($w.MainWindowHandle, 3) | Out-Null; [KioskHook]::SetForegroundWindow($w.MainWindowHandle) | Out-Null }
    }
  } else {
    if ($script:state -eq "pause" -and $script:pauseFin) { $left = [math]::Max(0, ($script:pauseFin - (Get-Date)).TotalSeconds); $lkText.Text = "Lève-toi, bouge les bras, bois un verre d'eau`net regarde loin par la fenêtre pour reposer tes yeux.`n`nOn reprend dans {0}:{1:00}" -f [math]::Floor($left / 60), [math]::Floor($left % 60) }
    if ($script:tick % 4 -eq 0) { Stop-Edge }
    $fg = [KioskHook]::GetForegroundWindow(); [uint32]$fpid = 0; [KioskHook]::GetWindowThreadProcessId($fg, [ref]$fpid) | Out-Null
    if ($fpid -ne $PID) { $lock.TopMost = $true; $lock.Activate() }
  }

  # Sauvegarde régulière du temps
  $script:saveT += $dt; if ($script:saveT -ge 30) { $script:saveT = 0; Save-Journal }
})
$form.Add_Shown({ $timer.Start() })
$form.Add_FormClosed({ [KioskHook]::Stop(); [KioskHook]::Taskbar($true); Set-TaskMgr $false })
[Windows.Forms.Application]::Run($form)
Write-Log "Fin du gardien"
Save-Journal
if ($mutex) { $mutex.ReleaseMutex() }
