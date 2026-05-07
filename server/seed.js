const mongoose = require('mongoose');
const dotenv = require('dotenv');
const NGO = require('./models/NGO');
const User = require('./models/User');

dotenv.config();

const sampleNGOs = [
  {
    name: "Goonj",
    registrationNumber: "GOONJ/1999/001",
    yearEstablished: 1999,
    address: "J-93, Sarita Vihar, New Delhi",
    city: "Delhi",
    state: "Delhi",
    contact: "+91 11 26972087",
    email: "mail@goonj.org",
    password: "password123",
    description: "Goonj turns urban discard into a tool for rural development. They focus on clothing as a basic requirement and use it to bridge the gap between urban surplus and rural poverty.",
    acceptedTypes: ["Clothes", "Books", "Electronics", "Furniture"],
    status: "approved",
    emoji: "👕",
    color: "#E1F5EE"
  },
  {
    name: "Smile Foundation",
    registrationNumber: "SF/2002/882",
    yearEstablished: 2002,
    address: "161 B/4, Gulmohar House, Yusuf Sarai Community Centre",
    city: "Mumbai",
    state: "Maharashtra",
    contact: "+91 22 4135456",
    email: "info@smilefoundationindia.org",
    password: "password123",
    description: "Smile Foundation works for the education and healthcare of underprivileged children and women. They have projects across 25 states in India.",
    acceptedTypes: ["Books", "Food", "Medicine"],
    status: "approved",
    emoji: "😊",
    color: "#FAEEDA"
  },
  {
    name: "Akshaya Patra Foundation",
    registrationNumber: "APF/2000/101",
    yearEstablished: 2000,
    address: "HK Hill, 1st Cross Rd, Rajajinagar",
    city: "Bangalore",
    state: "Karnataka",
    contact: "+91 80 30143400",
    email: "infodesk@akshayapatra.org",
    password: "password123",
    description: "The world's largest NGO-run mid-day meal program, serving wholesome food to over 1.8 million children every school day across India.",
    acceptedTypes: ["Food"],
    status: "approved",
    emoji: "🍱",
    color: "#EAF3DE"
  },
  {
    name: "GiveIndia",
    registrationNumber: "GI/2000/005",
    yearEstablished: 2000,
    address: "8th Floor, West Wing, Raheja Towers",
    city: "Bangalore",
    state: "Karnataka",
    contact: "+91 80 41103000",
    email: "info@giveindia.org",
    password: "password123",
    description: "GiveIndia is India's largest and most trusted giving platform. It enables individuals and organizations to raise and donate funds conveniently to any cause.",
    acceptedTypes: ["Medicine", "Food", "Clothes"],
    status: "approved",
    emoji: "🤝",
    color: "#E6F1FB"
  },
  {
    name: "HelpAge India",
    registrationNumber: "HI/1978/012",
    yearEstablished: 1978,
    address: "C-14, Qutab Institutional Area",
    city: "Delhi",
    state: "Delhi",
    contact: "+91 11 41688955",
    email: "headoffice@helpageindia.org",
    password: "password123",
    description: "HelpAge India focuses on the concerns of elders to help them live young, dignified and healthy lives. They provide medical care, livelihood support, and disaster relief.",
    acceptedTypes: ["Medicine", "Clothes", "Furniture"],
    status: "approved",
    emoji: "👴",
    color: "#FBEAF0"
  },
  {
    name: "Childline India Foundation",
    registrationNumber: "CIF/1996/441",
    yearEstablished: 1996,
    address: "Nana Chowk, Grant Road",
    city: "Mumbai",
    state: "Maharashtra",
    contact: "1098",
    email: "contact@childlineindia.org.in",
    password: "password123",
    description: "Childline 1098 is India's first 24-hour, free, emergency phone service for children in need of aid and assistance. They work to protect children from abuse and distress.",
    acceptedTypes: ["Books", "Clothes", "Electronics"],
    status: "approved",
    emoji: "📞",
    color: "#F1EFE8"
  },
  {
    name: "Goonj Kolkata",
    registrationNumber: "GOONJ/K/2005",
    yearEstablished: 2005,
    address: "Plot No. 4, Block-B, Sector-V, Salt Lake",
    city: "Kolkata",
    state: "West Bengal",
    contact: "+91 33 24884455",
    email: "kolkata@goonj.org",
    password: "password123",
    description: "Regional office of Goonj focusing on disaster relief and rural development in Eastern India through resource mobilization.",
    acceptedTypes: ["Clothes", "Food", "Books"],
    status: "approved",
    emoji: "👕",
    color: "#E1F5EE"
  },
  {
    name: "Nanhi Kali",
    registrationNumber: "NK/1996/002",
    yearEstablished: 1996,
    address: "Cecil Court, Near Regal Cinema",
    city: "Mumbai",
    state: "Maharashtra",
    contact: "+91 22 22895500",
    email: "support@nanhikali.org",
    password: "password123",
    description: "Project Nanhi Kali provides primary education to underprivileged girl children in India, aiming to empower them through learning.",
    acceptedTypes: ["Books", "Electronics"],
    status: "approved",
    emoji: "📚",
    color: "#FAEEDA"
  },
  {
    name: "Care India",
    registrationNumber: "CI/1950/001",
    yearEstablished: 1950,
    address: "E-46/12, Okhla Phase II",
    city: "Delhi",
    state: "Delhi",
    contact: "+91 11 41688900",
    email: "contactus@careindia.org",
    password: "password123",
    description: "Care India works for the empowerment of women and girls from marginalized communities to help them overcome poverty and social injustice.",
    acceptedTypes: ["Medicine", "Food", "Clothes"],
    status: "approved",
    emoji: "🏠",
    color: "#EAF3DE"
  },
  {
    name: "CRY - Child Rights and You",
    registrationNumber: "CRY/1979/001",
    yearEstablished: 1979,
    address: "189 A, Anand Estate, Sane Guruji Marg",
    city: "Mumbai",
    state: "Maharashtra",
    contact: "+91 22 23096472",
    email: "cryinfo@crymail.org",
    password: "password123",
    description: "CRY is an Indian NGO that works towards restoring basic rights to children, including education, healthcare, and protection from exploitation.",
    acceptedTypes: ["Books", "Clothes", "Electronics"],
    status: "approved",
    emoji: "🧸",
    color: "#E6F1FB"
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB for seeding...");

    // Seed Admin
    const adminExists = await User.findOne({ email: 'admin@demo.com' });
    if (!adminExists) {
      await User.create({
        firstName: 'System',
        lastName: 'Admin',
        email: 'admin@demo.com',
        password: 'admin123',
        role: 'admin',
        city: 'Delhi',
        state: 'Delhi'
      });
      console.log("Seeded Admin User: admin@demo.com / admin123");
    }

    // Seed NGOs
    for (const ngo of sampleNGOs) {
      const exists = await NGO.findOne({ email: ngo.email });
      if (!exists) {
        await NGO.create(ngo);
        console.log(`Seeded NGO: ${ngo.name}`);
      }
    }

    console.log("Seeding completed successfully!");
    process.exit();
  } catch (err) {
    console.error("Seeding error:", err);
    process.exit(1);
  }
};

seedDB();
