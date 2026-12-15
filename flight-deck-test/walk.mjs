const { parseEmail } = await import(process.argv[2]);
const text = `From: Tom Becker <tom@northstarair.test>
To: sales@northventures.test
Subject: AOG - need parts today
Message-ID: <walk-1@northstarair.test>

Hi team,

AOG in Anchorage. We need 6 of FD-6105 OH and 2 x FD-1094 NE.
Also 3-4 pcs of PL-2210, whatever you have.
Certs: 8130-3 required on all.
Ship to: Anchorage AK

Tom Becker
Maintenance Control
Tel 907-555-0188`;
const p = parseEmail(text);
console.log(JSON.stringify({request:p.request, lines:p.lines, warnings:p.warnings}, null, 1));
