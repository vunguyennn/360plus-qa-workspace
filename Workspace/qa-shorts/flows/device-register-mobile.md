# Flow: Register a smartphone with 360 Plus

ID: device-register-mobile | Format: 16:9, 1920×1080 | Language: en-US | Voice: Ava (Edge TTS)
Audience goal: Create a smartphone device on the web, find its Invite Code, and register the phone in the mobile app.
Sources: Vu’s flow steps and the supplied Devices, New Smartphone, and mobile registration references. The references show the web setup and mobile registration controls used in the guide.
Status: Vu approved v8 as the final delivery and the style reference for later flow guides. Runtime: 65 seconds. Scene and narration source are in full.en.json, with measured cues in full-timing.json. [Approved MP4](../../../Reports/360Plus_QA_Device_Register_Mobile_Ava_Full_v8.mp4) · [English subtitles](../../../Reports/360Plus_QA_Device_Register_Mobile_Ava_Full_v8.srt)

## Figma storyboard

[360 Plus · Smartphone registration flow](https://www.figma.com/design/untXC3f3vDuq33BRiCfYhc/360-Plus-Flow?node-id=2-318)

The video keeps the 10 scene boundaries and Ava voice. The Details narration reflects the optional Fixed Asset ID field. The opening uses a blue split layout. The body uses a light multicolor gradient and per-scene accents. The final recap is a light connected sequence of four icons. The web shots and mobile states follow the supplied product references, with sample device, project, invite code, and domain values. The installation scene uses the supplied App Store listing image and names both Google Play for Android and the App Store for iPhone. See [Google Play](https://play.google.com/store/apps/details?id=com.knowmadics.threesixtyplus) and [App Store](https://apps.apple.com/us/app/360-plus/id1548287423). The code entry and Register controls stay synchronized with the phone close-up.

## Storyboard and English narration

| # | Time | Scene | Actor | Labels | Illustration and motion | Narration |
|---|---|---|---|---|---|---|
| 0 | 0:00–0:06 | goal | — | Register a Smartphone | Title slides in, laptop and phone enter from opposite sides, dotted line draws between them. | Here’s how to register your smartphone with 360 Plus. |
| 1 | 0:06–0:12 | step | Mobile | Google Play, App Store, 360° Plus | Show Android and iPhone store choices alongside the supplied App Store listing. Highlight the download control. | Install 360 Plus from Google Play on Android, or the App Store on iPhone. |
| 2 | 0:12–0:17 | step | Web | Manage, Devices | The laptop shows the web command bar, navigation rail, Manage sidebar, Devices breadcrumb, device groups, and grid. Icon-led navigation follows the two-level layout in the prototype. The pointer selects Manage in the outer rail, then Devices in the inner sidebar. | In 360 Plus on the web, open Manage, then select Devices. |
| 3 | 0:17–0:32 | step | Web | +, Smartphone, Details, Device Name, Fixed Asset ID, App Name, 360° Plus Mobile, Next, Access, Save | Open the Devices grid and tap the plus button in its upper-right corner. Highlight Smartphone in the menu, expand to the full Details form, then show the Access tab with search, selection radios, and the Save controls. Display all Details fields and show the label Fixed Asset ID and leave the field empty. | Click the plus button and choose Smartphone. Enter a Device Name, set App Name to 360 Plus Mobile, and review the other fields. Click Next. On Access, choose a project or subsite, then click Save. |
| 4 | 0:32–0:36.5 | step | Web | Devices | The sample smartphone row slides into the same Devices grid, with a type icon, status badge, row actions and pagination. | Find the device you just created in the Devices grid. |
| 5 | 0:36.5–0:42 | locate | Web | Invite Code | The row is highlighted and the sample code appears in a callout. | On that device’s row, look for the Invite Code column. |
| 6 | 0:42–0:48 | handoff | Web → Phone | Invite Code, Domain Name | The sample code travels from the laptop to the phone. The phone and a separate close-up show the code being entered together. | Open the 360 Plus app and enter the Invite Code from the web. |
| 7 | 0:48–0:52 | step | Phone | Register, Registering Device | The pointer taps Register in the close-up and both views show the registration state. | Tap Register. |
| 8 | 0:52–0:58 | result | Web + phone | Welcome, Last Report | The Welcome view appears next to the sample device’s Last Report field. | When Welcome appears, check Last Report for the device on the web. |
| 9 | 0:58–1:05 | recap | — | Install · Create · Find the code · Register | Four color-coded icons appear one by one on a connected timeline. | Install the app, create the device, find its Invite Code, and register on your phone. |

Use the testcase/training illustration style with a native wide layout. Frame web screens in a laptop and app screens in a portrait phone. Place the laptop on the left and phone on the right when shown together. Use a 16:10 laptop display and a 9:19.5 phone. At the same scale the phone is about one quarter of the laptop screen width. Magnify the Invite Code field and Register button in a separate panel. Omit illustration labels from the video. Use the sample device name “Kelly’s Smartphone” and the sample code `DEMO123`. Time the final cuts to the English voice track after storyboard approval.

## Illustration notes

Use illustrated controls and sample data throughout. The mobile reference shows Invite Code, Domain Name, Register, Registering Device, and Welcome. The web reference shows Last Report as a grid column. The guide illustrates checking that column with a generic report value.
