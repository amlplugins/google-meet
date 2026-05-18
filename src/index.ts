/**
 * @amlplugins/google-meet
 *
 * Thin namespaced re-export of the native @googleapis/meet SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * Google Meet (meet_v2).
 */

import * as _sdk from "@googleapis/meet";
export * from "@googleapis/meet";
export { _sdk as sdk };
export default _sdk;
