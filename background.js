chrome.webNavigation.onCompleted.addListener(
    async () => {
      await new Promise(resolve => setTimeout(resolve, 50)); // Wait 50ms
      await chrome.action.openPopup();
    },
    { url: [
      { urlMatches: '.*' },//https://example.org/
    ] },
  );