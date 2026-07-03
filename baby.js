function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Happy 19th Birthday, Pinar ✨')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}