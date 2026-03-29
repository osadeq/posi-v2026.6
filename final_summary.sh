#!/bin/bash
echo "========================================================================"
echo "FINAL SUMMARY - 5 PROFILS DE CANDIDATS GENERES"
echo "========================================================================"
echo
wc -l tests_soumis.json | awk '{print "Tests dans tests_soumis.json: "$1}'
echo
echo "Profils generes:"
grep -o '"id": "TEST-P[0-9]*-[^"]*"' tests_soumis.json | head -5
echo
echo "Niveaux detectes:"
grep -o '"level": "n[0-3]"' tests_soumis.json | sort | uniq -c
echo
echo "Programmes proposes:"
grep -o '"programme": "[^"]*"' tests_soumis.json | sort -u
echo
echo "========================================================================"
echo "[OK] Tests profiles ready for Webapp and Dashboard testing"
echo "========================================================================"
