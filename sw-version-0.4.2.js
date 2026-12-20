self.addEventListener('message', event => {
  if (event.data === 'FITLOG_VERSION') event.ports[0]?.postMessage("0.4.2")
})