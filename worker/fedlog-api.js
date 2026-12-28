// =====================================================================================
// FedLog yearly data API  ->  /api/fedlog/v1/data.json
// Serves the signed envelope that FedLog.swiftpm/FedLogData/sign.swift writes to
// fedlog-data-envelope.js. Public data only (pay tables, caps, holidays); nothing about
// any officer is sent or received. The app verifies the Ed25519 signature with the
// public key it ships with, so this Worker never holds the signing key.
// =====================================================================================

import { FEDLOG_DATA_ENVELOPE, FEDLOG_DATA_VERSION } from './fedlog-data-envelope.js';

const BODY = JSON.stringify(FEDLOG_DATA_ENVELOPE);
const ETAG = `"fedlog-${FEDLOG_DATA_VERSION}"`;

export function handleFedLogAPI(request) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith('/api/fedlog/')) return null;
    if (url.pathname !== '/api/fedlog/v1/data.json') {
        return new Response('{"error":"not found"}', { status: 404, headers: { 'content-type': 'application/json' } });
    }
    if (request.method !== 'GET' && request.method !== 'HEAD') {
        return new Response(null, { status: 405, headers: { allow: 'GET, HEAD' } });
    }
    const headers = {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': 'public, max-age=3600',
        etag: ETAG,
        'x-fedlog-data-version': FEDLOG_DATA_VERSION,
    };
    if (request.headers.get('if-none-match') === ETAG) return new Response(null, { status: 304, headers });
    return new Response(request.method === 'HEAD' ? null : BODY, { headers });
}
