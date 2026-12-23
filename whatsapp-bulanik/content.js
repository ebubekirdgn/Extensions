const DEFAULTS = { names: true, messages: true, hover: true };

function apply(settings) {
  for (const key of Object.keys(DEFAULTS)) {
    document.documentElement.toggleAttribute(`data-wb-${key}`, settings[key]);
  }
}

const load = () => chrome.storage.sync.get(DEFAULTS, apply);
load();
chrome.storage.onChanged.addListener(load);
