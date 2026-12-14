// Generative art recreated from the original Trinket sketch.
let palette = ["#220901", "#621708", "#941b0c", "#bc3908", "#f6aa1c"];
let canvasSize = 400;
let tileResolution = 10;
function setup() {
  const canvas = createCanvas(canvasSize, canvasSize);
  canvas.parent('art-canvas');
  let baseTileSize = width / tileResolution;
  let circleSize = baseTileSize * 0.50;
  rectMode(CENTER);
  background(0);
  noStroke();
  for (let x = baseTileSize / 2; x < width; x += baseTileSize) {
    for (let y = baseTileSize / 2; y < height; y += baseTileSize) {
      let rand = floor(random(5));
      let randomTileSize = random(circleSize, baseTileSize * 1.2);
      fill(palette[rand]);
      rect(x, y, randomTileSize);
      rand = (rand + 2) % 5;
      fill(palette[rand]);
      circle(x, y, randomTileSize * 0.50);
    }
  }
  noLoop();
}
