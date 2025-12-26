# API Reference (merged frontend + backend)

This document merges frontend-observed calls with backend source of `CloudFlare-ImgBed`.
Backend source is treated as authoritative for parameters and responses.

## Base URL and auth

- Dev: frontend proxies `/api` to backend.
- Prod: same-origin.
- User auth (upload/user endpoints): `authCode` via URL param, Referer param, header `authCode`, or cookie `authCode`.
- Admin auth (manage endpoints): Basic Auth or API Token (Authorization: `Bearer <token>` or raw token).
- Token permissions: `upload`, `delete`, `list`.

## User auth & config

| Method | Path                | Purpose                                 | Body / Query                     | Response                                   |
| ------ | ------------------- | --------------------------------------- | -------------------------------- | ------------------------------------------ |
| POST   | /api/login          | User login by authCode                  | JSON: `{ "authCode": "..." }`    | 200 `Login success` or 401 `Unauthorized`  |
| GET    | /api/userConfig     | Get user config merged from page config | -                                | JSON object                                |
| GET    | /api/bing/wallpaper | Bing wallpapers                         | -                                | JSON `{ status, message, data: images[] }` |
| POST   | /api/fetchRes       | Fetch remote resource                   | JSON: `{ "url": "https://..." }` | Blob if image/video; 400 otherwise         |

## Upload

- Auth: user auth or API token with `upload` permission.
- Common query params: `uploadChannel`, `uploadNameType`, `autoRetry`, `uploadFolder`, `returnFormat`.

| Method | Path    | Purpose                       | Body / Query                                                                                                                                               | Response                                             |
| ------ | ------- | ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| POST   | /upload | Single upload                 | Query: `serverCompress`, `uploadChannel`, `uploadNameType`, `autoRetry`, `uploadFolder`, `returnFormat` ; multipart: `file` (+ `url` for external channel) | JSON `[ { "src": "/file/{id}" } ]`                   |
| POST   | /upload | Init chunked upload           | Query: `uploadChannel` ; multipart: `originalFileName`, `originalFileType`, `totalChunks`                                                                  | JSON `{ success, uploadId, sessionInfo }`            |
| POST   | /upload | Upload chunk                  | Query: `uploadChannel` ; multipart: `file`, `chunkIndex`, `totalChunks`, `uploadId`, `originalFileName`, `originalFileType`                                | JSON `{ success, uploadId, chunkIndex }`             |
| POST   | /upload | Merge chunked upload          | Query: `uploadChannel`, `uploadFolder` ; multipart: `uploadId`, `totalChunks`, `originalFileName`, `originalFileType`                                      | JSON `{ success, data: [...] }` (see backend source) |
| GET    | /upload | Cleanup failed chunked upload | Query: `cleanup=true`, `uploadId`, `totalChunks`                                                                                                           | JSON `{ success, uploadId, cleanedChunks }`          |

## File access

| Method   | Path           | Purpose                 | Notes                                                       |
| -------- | -------------- | ----------------------- | ----------------------------------------------------------- |
| GET/HEAD | /file/{id}     | File access             | Enforces domain allowlist, block/white logic, range support |
| GET      | /api/file/{id} | File access (dev proxy) | Frontend dev proxy to `/file/{id}`                          |

## Random

| Method | Path        | Purpose     | Query                                                          | Response                                     |
| ------ | ----------- | ----------- | -------------------------------------------------------------- | -------------------------------------------- |
| GET    | /api/random | Random file | `dir`, `content` (types), `type` (url/img), `form` (text/json) | JSON `{ url }` or text URL or image response |

## Admin auth and status

| Method | Path              | Purpose                | Body / Query                                                                                                                | Response                 |
| ------ | ----------------- | ---------------------- | --------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| GET    | /api/manage/check | Admin auth check       | Basic Auth or token                                                                                                         | `true`                   |
| GET    | /api/manage/list  | List files / index ops | Query: `dir`, `start`, `count`, `search`, `includeTags`, `excludeTags`, `channel`, `listType`, `recursive`, `sum`, `action` | JSON list or action text |

`/api/manage/list` actions:

- `action=info` -> index info JSON
- `action=rebuild` -> text (async)
- `action=merge-operations` -> text (async)
- `action=delete-operations` -> text (async)
- `action=index-storage-stats` -> JSON stats

## Admin file operations

| Method | Path                     | Purpose           | Query                           | Response                                              |
| ------ | ------------------------ | ----------------- | ------------------------------- | ----------------------------------------------------- |
| GET    | /api/manage/delete/{key} | Delete file       | `folder=true` for folder delete | JSON `{ success, fileId }` or batch result            |
| GET    | /api/manage/block/{key}  | Add to block list | -                               | JSON metadata                                         |
| GET    | /api/manage/white/{key}  | Add to white list | -                               | JSON metadata                                         |
| GET    | /api/manage/move/{key}   | Move file/folder  | `folder=true`, `dist`           | JSON `{ success, fileId, newFileId }` or batch result |

## Tag management

| Method | Path                          | Purpose             | Body / Query                     | Response                            |
| ------ | ----------------------------- | ------------------- | -------------------------------- | ----------------------------------- | ----------------------- | ---------------------------------- |
| GET    | /api/manage/tags/{fileId}     | Get file tags       | -                                | JSON `{ success, fileId, tags }`    |
| POST   | /api/manage/tags/{fileId}     | Set/add/remove tags | JSON `{ action: "set             | add                                 | remove", tags: [...] }` | JSON `{ success, tags, metadata }` |
| GET    | /api/manage/tags/autocomplete | Tag suggestions     | Query: `prefix`, `limit` (1-100) | JSON `{ tags, total, hasMore }`     |
| POST   | /api/manage/tags/batch        | Batch tag ops       | JSON `{ fileIds, action, tags }` | JSON `{ success, updated, errors }` |

## API tokens

| Method | Path                  | Purpose            | Body / Query                        | Response                         |
| ------ | --------------------- | ------------------ | ----------------------------------- | -------------------------------- |
| GET    | /api/manage/apiTokens | List tokens        | -                                   | JSON `{ tokens: [...] }`         |
| POST   | /api/manage/apiTokens | Create token       | JSON `{ name, owner, permissions }` | JSON token (includes full token) |
| PUT    | /api/manage/apiTokens | Update permissions | JSON `{ tokenId, permissions }`     | JSON `{ success, token }`        |
| DELETE | /api/manage/apiTokens | Delete token       | Query: `id`                         | JSON `{ success }`               |

## System config

| Method | Path                           | Purpose                | Body / Query                        | Response           |
| ------ | ------------------------------ | ---------------------- | ----------------------------------- | ------------------ |
| GET    | /api/manage/sysConfig/upload   | Get upload settings    | -                                   | JSON settings      |
| POST   | /api/manage/sysConfig/upload   | Save upload settings   | JSON settings                       | JSON settings      |
| GET    | /api/manage/sysConfig/security | Get security settings  | -                                   | JSON settings      |
| POST   | /api/manage/sysConfig/security | Save security settings | JSON settings                       | JSON text          |
| GET    | /api/manage/sysConfig/page     | Get page settings      | -                                   | JSON settings      |
| POST   | /api/manage/sysConfig/page     | Save page settings     | JSON settings                       | JSON settings      |
| GET    | /api/manage/sysConfig/others   | Get others settings    | -                                   | JSON settings      |
| POST   | /api/manage/sysConfig/others   | Save others settings   | JSON settings                       | JSON settings      |
| GET    | /api/manage/sysConfig/backup   | Download backup        | Query: `action=backup`              | JSON file download |
| POST   | /api/manage/sysConfig/backup   | Restore backup         | Query: `action=restore` ; JSON body | JSON stats         |

## Customer config

| Method | Path                              | Purpose                   | Body / Query            | Response               |
| ------ | --------------------------------- | ------------------------- | ----------------------- | ---------------------- |
| GET    | /api/manage/cusConfig/list        | List customer upload data | Query: `start`, `count` | JSON array             |
| POST   | /api/manage/cusConfig/whiteip     | Allow IP                  | Body: raw IP string     | text                   |
| POST   | /api/manage/cusConfig/blockip     | Block IP                  | Body: raw IP string     | text                   |
| GET    | /api/manage/cusConfig/blockipList | Get blocked IP list       | -                       | text (comma-separated) |

## Notes

- Some endpoints return plain text; do not assume JSON for all.
- Token permissions for manage endpoints are inferred by path (`list`, `delete`).
- Upload uses user auth OR API token with `upload` permission.
