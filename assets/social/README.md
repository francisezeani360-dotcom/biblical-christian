# Article social preview images

Upload each article's preview image to this directory and commit it to `main`.

## Filename rule

Name the image exactly like the article HTML file, without `.html`:
- `does-god-exist.html` → `does-god-exist.jpg`
- `resurrection-evidence.html` → `resurrection-evidence.jpg`

Supported formats: JPG, JPEG, PNG and WebP. Use a 1200 × 630 image.

After the image commit reaches GitHub, the **Sync article social previews** workflow automatically adds the Open Graph and Twitter image metadata to the matching article and commits that change. No manual HTML editing is needed. Render then deploys the metadata automatically.

The existing repentance image has a filename alias configured in `scripts/sync-social-previews.mjs`.

The three article previews already maintained separately (Authority of Scripture, Can Miracles Really Happen?, and What the Bible Says About Tongues) are intentionally excluded from automatic replacement.

The automated workflow also clears stale image-preview tags from all other article pages before applying previews for uploaded matching images.
