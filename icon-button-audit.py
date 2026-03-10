#!/usr/bin/env python3
"""
Focused Accessibility Audit - Icon Button Labels
Checks which icon buttons are missing aria-labels
"""

import os
import re
from pathlib import Path
from collections import defaultdict

class IconButtonAuditor:
    def __init__(self, root_path):
        self.root_path = Path(root_path)
        self.issues = defaultdict(list)
        
    def check_file(self, file_path):
        """Check for icon buttons without labels"""
        try:
            with open(file_path, 'r', encoding='utf-8', errors='ignore') as f:
                content = f.read()
                lines = content.split('\n')
        except:
            return
        
        relative_path = file_path.relative_to(self.root_path)
        
        # Find patterns like <Eye />, <Edit />, <Trash />, etc. used alone
        icon_patterns = [
            (r'<Eye\s', 'Eye'),
            (r'<Edit\s', 'Edit'),
            (r'<Trash\s', 'Trash'),
            (r'<Share\d\s', 'Share'),
            (r'<X\s', 'Close'),
            (r'<Plus\s', 'Plus'),
            (r'<Settings\s', 'Settings'),
        ]
        
        for i, line in enumerate(lines, 1):
            for pattern, icon_name in icon_patterns:
                if re.search(pattern, line):
                    # Check context - is it in a Button with aria-label?
                    context_start = max(0, i - 5)
                    context_end = min(len(lines), i + 5)
                    context = '\n'.join(lines[context_start:context_end])
                    
                    if 'aria-label' not in context and 'title=' not in context:
                        if 'asChild' not in context:  # asChild means using Link as child
                            self.issues[relative_path].append({
                                'line': i,
                                'icon': icon_name,
                                'text': line.strip()
                            })
    
    def audit_components(self):
        """Scan all component files"""
        components_dir = self.root_path / 'components'
        
        for tsx_file in components_dir.rglob('*.tsx'):
            self.check_file(tsx_file)
    
    def generate_report(self):
        """Generate detailed report"""
        print("\n" + "="*70)
        print("ICON BUTTON LABEL AUDIT")
        print("="*70)
        
        if not self.issues:
            print("\n✓ All icon buttons have proper labels or are in correct context!")
            print("\n" + "="*70 + "\n")
            return
        
        print(f"\nFiles with icon buttons missing labels: {len(self.issues)}\n")
        
        for file_path, items in sorted(self.issues.items()):
            print(f"📄 {file_path}")
            for item in items:
                print(f"  Line {item['line']}: <{item['icon']} /> - {item['text'][:60]}...")
        
        print("\n" + "="*70 + "\n")

def main():
    root_path = "c:\\workspace\\real-estate-portal"
    
    auditor = IconButtonAuditor(root_path)
    auditor.audit_components()
    auditor.generate_report()

if __name__ == "__main__":
    main()
