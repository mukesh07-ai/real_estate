Write-Host "Cleaning up node_modules and cache..."
# Stop node processes that might lock folders (best-effort)
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue

# Remove folders if they exist
if (Test-Path node_modules) { Remove-Item node_modules -Recurse -Force }
if (Test-Path .next) { Remove-Item .next -Recurse -Force }
if (Test-Path .cache) { Remove-Item .cache -Recurse -Force }

Write-Host "Clearing npm cache..."
npm cache clean --force

Write-Host "Reinstalling dependencies..."
npm install --force

Write-Host "Cleanup complete! Run 'npm run dev' to start the development server.'"
