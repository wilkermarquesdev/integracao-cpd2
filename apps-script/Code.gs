function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('Integração CPD 2.0 — Grupo Evoluções')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
