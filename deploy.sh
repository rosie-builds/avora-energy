#!/bin/sh
set -e
cd "$(dirname "$0")"
VC=$(cat /home/sandbox/.vault/vercel-68edc7/password)
cd dist
npx --yes vercel@latest deploy --prod --yes --token "$VC" 2>&1 | tail -4
PID=$(python3 -c "import json;print(json.load(open('.vercel/project.json'))['projectId'])")
DID=$(curl -s -H "Authorization: Bearer $VC" "https://api.vercel.com/v6/deployments?projectId=$PID&limit=1" | python3 -c "import json,sys;print(json.load(sys.stdin)['deployments'][0]['uid'])")
curl -s -X POST -H "Authorization: Bearer $VC" -H "Content-Type: application/json" "https://api.vercel.com/v2/deployments/$DID/aliases" -d '{"alias":"avora-energy.vercel.app"}' >/dev/null
sleep 3
echo "aliased $DID; live css bytes: $(curl -s https://avora-energy.vercel.app/assets/site.css | wc -c)"
