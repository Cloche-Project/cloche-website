---
title: Install
description: Rebase an existing Fedora Atomic system onto a Cloche image.
sidebar:
  order: 2
---

Prefer an installer ISO? See [Download](/download/) and [Build an ISO](/docs/build-iso/).

## rpm-ostree images

To migrate an existing Fedora Atomic workstation, pick a variant and rebase:

```bash
# GNOME
rpm-ostree rebase ostree-unverified-registry:ghcr.io/cloche-project/cloche-standard-gnome:latest

# Plasma
rpm-ostree rebase ostree-unverified-registry:ghcr.io/cloche-project/cloche-standard-plasma:latest

# Cinnamon
rpm-ostree rebase ostree-unverified-registry:ghcr.io/cloche-project/cloche-standard-cinnamon:latest
```

Then reboot to apply the new layers:

```bash
systemctl reboot
```

## bootc images

The PRO line is bootable through bootc. Its installation documentation will be added here.

## Cloche Xe

Cloche Xe images use the same rpm-ostree rebase, with the Xe image names:

```bash
# Desktop
rpm-ostree rebase ostree-unverified-registry:ghcr.io/cloche-project/cloche-xe:latest

# GNOME
rpm-ostree rebase ostree-unverified-registry:ghcr.io/cloche-project/cloche-xe-gnome:latest

# Steam Deck
rpm-ostree rebase ostree-unverified-registry:ghcr.io/cloche-project/cloche-xe-deck:latest

# Steam Deck with GNOME
rpm-ostree rebase ostree-unverified-registry:ghcr.io/cloche-project/cloche-xe-deck-gnome:latest
```

Reboot afterwards, as above.

## Moving from Cloche 44 to 45

Cloche 45 “Ascent” and Cloche Xe 45 “Steamroller” are published under the same image names. A system
that follows the `:latest` tag receives the new release as a normal update:

```bash
rpm-ostree upgrade
systemctl reboot
```

The previous deployment stays on disk. If something is wrong after the reboot, go back to it:

```bash
rpm-ostree rollback
systemctl reboot
```

To stay on Cloche 44 for now, rebase to the `44` tag of your image. That tag keeps the last 44 build and
receives no further updates:

```bash
rpm-ostree rebase ostree-unverified-registry:ghcr.io/cloche-project/cloche-standard-plasma:44
```

Check which release a system runs with `rpm-ostree status`, or `grep PRETTY_NAME /etc/os-release`.

## Verify the signature

Each repository ships a `cosign.pub` at its root. Verify an image with:

```bash
cosign verify --key cosign.pub ghcr.io/cloche-project/cloche-standard-gnome:latest
```
