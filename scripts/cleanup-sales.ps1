$ErrorActionPreference = 'Stop'
$projectRoot = 'D:\Akeem\sales\black-meridian'
$backupRoot = 'D:\Akeem\black-meridian-talent\artifacts\sales-cleanup-backup'
$targets = @('components/Site.tsx','components/CommercialVisual.tsx','components/GrowthVisual.tsx','public/images/support-real-v2.webp','public/images/support-mobile-real-v2.webp','public/images/architecture-1920.webp','public/images/architecture-960.webp','public/images/architecture-640.webp','public/images/generated-imagery.md','FLAGSHIP-REVIEW.html','PHOTOGRAPHY-REVIEW.html','scripts/apply-real-photos.cjs','scripts/brand-refresh.cjs','scripts/modern-edit.mjs','scripts/photography-revision-assets.cjs','scripts/real-photos.cjs','scripts/refine-client-scope.cjs','scripts/refine-copy.cjs','scripts/refine-section-visuals.cjs','scripts/refine.mjs','scripts/visual-direction.cjs','scripts/flagship-copy.cjs')
$allBackup = $targets + @('components/Navigator.tsx')
foreach ($relative in $allBackup) {
 $sourcePath=[IO.Path]::GetFullPath([IO.Path]::Combine($projectRoot,$relative))
 if (-not $sourcePath.StartsWith($projectRoot+'\',[StringComparison]::OrdinalIgnoreCase)) {throw 'Outside project'}
 if (Test-Path -LiteralPath $sourcePath) {
  $destination=[IO.Path]::Combine($backupRoot,$relative)
  [IO.Directory]::CreateDirectory([IO.Path]::GetDirectoryName($destination)) | Out-Null
  Copy-Item -LiteralPath $sourcePath -Destination $destination
 }
}
$old=[IO.File]::ReadAllText($projectRoot+'\components\Site.tsx')
$primitives=($old -split '\r?\n' | Where-Object {$_ -match '^export function (Eyebrow|Title)\('}) -join "`n"
if (-not $primitives.Contains('export function Title')){throw 'Missing shared primitives'}
[IO.File]::WriteAllText($projectRoot+'\components\Typography.tsx',"import type {ReactNode} from 'react';`n"+$primitives.Replace('React.ReactNode','ReactNode')+"`n")
$navPath=$projectRoot+'\components\Navigator.tsx'
[IO.File]::WriteAllText($navPath,[IO.File]::ReadAllText($navPath).Replace("from './Site'","from './Typography'"))
foreach ($relative in $targets) {
 $targetPath=[IO.Path]::GetFullPath([IO.Path]::Combine($projectRoot,$relative))
 if (-not $targetPath.StartsWith($projectRoot+'\',[StringComparison]::OrdinalIgnoreCase)){throw 'Outside project'}
 if(Test-Path -LiteralPath $targetPath){Remove-Item -LiteralPath $targetPath; Write-Output $relative}
}
@'
.git
.next
out
node_modules
qa
*.tsbuildinfo
.env*
!.env.example
'@ | Set-Content -LiteralPath ($projectRoot+'\.vercelignore')
