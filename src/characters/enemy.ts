import { Character } from "./character";

export class Enemy extends Character {
  constructor(name: string, hp: number, power: number, speed: number) {
    super(name, hp, power, speed);
    // maxHPいらないかも　this.maxHp=hp
  }

  getHpRatio(): number {
    return this.hp / this.maxHp;
  }

  takeDamage(damage: number): void {
    this.hp -= damage;
    if (this.hp < 0) {
      this.hp = 0;
    }
  }

  override attack(opponent: Character): void {
    opponent.takeDamage(this.power);
    if (this.getHpRatio() <= 0.3) {
      // インスタンスが持ってるプロパティにアクセスする場合は this を使う
      console.log(`${this.name}は必死に抵抗している！`);
    } else {
      console.log(`${this.name}は攻撃してきた！`);
    }
  }
}
