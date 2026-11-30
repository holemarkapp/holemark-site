# Holemark website

Home, Support, and Privacy Policy for Holemark, published by Cory OBrien. The site uses plain HTML and CSS, relative links, and the approved Classic Holemark app icon. It needs no build step or dependencies.

## Preview locally

Open Terminal in the folder that contains this README. On macOS, you can type `cd ` with a trailing space, drag the website folder from Finder into Terminal, then press Return. Run:

```sh
python3 -m http.server 8760 --bind 127.0.0.1
```

Open [Home](http://127.0.0.1:8760/), [Support](http://127.0.0.1:8760/support/), or [Privacy Policy](http://127.0.0.1:8760/privacy/). Press Control-C in Terminal when you are done.

## Before publishing

1. Review the website and Privacy Policy and confirm approval to publish.
2. Confirm the date the policy will first become public. Replace `[PUBLICATION DATE]` in `privacy/index.html` with that date before uploading or committing the first public version.
3. Identify the GitHub account that will own the repository. `[GITHUB USERNAME]` stands for that account. You only need it to identify the repository and its assigned Pages address. All site links already work relative to the project location.

## Create the repository and add the files

1. In GitHub, select **New repository**. Choose the intended owner, enter `holemark-site`, and select **Public**. Leave the options to add a README, .gitignore, and license unset. Select **Create repository**. [GitHub repository setup](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-new-repository)
2. Choose one of the two methods below to load the website files onto `main`.

### Option A — GitHub in your browser

1. On the empty repository’s **Quick setup** screen, select **uploading an existing file**. If the repository already has a file list, use **Add file → Upload files**.
2. In Finder, open the website folder. Press **Command-Shift-Period** if you need to reveal the hidden `.nojekyll` file. Drag `.nojekyll`, `README.md`, `index.html`, and the three folders `assets`, `support`, and `privacy` into the upload area. Drag those items directly from inside the folder so `index.html` lands at the repository root.
3. Review the listed paths, enter a message such as “Add Holemark support website,” and commit directly to `main`. If GitHub used a different initial branch name, rename that branch to `main` before configuring Pages. [GitHub file upload instructions](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)

### Option B — Terminal

Use this option with an empty GitHub repository. Copy its HTTPS repository URL from **Quick setup**. Open Terminal in the standalone website folder and run the following. Replace the example repository URL with the one GitHub provided.

```sh
git init -b main
git add .nojekyll README.md index.html assets/styles.css assets/holemark-icon.png support/index.html privacy/index.html
git status --short
git commit -m "Add Holemark support website"
git remote add origin "https://github.com/[GITHUB USERNAME]/holemark-site.git"
git push -u origin main
```

## Enable GitHub Pages

1. In the GitHub repository, check that `main` contains exactly the seven website files, with `index.html`, `README.md`, and `.nojekyll` at the root. Confirm the remaining paths are `assets/styles.css`, `assets/holemark-icon.png`, `support/index.html`, and `privacy/index.html`. The empty `.nojekyll` file tells GitHub Pages to serve the static site without Jekyll. [GitHub Pages setup](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
2. Open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, then `main` and `/(root)`. Select **Save**. [GitHub Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
3. Once deployment succeeds, return to **Settings → Pages** and use **Visit site** to find the assigned address. Confirm **Enforce HTTPS** is selected if the setting is editable. GitHub serves its standard `github.io` addresses over HTTPS automatically. [GitHub Pages HTTPS guidance](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)

## Check the public site and record the URLs

The public addresses are `[TO BE CONFIRMED]` until verified. These are examples of the expected paths.

| Page | Example HTTPS address |
| --- | --- |
| Home | `https://GITHUB-USERNAME.github.io/holemark-site/` |
| Support | `https://GITHUB-USERNAME.github.io/holemark-site/support/` |
| Privacy Policy | `https://GITHUB-USERNAME.github.io/holemark-site/privacy/` |

1. In a private browser window signed out of GitHub, open the assigned Home address and its `support/` and `privacy/` pages directly. Confirm each loads over HTTPS without a sign-in prompt or certificate warning. Check the navigation, styling, and app icon.
2. On Support, select the email link and verify that a new email is addressed to `holemarkapp@gmail.com`. You can close the draft after checking the recipient.
3. On Privacy Policy, confirm the displayed effective date is the actual first publication date and that the publisher is Cory OBrien. If deployment slipped to another date, correct `privacy/index.html` on `main` and verify the redeployed page before using its URL.
4. Record all three verified addresses. When authorized to update App Store Connect, enter the final Support page address as **Support URL** in the iOS version metadata. Enter the final Privacy Policy page address under **App Privacy → Privacy Policy URL**. Use that same verified HTTPS policy address for the separate in-app Privacy Policy link. [Apple’s platform version fields](https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information) · [Apple’s App Privacy instructions](https://developer.apple.com/help/app-store-connect/manage-app-information/manage-app-privacy/)
