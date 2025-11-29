export class Employee {
  constructor(
    public id: number,
    public name: string
  ) {}

  getDescription(): string {
    return `Employee: ${this.name} (ID: ${this.id})`;
  }
}