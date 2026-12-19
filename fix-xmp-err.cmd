@echo off
chcp 65001 >nul
powershell -NoProfile -ExecutionPolicy Bypass -Command "$c=[IO.File]::ReadAllText('%~f0',[Text.Encoding]::UTF8);$i=$c.IndexOf('#PS'+'#');Invoke-Expression $c.Substring($i+4)"
pause
exit /b

#PS#
$utf8 = New-Object System.Text.UTF8Encoding($false)
$dir = Join-Path (Get-Location) 'locales'

$vals = @{
  'ru.js'      = "Только локальные/оптические эффекты"
  'en.js'      = "Only local/optical effects"
  'de.js'      = "Nur lokale/optische Effekte"
  'fr.js'      = "Effets locaux/optiques uniquement"
  'es.js'      = "Solo efectos locales/ópticos"
  'it.js'      = "Solo effetti locali/ottici"
  'pt.js'      = "Apenas efeitos locais/óticos"
  'pt-BR.js'   = "Apenas efeitos locais/ópticos"
  'nl.js'      = "Alleen lokale/optische effecten"
  'pl.js'      = "Tylko efekty lokalne/optyczne"
  'cs.js'      = "Pouze lokální/optické efekty"
  'ro.js'      = "Doar efecte locale/optice"
  'sr-Latn.js' = "Samo lokalni/optički efekti"
  'tr.js'      = "Yalnızca yerel/optik efektler"
  'vi.js'      = "Chỉ có hiệu ứng cục bộ/quang học"
  'id.js'      = "Hanya efek lokal/optik"
  'ja.js'      = "部分・光学効果のみ"
  'ko.js'      = "로컬/광학 효과만 포함"
  'zh.js'      = "仅包含局部/光学效果"
  'zh-HK.js'   = "僅包含局部/光學效果"
}

$count = 0
foreach ($fileName in $vals.Keys) {
  $file = Join-Path $dir $fileName
  if (-not (Test-Path -LiteralPath $file)) { continue }
  $raw = [IO.File]::ReadAllText($file, $utf8)
  $v = $vals[$fileName]
  $lines = $raw -split "\r?\n"
  $changed = $false
  for ($k = 0; $k -lt $lines.Length; $k++) {
    if ($lines[$k] -match "^(\s*)errSpatialXmp:\s*'[^']*'(,?)\s*$") {
      $lines[$k] = "$($Matches[1])errSpatialXmp: '$v'$($Matches[2])"
      $changed = $true
    }
  }
  if ($changed) {
    [IO.File]::WriteAllText($file, ($lines -join "`r`n"), $utf8)
    Write-Host "Updated: $fileName" -ForegroundColor Green
    $count++
  }
}
Write-Host "Done! Updated files: $count" -ForegroundColor Yellow
