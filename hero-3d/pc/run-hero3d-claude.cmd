@echo off
REM Hero 3D build launcher — starts Claude Code in the build folder with the brief.
REM Run on the LAPTOP PANEL only. One builder at a time: do not run while another
REM agent session (e.g. SolidWorks/DFT) is actively building on this PC.
cd /d C:\Users\darek\hero-3d-build
title Hero3D Build - Claude
claude "Read docs\BUILD_BRIEF.md, docs\HERO_3D_SPEC.md and docs\REFSET.md in this folder, then execute the build exactly as the brief directs. Fully free: $0 spend, FaceBuilder free trial only, front-load all FaceBuilder work and exports first. Keep logs\status.txt updated after every step and stop at each gate for grading."
