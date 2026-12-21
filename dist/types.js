// Modified by r0, 2026
// Re-export crypto enums from crypto-browser
export { EcdsaTypes, HashAlgorithms, KeyTypes } from "@r0computer/crypto";
export var Roles;
(function (Roles) {
    Roles["Root"] = "root";
    Roles["Timestamp"] = "timestamp";
    Roles["Snapshot"] = "snapshot";
    Roles["Targets"] = "targets";
})(Roles || (Roles = {}));
export const TOP_LEVEL_ROLE_NAMES = [
    Roles.Root,
    Roles.Targets,
    Roles.Snapshot,
    Roles.Timestamp,
];
