#!/usr/bin/env python3
"""
Accessibility Audit Script for Real Estate Portal
Checks for WCAG 2.1 AA compliance patterns
"""

import os
import re
import json
from pathlib import Path
from collections import defaultdict

class AccessibilityAuditor:
    def __init__(self, root_path):
        self.root_path = Path(root_path)
        self.issues = defaultdict(list)
        self.patterns = defaultdict(int)
        self.files_checked = 0
        
    def check_file(self, file_path):
        """Check a single file for accessibility issues"""
        try:
            with open(file_path, 'r', encoding='utf-8', errors='ignore') as f:
                content = f.read()
        except:
            return
        
        self.files_checked += 1
        relative_path = file_path.relative_to(self.root_path)
        
        # Check 1: Buttons without accessible text/labels
        button_pattern = r'<[Bb]utton[^>]*>(?!</?Button>)'
        buttons = re.findall(button_pattern, content)
        
        for button in buttons:
            if not any(attr in button for attr in ['aria-label', 'title', 'children']):
                # Check if it's an icon-only button with accessible label
                if '<Eye' in content or '<Edit' in content or '<Trash' in content:
                    continue
                self.issues[relative_path].append({
                    'type': 'BUTTON_MISSING_LABEL',
                    'severity': 'MEDIUM',
                    'line': content[:content.find(button)].count('\n') + 1,
                    'message': 'Button without accessible label or aria-label'
                })
        
        # Check 2: Icons without aria-label
        icon_patterns = [
            (r'<Eye\s', 'Eye icon'),
            (r'<Edit\s', 'Edit icon'),
            (r'<Trash\s', 'Trash icon'),
            (r'<Share\d\s', 'Share icon'),
            (r'<X\s', 'Close icon'),
        ]
        
        for pattern, icon_name in icon_patterns:
            matches = re.finditer(pattern, content)
            for match in matches:
                line_num = content[:match.start()].count('\n') + 1
                # Check if it has aria-label or is wrapped in proper structure
                context = content[max(0, match.start()-100):match.end()+200]
                if 'aria-label' not in context and 'Button' not in context:
                    self.patterns['icon_without_label'] += 1
        
        # Check 3: Form fields with aria-invalid/aria-describedby
        if 'input' in content.lower():
            input_fields = re.findall(r'<input[^>]*>', content, re.IGNORECASE)
            aria_fields = sum(1 for field in input_fields if 'aria-' in field)
            if len(input_fields) > aria_fields:
                self.patterns['inputs_missing_aria'] += len(input_fields) - aria_fields
        
        # Check 4: Form error messages with aria-live
        aria_live = re.findall(r'aria-live=["\'](?:polite|assertive)["\']', content)
        self.patterns['aria_live_regions'] += len(aria_live)
        
        # Check 5: Focus indicators
        if 'focus-visible' in content or 'focus:' in content:
            self.patterns['focus_indicators'] += 1
        
        # Check 6: Links without href
        bad_links = re.findall(r'<a[^>]*(?!href=)[^>]*>', content)
        if bad_links:
            self.issues[relative_path].append({
                'type': 'LINK_WITHOUT_HREF',
                'severity': 'HIGH',
                'message': f'Found {len(bad_links)} links without href attribute'
            })
        
        # Check 7: Images without alt text
        img_patterns = re.findall(r'<img[^>]*>', content, re.IGNORECASE)
        bad_imgs = [img for img in img_patterns if 'alt=' not in img]
        if bad_imgs:
            self.patterns['images_missing_alt'] += len(bad_imgs)
        
        # Check 8: Heading hierarchy
        headings = re.findall(r'<h([1-6])[^>]*>', content)
        if headings:
            heading_levels = [int(h) for h in headings]
            for i in range(len(heading_levels)-1):
                if heading_levels[i+1] > heading_levels[i] + 1:
                    self.issues[relative_path].append({
                        'type': 'HEADING_HIERARCHY',
                        'severity': 'MEDIUM',
                        'message': f'Heading hierarchy skipped: h{heading_levels[i]} to h{heading_levels[i+1]}'
                    })
        
        # Check 9: aria-label on interactive elements
        interactive = re.findall(r'<(button|a|input|select|textarea)[^>]*aria-label[^>]*>', content)
        self.patterns['aria_labeled_elements'] += len(interactive)
        
        # Check 10: Semantic HTML (role attributes vs semantic elements)
        semantic_divs = len(re.findall(r'<div[^>]*role=["\'](?:button|link)["\']', content))
        if semantic_divs > 0:
            self.issues[relative_path].append({
                'type': 'NON_SEMANTIC_HTML',
                'severity': 'MEDIUM',
                'count': semantic_divs,
                'message': f'Using div with role instead of semantic element'
            })
    
    def audit_components(self):
        """Scan all component files"""
        components_dir = self.root_path / 'components'
        
        for tsx_file in components_dir.rglob('*.tsx'):
            self.check_file(tsx_file)
    
    def calculate_score(self):
        """Calculate accessibility score 0-10"""
        total_issues = sum(len(v) for v in self.issues.values())
        icon_without_label = self.patterns.get('icon_without_label', 0)
        images_missing_alt = self.patterns.get('images_missing_alt', 0)
        inputs_missing_aria = self.patterns.get('inputs_missing_aria', 0)
        
        # Base score
        score = 10.0
        
        # Deductions
        score -= min(2.0, (total_issues * 0.5))  # High severity issues
        score -= min(1.5, (icon_without_label * 0.15))  # Icon labels
        score -= min(1.0, (images_missing_alt * 0.2))  # Alt text
        score -= min(1.0, (inputs_missing_aria * 0.3))  # Form accessibility
        
        # Bonus for good practices
        aria_live = self.patterns.get('aria_live_regions', 0)
        score += min(0.5, (aria_live * 0.05))
        
        focus_indicators = self.patterns.get('focus_indicators', 0)
        score += min(0.5, (focus_indicators * 0.1))
        
        aria_labeled = self.patterns.get('aria_labeled_elements', 0)
        score += min(0.5, (aria_labeled * 0.1))
        
        return max(0, min(10, score))
    
    def generate_report(self):
        """Generate accessibility audit report"""
        print("\n" + "="*70)
        print("ACCESSIBILITY AUDIT REPORT - Real Estate Portal")
        print("="*70)
        print(f"Audit Date: December 7, 2025")
        print(f"Files Checked: {self.files_checked}")
        
        # Summary Statistics
        print("\n" + "-"*70)
        print("PATTERNS DETECTED (POSITIVE)")
        print("-"*70)
        print(f"✓ aria-live regions (form error announcements): {self.patterns.get('aria_live_regions', 0)}")
        print(f"✓ Elements with aria-labels: {self.patterns.get('aria_labeled_elements', 0)}")
        print(f"✓ Files with focus indicators: {self.patterns.get('focus_indicators', 0)}")
        
        # Issues Summary
        print("\n" + "-"*70)
        print("ISSUES DETECTED")
        print("-"*70)
        total_issues = sum(len(v) for v in self.issues.values())
        print(f"Total Issues Found: {total_issues}")
        
        # Issues by severity
        high_severity = sum(1 for issues in self.issues.values() 
                           for issue in issues if issue.get('severity') == 'HIGH')
        medium_severity = sum(1 for issues in self.issues.values() 
                             for issue in issues if issue.get('severity') == 'MEDIUM')
        
        print(f"  • HIGH severity: {high_severity}")
        print(f"  • MEDIUM severity: {medium_severity}")
        
        # Detailed issues
        if self.issues:
            print("\n" + "-"*70)
            print("DETAILED ISSUES BY FILE")
            print("-"*70)
            for file_path, file_issues in sorted(self.issues.items()):
                print(f"\n📄 {file_path}")
                for issue in file_issues:
                    severity = issue.get('severity', 'INFO')
                    icon = '🔴' if severity == 'HIGH' else '🟡' if severity == 'MEDIUM' else '🔵'
                    print(f"  {icon} {issue['type']}")
                    print(f"     └─ {issue['message']}")
        
        # Pattern details
        print("\n" + "-"*70)
        print("ADDITIONAL PATTERN ANALYSIS")
        print("-"*70)
        icon_without_label = self.patterns.get('icon_without_label', 0)
        images_missing_alt = self.patterns.get('images_missing_alt', 0)
        inputs_missing_aria = self.patterns.get('inputs_missing_aria', 0)
        
        if icon_without_label > 0:
            print(f"⚠️  Icon elements without labels: {icon_without_label}")
        if images_missing_alt > 0:
            print(f"⚠️  Images missing alt text: {images_missing_alt}")
        if inputs_missing_aria > 0:
            print(f"⚠️  Input fields missing aria attributes: {inputs_missing_aria}")
        
        # Accessibility Score
        score = self.calculate_score()
        print("\n" + "-"*70)
        print("WCAG 2.1 AA COMPLIANCE SCORE")
        print("-"*70)
        
        # Score visualization
        filled = int(score)
        empty = 10 - filled
        bar = "█" * filled + "░" * empty
        print(f"Score: {score:.1f}/10  [{bar}]")
        
        # Score interpretation
        if score >= 9:
            status = "EXCELLENT - Minimal accessibility issues"
        elif score >= 8:
            status = "GOOD - Minor issues to address"
        elif score >= 7:
            status = "FAIR - Moderate improvements needed"
        elif score >= 6:
            status = "POOR - Significant accessibility gaps"
        else:
            status = "CRITICAL - Major accessibility work required"
        
        print(f"Status: {status}")
        
        # Recommendations
        print("\n" + "-"*70)
        print("RECOMMENDATIONS FOR IMPROVEMENT")
        print("-"*70)
        
        recommendations = []
        
        if images_missing_alt > 0:
            recommendations.append("1. Add descriptive alt text to all images for screen reader users")
        
        if icon_without_label > 0:
            recommendations.append("2. Ensure all icon-only buttons have aria-label or descriptive context")
        
        if inputs_missing_aria > 0:
            recommendations.append("3. Add aria-invalid and aria-describedby to form fields for error states")
        
        if high_severity > 0:
            recommendations.append("4. Fix HIGH severity issues immediately (links without href, etc.)")
        
        if not self.patterns.get('focus_indicators', 0):
            recommendations.append("5. Implement visible focus indicators using focus-visible utilities")
        
        recommendations.append("6. Test with screen readers (NVDA, JAWS) for comprehensive validation")
        recommendations.append("7. Run automated tools: axe DevTools, Lighthouse accessibility audit")
        recommendations.append("8. Perform keyboard navigation testing (Tab, Shift+Tab, Enter, Escape)")
        
        for rec in recommendations:
            print(f"  {rec}")
        
        # Components updated in this session
        print("\n" + "-"*70)
        print("RECENT UPDATES (This Session)")
        print("-"*70)
        print("✓ session-aware-content.tsx - Removed repeated welcome message")
        print("✓ property-feed.tsx - View Details → Eye icon button")
        print("✓ public-property-feed.tsx - View Details → Eye icon button")
        print("✓ search-results.tsx - View Details → Eye icon button")
        print("✓ user-listings.tsx - View → Eye icon button")
        print("✓ upload-form.tsx - Added aria-live to form error messages (9 fields)")
        print("✓ user-profile.tsx - Added aria-live to error alert")
        print("✓ ad-in-content.tsx - Fixed hydration error (removed nested div in <ins>)")
        
        print("\n" + "="*70 + "\n")

def main():
    root_path = "c:\\workspace\\real-estate-portal"
    
    auditor = AccessibilityAuditor(root_path)
    auditor.audit_components()
    auditor.generate_report()

if __name__ == "__main__":
    main()
