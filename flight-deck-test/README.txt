Flight Deck intake reader: synthetic test set
Ryan Corcoran, December 2026

corpus.mjs                 15 synthetic RFQ emails (fictional companies and part numbers) and the
                           answer key: the part lines a careful person would key by hand.
                           Written before the reader was run and not changed afterwards.
run.mjs                    Runs every email through Flight Deck's intake reader and scores each
                           expected line: right, right but flagged, wrong but flagged, wrong and
                           not flagged, missed. Lines the reader proposed that are not in the key
                           are counted as extra, flagged or not.
walk.mjs                   The single AOG email used in the case study walkthrough.
results-2026-12-14.txt     Raw output of the run on build 609b9ba.

Totals: 23 expected lines. 13 right, 3 right and flagged, 3 wrong and flagged, 0 wrong and not
flagged, 4 missed. 10 extra lines, 6 flagged and 4 not.

The reader itself is in North Ventures' private Flight Deck repository, so run.mjs takes its path:
  node run.mjs /path/to/lib/email-intake.js
