# Security

Use a trusted catalog. This server reads specific JSON paths relative to the configured root and checks content hashes for lookup shards. The root and map files are trust anchors. Only configure sources you control or trust. No tool accepts a URL or filesystem path for fetching.

The local server uses stdio and relies on your operating system account. Do not expose it by forwarding stdio to the internet. Remote access needs separate authorization, input controls and shared quotas.

Report vulnerabilities privately to the repository owner through GitHub private vulnerability reporting when available. Do not post credentials, private links or personal information in issues.