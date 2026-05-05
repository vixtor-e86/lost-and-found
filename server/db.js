const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'database.db'));

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password TEXT,
    name TEXT,
    role TEXT,
    initials TEXT
  );

  CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    image TEXT,
    status TEXT,
    category TEXT,
    location TEXT,
    date TEXT,
    description TEXT,
    reportedBy TEXT,
    refNumber TEXT
  );

  CREATE TABLE IF NOT EXISTS claims (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    itemId INTEGER,
    userId INTEGER,
    verificationDetails TEXT,
    status TEXT,
    submittedAt TEXT,
    FOREIGN KEY (itemId) REFERENCES items (id),
    FOREIGN KEY (userId) REFERENCES users (id)
  );
`);

// Seed Users
const insertUser = db.prepare('INSERT OR IGNORE INTO users (username, password, name, role, initials) VALUES (?, ?, ?, ?, ?)');
insertUser.run('admin', 'admin123', 'System Admin', 'admin', 'SA');
insertUser.run('student', 'student123', 'John Doe', 'student', 'JD');

// Seed Items
const insertItem = db.prepare('INSERT OR IGNORE INTO items (id, name, image, status, category, location, date, description, reportedBy, refNumber) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');

const initialItems = [
  {
    id: 1,
    name: "Brown Leather Wallet",
    image: "/images/wallet.jpg",
    status: "Found",
    category: "Accessories",
    location: "Student Center, 2nd Floor",
    date: "2026-03-28",
    description: "This wallet was found near the vending machines on the 2nd floor of the Student Center. It contains no cash but has several card slots.",
    reportedBy: "Anonymous",
    refNumber: "LF-2026-0342",
  },
  {
    id: 2,
    name: "iPhone 13 (Black)",
    image: "/images/phone.jpg",
    status: "Found",
    category: "Electronics",
    location: "Library Reading Room",
    date: "2026-03-27",
    description: "iPhone 13 in black case found on a table in the Library Reading Room. Screen has a small crack on the bottom right corner.",
    reportedBy: "Sarah M.",
    refNumber: "LF-2026-0341",
  },
  {
    id: 3,
    name: "Silver Wristwatch",
    image: "/images/watch.jpg",
    status: "Found",
    category: "Accessories",
    location: "Cafeteria, Table 12",
    date: "2026-03-26",
    description: "Classic silver wristwatch with brown leather strap left behind at Table 12 in the main cafeteria during lunch hours.",
    reportedBy: "Cafeteria Staff",
    refNumber: "LF-2026-0340",
  },
  {
    id: 4,
    name: "Set of Keys with Blue Tag",
    image: "/images/keys.jpg",
    status: "Found",
    category: "Keys",
    location: "Science Building, Room 105",
    date: "2026-03-25",
    description: "Set of three keys on a metal keyring with a blue plastic tag. Found under a desk in Room 105 after the morning lecture.",
    reportedBy: "Prof. Anderson",
    refNumber: "LF-2026-0339",
  },
  {
    id: 5,
    name: "Navy Blue Backpack",
    image: "/images/bag.jpg",
    status: "Lost",
    category: "Accessories",
    location: "Gymnasium Locker Area",
    date: "2026-03-24",
    description: "Navy blue canvas backpack with brown leather straps. Contains textbooks, a laptop, and personal items. Left near locker area after basketball practice.",
    reportedBy: "Mike T.",
    refNumber: "LF-2026-0338",
  },
  {
    id: 6,
    name: "Student ID Card",
    image: "/images/idcard.jpg",
    status: "Found",
    category: "Documents",
    location: "Main Gate Security",
    date: "2026-03-23",
    description: "Student ID card in clear plastic holder with blue CAPUMS lanyard. Turned in at the main security gate.",
    reportedBy: "Security Office",
    refNumber: "LF-2026-0337",
  },
  {
    id: 7,
    name: "MacBook Air 13\"",
    image: "/images/laptop.jpg",
    status: "Claimed",
    category: "Electronics",
    location: "Lecture Hall B",
    date: "2026-03-22",
    description: "Silver MacBook Air with a small university sticker on the lid. Left in Lecture Hall B after the Computer Science seminar.",
    reportedBy: "IT Department",
    refNumber: "LF-2026-0336",
  },
  {
    id: 8,
    name: "Black Prescription Glasses",
    image: "/images/glasses.jpg",
    status: "Found",
    category: "Accessories",
    location: "Library, Study Carrel 8",
    date: "2026-03-21",
    description: "Black rectangular framed prescription glasses found on the desk at Study Carrel 8 on the 3rd floor of the library.",
    reportedBy: "Library Staff",
    refNumber: "LF-2026-0335",
  },
  {
    id: 9,
    name: "Teal Water Bottle",
    image: "/images/waterbottle.jpg",
    status: "Found",
    category: "Others",
    location: "Sports Complex, Bench Area",
    date: "2026-03-20",
    description: "Reusable stainless steel water bottle with matte teal finish and a university logo sticker. Found on a bench near the basketball court.",
    reportedBy: "Coach Williams",
    refNumber: "LF-2026-0334",
  },
];

for (const item of initialItems) {
  insertItem.run(
    item.id,
    item.name,
    item.image,
    item.status,
    item.category,
    item.location,
    item.date,
    item.description,
    item.reportedBy,
    item.refNumber
  );
}

console.log('Database initialized and seeded.');

module.exports = db;
