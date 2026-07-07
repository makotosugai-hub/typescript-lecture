import { Mage } from "../src/characters/mage";
import { Warrior } from "../src/characters/warrior";
import { Archer } from "../src/characters/archer";
import { Enemy } from "../src/characters/enemy";

// const character = new Character("太郎", 200); // abstract class はインスタンス化出来ないのでエラーが出る

const warrior = new Warrior("アーサー", 100, 20, "エクスカリバー");
const mage = new Mage("メディア", 80, 15);
const archer = new Archer("アリス", 90, 10, 5);
const slime = new Enemy("スライム", 50, 30);

warrior.showStatus();
mage.showStatus();
archer.showStatus();
slime.showStatus();

while (true) {
  warrior.attack(slime);
  slime.showStatus();
  if (slime.isDead()) {
    console.log(`${slime.getName()}は倒れた！`);
    break;
  }
  slime.attack(warrior);
  warrior.showStatus();
  if (warrior.isDead()) {
    console.log(`${warrior.getName()}は倒れた！`);
    break;
  }
}
// warrior.showStatus();
// warrior.attack(slime);

// mage.showStatus();
// mage.attack(slime);

// archer.showStatus();
// archer.attack(slime);

// slime.showStatus();
// slime.attack();
// slime.takeDamage(40);
// slime.showStatus();
// slime.attack();

// test2
