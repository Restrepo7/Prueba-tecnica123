import { Employee } from './employee';

export class Manager extends Employee {
  private subordinates: Employee[] = [];

  constructor(id: number, name: string) {
    super(id, name);
  }

  addSubordinate(employee: Employee): void {
    this.subordinates.push(employee);
  }

  getHierarchy(): any {
    const hierarchy: any = {
      id: this.id,
      name: this.name
    };

    if (this.subordinates.length > 0) {
      hierarchy.subordinates = this.subordinates.map(subordinate => {
        if (subordinate instanceof Manager) {
          return subordinate.getHierarchy();
        }
        return {
          id: subordinate.id,
          name: subordinate.name
        };
      });
    }

    return hierarchy;
  }

  getDescription(): string {
    return `Manager: ${this.name} (ID: ${this.id}) - ${this.subordinates.length} subordinados`;
  }
}