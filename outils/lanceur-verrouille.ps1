param([string]$Dest = "$env:LOCALAPPDATA\UniversYoussouf")
# L'univers de Youssouf — MODE VERROUILLÉ pour Windows
# Plein écran, touches de sortie bloquées (Windows, Alt+Tab, Alt+F4, Ctrl+Échap…),
# relance automatique si l'appli est fermée. Pour sortir : Ctrl + Maj + Q, puis le code parent.
$ErrorActionPreference = "SilentlyContinue"
Add-Type -AssemblyName System.Windows.Forms, System.Drawing, Microsoft.VisualBasic

# ---------- Une seule fois à la fois ----------
$mutex = New-Object System.Threading.Mutex($false, "UniversYoussoufVerrouille")
if (-not $mutex.WaitOne(0)) { exit }

$cfgPath = Join-Path $Dest "verrou.json"
function Get-Hash([string]$s) { $b = [Text.Encoding]::UTF8.GetBytes("uy-" + $s); ([BitConverter]::ToString([Security.Cryptography.SHA256]::Create().ComputeHash($b))) -replace "-","" }

# ---------- Code parent (choisi au premier lancement) ----------
if (-not (Test-Path $cfgPath)) {
  while ($true) {
    $p1 = [Microsoft.VisualBasic.Interaction]::InputBox("Choisis le CODE PARENT (4 chiffres ou plus).`n`nIl servira à sortir du mode verrouillé avec Ctrl + Maj + Q.", "L'univers de Youssouf - Code parent", "")
    if ($p1 -eq "") { exit }
    if ($p1.Length -lt 4) { [Windows.Forms.MessageBox]::Show("Le code doit avoir au moins 4 caractères.") | Out-Null; continue }
    $p2 = [Microsoft.VisualBasic.Interaction]::InputBox("Retape le code parent pour confirmer.", "L'univers de Youssouf - Code parent", "")
    if ($p1 -eq $p2) { @{ pin = (Get-Hash $p1) } | ConvertTo-Json | Set-Content -Path $cfgPath -Encoding UTF8; break }
    [Windows.Forms.MessageBox]::Show("Les deux codes ne sont pas pareils. Recommence.") | Out-Null
  }
}
$cfg = Get-Content $cfgPath -Raw | ConvertFrom-Json

# ---------- Mise à jour automatique depuis GitHub (si internet) ----------
try {
  [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
  $base = "https://raw.githubusercontent.com/sidinehcisse-ux/univers-youssouf/main/"
  $remote = Invoke-RestMethod -Uri ($base + "version.json?t=" + [DateTime]::Now.Ticks) -TimeoutSec 10
  $localV = 0; $lv = Join-Path $Dest "version.json"
  if (Test-Path $lv) { $localV = (Get-Content $lv -Raw | ConvertFrom-Json).v }
  if ($remote.v -gt $localV) {
    $ok = $true
    foreach ($p in $remote.files.PSObject.Properties) {
      $name = $p.Name; $want = $p.Value
      if ($name -like "*..*") { continue }
      $f = Join-Path $Dest ($name -replace "/","\")
      if ((Test-Path $f) -and ((Get-FileHash $f -Algorithm SHA1).Hash.ToLower() -eq $want)) { continue }
      $tmp = "$f.nouveau"; New-Item -ItemType Directory -Force -Path (Split-Path $f) | Out-Null
      Invoke-WebRequest -Uri ($base + ($name -replace " ","%20") + "?v=" + $want) -OutFile $tmp -UseBasicParsing -TimeoutSec 120
      if ((Get-FileHash $tmp -Algorithm SHA1).Hash.ToLower() -eq $want) { Move-Item $tmp $f -Force } else { Remove-Item $tmp -Force; $ok = $false }
    }
    if ($ok) { $remote | ConvertTo-Json -Depth 5 | Set-Content $lv -Encoding UTF8 }
  }
} catch {}

# ---------- Blocage du clavier ----------
Add-Type -ReferencedAssemblies System.Windows.Forms -TypeDefinition @"
using System;
using System.Diagnostics;
using System.Runtime.InteropServices;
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
$edge = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe","$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
$profileDir = Join-Path $Dest "profil"
$page = "file:///" + ($Dest -replace '\\','/') + "/index.html?pc=verrou"
function Stop-Edge { Get-CimInstance Win32_Process -Filter "Name='msedge.exe'" | Where-Object { $_.CommandLine -like "*$profileDir*" } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force } }
function Start-Edge {
  Stop-Edge
  $args2 = "--kiosk `"$page`" --edge-kiosk-type=fullscreen --user-data-dir=`"$profileDir`" --no-first-run --allow-file-access-from-files --autoplay-policy=no-user-gesture-required --disable-features=Translate,msUndersideButton --overscroll-history-navigation=0"
  Start-Process -FilePath $edge -ArgumentList $args2 -PassThru
}
function Our-Pids { @(Get-CimInstance Win32_Process -Filter "Name='msedge.exe'" | Where-Object { $_.CommandLine -like "*$profileDir*" } | ForEach-Object { [uint32]$_.ProcessId }) }

# Gestionnaire des tâches désactivé pendant le mode verrouillé (rétabli à la sortie)
$polKey = "HKCU:\Software\Microsoft\Windows\CurrentVersion\Policies\System"
function Set-TaskMgr([bool]$off) { if ($off) { New-Item -Path $polKey -Force | Out-Null; Set-ItemProperty -Path $polKey -Name DisableTaskMgr -Value 1 -Type DWord } else { Remove-ItemProperty -Path $polKey -Name DisableTaskMgr -ErrorAction SilentlyContinue } }
Set-TaskMgr $true
[KioskHook]::Start()
$script:proc = Start-Edge
$script:pids = @(); $script:tick = 0; $script:busy = $false

$form = New-Object Windows.Forms.Form
$form.ShowInTaskbar = $false; $form.WindowState = "Minimized"; $form.Opacity = 0; $form.FormBorderStyle = "None"
$timer = New-Object Windows.Forms.Timer; $timer.Interval = 700
$timer.Add_Tick({
  if ($script:busy) { return }
  $script:tick++
  if ([KioskHook]::UnlockAsked) {
    [KioskHook]::UnlockAsked = $false; $script:busy = $true; [KioskHook]::Paused = $true
    $dlg = New-Object Windows.Forms.Form
    $dlg.Text = "Code parent"; $dlg.TopMost = $true; $dlg.StartPosition = "CenterScreen"; $dlg.Size = New-Object Drawing.Size(380,190); $dlg.FormBorderStyle = "FixedDialog"; $dlg.MaximizeBox = $false; $dlg.MinimizeBox = $false
    $lb = New-Object Windows.Forms.Label; $lb.Text = "Tape le code parent pour sortir du mode verrouillé :"; $lb.SetBounds(16,14,340,22); $dlg.Controls.Add($lb)
    $tb = New-Object Windows.Forms.TextBox; $tb.UseSystemPasswordChar = $true; $tb.SetBounds(16,44,330,28); $tb.Font = New-Object Drawing.Font("Segoe UI",14); $dlg.Controls.Add($tb)
    $ok = New-Object Windows.Forms.Button; $ok.Text = "Sortir"; $ok.SetBounds(160,95,90,34); $ok.DialogResult = "OK"; $dlg.Controls.Add($ok); $dlg.AcceptButton = $ok
    $no = New-Object Windows.Forms.Button; $no.Text = "Annuler"; $no.SetBounds(256,95,90,34); $no.DialogResult = "Cancel"; $dlg.Controls.Add($no); $dlg.CancelButton = $no
    $dlg.Add_Shown({ $dlg.Activate(); $tb.Focus() })
    $r = $dlg.ShowDialog()
    if ($r -eq "OK" -and (Get-Hash $tb.Text) -eq $cfg.pin) {
      $timer.Stop(); [KioskHook]::Stop(); Set-TaskMgr $false; Stop-Edge; $form.Close(); return
    }
    if ($r -eq "OK") { [Windows.Forms.MessageBox]::Show("Code incorrect.","L'univers de Youssouf") | Out-Null }
    [KioskHook]::Paused = $false; $script:busy = $false; return
  }
  # Relance si l'appli a été fermée
  if ($script:tick % 3 -eq 0) { $script:pids = Our-Pids; if ($script:pids.Count -eq 0) { $script:proc = Start-Edge; return } }
  # Remet l'appli devant si autre chose prend la place
  $fg = [KioskHook]::GetForegroundWindow(); [uint32]$fpid = 0; [KioskHook]::GetWindowThreadProcessId($fg, [ref]$fpid) | Out-Null
  if ($script:pids.Count -gt 0 -and -not ($script:pids -contains $fpid) -and $fpid -ne $PID) {
    $w = (Get-Process -Id $script:pids -ErrorAction SilentlyContinue | Where-Object { $_.MainWindowHandle -ne 0 } | Select-Object -First 1)
    if ($w) { [KioskHook]::ShowWindow($w.MainWindowHandle, 3) | Out-Null; [KioskHook]::SetForegroundWindow($w.MainWindowHandle) | Out-Null }
  }
})
$form.Add_Shown({ $timer.Start() })
$form.Add_FormClosed({ [KioskHook]::Stop(); Set-TaskMgr $false })
[Windows.Forms.Application]::Run($form)
$mutex.ReleaseMutex()
