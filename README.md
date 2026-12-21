# @r0computer/tuf

A minimal client for TUF (The Update Framework) repositories, for browsers and Node.js. Starting from a trusted root,
it fetches and verifies signed metadata (root rotation, timestamp, snapshot, targets) and then the target files,
rejecting expired, rolled-back or wrongly signed data.

r0 uses it to fetch the transparency-log trust root safely.

## Install

```sh
npm install @r0computer/tuf
```

## Quick start

```js
import { TUFClient } from '@r0computer/tuf';

const client = new TUFClient('https://tuf-repo.example/', initialRootJson, 'my-app');
await client.updateTUF();                               // refresh and verify metadata
const bytes = await client.getTarget('trusted_root.json'); // a verified target file
```

## API

- `new TUFClient(repositoryUrl, startingRoot, namespace, targetBaseUrl?, options?)`
- `client.updateTUF()`, `client.listSignedTargets()`, `client.getTarget(name)`
- Storage backends: browser IndexedDB or localStorage by default, `FSBackend` from `@r0computer/tuf/node`, or your
  own `FileBackend`.

## Security notes

- Ship the starting root with your code; it is the anchor of all later trust.
- A target is returned only after its length and hashes match signed metadata.

## Licence

MIT (see LICENSE). Modified by r0, 2026; the original copyright notices are kept.
