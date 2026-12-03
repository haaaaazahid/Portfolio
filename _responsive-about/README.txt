RESPONSIVE ABOUT PAGE UPDATE

Replace:
- client/src/components/PageShell.jsx with PageShell.jsx.txt (rename to .jsx)
- client/src/pages/Journey.jsx with Journey.jsx.txt (rename to .jsx)

Append the contents of index.css.append.txt to the END of client/src/index.css.
Do not replace the existing index.css.

The update creates a responsive About hero, puts the portrait beside the introduction on larger screens, stacks content on mobile, and adds a Read more / Read less biography control. It also makes journey entries and education/research/achievement content adapt to smaller screens.

Run these commands from the Portfolio project root:
Expand-Archive -LiteralPath "$env:USERPROFILE\Downloads\PORTFOLIO-RESPONSIVE-ABOUT.zip" -DestinationPath ".\_responsive-about" -Force
Copy-Item ".\_responsive-about\client\src\components\PageShell.jsx.txt" ".\client\src\components\PageShell.jsx" -Force
Copy-Item ".\_responsive-about\client\src\pages\Journey.jsx.txt" ".\client\src\pages\Journey.jsx" -Force
Get-Content ".\_responsive-about\client\src\index.css.append.txt" | Add-Content ".\client\src\index.css"

Then:
cd client
npm run build

If successful, return to project root and commit only these files:
git add client/src/components/PageShell.jsx client/src/pages/Journey.jsx client/src/index.css
git commit -m "Redesign responsive About page"
git push origin main
