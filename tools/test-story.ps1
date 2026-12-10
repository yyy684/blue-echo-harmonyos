$ErrorActionPreference = 'Stop'
$node = 'D:\huawei\DevEco Studio\tools\node\node.exe'
$tsc = 'D:\huawei\DevEco Studio\tools\ohpm\node_modules\typescript\lib\tsc.js'

& $node $tsc --module commonjs --target es2020 --outDir .test-build --rootDir entry/src/main/ets --strict --skipLibCheck `
  entry/src/main/ets/model/StoryModel.ts `
  entry/src/main/ets/data/StoryContent.ts `
  entry/src/main/ets/service/StoryEngine.ts
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
& $node tests/storyEngine.test.cjs
exit $LASTEXITCODE
