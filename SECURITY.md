# Security

Please do not open a public issue for a vulnerability.

Report security issues privately to **prajwal.kunwar@kharaayo.com** with:

- affected version or commit
- a short description of the issue
- reproduction steps or a proof of concept
- any suggested fix

I aim to acknowledge reports within 72 hours.

## Scope

This repository is a local-first learning app. It does not operate a production account system or store user data on a server. The optional Gemini integration is bring-your-own-key and runs only when a user explicitly enables it.

## Secret handling

- `.env`, `.env.*`, API keys, and local databases are ignored by git.
- The app must never ship a provider key in the client bundle.
- CI runs a source and export secret scan.
