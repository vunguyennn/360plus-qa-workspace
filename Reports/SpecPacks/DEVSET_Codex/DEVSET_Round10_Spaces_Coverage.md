# Device Settings — Round 10 spaces coverage

Sources: `Devices_Settings_SpecPack.md`, especially R10, B17, B19–B21, B24–B28, the Naming and Spaces create and Spaces create with Require Off follow-ups, and P-R9-01; baseline Round 9. No UI actions or product tests were performed in this authoring round.

## Creation matrix

Each cell lists Require On / Off, in that order. The three existing Off Smartphone cases are retained, not duplicated. Creation cases save, reload and reopen Device Details. Require On checks blank-ID gating before entering an ID; Require Off uses a blank ID. All fixtures are proposed synthetic data and must be prepared during the execution run.

| Entry point | Smartphone | Smartwatch | Tracker / LBS | RTMP Camera |
|---|---|---|---|---|
| Site | 174 / 154 | 175 / 176 | 177 / 178 | 179 / 180 |
| Subsite | 181 / 182 | 183 / 184 | 185 / 186 | 187 / 188 |
| Team | 189 / 155 | 190 / 191 | 192 / 193 | 194 / 195 |
| Project | 196 / 156 | 197 / 198 | 199 / 200 | 201 / 202 |

IDs use the `TC-DEVSET-` prefix. Smartphone creation at Site, Team and Project was observed in the Spec Pack. The Subsite entry point and the availability and flow of other types in all four spaces are not established by those observations.

## Editing

Cases 203–210 add one Smartphone Device Details edit case per entry point and Require state: Site 203/204, Subsite 205/206, Team 207/208, Project 209/210 (On/Off). Each uses a separate proposed synthetic Smartphone with a populated ID, then tests required validation or clearing and persistence. The actual entry path to Device Details and edit availability at each space must be checked; the existing Manage Devices evidence does not prove those paths. Editing every device type at every entry point is not claimed.

## Open questions and readiness

- Q-DEVSET-09: Does each entry point expose the proposed device type and access destination, and can Device Details be opened and edited from it? Subsite Devices tab, the non-Smartphone create flows, and the four edit entry paths need confirmation. A test owner should stop and record blocked if a listed control is unavailable; do not improvise a different path and claim that route passed.
- Q-DEVSET-02: For blank-ID Smartwatch, Tracker and Camera, the approved expected value on reopening is still open. P-R9-01 observed a blank value under Require On after creation under Off, but not every space/type combination.
- The existing Round 9 questions and known-bug exclusions remain applicable. None of the 37 added cases has been run. For each execution, verify the space, destination, available controls and unique synthetic values, record the current switch, and restore it; use appropriate approval for any cleanup. Camera examples are RTMP only; IP and RTMPS exist in the Manage Devices baseline but are not multiplied across all space routes.

This matrix covers the requested creation combinations as authored cases; unresolved routes and oracles remain explicitly marked Need Verification. It is not a claim of confirmed product support or execution readiness.
