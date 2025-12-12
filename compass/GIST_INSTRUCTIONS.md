# How to Create a GitHub Gist

## Option 1: Via GitHub Website (Easiest)

1. Go to https://gist.github.com
2. Sign in to your GitHub account
3. Fill in the description: "Compass Direction Game"
4. For each file:
   - Click "Add file" 
   - Enter filename: `index.html`, then paste the content
   - Click "Add file" again
   - Enter filename: `style.css`, then paste the content
   - Click "Add file" again
   - Enter filename: `game.js`, then paste the content
5. Select "Create secret gist" (this makes it unlisted but accessible via link)
6. Click "Create secret gist"
7. Copy the gist URL - this is your shareable link!

## Option 2: Via Command Line (if GitHub CLI is working)

```bash
cd /Users/chrisliu/projects/coderschool/compass
gh gist create --secret --desc "Compass Direction Game" index.html style.css game.js
```

## Option 3: Using GitHub API with Personal Access Token

If you have a GitHub personal access token:

```bash
# Create a gist using curl
curl -X POST \
  -H "Authorization: token YOUR_TOKEN" \
  -H "Accept: application/vnd.github.v3+json" \
  https://api.github.com/gists \
  -d '{
    "description": "Compass Direction Game",
    "public": false,
    "files": {
      "index.html": {"content": "...paste content here..."},
      "style.css": {"content": "...paste content here..."},
      "game.js": {"content": "...paste content here..."}
    }
  }'
```

