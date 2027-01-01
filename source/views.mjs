export default async p => { await p.waitForFunction(() => window.office.tower.floor.every(Boolean), null, { timeout: 200000 }); console.log('all floors in'); };
