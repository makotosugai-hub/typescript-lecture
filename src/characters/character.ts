export abstract class Character {
  protected name: string; // インスタンスからはアクセス出来ないが、継承先からはアクセスできる
  protected hp: number; // インスタンスからも継承先からもアクセス出来ない(private)
  protected power: number;
  protected maxHp: number; // maxHp プロパティを追加する

  constructor(name: string, hp: number, power: number) {
    this.name = name;
    this.hp = hp;
    this.power = power;
    this.maxHp = hp;
  }
  getName() {
    return this.name;
  }
  takeDamage(damage: number): void {
    this.hp -= damage;
    if (this.hp < 0) {
      this.hp = 0;
    }
  }
  showStatus() {
    console.log(`${this.name}: HP ${this.hp}`);
  }
  attack(opponent: Character): void {
    opponent.takeDamage(this.power);
  }

  isDead(): boolean {
    if (this.hp <= 0) {
      return true;
    }
    return false;
  }
}
