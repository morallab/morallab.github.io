# Deploy the MoRAL Lab Hugo site to GitHub Pages

MoRAL Lab uses the organization site repository `morallab/morallab.github.io` and publishes at `https://morallab.github.io/`.

This guide publishes the Hugo source using the workflow already included at `.github/workflows/hugo.yml`.

GitHub Actions builds the site and deploys the generated files to GitHub Pages. You push the Hugo source code—not the generated `public/` directory. This follows the deployment model described in the official [Hugo GitHub Pages guide](https://gohugo.io/host-and-deploy/host-on-github-pages/) and [GitHub custom Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## 1. Before you begin

You need:

- A GitHub account.
- Git installed on your computer.
- The complete unzipped Hugo project.
- A working local preview.

From the project directory, confirm that these exist:

```text
hugo.toml
content/
data/
static/
themes/aster-lab/
.github/workflows/hugo.yml
```

Do not upload only `public/`. Do not omit the `themes/aster-lab/` directory.

## 2. Choose the GitHub Pages address

### Option A: Project site

Repository name:

```text
moral-lab
```

Published address:

```text
https://YOUR-USERNAME.github.io/moral-lab/
```

Use this structure when deploying a copy under a separate project repository.

### Option B: User site

Repository name:

```text
YOUR-USERNAME.github.io
```

Published address:

```text
https://YOUR-USERNAME.github.io/
```

Use only one repository with that special name per GitHub account.

## 3. Update the site address

Edit `hugo.toml` before the first upload.

For a project repository named `moral-lab`:

```toml
baseURL = "https://YOUR-USERNAME.github.io/moral-lab/"
```

For a user site:

```toml
baseURL = "https://YOUR-USERNAME.github.io/"
```

Always include `https://` and the final `/`.

The supplied workflow also builds with the Pages URL reported by GitHub, which helps project sites work correctly even if the repository name changes.

## 4. Create an empty GitHub repository

1. Sign in to GitHub.
2. Select **New repository**.
3. Enter the repository name chosen above.
4. Choose **Public** unless your GitHub plan supports Pages for the required private-repository setup.
5. Do not initialise it with a README, `.gitignore`, or licence because those files already exist locally.
6. Select **Create repository**.

Keep the new repository page open; it displays the repository URL needed below.

## 5. Upload the project with Git

Open Terminal and enter the unzipped project directory:

```bash
cd /path/to/moral-lab
```

Confirm you are in the correct directory:

```bash
ls
```

You should see `hugo.toml`, `content`, `data`, `static`, and `themes`.

Initialise Git:

```bash
git init
git branch -M main
```

Add the files and make the first commit:

```bash
git add .
git commit -m "Initial MoRAL Lab Hugo site"
```

Connect the local project to GitHub. Replace `YOUR-USERNAME`:

```bash
git remote add origin https://github.com/YOUR-USERNAME/moral-lab.git
```

For a user site, replace `moral-lab.git` with `YOUR-USERNAME.github.io.git`.

Push the source:

```bash
git push -u origin main
```

If GitHub requests authentication, follow GitHub's browser or credential-manager prompt. GitHub account passwords are not accepted as Git command-line passwords.

## 6. Enable GitHub Pages

1. Open the repository on GitHub.
2. Select **Settings**.
3. In the left sidebar, select **Pages**.
4. Under **Build and deployment**, set **Source** to **GitHub Actions**.
5. Return to the repository's **Actions** tab.

The workflow named **Deploy Hugo site to Pages** should start after the push to `main`.

## 7. Monitor the first deployment

1. Open **Actions**.
2. Select the newest **Deploy Hugo site to Pages** run.
3. Wait for both the `build` and `deploy` jobs to show green check marks.
4. Open the deployed URL shown in the deployment job or in **Settings → Pages**.

The first Pages deployment may take a few minutes to become available.

## 8. What the included workflow does

`.github/workflows/hugo.yml` runs whenever code is pushed to `main`.

It:

1. Checks out the repository.
2. Installs Hugo Extended `0.115.2`.
3. Obtains the correct GitHub Pages base URL.
4. Runs a minified Hugo build.
5. Uploads the generated `public/` directory as a Pages artifact.
6. Deploys the artifact to the `github-pages` environment.

The workflow requires these permissions, which are already present:

```yaml
permissions:
  contents: read
  pages: write
  id-token: write
```

## 9. Publish later changes

### Step 1: Preview locally

```bash
hugo server -D
```

Open:

```text
http://localhost:1313/
```

### Step 2: Test the production build

```bash
hugo --gc --minify --cleanDestinationDir
```

### Step 3: Review changed files

```bash
git status
```

### Step 4: Commit the changes

```bash
git add .
git commit -m "Update publications and people"
```

Use a short commit message that describes the actual update.

### Step 5: Push

```bash
git push
```

Every push to `main` triggers a new deployment automatically.

## 10. Upload using GitHub Desktop

If you prefer not to use Terminal:

1. Install and sign in to GitHub Desktop.
2. Choose **File → Add Local Repository**.
3. Select the folder containing `hugo.toml`.
4. If prompted, create a repository in that folder.
5. Enter a summary such as `Initial MoRAL Lab Hugo site` and commit all files.
6. Select **Publish repository**.
7. Use the repository name `moral-lab` and publish it.
8. On GitHub, set **Settings → Pages → Source** to **GitHub Actions**.

Ensure the hidden `.github/workflows/hugo.yml` file is included before publishing.

## 11. Important files to commit

Commit:

```text
.github/
content/
data/
static/
themes/
.gitignore
hugo.toml
README.md
GITHUB_DEPLOYMENT.md
```

Do not commit:

```text
public/
resources/_gen/
.hugo_build.lock
.DS_Store
```

These exclusions are already configured in `.gitignore`.

## 12. Troubleshooting

### The workflow does not start

- Confirm the branch is named `main`.
- Confirm `.github/workflows/hugo.yml` exists on GitHub.
- Open **Actions** and confirm workflows are enabled.
- Make another small commit and push it.

### GitHub Pages shows a 404

- Confirm **Settings → Pages → Source** is set to **GitHub Actions**.
- Confirm the latest workflow completed successfully.
- Confirm you are opening the project URL with the repository name, for example `/moral-lab/`.
- Wait a few minutes after the first successful deployment.

### The site loads without styling

- Confirm the complete `themes/aster-lab/` directory was committed.
- Confirm the workflow's Build step succeeded.
- Confirm `hugo.toml` has the correct `baseURL` ending in `/`.
- Do not move generated files from `public/` into the repository root.

### Local pages work but deployed links fail

- Check filename and slug capitalisation; GitHub Pages is case-sensitive.
- Use Hugo `relURL` in templates for internal resources.
- Avoid hard-coded localhost links.
- Confirm the content slug, data URL, and local folder name match.

### The action reports a Hugo build error

1. Run the same build locally:

   ```bash
   hugo --gc --minify --cleanDestinationDir
   ```

2. Fix the first error shown, commonly YAML indentation or malformed front matter.
3. Commit and push the fix.

### Git says `remote origin already exists`

Inspect the current remote:

```bash
git remote -v
```

If it points to the wrong repository:

```bash
git remote set-url origin https://github.com/YOUR-USERNAME/moral-lab.git
```

### Git rejects the first push

This often happens when the GitHub repository was initialised with a README. The simplest beginner-friendly approach is to create a new empty repository and repeat the connection step. If the existing remote content must be preserved, pull and reconcile it before pushing.

## 13. Change the repository name later

1. Rename the repository in GitHub **Settings → General**.
2. Update the local remote:

   ```bash
   git remote set-url origin https://github.com/YOUR-USERNAME/NEW-NAME.git
   ```

3. Update `baseURL` in `hugo.toml`.
4. Commit and push the change.
5. Confirm the next Pages deployment uses the new URL.

## 14. Optional custom domain

GitHub Pages can use a custom domain. Configure it under **Settings → Pages → Custom domain**, then follow GitHub's DNS instructions. Do not change DNS records until you know which records GitHub requires for your domain.

For the latest platform-specific details, consult the official [GitHub Pages documentation](https://docs.github.com/en/pages).

