@echo off
cd /d %~dp0
npx tsx --test src\test\badges.test.ts

