import { Mage } from "../src/characters/mage";
import { Warrior } from "../src/characters/warrior";
import { Archer } from "../src/characters/archer";
import { Enemy } from "../src/characters/enemy";

// const character = new Character("太郎", 200); // abstract class はインスタンス化出来ないのでエラーが出る

const warrior = new Warrior("アーサー", 100, 20, 10, "エクスカリバー");
const mage = new Mage("メディア", 80, 15, 15);
const archer = new Archer("アリス", 90, 10, 30, 5);
const slime = new Enemy("スライム", 100, 30, 20);

let teamArray = [warrior, mage, archer];
let enemyArray = [slime];
let allCharacters = [...teamArray, ...enemyArray];
let battleEnd: boolean = false;

console.log(`${enemyArray[0].getName()}が現れた！`);
console.log("戦闘開始！");
teamArray.forEach((character) => character.showStatus());
enemyArray.forEach((enemy) => enemy.showStatus());

while (true) {
  allCharacters.sort((a, b) => b.getSpeed() - a.getSpeed());
  // speed順にソートする
  for (const character of allCharacters) {
    if (battleEnd) break;
    const targets = teamArray.includes(character) ? enemyArray : teamArray;
    const target = targets[Math.floor(Math.random() * targets.length)];
    character.attack(target);
    console.log(`${target.getName()}の残りHP: ${target.getHp()}`);
    if (target.isDead()) {
      console.log(`${target.getName()}は倒れた！`);
      if (teamArray.includes(target)) {
        teamArray = teamArray.filter((t) => t !== target);
      } else {
        enemyArray = enemyArray.filter((t) => t !== target);
      }
      allCharacters = [...teamArray, ...enemyArray];
    }
    // ↑配列の再設定
    if (enemyArray.length === 0) {
      console.log("戦闘勝利！");
      battleEnd = true;
      break;
    } else if (teamArray.length === 0) {
      console.log("戦闘敗北！");
      battleEnd = true;
      break;
    }
  }
  if (battleEnd) break;
}

// warrior.attack(slime);
// slime.();
// if (slime.isDead()) {
//   console.log(`${slime.getName()}は倒れた！`);
//   break;
// }
// slime.attack(warrior);
// warrior.showStatus();
// if (warrior.isDead()) {
//   console.log(`${warrior.getName()}は倒れた！`);
//   break;
// }
