import mongoose from 'mongoose';
import { User } from './models/User.js';
import { Question } from './models/Question.js';
import { Test } from './models/Test.js';
import { Submission } from './models/Submission.js';
import dotenv from 'dotenv';

dotenv.config();

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Question.deleteMany({});
    await Test.deleteMany({});
    await Submission.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create Users
    const teacher1 = await User.create({
      name: 'Dr. Sarah Johnson',
      email: 'teacher@test.com',
      password: 'teacher123',
      role: 'teacher'
    });

    const student1 = await User.create({
      name: 'John Smith',
      email: 'student1@test.com',
      password: 'student123',
      role: 'student'
    });

    const student2 = await User.create({
      name: 'Emily Davis',
      email: 'student2@test.com',
      password: 'student123',
      role: 'student'
    });

    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@test.com',
      password: 'admin123',
      role: 'admin'
    });

    console.log('👥 Created users');

    // Create Questions for Mathematics
    const mathQuestions = await Question.insertMany([
      {
        teacher: teacher1._id,
        type: 'mcq',
        subject: 'Mathematics',
        chapter: 'Algebra',
        difficulty: 'easy',
        title: 'What is the value of x in the equation 2x + 5 = 13?',
        options: [
          { label: 'A', value: '3' },
          { label: 'B', value: '4' },
          { label: 'C', value: '5' },
          { label: 'D', value: '6' }
        ],
        correctAnswer: '4',
        solution: 'Subtract 5 from both sides: 2x = 8, then divide by 2: x = 4',
        tags: ['algebra', 'linear equations']
      },
      {
        teacher: teacher1._id,
        type: 'mcq',
        subject: 'Mathematics',
        chapter: 'Geometry',
        difficulty: 'medium',
        title: 'What is the area of a circle with radius 7 cm? (Use π = 22/7)',
        options: [
          { label: 'A', value: '154 sq cm' },
          { label: 'B', value: '144 sq cm' },
          { label: 'C', value: '164 sq cm' },
          { label: 'D', value: '174 sq cm' }
        ],
        correctAnswer: '154 sq cm',
        solution: 'Area = πr² = (22/7) × 7² = (22/7) × 49 = 154 sq cm',
        tags: ['geometry', 'circles']
      },
      {
        teacher: teacher1._id,
        type: 'mcq',
        subject: 'Mathematics',
        chapter: 'Trigonometry',
        difficulty: 'hard',
        title: 'What is the value of sin²θ + cos²θ?',
        options: [
          { label: 'A', value: '0' },
          { label: 'B', value: '1' },
          { label: 'C', value: '2' },
          { label: 'D', value: 'θ' }
        ],
        correctAnswer: '1',
        solution: 'This is a fundamental trigonometric identity: sin²θ + cos²θ = 1',
        tags: ['trigonometry', 'identities']
      }
    ]);

    // Create Questions for Science
    const scienceQuestions = await Question.insertMany([
      {
        teacher: teacher1._id,
        type: 'mcq',
        subject: 'Science',
        chapter: 'Physics',
        difficulty: 'easy',
        title: 'What is the SI unit of force?',
        options: [
          { label: 'A', value: 'Joule' },
          { label: 'B', value: 'Newton' },
          { label: 'C', value: 'Watt' },
          { label: 'D', value: 'Pascal' }
        ],
        correctAnswer: 'Newton',
        solution: 'The SI unit of force is Newton (N), named after Sir Isaac Newton.',
        tags: ['physics', 'units']
      },
      {
        teacher: teacher1._id,
        type: 'mcq',
        subject: 'Science',
        chapter: 'Chemistry',
        difficulty: 'medium',
        title: 'What is the chemical symbol for Gold?',
        options: [
          { label: 'A', value: 'Go' },
          { label: 'B', value: 'Gd' },
          { label: 'C', value: 'Au' },
          { label: 'D', value: 'Ag' }
        ],
        correctAnswer: 'Au',
        solution: 'Gold has the chemical symbol Au, derived from its Latin name "Aurum".',
        tags: ['chemistry', 'elements']
      },
      {
        teacher: teacher1._id,
        type: 'subjective',
        subject: 'Science',
        chapter: 'Biology',
        difficulty: 'medium',
        title: 'Explain the process of photosynthesis in plants.',
        description: 'Write a brief explanation (3-4 sentences) about how plants convert light energy into chemical energy.',
        correctAnswer: 'Photosynthesis is the process by which plants use sunlight, water, and carbon dioxide to produce oxygen and energy in the form of glucose. It occurs in the chloroplasts of plant cells, specifically in the chlorophyll. The process involves light-dependent and light-independent reactions.',
        tags: ['biology', 'photosynthesis']
      }
    ]);

    // Create Questions for English
    const englishQuestions = await Question.insertMany([
      {
        teacher: teacher1._id,
        type: 'mcq',
        subject: 'English',
        chapter: 'Grammar',
        difficulty: 'easy',
        title: 'Which of the following is a noun?',
        options: [
          { label: 'A', value: 'Run' },
          { label: 'B', value: 'Quickly' },
          { label: 'C', value: 'Beautiful' },
          { label: 'D', value: 'Happiness' }
        ],
        correctAnswer: 'Happiness',
        solution: 'Happiness is a noun. Run is a verb, quickly is an adverb, and beautiful is an adjective.',
        tags: ['grammar', 'parts of speech']
      },
      {
        teacher: teacher1._id,
        type: 'subjective',
        subject: 'English',
        chapter: 'Literature',
        difficulty: 'hard',
        title: 'What is the main theme of Shakespeare\'s "Romeo and Juliet"?',
        description: 'Discuss the central theme in 4-5 sentences.',
        correctAnswer: 'The main theme is the destructive nature of hatred and the power of love. The play explores how family feuds and societal conflicts can lead to tragedy. It also examines young love, fate versus free will, and the consequences of impulsive actions.',
        tags: ['literature', 'shakespeare']
      }
    ]);

    console.log('📝 Created questions');

    // Create Tests
    const mathTest = await Test.create({
      teacher: teacher1._id,
      title: 'Mathematics Mid-Term Exam',
      description: 'Comprehensive test covering Algebra, Geometry, and Trigonometry',
      subject: 'Mathematics',
      totalMarks: 30,
      timeLimitMinutes: 45,
      negativeMarking: 0.25,
      questions: [
        { question: mathQuestions[0]._id, marks: 10 },
        { question: mathQuestions[1]._id, marks: 10 },
        { question: mathQuestions[2]._id, marks: 10 }
      ],
      assignedToStudents: [student1._id, student2._id],
      isPublished: true,
      scheduledAt: new Date(),
      closesAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days from now
    });

    const scienceTest = await Test.create({
      teacher: teacher1._id,
      title: 'Science Quiz - Physics & Chemistry',
      description: 'Quick quiz on basic concepts',
      subject: 'Science',
      totalMarks: 20,
      timeLimitMinutes: 30,
      negativeMarking: 0,
      questions: [
        { question: scienceQuestions[0]._id, marks: 5 },
        { question: scienceQuestions[1]._id, marks: 5 },
        { question: scienceQuestions[2]._id, marks: 10 }
      ],
      assignedToStudents: [student1._id, student2._id],
      isPublished: true,
      scheduledAt: new Date(),
      closesAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000) // 3 days from now
    });

    const englishTest = await Test.create({
      teacher: teacher1._id,
      title: 'English Grammar & Literature Test',
      description: 'Assessment on grammar fundamentals and Shakespeare',
      subject: 'English',
      totalMarks: 15,
      timeLimitMinutes: 40,
      negativeMarking: 0,
      questions: [
        { question: englishQuestions[0]._id, marks: 5 },
        { question: englishQuestions[1]._id, marks: 10 }
      ],
      assignedToStudents: [student1._id],
      isPublished: true,
      scheduledAt: new Date(),
      closesAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000) // 5 days from now
    });

    console.log('📋 Created tests');

    console.log('\n✅ Database seeded successfully!\n');
    console.log('=== TEST LOGIN CREDENTIALS ===\n');
    console.log('👨‍🏫 TEACHER LOGIN:');
    console.log('   Email: teacher@test.com');
    console.log('   Password: teacher123\n');
    console.log('👨‍🎓 STUDENT 1 LOGIN:');
    console.log('   Email: student1@test.com');
    console.log('   Password: student123\n');
    console.log('👨‍🎓 STUDENT 2 LOGIN:');
    console.log('   Email: student2@test.com');
    console.log('   Password: student123\n');
    console.log('👑 ADMIN LOGIN:');
    console.log('   Email: admin@test.com');
    console.log('   Password: admin123\n');
    console.log('==============================\n');
    console.log('📊 Summary:');
    console.log(`   - ${await User.countDocuments()} users created`);
    console.log(`   - ${await Question.countDocuments()} questions created`);
    console.log(`   - ${await Test.countDocuments()} tests created\n`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
