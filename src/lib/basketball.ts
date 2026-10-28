export type BallPoint = { x: number; y: number };
export const court = { hoopX: 155, hoopY: 92, rimRadius: 46, rimTube: 3, ballRadius: 22, boardX: 70, boardTop: -52, boardBottom: 147, floor: 430, gravity: 650 };
export type BallState = { position: BallPoint; velocity: BallPoint; scored: boolean; floorHits: number };

// Fixed small steps prevent fast balls passing through the rim or backboard.
export function stepBasketball(state: BallState, dt: number): { state: BallState; hit: "rim" | "board" | "floor" | "edge" | null; basket: boolean } {
  const previous = state.position;
  const position = { x: previous.x + state.velocity.x * dt, y: previous.y + state.velocity.y * dt + .5 * court.gravity * dt * dt };
  const velocity = { x: state.velocity.x, y: state.velocity.y + court.gravity * dt };
  let hit: "rim" | "board" | "floor" | "edge" | null = null;
  let basket = false;
  // Keep even overpowered throws inside the padded court.
  if (position.y < -130 + court.ballRadius && velocity.y < 0) { position.y = -130 + court.ballRadius; velocity.y *= -.45; hit = "edge"; }
  if (position.x < -50 + court.ballRadius && velocity.x < 0) { position.x = -50 + court.ballRadius; velocity.x *= -.65; hit = "edge"; }
  if (position.x > 690 - court.ballRadius && velocity.x > 0) { position.x = 690 - court.ballRadius; velocity.x *= -.65; hit = "edge"; }

  const boardContact = court.boardX + court.ballRadius;
  if (velocity.x < 0 && previous.x >= boardContact && position.x < boardContact && position.y > court.boardTop - court.ballRadius && position.y < court.boardBottom + court.ballRadius) {
    position.x = boardContact; velocity.x = Math.abs(velocity.x) * .72; hit = "board";
  }
  for (const x of [court.hoopX - court.rimRadius, court.hoopX + court.rimRadius]) {
    const dx = position.x - x, dy = position.y - court.hoopY;
    const distance = Math.hypot(dx, dy), radius = court.ballRadius + court.rimTube;
    if (distance < radius) {
      const nx = distance ? dx / distance : 0, ny = distance ? dy / distance : -1;
      position.x = x + nx * radius; position.y = court.hoopY + ny * radius;
      const speed = velocity.x * nx + velocity.y * ny;
      if (speed < 0) { velocity.x -= 1.65 * speed * nx; velocity.y -= 1.65 * speed * ny; hit = "rim"; }
    }
  }
  if (!state.scored && state.floorHits === 0 && velocity.y > 0 && previous.y < court.hoopY && position.y >= court.hoopY) {
    const crossing = previous.x + (position.x - previous.x) * (court.hoopY - previous.y) / (position.y - previous.y);
    basket = Math.abs(crossing - court.hoopX) < court.rimRadius - court.ballRadius - court.rimTube;
  }
  const scored = state.scored || basket;
  if (scored && position.y > court.hoopY && position.y < court.hoopY + 65) { velocity.x += (court.hoopX - position.x) * 35 * dt; velocity.x *= Math.exp(-8 * dt); velocity.y *= Math.exp(-1.5 * dt); }
  let floorHits = state.floorHits;
  if (position.y + court.ballRadius >= court.floor && velocity.y > 0) {
    position.y = court.floor - court.ballRadius; velocity.y *= -.55; velocity.x *= .78; floorHits++; hit = "floor";
  }
  return { state: { position, velocity, scored, floorHits }, hit, basket };
}
