/**
 * Kontrata që M1 ia ofron M2. M2 përdor vetëm këto dy metoda.
 *
 * @typedef {Object} MembershipProvider
 * @property {(memberId: number, onDate: string) => Promise<boolean>} hasActiveMembership
 *   onDate në formatin YYYY-MM-DD
 * @property {(memberId: number) => Promise<{id: number, firstName: string, lastName: string}>} getMemberSummary
 */
module.exports = {};
