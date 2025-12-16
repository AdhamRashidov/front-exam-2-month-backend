import { DataSource } from 'typeorm';
import { faker } from '@faker-js/faker';
import { TeacherEntity } from './entity/teacher.entity';
import { GroupEntity } from './entity/group.entity';
import { StudentEntity } from './entity/student.entity';
import { Specification } from './entity/specification';
import { LessonEntity } from './entity/lesson.entity';
import { DocumentEntity } from './entity/document.entity';


const AppDataSource = new DataSource({
	type: 'postgres',
	host: 'localhost',
	port: 5432,
	username: 'postgres',
	password: '35455289',
	database: 'learning_center',
	entities: [
		TeacherEntity,
		GroupEntity,
		StudentEntity,
		Specification,
		LessonEntity,   // <-- SHU YERGA QO‘YISH SHART!
		DocumentEntity
	],
	synchronize: false,
});


const SPECS = [
	{ id: "91e2ef1d-9977-4020-9db1-1821d8ce6130", name: "React Native" },
	{ id: "023cd651-70f0-434a-b57a-642270f37b1a", name: "Flutter" },
	{ id: "d79d3b96-c616-47dc-a348-498d090bff5c", name: "React" },
	{ id: "7ecdb281-8f47-4216-b6d5-81ffd416fdba", name: "Vue" },
	{ id: "ad0d519b-b379-4d2d-b13e-443b6ae200d0", name: "Angular" },
	{ id: "3cb4ea40-a384-4b4f-ad0b-17ad01bf3774", name: "Node.js" },
	{ id: "36af5dbb-2139-446a-9182-51b46826c23d", name: "Java" },
	{ id: "e6a996ca-a46f-43c7-a312-e2e7af0c7880", name: "Python" },
	{ id: "e4c4e7b0-24f9-41fa-a059-a276b379b907", name: "Go" },
	{ id: "11800d57-f932-4c52-a6d4-562fedad103b", name: "C++" },
	{ id: "b0c16b92-6fac-49e9-9a74-00866efdabc0", name: "C#" },
	{ id: "ada83afc-949a-4236-afbf-f7cc2d875824", name: "PHP" },
	{ id: "0b94d462-93a7-4f35-8a0b-80b298264c0e", name: "Ruby" },
	{ id: "a2bf3410-47dc-4067-a8a4-a6032a75c18f", name: "Swift" },
	{ id: "117a2483-af74-4c06-a7fa-078db09483a0", name: "Kotlin" },
	{ id: "2b1c11f0-a011-4334-a26e-472a803344e0", name: "Objective-C" },
	{ id: "bb272581-400a-4068-950e-ade407e59584", name: "TypeScript" },
	{ id: "e5c74496-8138-4771-be31-df7a173477f4", name: "JavaScript" },
	{ id: "5a179719-8916-42c1-9edc-eec57148d7f5", name: "HTML" },
	{ id: "8601b2ce-abaa-4044-871e-53ab586aee36", name: "CSS" },
	{ id: "d2678d41-31f6-43d9-8864-5fe83c29957a", name: "SQL" },
];


async function seed() {
	await AppDataSource.initialize();

	const teacherRepo = AppDataSource.getRepository(TeacherEntity);
	const groupRepo = AppDataSource.getRepository(GroupEntity);
	const studentRepo = AppDataSource.getRepository(StudentEntity);
	const specRepo = AppDataSource.getRepository(Specification);

	console.log("⏳ Seeding specifications...");
	const specEntities = await specRepo.save(SPECS);

	console.log("⏳ Creating teachers...");
	const teachers: TeacherEntity[] = [];

	for (let i = 0; i < 100; i++) {
		const t = teacherRepo.create({
			name: faker.person.fullName(),
			username: faker.internet.username().toLowerCase() + i,
			password: faker.internet.password(),
			avatarUrl: '',
			specifications: faker.helpers.arrayElements(specEntities, faker.number.int({ min: 1, max: 5 }))
		});
		teachers.push(t);
	}

	await teacherRepo.save(teachers);

	console.log("⏳ Creating groups...");
	const groups: GroupEntity[] = [];

	for (let i = 0; i < 100; i++) {
		const teacher = faker.helpers.arrayElement(teachers);

		const g = groupRepo.create({
			name: `Group-${i + 1}`,
			startTime: "09:00",
			endTime: "11:00",
			durationInMonths: faker.number.int({ min: 6, max: 12 }),
			teacherId: teacher.id
		});

		groups.push(g);
	}

	await groupRepo.save(groups);

	console.log("⏳ Creating students...");
	const students: StudentEntity[] = [];

	for (const group of groups) {
		const count = faker.number.int({ min: 10, max: 15 });

		for (let i = 0; i < count; i++) {
			const s = studentRepo.create({
				name: faker.person.fullName(),
				email: faker.internet.email().toLowerCase() + faker.number.int(9999),
				password: faker.internet.password(),
				groupId: group.id,
				avatarUrl: '',
			});

			students.push(s);
		}
	}

	await studentRepo.save(students);

	console.log("✅ Seeding completed!");

	process.exit(0);
}

seed().catch((err) => console.error(err));
