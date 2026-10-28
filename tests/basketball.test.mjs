import test from 'node:test';
import assert from 'node:assert/strict';
import { loadTypeScript } from './load-typescript.mjs';
const { court, stepBasketball } = await loadTypeScript(new URL('../src/lib/basketball.ts',import.meta.url));
const state=(x,y,vx,vy)=>({position:{x,y},velocity:{x:vx,y:vy},scored:false,floorHits:0});
test('a descending ball scores once only when it fits inside the rim',()=>{
 const shot=stepBasketball(state(court.hoopX,court.hoopY-1,0,300),1/240);
 assert.equal(shot.basket,true);
 assert.equal(stepBasketball(shot.state,1/240).basket,false);
 assert.equal(stepBasketball(state(court.hoopX,court.hoopY+1,0,-300),1/240).basket,false);
});
test('rim contacts deflect the ball without awarding a basket',()=>{
 const result=stepBasketball(state(court.hoopX+court.rimRadius,court.hoopY-30,0,400),.02);
 assert.equal(result.hit,'rim');assert.ok(result.state.velocity.y<0);assert.equal(result.basket,false);
});
test('backboard reflects incoming shots and floor bounces lose energy',()=>{
 const board=stepBasketball(state(court.boardX+court.ballRadius+2,court.boardTop+10,-500,0),.01);
 assert.equal(board.hit,'board');assert.ok(board.state.velocity.x>0);
 const floor=stepBasketball(state(350,407,100,400),.01);
 assert.equal(floor.hit,'floor');assert.ok(floor.state.velocity.y<0);assert.ok(Math.abs(floor.state.velocity.y)<400);
});
test('strong throws remain inside the padded court',()=>{
 const top=stepBasketball(state(400,-107,0,-850),.01);
 assert.ok(top.state.position.y>=-108);assert.ok(top.state.velocity.y>0);
 const side=stepBasketball(state(667,100,650,0),.01);
 assert.ok(side.state.position.x<=668);assert.ok(side.state.velocity.x<0);
});
