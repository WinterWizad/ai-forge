@echo off
cd /d %~dp0
npx tsx --test src\test\leaderboard.test.ts src\test\badges.test.ts

