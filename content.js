const root = document.documentElement;
let zen = false;
let swapped = false;

function apply() {
    const classes = root.classList;
    classes.toggle('zen', zen);
    if (zen && classes.contains('theme-light')) {
        classes.replace('theme-light', 'theme-dark');
        swapped = true;
    } else if (!zen && swapped) {
        classes.replace('theme-dark', 'theme-light');
        swapped = false;
    }
}

function setZen(enabled) {
    zen = Boolean(enabled);
    apply();
}

chrome.storage.local.get('zenModeEnabled').then((stored) => setZen(stored.zenModeEnabled));
chrome.storage.onChanged.addListener((changes) => {
    if (changes.zenModeEnabled) setZen(changes.zenModeEnabled.newValue);
});

// Learn sets its own theme class twice while the page loads.
new MutationObserver(apply).observe(root, { attributeFilter: ['class'] });
