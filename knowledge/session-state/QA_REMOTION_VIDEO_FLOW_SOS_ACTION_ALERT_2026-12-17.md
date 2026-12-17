# SOS Action Alert flow preview

Vu approved the English script and Ava voice and requested a 16:9 preview covering all nine Step 2 triggers.

- Script: `Workspace/qa-shorts/flows/project-subsite-sos-action-alert-script.en.md`.
- Preview builder: `Workspace/qa-shorts/scripts/sos-action-alert-preview.py` (Pillow and FFmpeg). It reads the approved local Ava MP3 and the checked-in Ava word timestamps. Run from the repository with the Codex runtime Python.
- Local inputs: approved Ava narration in `Reports/` and the December 17 references in `Downloads/360Plus_References/`. The builder uses selected UI crops and reconstructs the other screens with demo data. The map is illustrative. The mobile countdown uses a crop from the supplied recording.
- Review output: `Reports/360Plus_SOS_Action_Alert_Ava_Wide_Preview_v1.mp4`. The final Remotion composition and production render follow preview approval.
