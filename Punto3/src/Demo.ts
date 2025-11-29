import { Employee } from './employee';
import { Manager } from './manager';

// Ejemplo del enunciado
const ceo = new Manager(1, "Alice");
const dev1 = new Employee(2, "Bob");
const dev2 = new Employee(3, "Charlie");
const lead = new Manager(4, "Diana");

lead.addSubordinate(dev1);
lead.addSubordinate(dev2);
ceo.addSubordinate(lead);

const hierarchy = ceo.getHierarchy();

console.log('=== Jerarquía Organizacional ===\n');
console.log(JSON.stringify(hierarchy, null, 2));

console.log('\n=== Descripciones ===\n');
console.log(ceo.getDescription());
console.log(lead.getDescription());
console.log(dev1.getDescription());
console.log(dev2.getDescription());