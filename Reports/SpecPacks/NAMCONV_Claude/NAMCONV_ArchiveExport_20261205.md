# NAMCONV Archive, list and export cases

TC-093–094 describe distinct Rename On/Off single Smartphone Archive flows, record both Active and Archived IDs/names, require restoring Naming settings and explicitly retain archive/audit/history residue. Q-023 remains open. P-ARCH12 used a manually edited valid name in one Rename On Manage scenario and does not prove generated-name persistence or the Rename Off branch.

TC-095 makes list comparison and restoration explicit. TC-096–098 guard CSV/Excel/JSON format availability, download authorization, isolated file handling and cleanup; Q-024 remains open. S19 lists formats as candidates, not proof that JSON is offered. Use qa-export-verify when an export is actually requested and authorized. No download or UI action was performed.

Validation: exactly IDs 093–098 changed, all 1,586 ordered IDs unchanged and Not Run; 39/39 structural checks, 106 groups, 173 smoke, 1,280 Need Verification. Workbook SHA-256 981EBF501555AED158F9C57C6C2E1F22728C29E029E38419C2AF3DA4BFEBEA0E. Partial; do not publish.