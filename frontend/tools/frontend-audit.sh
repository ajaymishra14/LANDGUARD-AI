#!/bin/bash

echo ""
echo "========================================="
echo " LANDGUARD-AI FRONTEND AUDIT"
echo "========================================="
echo ""

echo "📁 PROJECT STRUCTURE"
echo "-----------------------------------------"

find pages -maxdepth 1 -type f -name "*.html" | sort

echo ""

echo "🎨 CSS FILES"
echo "-----------------------------------------"

find css -maxdepth 1 -type f -name "*.css" | sort

echo ""

echo "⚙️ JAVASCRIPT FILES"
echo "-----------------------------------------"

find js -type f -name "*.js" | sort

echo ""

echo "🔗 INTERNAL HTML LINKS"
echo "-----------------------------------------"

grep -Rho 'href="[^"]*"' pages 2>/dev/null \
    | sort -u

echo ""

echo "📦 SCRIPT REFERENCES"
echo "-----------------------------------------"

grep -Rho 'src="[^"]*"' pages 2>/dev/null \
    | sort -u

echo ""

echo "🧠 LANDGUARD CORE REFERENCES"
echo "-----------------------------------------"

grep -R "LANDGUARD" pages js 2>/dev/null \
    | head -30

echo ""

echo "⚠️ TODO / MOCK / HARDCODE CHECK"
echo "-----------------------------------------"

grep -RniE \
    "TODO|FIXME|mock|dummy|placeholder|hardcoded" \
    pages js \
    2>/dev/null \
    | head -50

echo ""

echo "========================================="
echo " AUDIT COMPLETE"
echo "========================================="
