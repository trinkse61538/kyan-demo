# Deploy Kỷ An demo to GitHub Pages

Custom domain: `kyan.khaitringuyen.com`

Required GitHub Pages settings:
- Source: Deploy from a branch
- Branch: `main`
- Folder: `/ (root)`
- Custom domain: `kyan.khaitringuyen.com`
- Enforce HTTPS: enabled after DNS is valid

DNS record:
- Type: CNAME
- Name: kyan
- Target: trinkse61538.github.io
- Proxy: DNS only while GitHub verifies and issues HTTPS

The repository includes `.nojekyll` and `CNAME` at the root. Do not omit these hidden/special files when uploading.
