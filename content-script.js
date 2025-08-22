// MySQL Docs Dark Theme Content Script

(function() {
    'use strict';

    // Function to apply dark theme enhancements
    function applyDarkTheme() {
        // Add a class to the body to indicate dark theme is active
        document.body.classList.add('mysql-dark-theme');
        
        // Handle dynamically loaded content
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                mutation.addedNodes.forEach(function(node) {
                    if (node.nodeType === Node.ELEMENT_NODE) {
                        // Apply dark theme to any newly added elements
                        applyDarkThemeToElement(node);
                    }
                });
            });
        });
        
        // Start observing
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }
    
    // Function to apply dark theme to a specific element
    function applyDarkThemeToElement(element) {
        // Handle code syntax highlighting that might be applied dynamically
        const codeBlocks = element.querySelectorAll('pre, code');
        codeBlocks.forEach(function(block) {
            if (!block.classList.contains('dark-themed')) {
                block.classList.add('dark-themed');
                // Ensure proper contrast for syntax highlighted code
                const spans = block.querySelectorAll('span[style]');
                spans.forEach(function(span) {
                    const style = span.getAttribute('style');
                    if (style && style.includes('color')) {
                        // Adjust colors that might be too dark on dark background
                        if (style.includes('color:#000') || style.includes('color:black')) {
                            span.style.color = '#ffffff';
                        }
                    }
                });
            }
        });
        
        // Handle any images that might need inversion or adjustment
        const images = element.querySelectorAll('img');
        images.forEach(function(img) {
            // Add a class for potential CSS filtering
            img.classList.add('dark-theme-image');
        });
    }
    
    // Apply theme when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', applyDarkTheme);
    } else {
        applyDarkTheme();
    }
    
    // Apply to existing content
    applyDarkThemeToElement(document.body);
})();