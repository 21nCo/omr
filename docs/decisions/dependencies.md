# Super Functions dependencies

Each OMR workspace declares the Super Functions packages it imports. OMR pins
published releases in its workspace manifests and commits the npm resolution in
`package-lock.json`.

Run `npm ci --ignore-scripts` to install the locked dependencies. Then run
`npm run typecheck` and `npm test`. Turbo builds the workspace dependencies
whose declarations a typecheck needs. CI uses the same npm lockfile for
validation and the staging build.

The OMR workspaces use the same database adapter release as AuthFn, DataFn,
and PlugFn. Vitest 4 satisfies the adapter's optional Vitest peer range, so
npm can resolve one test runner for the workspace.

Make reusable fixes in Super Functions and adopt the published releases in OMR.
Keep OMR-specific behavior in this repository.
