'use strict';
import { faker } from "@faker-js/faker";
function createPersonnes() {
    var personnes = [];
    for (var i = 0; i < 10; i++) {
      personnes.push({
        id: i + 1,
        prenom: faker.person.firstName(),
        nom: faker.person.lastName(),
        createdAt: new Date(),
        updatedAt: new Date()
      });
    }
    return personnes
}
function createContact(personneId, pays) {
  var contact = [];
  let telephone;
  if (pays == 'FR') {
    telephone = Math.floor(Math.random() * 10)
  } else {
    telephone = Math.floor(Math.random() * 11)
  }
  contact.push({
    personneId: personneId,
    adresse: faker.location.streetAddress(),
    telephone: telephone.toString(),
    pays: pays,
    createdAt: new Date(),
    updatedAt: new Date()
  });
  
  return contact
}
function createPersonnel(personneId) {
  let personnel = [];
  personnel.push({
    personneId: personneId,
    age: faker.number.int({ min: 18, max: 65 }),
    taille: faker.number.float({ min: 150, max: 200 }),
    poids: faker.number.float({ min: 50, max: 100 }),
    createdAt: new Date(),
    updatedAt: new Date()
  });
  return personnel
}


/** @type {import('sequelize-cli').Migration} */
export async function up(queryInterface, Sequelize) {
  await Sequelize.sync({ force: true })
  const personnes = createPersonnes();
  await queryInterface.bulkInsert('Personne', createPersonnes(), {});
  
  // Check if personnes were created successfully
  console.log('Personnes created:', personnes.length);

  const contacts =[]
  const personnels = []
  // Loop through createdPersonnes to create contacts and personnel

  for (let i = 0; i < personnes.length; i++) {
    const pays = i % 2 === 0 ? 'FR' : 'UK'; // Alternate between FR and UK
    contacts.push(...createContact(personnes[i].id, pays));
    personnels.push(...createPersonnel(personnes[i].id));
  }

  // Insert personnel and contact for each personne
  await queryInterface.bulkInsert('Personnel', personnels, {});
  await queryInterface.bulkInsert('Contact', contacts, {});


}

export async function down(queryInterface, Sequelize) {
  /**
   * Add commands to revert seed here.
   *
   * Example:
   * await queryInterface.bulkDelete('People', null, {});
   */
}
