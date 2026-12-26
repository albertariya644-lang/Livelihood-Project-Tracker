# Livelihood Tracker

Project progress dashboard for livelihood activities across FIAs.

## Features
- One-time (training etc.) and monthly continuous (AI etc.) activities
- Editable units for each activity
- Monthly view (April to March) with FIA-wise pulse
- Physical and financial progress: month-wise, FIA-wise, project-wise
- Shared data through Netlify Functions and Netlify Blobs

## Files
- `index.html` : the app
- `netlify/functions/data.mjs` : shared storage
- `netlify.toml`, `package.json` : Netlify settings

## Deploy
Push to GitHub. Netlify installs the package and redeploys.

## Login
Ask the project lead. If the User ID or password is changed, update the hash in both `index.html` and `data.mjs`.
