import { Character } from "./character.ts";

export class Mage extends Character {
  constructor(name: string, hp: number, power: number, speed: number) {
    super(name, hp, power, speed); // super() <- 継承元 (character) の constructor
  }
  override attack(opponent: Character): void {
    opponent.takeDamage(this.power);
    console.log(`${this.name}は魔法を唱えた！`);
  }
}
