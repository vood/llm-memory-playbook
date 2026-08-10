---
layout: default
title: Publish safely
---

# Check the repository before it becomes public

Use fictional or already public examples. Keep real company knowledge in a private repository with access controls.

Before the first push:

- remove customer names, addresses, employee details, prices, credentials, and private URLs;
- exclude CRM, ERP, Drive, email, call-note, and analytics exports;
- inspect images for confidential text and metadata;
- check every third-party image for attribution and reuse terms;
- scan the full Git history for secrets;
- verify that ignored local files were never committed;
- ask the data owner before changing repository visibility.

If a secret entered a commit, deleting the current file is not enough. Rotate the secret and remove it from history.

The original Excalidraw board behind this project contains dated vendor screenshots and social posts. This public repository publishes only the derived guide and the line-art diagrams used to explain the method.

