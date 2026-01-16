import { PrismaClient, SkillType, LevelType, TaskType, ExerciseStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

// Sample IELTS Task 1 Exercise
const ieltsTask1Exercise = {
  title: "The pie chart below shows the sources of household electricity consumption in 2023",
  skill: SkillType.IELTS,
  level: LevelType.BEGINNER,
  taskType: TaskType.TASK1,
  questionEn: "The pie chart below shows the sources of household electricity consumption in 2023. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  creditsCostPerSentence: 1,
  basePointsPerSentence: 5,
  status: ExerciseStatus.PUBLISHED,
  sentences: [
    {
      order: 1,
      viText: "Biểu đồ hình tròn minh họa cách sử dụng điện trong các hộ gia đình vào năm 2023.",
      referenceEn: "The pie chart illustrates household electricity usage in 2023."
    },
    {
      order: 2,
      viText: "Nó cho thấy tỷ lệ phần trăm tiêu thụ cho năm danh mục khác nhau.",
      referenceEn: "It shows the percentage of consumption for five different categories."
    },
    {
      order: 3,
      viText: "Tổng thể, sưởi ấm sử dụng lượng điện lớn nhất, tiếp theo là chiếu sáng và các thiết bị gia dụng.",
      referenceEn: "Overall, heating uses the largest amount of electricity, followed by lighting and household appliances."
    },
    {
      order: 4,
      viText: "Điện tử và các mục đích khác chiếm phần nhỏ hơn.",
      referenceEn: "Electronics and other purposes account for smaller shares."
    },
    {
      order: 5,
      viText: "Phần lớn nhất của điện, 30%, được chi cho sưởi ấm.",
      referenceEn: "The biggest portion of electricity, 30%, is spent on heating."
    },
    {
      order: 6,
      viText: "Chiếu sáng là danh mục lớn thứ hai, chiếm 25% tổng lượng sử dụng.",
      referenceEn: "Lighting is the second largest category, making up 25% of total use."
    },
    {
      order: 7,
      viText: "Các thiết bị gia dụng, như tủ lạnh và máy giặt, chiếm 20% tiêu thụ điện.",
      referenceEn: "Household appliances, such as refrigerators and washing machines, take up 20% of electricity consumption."
    },
    {
      order: 8,
      viText: "Thiết bị điện tử, bao gồm máy tính và TV, sử dụng 15% điện.",
      referenceEn: "Electronics, including computers and TVs, use 15% of electricity."
    },
    {
      order: 9,
      viText: "Phần nhỏ nhất thuộc về các mục đích khác, chiếm 10%.",
      referenceEn: "The smallest share belongs to other purposes, accounting for 10%."
    },
    {
      order: 10,
      viText: "Tóm lại, sưởi ấm và chiếu sáng cùng chiếm hơn một nửa lượng điện tiêu thụ trong hộ gia đình, cho thấy đây là những lĩnh vực chính mà điện được sử dụng trong nhà.",
      referenceEn: "In summary, heating and lighting together make up more than half of household electricity consumption, showing that these are the main areas where electricity is used in homes."
    },
    {
      order: 11,
      viText: "Ngược lại, thiết bị điện tử và các mục đích khác đóng góp ít hơn vào tổng lượng tiêu thụ.",
      referenceEn: "In contrast, electronics and other purposes contribute less to total consumption."
    }
  ],
  dictionary: [
    { term: "electricity", pos: "Word", meaningVi: "Điện năng.", exampleEn: "The town relies on electricity for power." },
    { term: "households", pos: "Word", meaningVi: "Hộ gia đình", exampleEn: "Households are crucial for understanding consumer behavior." },
    { term: "consumption", pos: "Word", meaningVi: "Sự tiêu thụ, sử dụng hàng hóa, dịch vụ.", exampleEn: "The increase in consumption of fast food is alarming." },
    { term: "heating", pos: "Word", meaningVi: "sự đốt nóng, sự làm nóng", exampleEn: "The heating in this house is very efficient." },
    { term: "lighting", pos: "Word", meaningVi: "Ánh sáng, chiếu sáng", exampleEn: "Good lighting is essential for reading." },
    { term: "appliances", pos: "Word", meaningVi: "thiết bị điện", exampleEn: "We bought several new appliances for our kitchen." },
    { term: "electronics", pos: "Word", meaningVi: "Thiết bị và công nghệ liên quan đến mạch điện.", exampleEn: "Electronics have transformed communication." },
    { term: "refrigerators", pos: "Word", meaningVi: "tủ lạnh", exampleEn: "The refrigerators in the supermarket keep the food fresh." },
    { term: "washing machines", pos: "Noun phrase", meaningVi: "máy giặt", exampleEn: "I bought a new washing machine to make laundry easier." },
    { term: "pie chart", pos: "Noun phrase", meaningVi: "Biểu đồ hình tròn thể hiện tỷ lệ phần trăm", exampleEn: "The survey results were displayed using a pie chart." },
    { term: "percentage", pos: "Word", meaningVi: "phần trăm", exampleEn: "The percentage of students passing the exam was impressive." },
    { term: "category", pos: "Word", meaningVi: "thể loại, loại", exampleEn: "This book belongs to the category of science fiction." },
    { term: "make up", pos: "Phrasal verb", meaningVi: "chiếm (tỷ lệ)", exampleEn: "Women make up 40% of the workforce." },
    { term: "take up", pos: "Phrasal verb", meaningVi: "chiếm không gian hoặc thời gian", exampleEn: "This furniture takes up too much space." },
    { term: "in summary", pos: "Adverbial phrase", meaningVi: "tóm lại, tổng kết", exampleEn: "In summary, the project was successful despite several challenges." },
    { term: "in contrast", pos: "Adverbial phrase", meaningVi: "trái ngược", exampleEn: "The weather is very warm today; in contrast, it was freezing yesterday." },
    { term: "more than half", pos: "Adverbial phrase", meaningVi: "hơn một nửa", exampleEn: "More than half of the students passed the exam." },
    { term: "total consumption", pos: "Noun phrase", meaningVi: "tổng lượng tiêu thụ", exampleEn: "The government is analyzing the total consumption of electricity nationwide." }
  ]
};

// Sample Paragraph Exercise
const paragraphExercise = {
  title: "The Joy of Celebrating New Year's Eve",
  skill: SkillType.PARAGRAPH,
  level: LevelType.BEGINNER,
  taskType: TaskType.DIARY,
  questionEn: null,
  creditsCostPerSentence: 1,
  basePointsPerSentence: 5,
  status: ExerciseStatus.PUBLISHED,
  sentences: [
    {
      order: 1,
      viText: "Đêm giao thừa là một ngày lễ đặc biệt đối với nhiều người.",
      referenceEn: "New Year's Eve is a special holiday for many people."
    },
    {
      order: 2,
      viText: "Nó đánh dấu sự kết thúc của một năm và bắt đầu một năm mới.",
      referenceEn: "It marks the end of one year and the beginning of a new one."
    },
    {
      order: 3,
      viText: "Nhiều người thích ngày lễ này vì nhiều lý do.",
      referenceEn: "Many people enjoy this holiday for various reasons."
    },
    {
      order: 4,
      viText: "Đầu tiên, đây là thời gian để suy ngẫm.",
      referenceEn: "First, it is a time for reflection."
    },
    {
      order: 5,
      viText: "Mọi người nghĩ về năm cũ của mình.",
      referenceEn: "People think about their past year."
    },
    {
      order: 6,
      viText: "Họ cân nhắc những thành tựu và thử thách của mình.",
      referenceEn: "They consider their achievements and challenges."
    },
    {
      order: 7,
      viText: "Sau đó, họ đặt ra mục tiêu cho năm mới.",
      referenceEn: "Then, they set goals for the new year."
    },
    {
      order: 8,
      viText: "Thực hành này khuyến khích sự phát triển cá nhân.",
      referenceEn: "This practice encourages personal growth."
    },
    {
      order: 9,
      viText: "Thứ hai, lễ kỷ niệm thường bao gồm gia đình và bạn bè.",
      referenceEn: "Second, celebrations often include family and friends."
    },
    {
      order: 10,
      viText: "Mọi người tụ tập để chia sẻ đồ ăn và đồ uống.",
      referenceEn: "People gather to share food and drinks."
    },
    {
      order: 11,
      viText: "Họ thích trò chơi, âm nhạc và pháo hoa.",
      referenceEn: "They enjoy games, music, and fireworks."
    },
    {
      order: 12,
      viText: "Những hoạt động như vậy tạo ra bầu không khí vui tươi.",
      referenceEn: "Such activities create a joyful atmosphere."
    },
    {
      order: 13,
      viText: "Ngày lễ này cũng đặt ra những câu hỏi quan trọng.",
      referenceEn: "This holiday also raises important questions."
    },
    {
      order: 14,
      viText: "Tại sao chúng ta lại ăn mừng những thay đổi theo thời gian?",
      referenceEn: "Why do we celebrate changes in time?"
    },
    {
      order: 15,
      viText: "Những lễ kỷ niệm này định hình cuộc sống của chúng ta như thế nào?",
      referenceEn: "How do these celebrations shape our lives?"
    },
    {
      order: 16,
      viText: "Những câu hỏi này gợi lên những suy nghĩ sâu sắc hơn.",
      referenceEn: "These questions inspire deeper thoughts."
    },
    {
      order: 17,
      viText: "Đêm giao thừa tạo ra những kỷ niệm kéo dài suốt đời.",
      referenceEn: "New Year's Eve creates memories that last a lifetime."
    },
    {
      order: 18,
      viText: "Sự kết hợp của niềm vui, hy vọng và sự suy ngẫm làm cho nó trở nên độc đáo.",
      referenceEn: "The combination of joy, hope, and reflection makes it unique."
    },
    {
      order: 19,
      viText: "Do đó, nhiều người trân trọng ngày lễ này.",
      referenceEn: "Therefore, many people cherish this holiday."
    }
  ],
  dictionary: [
    { term: "New Year's Eve", pos: "Noun phrase", meaningVi: "Đêm giao thừa", exampleEn: "We always have a party on New Year's Eve." },
    { term: "holiday", pos: "Word", meaningVi: "ngày lễ, kỳ nghỉ", exampleEn: "Christmas is my favorite holiday." },
    { term: "celebration", pos: "Word", meaningVi: "lễ kỷ niệm, buổi ăn mừng", exampleEn: "The celebration lasted all night." },
    { term: "reflection", pos: "Word", meaningVi: "sự suy ngẫm, phản chiếu", exampleEn: "I spent some time in quiet reflection." },
    { term: "achievements", pos: "Word", meaningVi: "thành tựu, thành tích", exampleEn: "Her achievements in science are remarkable." },
    { term: "challenges", pos: "Word", meaningVi: "thử thách, thách thức", exampleEn: "Life is full of challenges." },
    { term: "goals", pos: "Word", meaningVi: "mục tiêu", exampleEn: "Setting clear goals is important for success." },
    { term: "personal growth", pos: "Noun phrase", meaningVi: "sự phát triển cá nhân", exampleEn: "Reading books contributes to personal growth." },
    { term: "fireworks", pos: "Word", meaningVi: "pháo hoa", exampleEn: "The fireworks lit up the night sky." },
    { term: "atmosphere", pos: "Word", meaningVi: "bầu không khí", exampleEn: "The restaurant has a romantic atmosphere." },
    { term: "cherish", pos: "Word", meaningVi: "trân trọng, nâng niu", exampleEn: "I cherish every moment with my family." },
    { term: "mark the end", pos: "Verb phrase", meaningVi: "đánh dấu sự kết thúc", exampleEn: "The ceremony will mark the end of the school year." },
    { term: "set goals", pos: "Verb phrase", meaningVi: "đặt ra mục tiêu", exampleEn: "It's important to set goals for your career." }
  ]
};

// Additional IELTS exercises
const additionalExercises = [
  {
    title: "The mixed chart below shows the number of cars sold and the average price of cars",
    skill: SkillType.IELTS,
    level: LevelType.BEGINNER,
    taskType: TaskType.TASK1,
    questionEn: "The mixed chart below shows the number of cars sold and the average price of cars in Country X over the period from 2010 to 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    creditsCostPerSentence: 1,
    basePointsPerSentence: 5,
    status: ExerciseStatus.PUBLISHED,
    sentences: [
      { order: 1, viText: "Biểu đồ hỗn hợp minh họa số lượng xe ô tô bán ra và giá trung bình của xe ô tô tại Quốc gia X trong khoảng thời gian từ 2010 đến 2020.", referenceEn: "The mixed chart illustrates the number of cars sold and the average price of cars in Country X from 2010 to 2020." },
      { order: 2, viText: "Nhìn chung, cả số lượng bán và giá trung bình đều tăng trong giai đoạn này.", referenceEn: "Overall, both the sales volume and average price increased during this period." },
      { order: 3, viText: "Năm 2010, khoảng 500.000 xe đã được bán với giá trung bình 15.000 đô la.", referenceEn: "In 2010, about 500,000 cars were sold at an average price of $15,000." },
      { order: 4, viText: "Đến năm 2020, con số này đã tăng lên 800.000 xe với giá trung bình 25.000 đô la.", referenceEn: "By 2020, this figure had risen to 800,000 cars at an average price of $25,000." }
    ],
    dictionary: [
      { term: "mixed chart", pos: "Noun phrase", meaningVi: "biểu đồ hỗn hợp", exampleEn: "A mixed chart can show multiple types of data." },
      { term: "sales volume", pos: "Noun phrase", meaningVi: "khối lượng bán hàng", exampleEn: "The sales volume increased by 20% this quarter." },
      { term: "average price", pos: "Noun phrase", meaningVi: "giá trung bình", exampleEn: "The average price of houses has gone up." }
    ]
  },
  {
    title: "The line graph below shows the average daily temperature in City A",
    skill: SkillType.IELTS,
    level: LevelType.BEGINNER,
    taskType: TaskType.TASK1,
    questionEn: "The line graph below shows the average daily temperature in City A over a six-year period from 2015 to 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    creditsCostPerSentence: 1,
    basePointsPerSentence: 5,
    status: ExerciseStatus.PUBLISHED,
    sentences: [
      { order: 1, viText: "Biểu đồ đường minh họa sự thay đổi nhiệt độ trung bình hàng ngày tại Thành phố A trong suốt giai đoạn sáu năm từ 2015 đến 2020.", referenceEn: "The line graph illustrates the changes in average daily temperature in City A over a six-year period from 2015 to 2020." },
      { order: 2, viText: "Nhìn chung, nhiệt độ có xu hướng tăng nhẹ trong giai đoạn này.", referenceEn: "Overall, the temperature showed a slight upward trend during this period." },
      { order: 3, viText: "Năm 2015, nhiệt độ trung bình là 22 độ C.", referenceEn: "In 2015, the average temperature was 22 degrees Celsius." },
      { order: 4, viText: "Đến năm 2020, nhiệt độ đã tăng lên 24 độ C.", referenceEn: "By 2020, the temperature had increased to 24 degrees Celsius." }
    ],
    dictionary: [
      { term: "line graph", pos: "Noun phrase", meaningVi: "biểu đồ đường", exampleEn: "A line graph is useful for showing trends over time." },
      { term: "temperature", pos: "Word", meaningVi: "nhiệt độ", exampleEn: "The temperature dropped significantly last night." },
      { term: "upward trend", pos: "Noun phrase", meaningVi: "xu hướng tăng", exampleEn: "The stock market shows an upward trend." }
    ]
  },
  {
    title: "The bar chart below shows the number of students learning five different foreign languages",
    skill: SkillType.IELTS,
    level: LevelType.BEGINNER,
    taskType: TaskType.TASK1,
    questionEn: "The bar chart below shows the number of students learning five different foreign languages at a school in 2023. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    creditsCostPerSentence: 1,
    basePointsPerSentence: 5,
    status: ExerciseStatus.PUBLISHED,
    sentences: [
      { order: 1, viText: "Biểu đồ cột minh họa số lượng học sinh học năm ngôn ngữ nước ngoài khác nhau tại một trường trong năm 2023.", referenceEn: "The bar chart illustrates the number of students learning five different foreign languages at a school in 2023." },
      { order: 2, viText: "Tiếng Anh là ngôn ngữ phổ biến nhất với 500 học sinh.", referenceEn: "English was the most popular language with 500 students." },
      { order: 3, viText: "Tiếng Pháp và tiếng Tây Ban Nha có số lượng học sinh tương đương, lần lượt là 300 và 280 học sinh.", referenceEn: "French and Spanish had similar numbers of students, with 300 and 280 students respectively." },
      { order: 4, viText: "Tiếng Đức và tiếng Trung ít phổ biến hơn, với lần lượt 150 và 100 học sinh.", referenceEn: "German and Chinese were less popular, with 150 and 100 students respectively." }
    ],
    dictionary: [
      { term: "bar chart", pos: "Noun phrase", meaningVi: "biểu đồ cột", exampleEn: "A bar chart is effective for comparing quantities." },
      { term: "foreign languages", pos: "Noun phrase", meaningVi: "ngôn ngữ nước ngoài", exampleEn: "Learning foreign languages opens many doors." },
      { term: "respectively", pos: "Adverb", meaningVi: "lần lượt, tương ứng", exampleEn: "The first and second prizes were $100 and $50 respectively." }
    ]
  }
];

// Achievements to seed
const achievements = [
  { code: "FIRST_SENTENCE", title: "First Steps", descriptionEn: "Complete your first sentence", descriptionVi: "Hoàn thành câu đầu tiên", requirement: 1 },
  { code: "TEN_SENTENCES", title: "Getting Started", descriptionEn: "Complete 10 sentences", descriptionVi: "Hoàn thành 10 câu", requirement: 10 },
  { code: "FIFTY_SENTENCES", title: "Dedicated Learner", descriptionEn: "Complete 50 sentences", descriptionVi: "Hoàn thành 50 câu", requirement: 50 },
  { code: "HUNDRED_SENTENCES", title: "Writing Master", descriptionEn: "Complete 100 sentences", descriptionVi: "Hoàn thành 100 câu", requirement: 100 },
  { code: "STREAK_3", title: "3 Day Streak", descriptionEn: "Maintain a 3-day streak", descriptionVi: "Duy trì streak 3 ngày", requirement: 3 },
  { code: "STREAK_7", title: "Week Warrior", descriptionEn: "Maintain a 7-day streak", descriptionVi: "Duy trì streak 7 ngày", requirement: 7 },
  { code: "STREAK_14", title: "Two Week Champion", descriptionEn: "Maintain a 14-day streak", descriptionVi: "Duy trì streak 14 ngày", requirement: 14 },
  { code: "STREAK_30", title: "Monthly Master", descriptionEn: "Maintain a 30-day streak", descriptionVi: "Duy trì streak 30 ngày", requirement: 30 },
  { code: "PERFECT_SCORE", title: "Perfect!", descriptionEn: "Get 100% accuracy on a sentence", descriptionVi: "Đạt độ chính xác 100%", requirement: 1 },
  { code: "HIGH_ACCURACY_10", title: "Accuracy Pro", descriptionEn: "Get 90%+ accuracy 10 times", descriptionVi: "Đạt 90%+ độ chính xác 10 lần", requirement: 10 },
  { code: "VOCAB_50", title: "Word Collector", descriptionEn: "Save 50 vocabulary words", descriptionVi: "Lưu 50 từ vựng", requirement: 50 },
  { code: "VOCAB_100", title: "Vocabulary Master", descriptionEn: "Save 100 vocabulary words", descriptionVi: "Lưu 100 từ vựng", requirement: 100 },
  { code: "BRIGHT_MIND", title: "Bright Mind", descriptionEn: "Complete first exercise", descriptionVi: "Hoàn thành bài tập đầu tiên", requirement: 1 }
];

async function main() {
  console.log('🌱 Starting seed...');

  // Create demo user
  const hashedPassword = await bcrypt.hash('demo123', 10);
  const user = await prisma.user.upsert({
    where: { email: 'demo@writewise.com' },
    update: {},
    create: {
      email: 'demo@writewise.com',
      name: 'Demo User',
      password: hashedPassword,
      credits: 100,
      profile: {
        create: {
          totalPoints: 0,
          totalSentences: 0,
          avgAccuracy: 0
        }
      },
      streak: {
        create: {
          currentStreak: 1,
          longestStreak: 1,
          lastActiveDate: new Date()
        }
      }
    }
  });
  console.log('✅ Created demo user:', user.email);

  // Seed achievements
  for (const achievement of achievements) {
    await prisma.achievement.upsert({
      where: { code: achievement.code },
      update: achievement,
      create: achievement
    });
  }
  console.log('✅ Seeded achievements');

  // Create main IELTS exercise
  const exercise1 = await prisma.exercise.create({
    data: {
      title: ieltsTask1Exercise.title,
      skill: ieltsTask1Exercise.skill,
      level: ieltsTask1Exercise.level,
      taskType: ieltsTask1Exercise.taskType,
      questionEn: ieltsTask1Exercise.questionEn,
      creditsCostPerSentence: ieltsTask1Exercise.creditsCostPerSentence,
      basePointsPerSentence: ieltsTask1Exercise.basePointsPerSentence,
      status: ieltsTask1Exercise.status,
      sentences: {
        create: ieltsTask1Exercise.sentences
      },
      dictionaryEntries: {
        create: ieltsTask1Exercise.dictionary
      }
    }
  });
  console.log('✅ Created IELTS Task 1 exercise:', exercise1.title);

  // Create paragraph exercise
  const exercise2 = await prisma.exercise.create({
    data: {
      title: paragraphExercise.title,
      skill: paragraphExercise.skill,
      level: paragraphExercise.level,
      taskType: paragraphExercise.taskType,
      questionEn: paragraphExercise.questionEn,
      creditsCostPerSentence: paragraphExercise.creditsCostPerSentence,
      basePointsPerSentence: paragraphExercise.basePointsPerSentence,
      status: paragraphExercise.status,
      sentences: {
        create: paragraphExercise.sentences
      },
      dictionaryEntries: {
        create: paragraphExercise.dictionary
      }
    }
  });
  console.log('✅ Created Paragraph exercise:', exercise2.title);

  // Create additional exercises
  for (const ex of additionalExercises) {
    const created = await prisma.exercise.create({
      data: {
        title: ex.title,
        skill: ex.skill,
        level: ex.level,
        taskType: ex.taskType,
        questionEn: ex.questionEn,
        creditsCostPerSentence: ex.creditsCostPerSentence,
        basePointsPerSentence: ex.basePointsPerSentence,
        status: ex.status,
        sentences: {
          create: ex.sentences
        },
        dictionaryEntries: {
          create: ex.dictionary
        }
      }
    });
    console.log('✅ Created exercise:', created.title);
  }

  console.log('🎉 Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
