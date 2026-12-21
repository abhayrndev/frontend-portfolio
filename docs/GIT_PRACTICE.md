# Git & GitHub practice

Do these in order, from the repository root. Run `git status` often.

## 1. Push to GitHub

On github.com, create an **empty** repository named `frontend-portfolio` (no README, .gitignore or license). Then, replacing `YOUR_USERNAME`:

```bash
git remote add origin https://github.com/YOUR_USERNAME/frontend-portfolio.git
git push -u origin main
```

GitHub does not accept your account password here. Use a personal access token or an SSH key.
A token needs permission to update workflows, because this repo has a GitHub Actions file.

## 2. Create a branch

```bash
git switch -c feature/contact-section
# edit web/landing-page/index.html
git add web/landing-page/index.html
git commit -m "feat: add contact section"
git push -u origin feature/contact-section
```

## 3. Open and merge a pull request

On GitHub choose **Compare & pull request**, check the **Files changed** tab, then **Merge**.
Afterwards:

```bash
git switch main
git pull
```

## 4. Delete a branch

```bash
git branch -d feature/contact-section            # local (refuses if unmerged)
git push origin --delete feature/contact-section # remote
git fetch --prune                                # drop stale references
```

`git branch -D` force deletes and can lose unmerged commits.
If you used **Squash and merge**, `-d` refuses even though the work is merged.

## 5. Merge locally

```bash
git switch -c feature/footer-link
# edit and commit
git switch main
git merge --no-ff feature/footer-link
git log --oneline --graph --all
```

## 6. Make and fix a merge conflict

```bash
git switch -c conflict-a
# change the <h1> text in index.html
git commit -am "docs: headline A"
git switch main
git switch -c conflict-b
# change the same <h1> line differently
git commit -am "docs: headline B"
git switch main
git merge conflict-a
git merge conflict-b   # CONFLICT
```

Open the file, keep the text you want, delete the `<<<<<<<`, `=======`, `>>>>>>>` lines, then:

```bash
git add web/landing-page/index.html
git commit
```

To give up instead: `git merge --abort`.

## 7. More features to try

| Goal | Command |
| --- | --- |
| Shelve unfinished work | `git stash`, then `git stash pop` |
| Undo a pushed commit safely | `git revert <hash>` |
| Undo last local commit, keep changes | `git reset --soft HEAD~1` |
| Copy one commit to this branch | `git cherry-pick <hash>` |
| Replay your branch on top of main | `git rebase main` (only on unpushed work) |
| Tag a release | `git tag -a v1.0.0 -m "First release"`, then `git push origin v1.0.0` |
| Recover a lost commit | `git reflog` |

## 8. GitHub features

- **Actions**: the workflow in `.github/workflows/test.yml` runs the tests on pushes to `main` and on pull requests.
- **Pull request template**: `.github/pull_request_template.md` pre-fills the description.
- **Issues**: open one, then write `Closes #1` in a pull request.
- **Branch protection**: Settings → Branches, to require a pull request for `main`.
- **Pages**: can publish a static site straight from the repository.

## Commit message style

`feat:` new feature · `fix:` bug fix · `docs:` documentation · `style:` formatting · `refactor:` restructure · `test:` tests
