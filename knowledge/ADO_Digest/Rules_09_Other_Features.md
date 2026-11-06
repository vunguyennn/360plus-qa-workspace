# ADO digest - rules: 09_Other_Features

Machine-extracted from ADO requirements and historical reports (not tested, not current implementation). Closed/Resolved does not prove a fix. Use as reference; the written requirement and live ADO state win. Format: `ID (ADO source) Condition -> Expected [Restrictions]`. Open the dossier: `knowledge\tools\kb_lookup.ps1 <ADO id>`.

- **B135-NET10-LIB** (ADO 163408) Phase-1 .NET 10 shared-library migration (also ADO 163410 and 163420) -> Retarget net8.0 to net10.0, restore/build existing configurations, resolve incompatible packages, run relevant unit tests and smoke-test a dependent application while preserving public behavior. Record commands, runtime versions, evidence, risks and follow-ups.
- **B135-NET10-SERVER** (ADO 163416) SilverEyeV3.Messenging .NET 10 server migration -> Publish/start on .NET 10; run relevant tests and verify startup, endpoints, auth, configuration, logs, SignalR connections/notifications/reconnect and Redis-backed behavior.
