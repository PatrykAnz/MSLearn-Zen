const button = document.getElementById('toggleBtn');

function show(enabled) {
    button.setAttribute('aria-pressed', String(enabled));
    document.getElementById('status').textContent = `Zen mode is ${enabled ? 'ON' : 'OFF'}`;
}

async function isEnabled() {
    return Boolean((await chrome.storage.local.get('zenModeEnabled')).zenModeEnabled);
}

button.addEventListener('click', async () => {
    const enabled = !(await isEnabled());
    await chrome.storage.local.set({ zenModeEnabled: enabled });
    show(enabled);
});

isEnabled().then(show);
