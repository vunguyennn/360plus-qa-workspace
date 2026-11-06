# ADO REST snippets and evidence staging (verified 2026-10-26/29)

Run in the signed-in ADO tab (`javascript_tool`). Check the tab URL is `appvity.visualstudio.com` first; a call from the QA tab returns an empty body ("Unexpected end of JSON input").

## Output filter
Results containing `=`, `?`, `&` or URLs are BLOCKED. Always sanitize before returning:
`s => s.replace(/<img[^>]*>/g,'[IMG]').replace(/<[^>]+>/g,' ').replace(/&[a-z]+;/g,' ').replace(/[=?&]/g,' ').replace(/https?:\/\/\S+/g,'URL').replace(/\s+/g,' ')`
Slice output (about 1500 chars per item). One call can return several bugs; the truncation note means "slice smaller", not "retry".

## Read (fields + comments + relations in one call)
`B='https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_apis/wit/'`
- batch fields: POST `B+'workitemsbatch?api-version=7.0'` body `{ids:[..],fields:['System.Id','System.State','System.Title','Microsoft.VSTS.TCM.ReproSteps','Microsoft.VSTS.Build.FoundIn']}`
- one item with relations: GET `B+'workitems/ID?$expand=relations&api-version=7.0'`
- comments: GET `B+'workItems/ID/comments?api-version=7.0-preview.3'`
- duplicate search: POST `B+'wiql?api-version=7.0'` with `Id > floor` and a keyword OR set; then workitemsbatch for State + short title.

## Create (copy field defaults from a sibling bug)
POST `B+'workitems/$Bug?api-version=7.0'`, header `Content-Type: application/json-patch+json`, ops `add` for: System.Title, System.State=New, System.AssignedTo=vunguyen@appvity.com, System.Tags=Vu Nguyen, System.IterationPath=`360 Aware Web Project\Sprint 253 - 1012`, Microsoft.VSTS.Common.Priority=2, Microsoft.VSTS.Common.Severity=`3 - Medium`, Microsoft.VSTS.Build.FoundIn, Microsoft.VSTS.TCM.ReproSteps (HTML; end with `<h3>Evidence</h3><p>caption</p><p><br></p>`), and `/relations/-` for Hierarchy-Reverse (story) and Related (tasks, original bug) with url `https://appvity.visualstudio.com/_apis/wit/workItems/<id>`.

## Evidence upload
1. Copy the PNG/JPG into `F:\Claude\Reports\` (Temp, scratchpad and Downloads paths are rejected by `file_upload`).
2. Open the bug; `find` the hidden `input[type=file]` of the Repro Steps editor (the toolbar "Insert image" button is not the input).
3. Put the caret in the empty last paragraph of the Repro Steps editor via JS (`createRange` on the last child), then `file_upload`.
4. Check `img` count is 1, click the work item's own Save, wait about 4 s.

## Verify after save (one call)
Per bug return: State, AssignedTo, Tags, FoundIn, Iteration, Priority/Severity, image count with `fetch(img.src)` status and content type, QA URL and account present, Actual/Expected present, relations list, no `AI_QA` tag.

## Resolved retest queue (verified 2026-10-29: 33 Resolved bugs with Id > 160000)
WIQL (POST `B+'wiql?api-version=7.0'`): `Select [System.Id] From WorkItems Where [System.TeamProject]=@project And [System.WorkItemType]='Bug' And [System.State]='Resolved' And [System.Id]>160000 Order By [System.Id] Desc`, then `workitemsbatch` with fields Id, Title, Microsoft.VSTS.Build.FoundIn, System.AssignedTo, System.ChangedDate (slice 10 rows, sanitize). Filter in code by tag `Vu Nguyen`, the story, or the ids the user names; many Resolved bugs are old (Found In 5.0.0.427 to 5.0.0.8xx) and belong to other areas: retest only what was asked. Always re-read the state immediately before filing or commenting (states change daily: 163229 and 163389 went Resolved to Closed).
